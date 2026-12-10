// Home page copy. Kept in one typed module so it can move to the admin (backend /v1/site/content)
// section by section later without touching the components.

export type FeelingKey = 'anxious' | 'overwhelmed' | 'sad' | 'lonely' | 'angry';

export type Feeling = { label: string; say: string; try: string; time: string; sea: string };

export const FEELINGS: Record<FeelingKey, Feeling> = {
  anxious: { label: 'Anxious', say: 'Let’s slow your thoughts together. In for four, out for six. A longer out-breath tells your body it is safe.', try: 'Comfort Me: Anxious', time: '10-minute voice journey · 5 steps', sea: '#E39B74' },
  overwhelmed: { label: 'Overwhelmed', say: 'When everything feels like too much, let’s slow down, clear your mind and bring back a sense of control.', try: 'Comfort Me: Overwhelmed', time: '10-minute voice journey · 5 steps', sea: '#46526A' },
  sad: { label: 'Sad', say: 'It’s okay to feel sad. Let’s be gentle with you and bring back a little comfort and light.', try: 'Comfort Me: Sad', time: '10-minute voice journey · 5 steps', sea: '#6F86A6' },
  lonely: { label: 'Lonely', say: 'Feeling alone is heavy. Let’s be gentle with you first. Someone you trust is one text away.', try: 'Comfort Me: Lonely', time: '10-minute voice journey · 5 steps', sea: '#8E7FB0' },
  angry: { label: 'Angry', say: 'That’s a lot of heat to hold. Let’s give it somewhere to go before you decide anything.', try: 'Comfort Me: Angry', time: '10-minute voice journey · 5 steps', sea: '#B4675F' },
};

export const MARQUEE = ['Anxious', 'Overwhelmed', 'Sad', 'Lonely', 'Angry', 'On edge', 'Burnt out', 'You’re welcome here'];

// Real app screens (exported from brand/app-v1.1 at 600px wide).
export const FEATURES = [
  { tag: 'For the hard moment', title: 'Comfort Me', text: 'Pick how you feel. A 10-minute voice journey walks you through five gentle steps, in a female or male voice.', shot: '/app/04-feeling.webp' },
  { tag: 'Mornings', title: 'Morning Glow', text: 'Five short affirmations to start the day softly, one at a time, before your phone gets loud.', shot: '/app/09-glow.webp' },
  { tag: 'Nights', title: 'Evening Unwind', text: 'Five gentle prompts to close the day. Your answers are saved, just for you.', shot: '/app/06-checkin.webp' },
  { tag: '1 to 3 minutes', title: 'Tiny Resets', text: 'Six quick activities for the in-between moments: shake it out, cold water, a body scan and more.', shot: '/app/08-breathe.webp' },
  { tag: 'Get moving', title: 'Mindful Walk', text: 'Pick a 5 to 20 minute goal. Soothely counts your steps and distance, and cheers you on every 250 steps.', shot: '/app/07-home.webp' },
  { tag: 'Always free', title: 'Get Support', text: 'Call Tele-MANAS 14416 or 112 in one tap, text someone you trust, or ground yourself with 5-4-3-2-1.', shot: '/app/11-support.webp' },
];

export const MOMENTS = [
  { time: '07:00', label: 'Morning', title: 'Morning Glow', text: 'Five kind affirmations before your phone gets loud. Done in about three minutes.' },
  { time: '13:10', label: 'Midday', title: 'A Tiny Reset', text: 'One minute of breathing between meetings. Nobody has to know.' },
  { time: '17:45', label: 'Late afternoon', title: 'Mindful Walk', text: 'Ten minutes outside to shake off the day. Soothely counts the steps for you.' },
  { time: '22:00', label: 'Evening', title: 'Evening Unwind', text: 'Five gentle prompts to close the day. Your answers stay saved, just for you.' },
  { time: '02:40', label: 'Night', title: 'Get Support', text: 'Still awake and it feels heavy? Real help is two taps away, any time of night.' },
];

export type PromiseIcon = 'guest' | 'guide' | 'help' | 'data';
export const PROMISES: { icon: PromiseIcon; title: string; text: string }[] = [
  { icon: 'guest', title: 'No sign-up needed', text: 'The whole app works as a guest. Make an account only if you want your progress on another phone.' },
  { icon: 'guide', title: 'A guide, not a therapist', text: 'Sooth offers calm and small next steps. It never diagnoses, and it points you to real people when you need them.' },
  { icon: 'help', title: 'Help in two taps', text: 'Get Support is on every screen. Tele-MANAS and emergency numbers are always one tap from there.' },
  { icon: 'data', title: 'Your data stays yours', text: 'We never sell it. Export everything or delete your account any time, from settings.' },
];

export const FAQ: [string, string][] = [
  ['Is Soothely a replacement for therapy?', 'No. Soothely helps with everyday stress, worry and hard moments. Sooth is a guide, not a therapist, and will point you to people who can help when you need more.'],
  ['What if I’m in crisis?', 'Tap Get Support from any screen. A helpline in India is never more than two taps away. If you are in danger right now, call 112.'],
  ['Do I need an account?', 'No. The whole app works as a guest, with your data kept on your phone. Sign in with Google or email only if you want it backed up and synced.'],
  ['Can I change how it looks?', 'Yes. Soothely comes in light and dark, or it can follow your phone’s setting.'],
  ['When can I get it?', 'Soothely is coming soon to iOS and Android. Join the early list and we will tell you when it is ready.'],
];

// The crisis line shown on the page. Free, 24/7, Government of India.
export const HELPLINE = { name: 'Tele-MANAS', number: '14416', emergency: '112' };
