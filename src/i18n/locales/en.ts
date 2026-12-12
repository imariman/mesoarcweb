import type { SiteCopy } from "../types";

export const en: SiteCopy = {
  meta: {
    title: "MesoArc — Training Blocks, Weekly Check-Ins & Body Progress",
    description:
      "A private training journal for lifters who run their own programs in blocks. Plan your mesocycle, check in once a week, and see what each program changed.",
  },
  a11y: {
    skipToContent: "Skip to content",
    homeAria: "MesoArc home",
    primaryNavAria: "Primary navigation",
    legalNavAria: "Legal and support links",
    langSwitchAria: "Switch language",
    themeToggleToLight: "Switch to light mode",
    themeToggleToDark: "Switch to dark mode",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  nav: {
    features: "Features",
    howItWorks: "How it works",
    privacy: "Privacy",
    faq: "FAQ",
    download: "Get the app",
  },
  store: {
    appleSmall: "Download on the",
    appleName: "App Store",
    appleComingSoonAria: "MesoArc on the App Store, coming soon",
    appleLiveAria: "Download MesoArc on the App Store",
    googleSmall: "Get it on",
    googleName: "Google Play",
    googleComingSoonAria: "MesoArc on Google Play, coming soon",
    googleLiveAria: "Get MesoArc on Google Play",
    comingSoon: "Coming soon",
  },
  hero: {
    badge: "iOS · Android · Apple Watch · Wear OS",
    titleLine1: "Track the block.",
    titleLine2: "See the change.",
    subtitle:
      "Not another set-by-set gym logger. Plan your training block, check in once a week, and see what each program actually changed.",
    facts: ["No account required", "876 exercises offline", "17 languages"],
    calloutLabel: "Active block",
    calloutValue: "Week 4 / 8",
    calloutMeta: "75% consistency · 20 weekly sets",
    heroScreenAlt:
      "MesoArc Overview screen showing an active 8-week training block at week 4, 75 percent consistency, this week's workouts, and the muscle map.",
  },
  metrics: [
    { value: "876", label: "Illustrated exercises, fully offline" },
    { value: "1× / wk", label: "Calm weekly check-in, zero gym clutter" },
    { value: "17", label: "Languages with metric & imperial units" },
    { value: "0", label: "Accounts, trackers, ads, or journal servers" },
  ],
  philosophy: {
    eyebrow: "Built for lifters who program in blocks",
    statement:
      "Between sets, train. At the end of the week, look at the signal.",
    sub: "MesoArc connects your workout plan with the outcomes that matter — body weight, measurements, progress photos, and reference lifts — without turning every set into data entry.",
  },
  showcase: {
    eyebrow: "Inside MesoArc",
    title: "Every block, in quiet focus.",
    subtitle:
      "Real screens from MesoArc. Select a workflow to inspect how planning, weekly check-ins, and cross-block charts fit together.",
    slides: [
      {
        id: "overview",
        tabLabel: "Overview",
        eyebrow: "01 · Active block",
        title: "Know where your block stands in one glance.",
        body: "Your current mesocycle leads the home screen: week strip, recorded consistency, this week's workouts, and planned sets across your muscle map.",
        bullets: [
          "One active block at a time; save upcoming plans as drafts",
          "Week cells distinguish completed weeks from the active week",
          "Jump straight into today's session or check in early",
        ],
        screenFile: "overview.webp",
        screenAlt:
          "MesoArc Overview screen with active Autumn strength block, week 4 of 8, 75% consistency, this week's sessions, and muscle map preview.",
      },
      {
        id: "workout",
        tabLabel: "Today's Workout",
        eyebrow: "02 · Train",
        title: "Today's workout, one tap away.",
        body: "Tap any session on Overview to see every exercise, target sets and rep ranges, alternative movement, and notes — then mark the session done when you finish.",
        bullets: [
          "Sets × rep ranges in crisp tabular figures, plus rest, RIR, and techniques",
          "Record a reference lift straight from any exercise row",
          "Or tick off sessions directly from your Apple Watch or Wear OS watch",
        ],
        screenFile: "workout-sheet.webp",
        screenAlt:
          "MesoArc workout sheet showing Upper body exercises with sets, rep ranges, alternative exercise, notes, and Mark as done button.",
      },
      {
        id: "plan",
        tabLabel: "Plan & Muscle Map",
        eyebrow: "03 · Program builder",
        title: "Plans built for real training blocks.",
        body: "Start from an editable full-body, upper/lower, dumbbell, or push/pull/legs template — or paste a program you already wrote as plain text.",
        bullets: [
          "Muscle map visualizes planned weekly sets per muscle, including upper/lower chest & deltoid heads",
          "Swap exercises within the same movement slot without losing your sets and reps",
          "Rotate accessories cleanly when rolling into your next block",
        ],
        screenFile: "program-workouts.webp",
        screenAlt:
          "MesoArc program detail showing weekly workouts, exercise prescriptions, and planned weekly sets on a front and back muscle map.",
      },
      {
        id: "checkin",
        tabLabel: "Weekly Check-in",
        eyebrow: "04 · Check in",
        title: "One calm check-in a week.",
        body: "Log completed workouts, body weight, the body measurements you care about, energy, recovery, and notes. Every field is optional.",
        bullets: [
          "Optional read-only prefill from Apple Health or Health Connect",
          "Customize which body measurements appear in your check-in form",
          "Edit earlier weeks anytime from your block history",
        ],
        screenFile: "checkin.webp",
        screenAlt:
          "MesoArc Weekly check-in form with completed workouts, body weight, waist, chest, arms, and body fat fields.",
      },
      {
        id: "progress",
        tabLabel: "Progress & Lifts",
        eyebrow: "05 · Outcomes",
        title: "Numbers that tell the story across blocks.",
        body: "Chart body weight, measurements, and reference lifts within one mesocycle or across your entire training history — with neutral, non-judgmental summaries.",
        bullets: [
          "Weekly rate of change (% of body weight and kg/lb per week)",
          "Track reference lifts with weight, reps, and RIR to follow estimated 1RM",
          "Finish a block with a review, block-to-block comparison, and clean PDF report",
        ],
        screenFile: "progress-weight.webp",
        screenAlt:
          "MesoArc Progress screen charting body weight at 81.0 kg with +1.0 kg change since first record and weekly rate insights.",
        secondaryScreenFile: "progress-lifts.webp",
        secondaryScreenAlt:
          "MesoArc Progress screen charting Bench press reference lifts at 75.0 kg with +5.0 kg change since first record.",
        primaryToggleLabel: "Body weight",
        secondaryToggleLabel: "Reference lifts",
      },
    ],
  },
  loop: {
    eyebrow: "The weekly rhythm",
    title: "Three steps. Zero friction.",
    subtitle:
      "A system structured around mesocycles — because meaningful physique and strength changes happen over 6 to 12 weeks, not single sessions.",
    steps: [
      {
        number: "01",
        title: "Plan the block",
        body: "Pick a 2, 3, 4, or 6-day template, build from scratch, or paste your routine. Check weekly volume per muscle on the body map before day one.",
      },
      {
        number: "02",
        title: "Train & check in weekly",
        body: "Tick off workouts on your phone or watch. Once a week, record body weight, chosen measurements, progress photos, and reference lifts.",
      },
      {
        number: "03",
        title: "Compare & rotate forward",
        body: "Close the block with a summary and PDF report, compare it side-by-side with earlier blocks, and carry your plan forward with smart exercise rotation.",
      },
    ],
  },
  bento: {
    eyebrow: "Crafted for the whole setup",
    title: "Quietly capable everywhere you train.",
    subtitle:
      "Native companions, thoughtful utilities, and clean data portability — with none of the social feeds or bloated dashboards.",
    items: [
      {
        icon: "watch",
        eyebrow: "Wrist companion",
        title: "Apple Watch & Wear OS",
        body: "See your active block, current week, exercises, and set/rep targets on your wrist. Built-in rest timer, offline completion queue, and automatic privacy hiding when App Lock is enabled.",
        span: "wide",
      },
      {
        icon: "health",
        eyebrow: "Opt-in & read-only",
        title: "Apple Health & Health Connect",
        body: "Optionally prefill weekly check-ins with body weight, body fat, and waist (Apple Health), or import past weight history for your chart. Never writes back or leaves your device.",
      },
      {
        icon: "catalog",
        eyebrow: "Offline library",
        title: "876 exercises & smart swaps",
        body: "Browse illustrated exercises filtered by muscle group, chest/deltoid head, and equipment — or add your own. Swap accessories by movement slot while keeping your sets, reps, and RIR.",
      },
      {
        icon: "camera",
        eyebrow: "Ghost pose guide",
        title: "Progress photos without guesswork",
        body: "Capture photos with alignment guides and optional previous-pose overlays, compare side-by-side or with an interactive overlay slider. Camera EXIF metadata is stripped automatically.",
        span: "wide",
      },
      {
        icon: "widget",
        eyebrow: "Stay on cadence",
        title: "Home screen widget & local reminders",
        body: "Keep this week's block progress in view right from your home screen, paired with a single local weekly check-in reminder.",
      },
      {
        icon: "export",
        eyebrow: "Your data, your files",
        title: "PDF summaries, CSV & encrypted backups",
        body: "Export clean block reports as PDF, raw records as CSV, or move between iOS and Android anytime with AES-256-GCM password-protected backup files.",
      },
    ],
  },
  privacySection: {
    eyebrow: "Private by design",
    title: "Your journal belongs on your device — not on our servers.",
    subtitle:
      "Physique photos and body measurements are deeply personal. MesoArc is built local-first from the ground up.",
    pillars: [
      {
        icon: "device",
        title: "No account, no journal server",
        body: "Open the app and start immediately. We don't run a backend database, and we never see your entries, measurements, or photos.",
        detail: "100% local-first storage",
      },
      {
        icon: "shield",
        title: "End-to-end encrypted optional sync",
        body: "Off by default. Sync across your own iOS devices via private iCloud or Android devices via Google Drive app data, encrypted before upload.",
        detail: "XChaCha20-Poly1305 · 12-word BIP-39 key",
      },
      {
        icon: "lock",
        title: "Biometric lock & switcher privacy",
        body: "Protect the journal with Face ID, Touch ID, fingerprint, or device passcode, and automatically obscure content in the OS app switcher.",
        detail: "On-device authentication only",
      },
      {
        icon: "eyeOff",
        title: "Zero ads, zero analytics SDKs",
        body: "No advertising identifiers, no behavioral telemetry, and no third-party tracking — not in the app, and not on this website.",
        detail: "Self-hosted fonts · Zero cookies",
      },
    ],
    policyLinkLabel: "Read the full Privacy Policy",
  },
  pricing: {
    eyebrow: "Straightforward access",
    title: "Free today. Transparent tomorrow.",
    subtitle:
      "The current release includes the complete local training journal with no ads and no in-app purchases.",
    free: {
      tag: "Current release",
      title: "MesoArc Free",
      price: "$0",
      caption: "No account · No ads · No purchases in this build",
      points: [
        "Unlimited local training blocks, templates, and text import",
        "876 offline exercises, muscle map, and weekly check-ins",
        "Body weight, measurements, reference lifts, and progress photos",
        "Apple Watch & Wear OS companion apps, widgets, and Health prefill",
        "App lock, PDF summaries, CSV export, and encrypted backups",
      ],
    },
    pro: {
      tag: "Planned upgrade",
      title: "MesoArc Pro",
      price: "Planned",
      caption: "Optional future upgrade — details shown in-app before launch",
      points: [
        "Planned for advanced multi-block analytics, pose overlays, and cloud sync",
        "Billing and pricing will appear clearly in the App Store and Google Play",
        "Core local journaling stays free, and leaving Pro always keeps your data",
      ],
      note: "Nothing is charged in the current build. No credit card, no hidden trial.",
    },
  },
  faq: {
    eyebrow: "Questions",
    title: "Everything you need to know.",
    subtitle:
      "Clear, factual answers about how MesoArc works — no hype, no fine print.",
    moreHelpPrefix: "Looking for troubleshooting or email support?",
    moreHelpLink: "Visit the Support page",
    items: [
      {
        question: "Why weekly check-ins instead of set-by-set gym logging?",
        answer:
          "Many lifters already know their program and don't want to type every set into a phone between rest periods. MesoArc keeps your workout sheet and targets handy, lets you tick off sessions on your phone or watch, and centers progress around a calm weekly check-in where body weight, measurements, photos, and reference lifts live alongside your block.",
      },
      {
        question: "Do I need an account to use MesoArc?",
        answer:
          "No. There is no MesoArc account or sign-up wall. Open the app, pick a goal and schedule, and start logging immediately on your device.",
      },
      {
        question: "How does optional cloud sync work between devices?",
        answer:
          "Cloud sync is off by default. When enabled, iOS devices sync through your private iCloud database and Android devices sync through the hidden MesoArc folder in your Google Drive (drive.appdata). Everything is encrypted on your device with XChaCha20-Poly1305 using a key derived from a 12-word recovery phrase that only you hold. iCloud and Google Drive do not sync with each other; to move between iOS and Android, use an encrypted backup file.",
      },
      {
        question: "How does Apple Health / Health Connect integration work?",
        answer:
          "It is optional, off by default, and strictly read-only. MesoArc can read body weight, body fat, and (on Apple Health) waist to prefill your weekly check-in, plus optionally import past body-weight history for your chart. MesoArc never writes to Apple Health or Health Connect and never sends health data to any server.",
      },
      {
        question: "What do the Apple Watch and Wear OS apps do?",
        answer:
          "Your paired watch receives your active block's workout days, exercises, sets, rep targets, and current-week status so you can mark sessions done and run a rest timer from your wrist — even offline. Measurements, photos, profile details, and notes never leave your phone, and enabling App Lock hides program content from the watch. The watch interface is currently available in English and Turkish.",
      },
      {
        question: "Is MesoArc free? What about MesoArc Pro?",
        answer:
          "The current version is free with no ads and no in-app purchases. An optional MesoArc Pro upgrade is planned for the future; its features and pricing will be clearly shown in the app before anything can be purchased, and your journal always remains yours.",
      },
    ],
  },
  cta: {
    eyebrow: "Ready for your next mesocycle?",
    title: "Plan the block. See what changed.",
    subtitle:
      "Private, offline-first training blocks for iPhone, iPad, Android, Apple Watch, and Wear OS.",
  },
  footer: {
    tagline:
      "A calm, private training journal for lifters who run their own programs in blocks.",
    productHeading: "Product",
    legalHeading: "Legal & Support",
    backHome: "Home",
    support: "Support",
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    contact: "Contact",
    disclaimer:
      "MesoArc is a personal training journal, not a medical service, medical device, or personalized coach. Templates are editable examples; charts summarize the records you enter.",
    copyright: "© 2026 MesoArc · Metehan Arıman.",
  },
  legal: {
    privacy: {
      metaTitle: "Privacy Policy — MesoArc",
      metaDescription:
        "MesoArc privacy policy: a local-first training journal with optional end-to-end encrypted sync, read-only Health prefill, paired watch apps, and no accounts, ads, or analytics.",
      eyebrow: "Legal",
      title: "Privacy Policy",
      updatedLabel: "Last updated: December 12, 2026",
      leadHtml:
        'This Privacy Policy describes how the <strong>MesoArc</strong> mobile app and its paired watch apps ("the App", "we") handle your information. The short version: <strong>your training journal is stored on your device.</strong> There is no MesoArc account, no developer-operated journal server, and no advertising or analytics SDK. Cloud sync and Health connections are optional, off by default, and under your control.',
      tocLabel: "On this page",
      sections: [
        {
          id: "local-storage",
          heading: "1. Data stored on your device",
          blocks: [
            {
              type: "p",
              html: "MesoArc keeps the following in local app storage on your device:",
            },
            {
              type: "ul",
              items: [
                "Your profile name, goal, and preferences (units, language, appearance, reminder time, and app lock setting)",
                "Training programs: workout days, exercises, sets, rep ranges, techniques, rest targets, RIR, alternative exercises, and notes",
                "Workout completions and weekly check-ins, including body weight, body measurements, energy, recovery, and notes",
                "Reference lift records (weight, reps, and RIR) and the summaries the App calculates from them",
                "Progress photos you choose, copied into the App's private folder, with their dates, pose tags, and notes",
              ],
            },
            {
              type: "p",
              html: "You can use the App without an account. Journal content is not sent to us, and we cannot see, access, or recover it.",
            },
          ],
        },
        {
          id: "no-tracking",
          heading: "2. No account, analytics, or advertising",
          blocks: [
            {
              type: "ul",
              items: [
                "MesoArc has no user accounts or registration.",
                "We do not operate a server that receives your journal.",
                "The App contains no advertising SDK, advertising identifier, or analytics SDK.",
                "We do not collect your name, email address, location, or contacts.",
                "This website has no analytics, advertising, or tracking cookies. It stores your theme preference in your browser's local storage so the site remembers it. Fonts are served directly from this website, so your browser does not contact Google or another font provider to load them. The hosting provider that serves this site may keep standard server request logs.",
              ],
            },
          ],
        },
        {
          id: "cloud-sync",
          heading: "3. Optional end-to-end encrypted cloud sync",
          blocks: [
            {
              type: "p",
              html: "Cloud sync is off by default. If you turn it on in Settings:",
            },
            {
              type: "ul",
              items: [
                "<strong>iOS:</strong> journal records and photos sync through the private iCloud database of the iCloud account signed in on your device. Your data is encrypted on your device before it is uploaded, and the encryption key exists only on your own devices, so Apple cannot read the content of your iCloud copy.",
                "<strong>Android:</strong> they sync to the hidden MesoArc app data folder in your Google Drive. You sign in with Google when you enable sync, and MesoArc requests only the <code>drive.appdata</code> permission, which covers the App's own app data folder.",
                "<strong>Encryption:</strong> records and photos are encrypted on your device (XChaCha20-Poly1305) before upload, with a key derived from a 12-word BIP-39 recovery phrase that is shown to you once. The phrase is never stored; each device keeps the derived key in its Keychain or Keystore. Your cloud provider stores only encrypted data, and we never receive the phrase or the synced data.",
                "Device preferences, app lock, reminders, and imported health history stay on each device. Sync works only between devices that use the same provider; iCloud and Google Drive do not sync with each other.",
                "Apple or Google processes the account and technical information needed to run iCloud or Google Drive under its own privacy policy. On iOS, iCloud may wake the App with silent system notifications about changes; these display nothing and do not require notification permission.",
              ],
            },
            {
              type: "p",
              html: "If every device loses the recovery phrase, the encrypted cloud journal cannot be read by anyone, including us.",
            },
          ],
        },
        {
          id: "health",
          heading: "4. Apple Health and Health Connect",
          blocks: [
            {
              type: "p",
              html: "Connecting Apple Health on iOS or Health Connect on Android is optional and off by default. When enabled, MesoArc only reads body weight, body fat, and (on Apple Health) waist measurements to prefill weekly check-ins, as well as past body weight if you choose to import weight history for the chart.",
            },
            {
              type: "p",
              html: "MesoArc never writes data to Apple Health or Health Connect and never sends health data to the publisher or any third party. Imported weight history and the connection setting stay on your device and are not included in cloud sync, MesoArc backup files, or CSV exports. Only values you choose to save in a weekly check-in become journal entries, which sync end-to-end encrypted if cloud sync is on.",
            },
            {
              type: "p",
              html: "You can remove imported history or disconnect in Settings, remove everything with Delete all data, or revoke access at any time in Apple Health, Health Connect, or your device settings.",
            },
          ],
        },
        {
          id: "watch",
          heading: "5. Paired watch apps",
          blocks: [
            {
              type: "p",
              html: "If you use MesoArc on a paired Apple Watch or Wear OS watch, the phone sends the watch the active program's name, start date and length, its workout days, exercises with set and rep targets, this week's workout completion, and the app language. The watch keeps the latest copy and sends workout completions back to the phone. Measurements, photos, profile, notes, and performance history are not sent to the watch.",
            },
            {
              type: "p",
              html: "While app lock is on, the watch receives no program content. If the watch is not connected when you turn on app lock or delete all data, it keeps its previous copy until it reconnects. Uninstalling MesoArc from the watch removes its copy. On Wear OS, the watch app stays installed when you remove MesoArc from the phone, so uninstall it on the watch as well.",
            },
          ],
        },
        {
          id: "permissions",
          heading: "6. Device permissions",
          blocks: [
            {
              type: "ul",
              items: [
                "<strong>Camera and photos:</strong> camera access is used only while taking a progress photo in MesoArc, including the optional on-screen pose guide. Live camera preview frames stay in device memory and are never recorded or sent anywhere; saved photos are stored locally with camera EXIF metadata stripped. Photo library access is used only when you choose a photo from your library.",
                "<strong>Notifications:</strong> used for the optional weekly reminder, which is a local notification scheduled on your device. No push notification server is used for it.",
                "<strong>Device authentication:</strong> used for the optional app lock. MesoArc receives an authentication result, not your fingerprint, face data, or device passcode.",
              ],
            },
            {
              type: "p",
              html: "You can change these permissions at any time in your device settings.",
            },
          ],
        },
        {
          id: "backups",
          heading: "7. Backups, exports, and sharing",
          blocks: [
            {
              type: "p",
              html: "Encrypted backup files contain your journal and photos and are protected with a password you choose (AES-256-GCM with a PBKDF2-HMAC-SHA256 derived key). The password is not saved and cannot be recovered. PDF and CSV reports are not encrypted or password-protected.",
            },
            {
              type: "p",
              html: "A backup, PDF, or CSV file leaves the App only when you choose to save or share it. Destinations you choose may store or transfer those files under their own privacy policies. Device or operating-system backup settings may also affect local app data.",
            },
          ],
        },
        {
          id: "purchases",
          heading: "8. Purchases",
          blocks: [
            {
              type: "p",
              html: "The current version of MesoArc contains no in-app purchases. An optional paid upgrade (MesoArc Pro) may be introduced later. If that happens, payment will be handled by the App Store or Google Play, and we will update this policy, naming any service used to validate purchases, before purchases become available. Journal entries, measurements, and photos will not be sent to such a service.",
            },
          ],
        },
        {
          id: "retention",
          heading: "9. Retention and deletion",
          blocks: [
            {
              type: "p",
              html: "Records remain in local app storage until you remove them. <strong>Settings → Delete all data</strong> removes your local journal, app photo copies, cached exports, and preferences. Deleting a photo in MesoArc removes its app copy, not the original in your photo library.",
            },
            {
              type: "p",
              html: "While sync is on, record deletions are sent to your cloud account on the next successful sync. Turning sync off stops transfers and removes this device's sync data and encryption key, but does not delete cloud copies. Synchronizing a deletion does not physically erase retained cloud history or old photo files; you can manage or remove MesoArc cloud storage through your provider (iCloud settings, or the hidden app data in Google Drive). Previously exported files, shared copies, operating-system backups, and original library photos must be deleted separately.",
            },
          ],
        },
        {
          id: "rights",
          heading: "10. Legal bases, your rights, and international transfers",
          blocks: [
            {
              type: "p",
              html: '<strong>Data controller.</strong> The App does not send your journal to us. Metehan Arıman (individual developer) is the data controller only for the emails you send us. We keep support emails only as long as needed to answer you and handle any follow-up, unless the law requires us to keep them longer. Contact: <a href="mailto:hello@metehanariman.com">hello@metehanariman.com</a>.',
            },
            {
              type: "p",
              html: "<strong>Legal bases.</strong> Where the EU or UK GDPR, Türkiye's Personal Data Protection Law No. 6698 (KVKK), or similar laws apply, we rely on these legal bases:",
            },
            {
              type: "ul",
              items: [
                "<strong>Legitimate interests:</strong> answering your support messages.",
                "<strong>Consent and permissions:</strong> cloud sync, Apple Health / Health Connect, the camera and photos, reminders, and app lock run only after you turn them on or grant the system permission. You can withdraw consent at any time by turning the feature off in the App or revoking the permission in your device or provider settings; this does not affect processing that took place before.",
                "<strong>Legal obligations:</strong> keeping records where the law requires it.",
              ],
            },
            {
              type: "p",
              html: '<strong>Your rights.</strong> Depending on where you live, you may have the right to learn whether we process your personal data and to access it, to have it corrected or deleted, to receive a copy, to object to or restrict processing, to withdraw consent, and to complain to a data protection authority (in Türkiye, the Personal Data Protection Board). Your journal exists only on your devices and in your own cloud account, so you can view, export, and delete it in the App; we cannot access it. To make a request, email <a href="mailto:hello@metehanariman.com">hello@metehanariman.com</a>. We will reply within the time limits of applicable law (under KVKK, within 30 days at the latest).',
            },
            {
              type: "p",
              html: "<strong>Service providers and international transfers.</strong> The App does not use service providers that receive your journal. If you turn on sync, Apple (iCloud) or Google (Google Drive) stores the encrypted data in your own account under its own privacy policy, which may involve servers outside your country.",
            },
          ],
        },
        {
          id: "children",
          heading: "11. Children's privacy",
          blocks: [
            {
              type: "p",
              html: "MesoArc is intended for people aged 16 and over; we do not knowingly process the personal data of anyone younger. MesoArc does not collect personal information from anyone, including children: journal content stays on the device or in the user's own cloud account. Parents or guardians with questions can contact us at the address below.",
            },
          ],
        },
        {
          id: "changes-contact",
          heading: "12. Changes and contact",
          blocks: [
            {
              type: "p",
              html: "If the App or the way it handles data changes, we will update this page and the date above. Material changes will also be noted in the App or in store release notes.",
            },
            {
              type: "p",
              html: 'Questions about this policy? Email <a href="mailto:hello@metehanariman.com">hello@metehanariman.com</a>. If you contact us, we receive the message and any information you choose to include. Please don\'t send progress photos, measurements, passwords, your recovery phrase, or backup files unless you deliberately choose to.',
            },
          ],
        },
      ],
    },
    terms: {
      metaTitle: "Terms of Use — MesoArc",
      metaDescription:
        "MesoArc terms of use: license, free use, planned optional Pro, your data and backups, not medical advice, and limitation of liability.",
      eyebrow: "Legal",
      title: "Terms of Use",
      updatedLabel: "Last updated: December 12, 2026",
      leadHtml:
        'These Terms of Use ("Terms") govern your use of the <strong>MesoArc</strong> mobile app and its paired watch apps ("the App"). By downloading or using the App, you agree to these Terms. The terms of the App Store or Google Play also apply to your download.',
      tocLabel: "On this page",
      sections: [
        {
          id: "not-medical",
          heading: "1. A journal, not medical advice or coaching",
          blocks: [
            {
              type: "p",
              html: "<strong>MesoArc is a training journal. It is not a medical service, a medical device, or a personalized training coach.</strong> It does not diagnose, treat, or prevent any condition and does not prescribe exercise. Templates are editable examples, not instructions for you to follow. Charts and comparisons summarize the records you enter; they do not establish why a change happened, and results depend on many factors.",
            },
            {
              type: "p",
              html: "You are responsible for choosing training that suits you. Consider professional advice before starting a new program, and stop and seek medical help if you feel pain or unusual symptoms.",
            },
          ],
        },
        {
          id: "license",
          heading: "2. License",
          blocks: [
            {
              type: "p",
              html: 'We grant you a personal, non-exclusive, non-transferable, revocable license to use the App on devices you own or control, for personal, non-commercial use, subject to these Terms and the rules of the store you downloaded it from. On Apple platforms, Apple\'s <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener noreferrer" target="_blank">Licensed Application End User License Agreement (Standard EULA)</a> also applies; on Android, the <a href="https://play.google.com/about/play-terms/" rel="noopener noreferrer" target="_blank">Google Play Terms of Service</a> apply to your download and purchases.',
            },
          ],
        },
        {
          id: "pricing",
          heading: "3. Price and future purchases",
          blocks: [
            {
              type: "ul",
              items: [
                "The current version of the App is free to use and contains no in-app purchases or advertising.",
                "An optional paid upgrade (MesoArc Pro) may be offered in the future. If it is, its features, price, and billing terms will be shown in the App and confirmed by the App Store or Google Play before you buy, and we will update these Terms first.",
                "Nothing will be charged to you without your explicit purchase confirmation in the store.",
              ],
            },
          ],
        },
        {
          id: "data-backups",
          heading: "4. Your data, backups, and sync",
          blocks: [
            {
              type: "p",
              html: 'Your journal is stored on your device, as described in our <a href="/privacy.html">Privacy Policy</a>. You keep all rights to your entries and photos. You are responsible for your device and any backups; we cannot recover data stored only on your device.',
            },
            {
              type: "ul",
              items: [
                "Keep your backup password and your 12-word recovery phrase safe. Neither can be recovered by us.",
                "Restoring a backup without sync replaces the current journal, so back it up first. With sync on, a restored backup is merged instead.",
                "Cloud sync is not instantaneous and works only between devices that use the same provider (iCloud on iOS, Google Drive on Android).",
                "PDF and CSV exports are not encrypted. You decide where to save or share them.",
              ],
            },
          ],
        },
        {
          id: "third-party",
          heading: "5. Third-party services",
          blocks: [
            {
              type: "p",
              html: "Optional sync uses your own iCloud or Google Drive account, optional health prefill reads from Apple Health or Health Connect, and the watch apps use Apple's and Google's watch connectivity services. Those services are provided by Apple or Google under their own terms. Their availability can depend on your device, operating system, account, and region.",
            },
          ],
        },
        {
          id: "acceptable-use",
          heading: "6. Acceptable use",
          blocks: [
            {
              type: "p",
              html: "You agree not to reverse engineer, copy, resell, or redistribute the App except where the law expressly allows it, interfere with its operation, or use it in violation of applicable law, store policies, or another person's rights.",
            },
          ],
        },
        {
          id: "ip",
          heading: "7. Intellectual property",
          blocks: [
            {
              type: "p",
              html: "The App, including its design, branding, and code, is owned by its developer and protected by applicable intellectual property laws. The bundled exercise catalog is based on the public-domain free-exercise-db dataset; its exercise names and instructions keep their original English wording. These Terms do not grant you any rights to the MesoArc name or logo.",
            },
          ],
        },
        {
          id: "warranties",
          heading: "8. Disclaimer of warranties",
          blocks: [
            {
              type: "p",
              html: 'To the maximum extent permitted by law, the App is provided "as is" and "as available", without warranties of any kind. We do not warrant that the App will be uninterrupted or error-free, that reminders will always be delivered (delivery depends on your device settings and operating system), or that sync or watch transfers will always complete.',
            },
          ],
        },
        {
          id: "liability",
          heading: "9. Limitation of liability",
          blocks: [
            {
              type: "p",
              html: "To the maximum extent permitted by law, we are not liable for indirect, incidental, special, or consequential damages, or for any injury, health outcome, or loss of data arising from your use of the App. Nothing in these Terms limits liability that cannot be limited under applicable law.",
            },
          ],
        },
        {
          id: "changes",
          heading: "10. Changes to the App and these Terms",
          blocks: [
            {
              type: "p",
              html: "We may change or discontinue features. We may update these Terms; the current version will always be on this page with its date. Where required by law, we will give additional notice before changes take effect.",
            },
          ],
        },
        {
          id: "consumer-rights",
          heading: "11. Your consumer rights",
          blocks: [
            {
              type: "p",
              html: "Nothing in these Terms removes consumer rights or remedies that cannot legally be waived in your country of residence.",
            },
          ],
        },
        {
          id: "contact",
          heading: "12. Contact",
          blocks: [
            {
              type: "p",
              html: 'Questions about these Terms? Email <a href="mailto:hello@metehanariman.com">hello@metehanariman.com</a> or visit the <a href="/support.html">Support page</a>.',
            },
          ],
        },
      ],
    },
    support: {
      metaTitle: "Support — MesoArc",
      metaDescription:
        "MesoArc support: answers about training blocks, weekly check-ins, Apple Health, cloud sync, backups, watch apps, and how to contact us.",
      eyebrow: "Help Center",
      title: "Support",
      responseNote: "We usually reply within 1–2 business days.",
      introHtml:
        "Need a hand with <strong>MesoArc</strong>? Email is the quickest way to reach us. Please include your app version, your device and OS version, and the steps that led to the problem.",
      emailButton: "Email support",
      emailSubject: "MesoArc support",
      emailNotice:
        "Please don't send progress photos, measurements, passwords, your recovery phrase, or backup files unless you deliberately choose to share them.",
      faqTitle: "Common questions",
      faqs: [
        {
          question: "How do I start a training block?",
          answerHtml:
            "Open <strong>Programs → New program</strong>, pick a schedule, and customize the workouts. You can also start from scratch or paste a workout plan as text. Only one program can be active at a time, and starting measurements are optional.",
        },
        {
          question: "How do weekly check-ins work?",
          answerHtml:
            "Mark completed workouts on <strong>Overview</strong> and record a weekly check-in. Weight, body measurements, energy, recovery, and notes are all optional. You can edit earlier weeks from your program history.",
        },
        {
          question: "How do I connect Apple Health or Health Connect?",
          answerHtml:
            "Open <strong>Settings</strong> and turn on Apple Health (iOS) or Health Connect (Android). The connection is strictly read-only: MesoArc prefills weekly check-ins with body weight, body fat, and (on iOS) waist, and can optionally import past body-weight history for your chart without writing back or leaving your device.",
        },
        {
          question: "How do I move to a new device?",
          answerHtml:
            "For another device on the same platform, enable cloud sync in <strong>Settings</strong> with the same iCloud account on iOS or Google account on Android, then enable it on the new device during setup and enter your recovery phrase. Keep MesoArc open until sync finishes on both devices. iCloud and Google Drive don't sync with each other, so for a move between iPhone and Android, create an encrypted backup in Settings, save it somewhere you control, and restore it on the new device. PDF and CSV exports are reports, not restorable backups.",
        },
        {
          question: "I lost my recovery phrase or backup password",
          answerHtml:
            "Neither can be recovered; we never receive them. Devices that are already syncing keep their key and continue to sync, but a new device can't join without the phrase. To start over, turn sync off, remove MesoArc's data in iCloud settings or in Google Drive's hidden app data, then turn sync on again on a device that has your journal and save the recovery phrase it shows. A backup without its password can't be restored, so keep the password somewhere separate.",
        },
        {
          question: "Photos won't load, or the camera is blocked",
          answerHtml:
            "If access was denied, allow camera or photo access for MesoArc in your device settings and try again. Deleting a photo in MesoArc removes its app copy, not the original in your photo library.",
        },
        {
          question: "My reminders aren't showing up",
          answerHtml:
            "The weekly reminder is a local notification. Make sure notifications are allowed for MesoArc and that Focus or Do Not Disturb isn't silencing them. Delivery depends on your device settings.",
        },
        {
          question: 'The watch shows nothing, or a completion says "pending"',
          answerHtml:
            'Open MesoArc on the phone with an active block; the current week is then sent to the watch. While app lock is on, the watch intentionally shows no program content. "Pending" means the watch saved your completion but the phone hasn\'t confirmed it yet; open the phone app to finish delivery.',
        },
        {
          question: "Is there a paid version?",
          answerHtml:
            "Not yet. The current version has no in-app purchases. An optional MesoArc Pro is planned; its details will be shown in the app before anything can be bought.",
        },
      ],
      contactTitle: "Direct contact",
      contactBody: "Metehan Arıman · hello@metehanariman.com",
    },
  },
};
