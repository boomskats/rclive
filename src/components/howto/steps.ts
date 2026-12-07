export interface Step {
  num: number;
  title: string;
  desc: string;
  cta: string;
}

export const STEPS: readonly Step[] = [
  {
    num: 1,
    title: 'Create an event',
    desc: 'Start a new race in seconds — no app store download required.',
    cta: 'Tap "+ New Event" or Next',
  },
  {
    num: 2,
    title: 'Add stages',
    desc: 'Define one or more timed stages for your enduro, trail, or club race.',
    cta: 'Tap "+ New" or Next',
  },
  {
    num: 3,
    title: 'Add participants',
    desc: 'Build your start list and assign rider plate numbers in a clean table.',
    cta: 'Tap "+ Table" or Next',
  },
  {
    num: 4,
    title: 'Assign NFC tags (optional)',
    desc: 'Tap an NFC icon to pair a rider with a cheap sticker tag for instant timing.',
    cta: 'Tap an NFC icon or Next',
  },
  {
    num: 5,
    title: 'Share stage marking links',
    desc: 'Send one-time secure links to marshals stationed at stage starts and finishes.',
    cta: 'Tap "Copy" or Next',
  },
  {
    num: 6,
    title: 'Mark stage times',
    desc: 'Marshals tap NFC tags automatically or record split times manually with one press.',
    cta: 'Tap "Mark start time" or Next',
  },
  {
    num: 7,
    title: 'Share live results page',
    desc: 'Riders and spectators follow live leaderboards straight in their browser.',
    cta: 'All set — replay anytime',
  },
];
