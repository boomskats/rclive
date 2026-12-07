/**
 * Zero-dependency controller for HomeHowto.
 * - Reads step copy from SSR data-* attributes (no duplicated bundle data)
 * - Auto-advance driven by CSS scaleX animationend (zero JS rAF loop)
 * - Non-blocking passive horizontal swipe on the phone frame
 * - Pauses automatically when scrolled out of view via IntersectionObserver
 */
export function initHowtoSteppers(scope: ParentNode = document): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  scope.querySelectorAll<HTMLElement>('[data-rc-howto]').forEach((root) => {
    const screens = [...root.querySelectorAll<HTMLElement>('[data-rc-screen]')];
    const segs = [...root.querySelectorAll<HTMLButtonElement>('.rc-rail__seg')];
    const items = [...root.querySelectorAll<HTMLElement>('[data-rc-stepitem]')];
    const prevBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-rc-prev]')];
    const nextLabels = [...root.querySelectorAll<HTMLElement>('[data-rc-next-label]')];
    const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel);

    const counter = $('[data-rc-counter]');
    const badge = $('[data-rc-badge]');
    const titleEl = $('[data-rc-title]');
    const descEl = $('[data-rc-desc]');
    const hintEl = $('[data-rc-hint]');
    const autoBtn = $<HTMLButtonElement>('[data-rc-toggle-auto]');
    const autoLabel = $('[data-rc-auto-label]');
    const timerEl = $('[data-rc-timer]');
    const phone = $('[data-rc-phone]');
    const phoneThemeBtn = $<HTMLButtonElement>('[data-rc-phone-theme]');
    const total = items.length;

    let current = 0;
    let autoplay = !reduced;
    let timerId = 0;
    let sec = 9;

    const syncAuto = () => {
      root.dataset.autoplay = String(autoplay);
      autoBtn?.setAttribute('aria-pressed', String(autoplay));
      autoBtn?.setAttribute('title', autoplay ? 'Pause auto-advance' : 'Resume auto-advance');
      if (autoLabel) autoLabel.textContent = autoplay ? 'Auto' : 'Paused';
    };

    const stopTimer = () => {
      if (timerId) {
        window.clearInterval(timerId);
        timerId = 0;
      }
    };

    const startTimer = () => {
      stopTimer();
      sec = 9;
      if (timerEl) timerEl.textContent = '00:09';
      timerId = window.setInterval(() => {
        sec = (sec + 1) % 60;
        if (timerEl) timerEl.textContent = `00:${String(sec).padStart(2, '0')}`;
      }, 1000);
    };

    const goTo = (index: number, manual = false) => {
      if (manual && autoplay) {
        autoplay = false;
        syncAuto();
      }
      current = (index + total) % total;
      root.dataset.step = String(current);

      screens.forEach((el, i) => {
        el.dataset.state = i === current ? 'active' : i < current ? 'before' : 'after';
        el.setAttribute('aria-hidden', String(i !== current));
      });

      segs.forEach((el, i) => {
        el.dataset.state = i === current ? 'active' : i < current ? 'done' : 'upcoming';
        el.setAttribute('aria-selected', String(i === current));
      });

      items.forEach((el, i) => {
        el.dataset.active = String(i === current);
        el.dataset.done = String(i < current);
        const btn = el.querySelector('button');
        if (i === current) btn?.setAttribute('aria-current', 'step');
        else btn?.removeAttribute('aria-current');
      });

      prevBtns.forEach((b) => {
        b.disabled = current === 0;
      });
      const last = current === total - 1;
      nextLabels.forEach((el, idx) => {
        el.textContent = last ? 'Replay' : idx === 0 ? 'Next' : 'Next step';
      });

      const meta = items[current]?.dataset;
      if (counter) counter.textContent = `${current + 1} / ${total}`;
      if (badge) badge.textContent = String(current + 1);
      if (titleEl && meta?.title) titleEl.textContent = meta.title;
      if (descEl && meta?.desc) descEl.textContent = meta.desc;
      if (hintEl && meta?.cta) hintEl.textContent = meta.cta;

      if (current === 5 && root.dataset.visible === 'true') startTimer();
      else stopTimer();
    };

    root.addEventListener('click', (e) => {
      const btn = e.target instanceof Element ? e.target.closest('button') : null;
      if (!btn) return;
      if (btn.hasAttribute('data-rc-goto')) goTo(Number(btn.dataset.rcGoto), true);
      else if (btn.hasAttribute('data-rc-next') || btn.hasAttribute('data-rc-advance')) goTo(current + 1, true);
      else if (btn.hasAttribute('data-rc-prev') && current > 0) goTo(current - 1, true);
      else if (btn.hasAttribute('data-rc-toggle-auto')) {
        autoplay = !autoplay;
        syncAuto();
      } else if (btn.hasAttribute('data-rc-phone-theme') && phone) {
        const dark = phone.dataset.phoneTheme !== 'dark';
        phone.dataset.phoneTheme = dark ? 'dark' : 'light';
        phoneThemeBtn?.setAttribute('aria-pressed', String(dark));
        root.dispatchEvent(new CustomEvent('rc-theme-change', { bubbles: true, detail: { dark } }));
      }
    });

    root.addEventListener('animationend', (e) => {
      if (autoplay && e.target instanceof Element && e.target.hasAttribute('data-rc-fill')) {
        goTo(current + 1, false);
      }
    });

    root.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') root.dataset.hover = 'true';
    });
    root.addEventListener('pointerleave', () => delete root.dataset.hover);

    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') goTo(current + 1, true);
      else if (e.key === 'ArrowLeft' && current > 0) goTo(current - 1, true);
    });

    let sx = 0;
    let sy = 0;
    phone?.addEventListener('touchstart', (e) => {
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }, { passive: true });
    phone?.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) goTo(current + 1, true);
        else if (current > 0) goTo(current - 1, true);
      }
    }, { passive: true });

    new IntersectionObserver(
      (entries) => {
        const vis = entries[0]?.isIntersecting ?? false;
        root.dataset.visible = String(vis);
        if (vis && current === 5) startTimer();
        else stopTimer();
      },
      { threshold: 0.35 },
    ).observe(root);

    syncAuto();
    goTo(0, false);
  });
}
