// All replaceable media and release details live here. Original assets stay untouched.
export const site = {
  name: 'Project Varna',
  title: 'Project Varna: offline skin lesion screening for Android',
  description:
    'Varna screens skin lesion photos on your Android phone and shows a risk level. Scanning works offline, with no photo uploads. Free forever.',
  headline: 'Skin screening that stays on your phone',
  introduction:
    'Screen a skin lesion photo and keep a record on your Android phone. Scans work offline, without photo uploads.',
  domain: '', // Set the final HTTPS origin before sharing social previews.
  source: { available: false, url: 'https://github.com/VedantKulkarni05/Project-Varna' },
  release: { available: false, url: '', version: '', size: '', minimumAndroid: 'Android 12+' },
  assets: {
    logo: '/assets/logo/Icon.png',
    appIcon: '/assets/logo/app-icon.png',
    social: '/assets/logo/Banner.png',
    capture: '/assets/appScreenshots/ScanSkinScreen.png',
    result: '/assets/appScreenshots/ScanResult.png',
    gatekeeper: '/assets/appScreenshots/GatekeeperRejection.png',
    dermatologists: '/assets/appScreenshots/FindDermatsNearMe.png',
    profile: '/assets/appScreenshots/ProfileScreen.png',
    video: '/assets/Video/ProjectVarnaRecording.mp4',
  },
};

export const navigation = [
  ['Features', '#features'],
  ['How it works', '#how-it-works'],
  ['App screens', '#screens'],
  ['Privacy', '#privacy'],
  ['FAQ', '#faq'],
];

export const benefits = [
  {
    title: 'Start with a better photo',
    text: 'Use the guided camera or your gallery. Photo quality checks and three short questions add useful context before screening.',
    icon: 'camera',
  },
  {
    title: 'Understand the screening signal',
    text: 'Review a risk level, a breakdown across eight lesion categories, and suggested next steps.',
    icon: 'result',
  },
  {
    title: 'Return to your records',
    text: 'Save scans and notes on your phone. Compare a baseline photo with a later scan, side by side.',
    icon: 'history',
  },
  {
    title: 'Find professional care',
    text: 'Find dermatologists through Google Maps, search by city or zip code, and prepare for your appointment.',
    icon: 'doctor',
  },
];

export const steps = [
  [
    'Describe',
    'Answer three short questions about the spot, its location, and any recent changes.',
  ],
  ['Capture', 'Use the guided camera, mark the body zone, or choose a photo from your gallery.'],
  ['Understand', 'See the screening risk level, result breakdown, and suggested next steps.'],
  ['Take action', 'Save the scan, compare it later, or find a dermatologist near you.'],
];

export const screens = [
  {
    id: 'capture',
    title: 'Guided capture',
    text: 'Camera framing, macro zoom, and body zone selection.',
    asset: 'capture',
  },
  {
    id: 'result',
    title: 'Risk awareness',
    text: 'A screening result with a breakdown and suggested next steps.',
    asset: 'result',
  },
  {
    id: 'gatekeeper',
    title: 'Quality checks',
    text: 'A clear prompt to retake unsuitable photos.',
    asset: 'gatekeeper',
  },
  {
    id: 'dermatologists',
    title: 'Find care',
    text: 'Open Google Maps to find care and prepare for your visit.',
    asset: 'dermatologists',
    availability: {
      current: 'Nearby care and city or zip code searches open Google Maps.',
      planned:
        'Direct in-app booking and provider API integrations shown in the screenshot are Stage II plans, not available in the current development build.',
    },
  },
  {
    id: 'profile',
    title: 'Your data controls',
    text: 'Profile, export, and local data management.',
    asset: 'profile',
  },
];

export const privacyPoints = [
  ['No scan uploads', 'Your lesion photos are processed on your phone.'],
  [
    'Stored on your device',
    'Photos stay in app private storage. Scan history and notes use a local database.',
  ],
  [
    'Yours to export or delete',
    'Export your records as JSON or permanently erase scans, photos, and notes.',
  ],
  [
    'An account is optional',
    'Guest mode supports offline scanning and history. Guest scans merge if you create an account later.',
  ],
];

export const tiers = [
  {
    name: 'Critical',
    text: 'Immediate specialist evaluation advised',
    categories: [['Melanoma', 'MEL']],
  },
  {
    name: 'High',
    text: 'Urgent dermatologist visit',
    categories: [
      ['Basal cell carcinoma', 'BCC'],
      ['Squamous cell carcinoma', 'SCC'],
    ],
  },
  {
    name: 'Moderate',
    text: 'Professional evaluation advised',
    categories: [['Actinic keratosis', 'AK']],
  },
  {
    name: 'Benign',
    text: 'Routine spot monitoring',
    categories: [
      ['Melanocytic nevi', 'NV'],
      ['Benign keratosis', 'BKL'],
      ['Dermatofibroma', 'DF'],
      ['Vascular lesions', 'VASC'],
    ],
  },
];

export const team = [
  {
    name: 'Vedant Kulkarni',
    github: 'https://github.com/VedantKulkarni05',
    linkedin: 'https://www.linkedin.com/in/vedantkulkarni5/',
  },
  { name: 'Aditi Gite', github: 'https://github.com/AditiS2005' },
  { name: 'Aniket Kothawade', github: 'https://github.com/Aniket-515' },
  { name: 'Yogeshwar Kumbhar', github: 'https://github.com/yogeshwar0303' },
];

export function releaseAvailable(config = site.release) {
  return Boolean(
    config.available && /^https:\/\//.test(config.url) && config.version && config.size,
  );
}
export function sourceAvailable(config = site.source) {
  return Boolean(config.available && /^https:\/\//.test(config.url));
}
export function getReleaseStatus(config = site.release) {
  return releaseAvailable(config) ? 'Android beta available' : 'In development';
}
export function getFaq(config = site) {
  return [
    [
      'Does Varna need internet?',
      'Scanning, history, and comparisons work offline. Signing in uses an online service. Guest mode works without an account.',
    ],
    [
      'Is this a diagnosis?',
      'No. Varna is a screening aid for risk awareness. It cannot confirm or rule out skin cancer. Only a dermatologist can diagnose a skin condition.',
    ],
    [
      'Where are my photos stored?',
      'On your phone, in app private storage. Scans are not uploaded to the cloud.',
    ],
    ['Is Varna free?', 'Yes. Varna is free and will always stay free.'],
    ['Which phones does it run on?', 'Android 12 and above.'],
    [
      'How do I install the APK?',
      releaseAvailable(config.release)
        ? 'Download the APK on your Android phone, allow installation from your browser or file manager when prompted, then open the file and tap Install.'
        : 'The beta APK is coming soon. Download details and installation instructions will appear here when the release is available.',
    ],
    [
      'Can I use it without an account?',
      'Yes. Guest mode lets you scan and keep history. If you create an account later, your guest scans merge into it. Records stay separate between accounts on the same device.',
    ],
    [
      'Can I delete my data?',
      'Yes. Export your records as JSON or permanently erase scans, photos, and notes from the profile screen.',
    ],
    [
      'What does Varna look for?',
      'It sorts a photo into eight categories: melanoma, basal cell carcinoma, squamous cell carcinoma, actinic keratosis, melanocytic nevi, benign keratosis, dermatofibroma, and vascular lesions.',
    ],
    [
      'Where can I find the source code?',
      sourceAvailable(config.source)
        ? 'The source code is available through the GitHub link on this page.'
        : 'The public source link is currently unavailable. It will appear on this page when access is available.',
    ],
  ];
}

export const legalDocuments = {
  privacy: {
    title: 'Privacy policy',
    sections: [
      [
        'Photos and screening',
        'Varna processes lesion photos on your Android phone using TensorFlow Lite. Photos and symptom records are stored in app private storage. Lesion images are not uploaded for screening.',
      ],
      [
        'Optional accounts',
        'Guest mode works without registration. If you create an account, Clerk handles authentication using your name and email address. Signing in requires an internet connection; your scans remain on your device.',
      ],
      [
        'Your records',
        'Scan history and notes are stored locally with SQLite. Export records as JSON or permanently erase scans, photos, and notes from the profile screen. Records stay separate between accounts on the same device.',
      ],
      [
        'This website',
        'This website uses Vercel Web Analytics to understand page visits and serves its fonts directly with the website. These website services are separate from the Android app’s local photo processing. External links and services have their own privacy policies.',
      ],
    ],
  },
  terms: {
    title: 'Terms of service',
    sections: [
      [
        'Project and beta status',
        'Project Varna is a final year Bachelor of Engineering capstone project at R. H. Sapat COE, Nashik. It is free and will always stay free. The beta APK is not yet available from this website.',
      ],
      [
        'Screening limitations',
        'Varna is a screening aid intended for risk awareness. It is not a substitute for professional medical diagnosis and cannot confirm or rule out skin cancer or any dermatological condition.',
      ],
      [
        'Professional evaluation',
        'Do not delay professional evaluation because of an app result. If you notice a new, changing, or worrying spot, consult a dermatologist. Product screenshots illustrate a development build and do not establish clinical accuracy.',
      ],
    ],
  },
};
