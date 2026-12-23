// Legal page copy (Privacy policy and Terms of use).
// Kept in one typed module so wording and the draft notice can be updated in one place.
//
// Supported inline tokens (parsed safely in LegalPage.tsx — no raw HTML):
//   [Company legal name], [Registered address], [Grievance Officer name], [City]
//     -> rendered in a highlighted placeholder style so they are easy to spot before launch.
//   {{email}}
//     -> rendered as a mailto: link using getSiteContent().settings.contactEmail.
//   {{link:/path|Label}}
//     -> rendered as an underlined Next.js Link.
//   {{tel:14416|Tele-MANAS 14416}}
//     -> rendered as an underlined tel: link.

export const LEGAL_DRAFT_NOTICE =
  'Draft for legal review. This text is being checked by our lawyer and may change before Soothely launches.';

export const LEGAL_LAST_UPDATED = 'Last updated 22 December 2026 · Version 2026-11-27';

export const LEGAL_PLACEHOLDERS = [
  '[Company legal name]',
  '[Registered address]',
  '[Grievance Officer name]',
  '[City]',
] as const;

export type LegalBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'h3'; text: string };

export type LegalSection = {
  id: string;
  heading: string;
  blocks: LegalBlock[];
};

export type LegalDocument = {
  eyebrow: string;
  titleParts: (string | [string])[];
  summary: string;
  sections: LegalSection[];
};

export const PRIVACY_DOC: LegalDocument = {
  eyebrow: 'Privacy',
  titleParts: ['Privacy ', ['policy']],
  summary: 'How Soothely handles your data, what we collect, and the choices you control.',
  sections: [
    {
      id: 'who-we-are',
      heading: 'Who we are',
      blocks: [
        {
          type: 'p',
          text: 'Soothely is run by [Company legal name], [Registered address], India.',
        },
        {
          type: 'p',
          text: 'Soothely is a wellbeing app, not a medical service, for people aged 18 and over. This policy is written to follow India’s Digital Personal Data Protection Act, 2023.',
        },
      ],
    },
    {
      id: 'short-version',
      heading: 'The short version',
      blocks: [
        {
          type: 'ul',
          items: [
            'No sign-up needed to use the app.',
            'We never sell your data.',
            'There are no ads.',
            'Analytics and research are off unless you turn them on.',
            'You can download or delete everything at any time, in the app or on the website.',
          ],
        },
      ],
    },
    {
      id: 'what-we-collect',
      heading: 'What we collect',
      blocks: [
        {
          type: 'ul',
          items: [
            'Guest use: when you open the app we create a random guest ID on our server (no name, no email, no phone). Your onboarding answers and preferences are linked to that ID: the name you choose to give (optional), gender, age range, goal, tone, voice, colour theme, what helps you, music and reminder settings, and the time you confirmed you are 18+.',
            'Account (optional): your email address, a scrambled (hashed) password if you set one, or your Google account ID if you sign in with Google; plus when you verified your email and last signed in.',
            'Your activity: check-ins (which feeling you picked and how you felt after), finished practices and their length, walks (including their length, step count and goal), reads, and saved favourites.',
            'Website waitlist: your email address, if you join the list on our website, so we can tell you when Soothely launches.',
            'Days you opened the app (date only), used for streaks and to count active people. Kept for 400 days.',
            'Privacy choices you make, with the date and policy version (a record the law asks us to keep).',
            'Notifications: if you allow them, a push token for your phone.',
            'Security records: sign-in and account events with a one-way scrambled form of the IP address (not the address itself). Kept for 400 days.',
            'One-time email codes: stored scrambled and deleted after 1 day.',
          ],
        },
        {
          type: 'h3',
          text: 'What we do not collect',
        },
        {
          type: 'p',
          text: 'We do not collect your contacts, photos, location, microphone audio, or advertising identifiers.',
        },
      ],
    },
    {
      id: 'why-we-use-it',
      heading: 'Why we use it',
      blocks: [
        {
          type: 'ul',
          items: [
            'To run the app and keep your progress.',
            'To send sign-in codes and account emails.',
            'To send reminders you turn on.',
            'To keep accounts safe.',
            'With your consent only: anonymous usage stats, research, and tips and offers by email.',
          ],
        },
      ],
    },
    {
      id: 'optional-choices',
      heading: 'Optional choices',
      blocks: [
        {
          type: 'p',
          text: 'All optional choices are off until you turn them on. You can change them at any time in Me → Privacy choices.',
        },
        {
          type: 'ul',
          items: [
            '“Help improve Soothely”: anonymous usage stats via PostHog. Only screen names and counts of finished practices, walks and reads. Never your account, email, which feeling you picked, what you wrote, or helpline taps. Turning it off stops it and forgets the anonymous ID.',
            '“Help mental-health research”: your data may be included in de-identified research datasets.',
            '“Tips and offers by email”.',
          ],
        },
      ],
    },
    {
      id: 'service-providers',
      heading: 'Who helps us run Soothely',
      blocks: [
        {
          type: 'p',
          text: 'We work with a small set of service providers. Each receives only what it needs to do its job:',
        },
        {
          type: 'ul',
          items: [
            'Render (servers).',
            'Vercel (website).',
            'Cloudflare (storing and delivering audio recordings).',
            'Supabase (database).',
            'Resend (email).',
            'Sentry (crash reports, with names, emails, IP addresses and codes removed).',
            'Expo, Google Firebase Cloud Messaging and Apple Push Notification service (delivering notifications).',
            'Google (only if you choose Google sign-in).',
            'PostHog (only if you turn on usage stats).',
          ],
        },
        {
          type: 'p',
          text: 'Some providers may store data outside India. We pick providers with strong security and contracts.',
        },
      ],
    },
    {
      id: 'crisis-help',
      heading: 'Crisis help',
      blocks: [
        {
          type: 'p',
          text: 'Soothely shows government helplines ({{tel:14416|Tele-MANAS 14416}} and emergency {{tel:112|112}}). Calls go through your phone. We do not record who you call.',
        },
      ],
    },
    {
      id: 'delete',
      heading: 'How long we keep it',
      blocks: [
        {
          type: 'p',
          text: 'We keep your data while your account or guest profile exists. When you delete it, it is removed.',
        },
        {
          type: 'p',
          text: 'After you delete your account, two small records stay. Security records (such as sign-ins and the deletion itself) keep a random account ID and a scrambled form of the IP address for up to 400 days, so we can investigate misuse. A deletion record keeps the date and a scrambled form of your email address, so we can show that the deletion was done. Neither contains your name, your email address or anything you did in the app.',
        },
        {
          type: 'p',
          text: 'One-time email codes are deleted after 1 day. App-open dates are kept for up to 400 days while you have a profile, and are removed when you delete it. If you joined the website waitlist with the same verified email, that entry is deleted with your account. If you only joined the waitlist, email us and we will remove you.',
        },
      ],
    },
    {
      id: 'rights',
      heading: 'Your rights',
      blocks: [
        {
          type: 'ul',
          items: [
            'Access and download your data in the app (Me → Your data → Download my data).',
            'Correct your data.',
            'Delete your data in the app, or on our website at {{link:/delete-account|/delete-account}} without the app.',
            'Withdraw consent for optional choices at any time.',
            'Nominate someone to act for you.',
            'Complain to us, and then to the Data Protection Board of India.',
          ],
        },
      ],
    },
    {
      id: 'children',
      heading: 'Children',
      blocks: [
        {
          type: 'p',
          text: 'Soothely is for people aged 18 and over. If you tell us you are under 18, the app stops and we do not create an account.',
        },
      ],
    },
    {
      id: 'security',
      heading: 'Security',
      blocks: [
        {
          type: 'p',
          text: 'We protect your data with encrypted connections, hashed passwords and one-time codes, row-level security in the database, and a rooted/jailbroken phone check.',
        },
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to this policy',
      blocks: [
        {
          type: 'p',
          text: 'We will show you in the app and ask you to agree again when this policy changes.',
        },
      ],
    },
    {
      id: 'contact',
      heading: 'Contact and Grievance Officer',
      blocks: [
        {
          type: 'p',
          text: 'Grievance Officer: [Grievance Officer name]',
        },
        {
          type: 'p',
          text: 'Email: {{email}}',
        },
        {
          type: 'p',
          text: 'We reply within 30 days.',
        },
      ],
    },
  ],
};

export const TERMS_DOC: LegalDocument = {
  eyebrow: 'Terms',
  titleParts: ['Terms of ', ['use']],
  summary: 'Plain rules for using Soothely safely and fairly.',
  sections: [
    {
      id: 'agreement',
      heading: 'Agreement and who we are',
      blocks: [
        {
          type: 'p',
          text: 'By using Soothely, you agree to these terms. Soothely is run by [Company legal name], [Registered address], India.',
        },
      ],
    },
    {
      id: 'not-medical-care',
      heading: 'Not medical care',
      blocks: [
        {
          type: 'p',
          text: 'Soothely offers self-help tools and is not therapy, diagnosis or emergency help. In danger, call {{tel:112|112}} or {{tel:14416|Tele-MANAS 14416}}.',
        },
      ],
    },
    {
      id: 'age',
      heading: '18 and over',
      blocks: [
        {
          type: 'p',
          text: 'Soothely is only for people aged 18 and over.',
        },
      ],
    },
    {
      id: 'your-account',
      heading: 'Your account',
      blocks: [
        {
          type: 'p',
          text: 'You can use Soothely as a guest without creating an account. If you create an account, keep your sign-in details safe. Each account is for one person only.',
        },
      ],
    },
    {
      id: 'acceptable-use',
      heading: 'Acceptable use',
      blocks: [
        {
          type: 'p',
          text: 'Please use Soothely kindly and lawfully. You must not:',
        },
        {
          type: 'ul',
          items: [
            'Misuse the app or service.',
            'Reverse engineer the app.',
            'Attack or disrupt the service.',
            'Copy our content.',
          ],
        },
      ],
    },
    {
      id: 'ownership',
      heading: 'Content and ownership',
      blocks: [
        {
          type: 'p',
          text: 'Soothely owns the app, text, audio and art. You get a personal, non-transferable licence to use Soothely for yourself.',
        },
      ],
    },
    {
      id: 'paid-features',
      heading: 'Paid features',
      blocks: [
        {
          type: 'p',
          text: 'Soothely Plus may be offered later; prices and terms will be shown before you pay, and purchases go through Google Play or the App Store.',
        },
      ],
    },
    {
      id: 'ending',
      heading: 'Ending',
      blocks: [
        {
          type: 'p',
          text: 'You can stop using Soothely and delete your data at any time, in the app or at {{link:/delete-account|/delete-account}}. We may suspend accounts that break these terms.',
        },
      ],
    },
    {
      id: 'liability',
      heading: 'Disclaimers and limitation of liability',
      blocks: [
        {
          type: 'p',
          text: 'Soothely is offered as it is. We do our best to keep it steady and helpful, but we cannot promise it will always be available, error-free, or right for every situation.',
        },
        {
          type: 'p',
          text: 'To the extent the law allows, we are not responsible for indirect or unexpected losses from using Soothely. Nothing in these terms takes away any right you have under Indian law that cannot be limited.',
        },
      ],
    },
    {
      id: 'governing-law',
      heading: 'Governing law',
      blocks: [
        {
          type: 'p',
          text: 'These terms are governed by the laws of India. Courts at [City] have jurisdiction over any dispute.',
        },
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to these terms',
      blocks: [
        {
          type: 'p',
          text: 'We may update these terms as Soothely grows. When we make meaningful changes, we will let you know in the app.',
        },
      ],
    },
    {
      id: 'contact',
      heading: 'Contact',
      blocks: [
        {
          type: 'p',
          text: 'Questions about these terms? Write to us at {{email}}.',
        },
      ],
    },
  ],
};
