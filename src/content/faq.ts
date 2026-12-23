export type FaqEntry = {
  q: string;
  a: string;
  privacyLink?: boolean; // adds "Read our Privacy Policy for details." once that page is live
};

// The eight questions on the home page. /faq shows these first.
export const HOME_FAQ: FaqEntry[] = [
  {
    q: 'Who is Soothely for?',
    a: 'Soothely is being designed for adults aged 18 and over who want a little guidance through everyday emotional ups and downs.',
  },
  {
    q: 'What if I don’t know how I feel?',
    a: 'Choose “I’m not sure” in Soothe Me. You can start a guided exercise without having to name the feeling or explain what happened.',
  },
  {
    q: 'How long does a session take?',
    a: 'A Soothe Me session takes about 10–15 minutes. If you have less time, try a short breathing exercise.',
  },
  {
    q: 'What are the exercises based on?',
    a: 'Soothely draws on grounding, mindfulness and techniques from cognitive behavioural therapy (CBT) and dialectical behaviour therapy (DBT).',
  },
  {
    q: 'Can Soothely replace therapy?',
    a: 'No. Soothely offers everyday emotional support. It cannot diagnose or treat a health condition or provide emergency care.',
  },
  {
    q: 'What data does Soothely process and why?',
    a: 'If you join the waitlist, we use your email address to send you updates about Soothely. In the app, the feeling you select helps us suggest an exercise. Your reminder settings determine when you receive reminders. Anonymous usage statistics are optional and exclude what you write and how you feel.',
    privacyLink: true,
  },
  {
    q: 'Do I need an account, and can I delete my data?',
    a: 'An account is optional. You’ll be able to delete your app data with or without an account. If you create an account, you’ll also be able to download a copy first.',
  },
  {
    q: 'When will Soothely be available, and what will it cost?',
    a: 'Soothely is in development. We’ll share pricing closer to launch. Join the waitlist to hear when the app is ready.',
  },
];

// The full list on /faq: the home page questions plus the ones they don't cover.
export const ALL_FAQ: FaqEntry[] = [
  ...HOME_FAQ,
  {
    q: 'How does Soothe Me work?',
    a: 'Choose how you’re feeling and Soothely suggests a guided audio exercise for that feeling. A voice takes you through it one step at a time, at your own pace.',
  },
  {
    q: 'Does Soothely support panic attacks?',
    a: 'Soothely includes dedicated panic-support guidance within its anxiety experience. It is intended as supportive guidance, not emergency or medical care.',
  },
  {
    q: 'What are Morning Mantra and Evening Wind Down?',
    a: 'Morning Mantra helps you begin your morning with a few encouraging words and an intention for the day. Evening Wind Down helps you reflect on your day and ease into a quieter evening.',
  },
  {
    q: 'What can I control in the app?',
    a: 'You choose whether to create an account, which reminders you get and when, and whether to share anonymous usage statistics, take part in research or receive emails. You can change these choices at any time in the app.',
  },
];
