import type { Post } from '../types';

export const post: Post = {
  slug: 'evening-wind-down-routine',
  title: 'A simple evening wind-down routine to help you rest',
  seoTitle: 'A Simple Evening Wind-Down Routine | Soothely',
  description:
    'Build a calming 20-minute evening wind-down: dim the lights, put the phone down, reflect, breathe slowly and let your mind settle before sleep.',
  excerpt:
    "Rest often starts long before you close your eyes. A gentle, 20-minute evening routine to help you let go of the day's tension and settle down.",
  category: 'Sleep and rest',
  keywords: ['evening routine', 'wind down before bed', 'how to relax before sleep', 'night routine for anxiety', 'calm mind at night'],
  published: '2026-12-21',
  readingMinutes: 5,
  cover: {
    src: '/blog/evening-wind-down-routine.webp',
    alt: 'Soothe the turtle resting on two books by a window at night, with a warm lamp and a hot drink.',
    width: 1600,
    height: 900,
  },
  body: [
    { type: 'p', text: "After a long day, it's common to lie in bed with your mind still racing. A short wind-down routine gives your body and mind a clear signal that the day is ending and it's safe to slow down." },
    { type: 'p', text: "You don't need a perfect routine. The aim is to make the last part of your evening a little softer. Here is a simple 20-minute version you can adjust to suit you." },
    { type: 'h2', text: '1. Dim the lights (2 minutes)' },
    { type: 'p', text: 'Lowering the lights in the hour before bed helps your body move towards rest. Switch off bright overhead lights and use a lamp if you can.' },
    { type: 'h2', text: '2. Put your phone away (1 minute)' },
    { type: 'p', text: 'Messages, news and endless scrolling keep your mind switched on. Try putting your phone on silent and placing it out of reach. If you use it as an alarm, set it and then turn it face down.' },
    { type: 'h2', text: '3. Let go of the day (5 minutes)' },
    { type: 'p', text: 'Take a few minutes to reflect. You could write down or simply think about:' },
    { type: 'ul', items: ['One thing that happened today.', 'One thing you are letting go of.', 'One small thing you are grateful for.'] },
    { type: 'p', text: "If worries keep coming up, jot them on a piece of paper and tell yourself you'll look at them tomorrow. Getting them out of your head can make it easier to rest." },
    { type: 'h2', text: '4. Release tension in your body (5 minutes)' },
    { type: 'p', text: 'Starting at your feet, gently tense each part of your body for a few seconds and then let it relax: feet, legs, stomach, hands, arms, shoulders and face. Notice the difference between holding tension and letting go.' },
    { type: 'h2', text: '5. Breathe slowly (5 minutes)' },
    { type: 'p', text: 'Lie down or sit comfortably and breathe in for a count of four and out for a count of six. Let each out-breath be a little softer. If your mind wanders, that is completely normal. Simply come back to the next breath.' },
    { type: 'note', text: 'Try this tonight: in for 4, out for 6, ten times. Let your jaw and shoulders soften as you breathe out.' },
    { type: 'h2', text: '6. Something soothing (2 minutes)' },
    { type: 'p', text: 'End with something that feels calm to you: a few pages of a book, a warm caffeine-free drink, or quiet music.' },
    { type: 'h2', text: 'Be gentle with yourself' },
    { type: 'p', text: "Some evenings won't go to plan, and that's okay. A routine works best when it feels kind rather than strict. If you're struggling with sleep or your mood for weeks at a time, it's worth speaking to a doctor or a qualified professional." },
  ],
};
