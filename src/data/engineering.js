/** Engineering content is separate so the architecture section can evolve independently. */
export const engineering = {
  eyebrow: 'Under the hood',
  heading: ['From photo to result.', 'One local pipeline.'],
  introduction:
    'A photo passes through quality checks and on device inference before it becomes a local record.',
  pipeline: [
    {
      id: 'capture',
      title: 'Capture',
      summary: 'Camera or gallery',
      icon: 'camera',
      detail:
        'Take a photo with the guided camera or choose one from your gallery. The symptom check and body zone add context to your record.',
      technology: 'Vision Camera',
    },
    {
      id: 'check',
      title: 'Check',
      summary: 'Photo quality',
      icon: 'shield',
      detail:
        'The gatekeeper checks skin presence, blur, and framing. Unsuitable photos prompt a retake before the screening model runs.',
      technology: 'Quality gatekeeper',
    },
    {
      id: 'screen',
      title: 'Screen',
      summary: 'On device inference',
      icon: 'cpu',
      detail:
        'TensorFlow Lite runs the MobileNetV3 screening model directly on your phone. A scan does not require an internet connection or a photo upload.',
      technology: 'TensorFlow Lite · MobileNetV3',
    },
    {
      id: 'review',
      title: 'Review',
      summary: 'Risk and next steps',
      icon: 'chart',
      detail:
        'A result check leads to a screening risk level, category breakdown, and suggested next steps. The result is an awareness signal, not a diagnosis.',
      technology: 'Screening result',
    },
    {
      id: 'keep',
      title: 'Keep',
      summary: 'Local records',
      icon: 'database',
      detail:
        'Photos stay in app private storage. SQLite keeps scan history and notes on the device so you can return to your records and compare changes.',
      technology: 'SQLite · App private storage',
    },
  ],
  stack: [
    {
      name: 'The app',
      description: 'Interface and photo capture',
      technologies: ['React Native', 'Expo', 'TypeScript', 'Vision Camera'],
    },
    {
      name: 'The screening engine',
      description: 'Inference on your device',
      technologies: ['TensorFlow Lite', 'MobileNetV3'],
    },
    { name: 'Your records', description: 'Storage on your phone', technologies: ['SQLite'] },
    {
      name: 'Optional sign in',
      description: 'An online service, separate from scans',
      technologies: ['Clerk'],
    },
  ],
};
