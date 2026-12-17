export const NAV_LINKS = [
  { label: 'Home', targetId: 'home' },
  { label: 'Features', targetId: 'features' },
  { label: 'How It Works', targetId: 'how-it-works' },
  { label: 'About', targetId: 'about' },
];

export const FEATURES_LIST = [
  {
    id: 'ai-detection',
    title: 'AI-Powered Detection',
    description:
      'Designed to pair URL feature engineering with supervised machine learning models to classify legitimate and phishing links.',
    iconName: 'cpu',
    badge: 'ML Architecture',
  },
  {
    id: 'url-analysis',
    title: 'URL Analysis',
    description:
      'Parses protocol, domain structure, subdomain depth, special characters, and URL length without opening external pages.',
    iconName: 'search',
    badge: 'Lexical Inspection',
  },
  {
    id: 'threat-identification',
    title: 'Phishing Threat Identification',
    description:
      'Highlights deceptive patterns commonly used in credential harvesting, brand impersonation, and social engineering links.',
    iconName: 'shieldAlert',
    badge: 'Pattern Screening',
  },
  {
    id: 'suspicious-url',
    title: 'Suspicious URL Detection',
    description:
      'Flags structural anomalies such as raw IP-based hosts, excessive hyphens, @ redirection tricks, and punycode spoofing.',
    iconName: 'link',
    badge: 'Anomaly Flags',
  },
  {
    id: 'easy-interface',
    title: 'Easy-to-Use Interface',
    description:
      'Clean single-input scanner with clear visual verdicts, confidence meters, and readable breakdowns for everyday users.',
    iconName: 'layout',
    badge: 'User Experience',
  },
  {
    id: 'security-awareness',
    title: 'Online Security Awareness',
    description:
      'Explains why a URL looks safe or suspicious so users learn to recognize phishing indicators before clicking.',
    iconName: 'book',
    badge: 'User Education',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Enter Website URL',
    description:
      'Paste any website link into the scanner. Client-side validation checks URL formatting and ensures a valid web address.',
    iconName: 'globe',
    statusTag: 'Input Validation',
  },
  {
    step: '02',
    title: 'Extract URL Features',
    description:
      'The URL is decomposed into structural and lexical signals—such as HTTPS usage, domain length, subdomains, and special tokens.',
    iconName: 'sliders',
    statusTag: 'Feature Engineering',
  },
  {
    step: '03',
    title: 'Analyse Using Machine Learning',
    description:
      'In the full system, extracted features are evaluated by a trained ML classifier. Currently running local demo heuristic logic.',
    iconName: 'brain',
    statusTag: 'Demo Simulation Active',
  },
  {
    step: '04',
    title: 'Display Detection Result',
    description:
      'Presents a clear legitimate or potential phishing demo verdict with sample confidence scores and key URL characteristics.',
    iconName: 'checkSquare',
    statusTag: 'Visual Report',
  },
];

export const DEMO_STATISTICS = [
  {
    id: 'sample-features',
    value: '10+',
    label: 'URL Features Inspected',
    subtext: 'Sample lexical & structural checks active in this prototype',
    tag: 'Demo Metric',
  },
  {
    id: 'sample-classes',
    value: '2 Classes',
    label: 'Detection Categories',
    subtext: 'Legitimate vs. Potential Phishing classification output format',
    tag: 'Sample Output',
  },
  {
    id: 'sample-datasets',
    value: 'Per-User',
    label: 'Isolated Scan Datasets',
    subtext: 'Each authenticated user stores and views their own URL history',
    tag: 'Workspace Feature',
  },
  {
    id: 'planned-dataset',
    value: '50K+ URLs',
    label: 'Target Training Benchmark',
    subtext: 'Sample planned dataset scale for upcoming ML model integration',
    tag: 'Project Goal',
  },
];
