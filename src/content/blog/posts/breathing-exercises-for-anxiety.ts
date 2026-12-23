import type { Post } from '../types';

export const post: Post = {
  slug: 'breathing-exercises-for-anxiety',
  title: '4 simple breathing exercises for anxiety and stress',
  seoTitle: '4 Breathing Exercises for Anxiety and Stress | Soothely',
  description:
    'Four simple breathing exercises for anxiety and stress, with step-by-step guidance, when to use each one, and safety tips to keep it gentle.',
  excerpt:
    'Your breath is always with you. Four easy breathing exercises to help you slow down when anxiety or stress builds up, and how to make them feel natural.',
  category: 'Breathing',
  keywords: ['breathing exercises for anxiety', 'box breathing', '4-7-8 breathing', 'calming breathing', 'breathing for stress', 'how to relax'],
  published: '2026-12-21',
  readingMinutes: 5,
  cover: {
    src: '/blog/breathing-exercises-for-anxiety.webp',
    alt: 'Soothe the turtle resting on a hill with eyes closed as a soft breeze curls past.',
    width: 1600,
    height: 900,
  },
  body: [
    { type: 'p', text: "When you feel anxious, your breathing often becomes quick and shallow. Slowing it down on purpose is one of the simplest ways to help your body feel a little safer. You can do it anywhere: at your desk, on a bus, or lying in bed." },
    { type: 'p', text: 'Here are four breathing exercises to try. Go gently. If any exercise makes you feel dizzy or uncomfortable, stop and breathe normally.' },
    { type: 'h2', text: '1. The longer out-breath' },
    { type: 'p', text: 'This is the easiest place to start, and a good one to come back to.' },
    { type: 'ol', items: ['Breathe in gently through your nose for a count of 4.', 'Breathe out slowly through your mouth for a count of 6.', 'Repeat for about a minute.'] },
    { type: 'p', text: 'Making the out-breath a little longer than the in-breath tends to have a calming effect. If 4 and 6 feel too long, try 3 and 5.' },
    { type: 'h2', text: '2. Box breathing' },
    {
      type: 'image',
      image: {
        src: '/blog/guide-box-breathing.webp',
        alt: 'Box breathing shown as a square: breathe in for 4, hold for 4, breathe out for 4, hold for 4.',
        width: 1600,
        height: 900,
      },
      caption: 'Follow the square: in for 4, hold for 4, out for 4, hold for 4.',
    },
    { type: 'p', text: 'Box breathing uses four equal counts, like the four sides of a square. Many people find the steady rhythm easy to focus on.' },
    { type: 'ol', items: ['Breathe in for 4.', 'Hold gently for 4.', 'Breathe out for 4.', 'Hold gently for 4.', 'Repeat four to six times.'] },
    { type: 'note', text: 'Tip: trace a square in the air or on your knee with one finger, one side for each count.' },
    { type: 'h2', text: '3. 4-7-8 breathing' },
    { type: 'p', text: '4-7-8 breathing is often used to unwind, especially in the evening.' },
    { type: 'ol', items: ['Breathe in quietly through your nose for 4.', 'Hold your breath for 7.', 'Breathe out slowly through your mouth for 8.', 'Start with three or four rounds.'] },
    { type: 'p', text: "The counts are long, so it's fine to speed them up while keeping the same proportions. Comfort matters more than the exact numbers." },
    { type: 'h2', text: '4. Belly breathing' },
    { type: 'p', text: 'Also called diaphragmatic breathing, this helps you breathe more deeply and slowly.' },
    { type: 'ol', items: ['Sit or lie down comfortably.', 'Place one hand on your chest and one on your stomach.', 'Breathe in through your nose so the hand on your stomach rises, while the hand on your chest stays fairly still.', 'Breathe out slowly and feel your stomach fall.', 'Continue for a few minutes.'] },
    { type: 'h2', text: 'Making breathing exercises work for you' },
    { type: 'ul', items: ['Practise when you are calm, so it feels familiar when you need it.', 'Pair it with a daily moment, like after brushing your teeth or before sleep.', 'Keep it short. Even one minute counts.', 'Be kind to yourself if your mind wanders. Just come back to the next breath.'] },
    { type: 'p', text: "Breathing exercises are a helpful everyday tool, but they're not a replacement for professional care. If anxiety is affecting your daily life, please consider speaking to a qualified mental health professional. In India, Tele-MANAS offers free support 24 hours a day on 14416." },
  ],
  faq: [
    { q: 'Which breathing exercise is best for anxiety?', a: 'There is no single best one. Many people start with a longer out-breath (in for 4, out for 6) because it is simple. Box breathing and belly breathing are also popular. Try a few and use the one that feels most comfortable.' },
    { q: 'How long should I do breathing exercises?', a: 'Even one to two minutes can help you feel a little calmer. With regular practice, some people like to do five to ten minutes a day.' },
  ],
};
