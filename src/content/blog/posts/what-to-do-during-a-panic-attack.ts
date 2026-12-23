import type { Post } from '../types';

export const post: Post = {
  slug: 'what-to-do-during-a-panic-attack',
  title: 'What to do during a panic attack: a calm, step-by-step guide',
  seoTitle: 'What to Do During a Panic Attack: A Calm Guide | Soothely',
  description:
    'A gentle guide to getting through a panic attack: what it can feel like, steps that help, how to support someone else, and when to get help.',
  excerpt:
    "Panic attacks can feel frightening, but they do pass. A calm guide to what can help in the moment, and how to support someone who's having one.",
  category: 'Anxiety',
  keywords: ['panic attack what to do', 'how to stop a panic attack', 'panic attack symptoms', 'grounding technique', 'anxiety attack help'],
  published: '2026-12-21',
  readingMinutes: 6,
  cover: {
    src: '/blog/what-to-do-during-a-panic-attack.webp',
    alt: 'Soothe the turtle floating on dark water at night while a lighthouse shines nearby.',
    width: 1600,
    height: 900,
  },
  body: [
    { type: 'note', text: 'If you have chest pain, trouble breathing, or you are not sure whether this is a panic attack or a medical emergency, call 112 or go to the nearest emergency department straight away.' },
    { type: 'p', text: 'A panic attack is a sudden rush of intense fear or discomfort. It can feel overwhelming and very physical, and many people worry that something is seriously wrong. Panic attacks usually reach their peak within about ten minutes and then begin to ease.' },
    { type: 'h2', text: 'What a panic attack can feel like' },
    { type: 'ul', items: ['A racing or pounding heart', 'Feeling short of breath or like you cannot get enough air', 'Sweating, shaking or trembling', 'Tightness in the chest', 'Feeling dizzy, light-headed or unsteady', 'Tingling or numbness in your hands', 'Feeling detached or unreal', 'A strong sense that something terrible is about to happen'] },
    { type: 'p', text: 'Everyone experiences panic differently. Having some of these feelings does not mean you have every one.' },
    { type: 'h2', text: 'What can help in the moment' },
    { type: 'h3', text: '1. Remind yourself that it will pass' },
    { type: 'p', text: "Try saying to yourself: \u201cThis is a panic attack. It feels awful, but it will pass.\u201d Fighting the feelings can sometimes make them stronger, so it can help to let them rise and fall, like a wave." },
    { type: 'h3', text: '2. Slow your breathing, gently' },
    { type: 'p', text: "Breathe in through your nose for a count of four and out slowly for a count of six. Don't worry about getting it perfect. Even slightly slower breaths can help over a few minutes." },
    { type: 'h3', text: '3. Ground yourself' },
    { type: 'p', text: 'Press your feet into the floor and notice how it feels. Then look around and name five things you can see, four you can touch, three you can hear, two you can smell and one you can taste.' },
    { type: 'h3', text: '4. Hold on to something steady' },
    { type: 'p', text: 'Holding something cool, like a glass of water, or splashing cold water on your face, can help bring your attention back to the present.' },
    { type: 'h3', text: '5. Stay where you are if it feels safe' },
    { type: 'p', text: "If you're somewhere safe, it's okay to sit down and let it pass. You don't need to do anything else right now." },
    { type: 'h2', text: "Helping someone who's having a panic attack" },
    { type: 'ul', items: ['Stay with them and speak calmly.', 'Use short, simple sentences, like \u201cYou are safe. I am here.\u201d', 'Breathe slowly alongside them so they can follow your pace.', 'Avoid telling them to \u201ccalm down\u201d or that it is nothing.', 'If you are worried about their safety or health, call 112.'] },
    { type: 'h2', text: 'After a panic attack' },
    { type: 'p', text: "Panic attacks can leave you feeling tired or shaky. Be gentle with yourself: drink some water, rest if you can, and do something soothing. If panic attacks keep happening, or you've started avoiding places because you're afraid of having one, please talk to a doctor or a qualified mental health professional. Support can make a real difference." },
    { type: 'p', text: 'In India, Tele-MANAS offers free, confidential support 24 hours a day on 14416.' },
  ],
  faq: [
    { q: 'How long does a panic attack last?', a: 'Many panic attacks peak within about ten minutes and then begin to ease, although the after-effects can last longer. If you are unsure whether symptoms are from a panic attack or something else, seek medical help.' },
    { q: 'Can a panic attack hurt me?', a: 'Panic attacks feel very frightening but are not usually dangerous. Because some symptoms overlap with other conditions, it is important to get checked by a doctor, especially if you have chest pain or it is your first time.' },
  ],
};
