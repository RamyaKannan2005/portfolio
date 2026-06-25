// Single source of truth — every fact here comes from Ramya K's resume.
export const profile = {
  name: 'Ramya K',
  role: 'AI & Machine Learning Engineer',
  headline: 'Building intelligent systems at the intersection of ML, IoT and the web.',
  intro:
    "B.Tech graduate in Artificial Intelligence and Machine Learning with hands-on experience across the stack — from training models in PyTorch and Scikit-learn to shipping responsive web interfaces. I like turning research-grade ideas into things that actually run.",
  location: 'Cuddalore, Tamil Nadu, India',
  email: 'kramya1008@gmail.com',
  phone: '+91 8270034487',
  github: 'https://github.com/RamyaKannan2005',
  linkedin: 'https://linkedin.com/in/ramya-kannan-a62051314',
  resumeFile: '/Ramya_K_Resume.pdf',
}

export const about = {
  paragraphs: [
    "I'm a B.Tech graduate in Artificial Intelligence and Machine Learning from IFET College of Engineering, graduating with a CGPA of 8.40. My academic and project work spans machine learning, deep learning, and natural language processing, alongside solid software engineering fundamentals in Python, Java, DBMS and OOPs.",
    "Across my projects — an IoT-based water quality monitor, a BERT sentiment classifier, and a DDoS detection pipeline — I've worked the full lifecycle: data preprocessing, feature selection, model training and evaluation, and wrapping models behind usable interfaces with Flask.",
    "I'm currently seeking an entry-level Software Developer role where I can apply my technical foundation in ML and web development, keep learning fast, and contribute to real, shipped software.",
  ],
  highlights: [
    { label: 'CGPA', value: '8.40' },
    { label: 'Core Projects', value: '3' },
    { label: 'Certifications', value: '5' },
  ],
}

export const skills = [
  {
    category: 'Programming Languages',
    items: [
      { name: 'Python', level: 90 },
      { name: 'Java', level: 75 },
    ],
  },
  {
    category: 'Machine Learning',
    items: [
      { name: 'Scikit-learn', level: 85 },
      { name: 'TensorFlow', level: 75 },
      { name: 'Deep Learning', level: 75 },
      { name: 'Natural Language Processing', level: 70 },
    ],
  },
  {
    category: 'Frameworks & Libraries',
    items: [
      { name: 'NumPy', level: 85 },
      { name: 'Pandas', level: 85 },
      { name: 'Matplotlib / Seaborn', level: 80 },
      { name: 'Flask', level: 75 },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'HTML5 / CSS3', level: 85 },
      { name: 'JavaScript', level: 75 },
      { name: 'React JS', level: 75 },
    ],
  },
  {
    category: 'Backend & APIs',
    items: [
      { name: 'REST APIs', level: 75 },
      { name: 'Flask', level: 75 },
    ],
  },
  {
    category: 'Databases & Tools',
    items: [
      { name: 'MySQL', level: 75 },
      { name: 'Git / GitHub', level: 85 },
      { name: 'SQLite', level: 75 },
    ],
  },
  {
    category: 'Core Concepts',
    items: [
      { name: 'DBMS', level: 80 },
      { name: 'OOPs', level: 80 },
    ],
  },
  {
    category: 'Soft Skills',
    items: [
      { name: 'Quick Learner', level: 95 },
      { name: 'Adaptability', level: 90 },
      { name: 'Teamwork', level: 90 },
      { name: 'Problem-Solving', level: 90 },
      { name: 'Time Management', level: 85 },
    ],
  },
]

export const experience = [
  {
    role: 'Web Development & Digital Marketing Intern',
    org: 'Layercodes Technologies',
    period: 'Jan 2025',
    points: [
      'Developed responsive web pages using HTML, CSS, and JavaScript.',
      'Utilized SEO and analytics tools for digital marketing optimization.',
    ],
  },
]

export const projects = [
  {
    title: 'HydraBloom: Water Quality Monitoring & Disease Risk Prediction',
    description:
      'An IoT-based water quality monitoring system that pairs ESP32 sensor hardware with machine learning to flag contamination, predict disease risk, and suggest preventive measures.',
    stack: ['Python', 'Flask', 'ESP32', 'SQLite', 'Machine Learning'],
    features: [
      'IoT-based water quality monitoring using ESP32 and sensors',
      'ML models for contamination detection',
      'Disease risk prediction with preventive recommendations',
    ],
    github: 'https://github.com/RamyaKannan2005',
    demo: null,
    tag: 'IoT + ML',
  },
  {
    title: 'Amazon Product Review Sentiment Analysis using BERT',
    description:
      'A BERT-based sentiment classification model fine-tuned on Amazon product reviews, covering the full NLP pipeline from text preprocessing to model evaluation.',
    stack: ['Python', 'BERT', 'PyTorch', 'Hugging Face Transformers'],
    features: [
      'BERT-based sentiment classification model',
      'Text preprocessing and tokenization pipeline',
      'Model fine-tuning on real review data',
    ],
    github: 'https://github.com/RamyaKannan2005',
    demo: null,
    tag: 'NLP',
  },
  {
    title: 'Prediction of DDoS Attacks using Machine Learning',
    description:
      'A Random Forest classifier that detects DDoS attacks from network traffic data, with a full preprocessing and feature-selection pipeline.',
    stack: ['Python', 'Random Forest', 'Scikit-learn'],
    features: [
      'Random Forest model for DDoS attack detection',
      'Data preprocessing and feature selection',
      'Network traffic attack classification',
    ],
    github: 'https://github.com/RamyaKannan2005',
    demo: null,
    tag: 'Security + ML',
  },
]

export const education = [
  {
    school: 'IFET College of Engineering, Villupuram, Tamil Nadu',
    degree: 'B.Tech — Artificial Intelligence and Machine Learning',
    period: '2022 – 2026',
    detail: 'CGPA: 8.40',
  },
  {
    school: "St. Anne's Girls Hr. Sec. School, Cuddalore",
    degree: 'HSC',
    period: '2021 – 2022',
    detail: '78.3%',
  },
  {
    school: "St. Anne's Girls Hr. Sec. School, Cuddalore",
    degree: 'SSLC',
    period: '2019 – 2020',
    detail: '90.2%',
  },
]

export const certifications = [
  { name: 'CCNA v7: Introduction to Networks', org: 'Cisco' },
  { name: 'Front-End Development: HTML', org: 'Great Learning Academy' },
  { name: 'Cryptography and Network Security', org: 'NPTEL' },
  { name: 'Hands-On Python Machine Learning with Real-World Projects', org: 'Udemy' },
  { name: 'Python 3.x Programming Course', org: 'SkillRack' },
]

export const achievements = [
  { title: '3rd Prize — Code Debugging', org: 'IFET College of Engineering' },
  {
    title: 'ISRO Model Explanation Volunteer',
    org: 'Explained models to visitors, promoting public interest in space science',
  },
]
