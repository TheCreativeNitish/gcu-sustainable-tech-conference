
import { ConferenceTrack, ImportantDate } from './types';

export const COLORS = {
  primary: '#4A0E0E',
  primaryLight: '#5D1212',
  accent: '#F58220',
  accentHover: '#E07210',
};

export const IMAGES = {
  logo: "https://ik.imagekit.io/dvl5mhvik/Garden%20City%20Logo.png",
  hero: "https://ik.imagekit.io/dvl5mhvik/gcu%20(1).webp",
  speaker: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGxE-N-L4izI1xBJaDYcJ_IYIPPfoxYzIDQaVVI44fz5kl8cynGP_WdzB8fO2_DwB0Wih2zlpvil1c1GTwjnJepawe75SbBE0_xbfzLKh5lVYLKXJc0-2_MUttqMmCrdjL624faKFJPDagnPoGJIFphyi_EGgUv6ViIvtRqtsKI5sAknrTqQOyS4VpBrSihPkqhtprINtiQbqGyVHwEGjEtMhggvmG7FpkC30bIf3c6QrDftkRJ8V6jeNYJT1ntrpN1xLqDLBaAA0R",
  map: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcMsxE-gFlMEONm2_g6RyO2-__2qJQVN43SMiO8u0TIC9M5b1hs_eufv9n1_J3bxhG3rXEddUQ9nUMgw0ksXBDBnf-W7BW6Qirc8X6hngzAMJY_zMe86O_wL48DRvdBTC9w1XMXFL1vYh_I2ms_XyEayyEyu806saDmHTJRPqKUV0XaG5zAJQArgjorlJ3gtGfzmZYdjwNrPQTRMes-9YFYqe19rgC1rslSmSA0jM3MVbdHzds9-G9j3nMlovAvFpO19mROcmOpuEc",
  chatbotIcon: "/images/chatbot-icon.jpg"
};

export const TRACKS: ConferenceTrack[] = [
  {
    id: 'green-energy',
    title: 'Green Energy Systems',
    description: 'Innovations in renewable energy sources, smart grid integration, and energy storage solutions for a cleaner future.',
    icon: 'bolt',
    tags: ['SOLAR', 'WIND']
  },
  {
    id: 'ai-sustainability',
    title: 'AI for Sustainability',
    description: 'Leveraging Artificial Intelligence and Machine Learning for environmental monitoring, protection, and resource optimization.',
    icon: 'smart_toy',
    tags: ['ML', 'DATA']
  },
  {
    id: 'eco-materials',
    title: 'Eco-Friendly Materials',
    description: 'Development of biodegradable materials, circular economy models, and advanced recycling processes.',
    icon: 'recycling',
    tags: ['BIO', 'WASTE']
  }
];

export const IMPORTANT_DATES: ImportantDate[] = [
  {
    id: 'd1',
    date: '31st January, 2026',
    title: 'Last Date for Full Paper Submission',
    description: 'Final deadline for submitting your complete research papers for peer review.',
    icon: 'description',
    isActive: true
  },
  {
    id: 'd2',
    date: '20th February, 2026',
    title: 'Notification of Acceptance',
    description: 'Authors will receive official confirmation regarding the selection of their papers.',
    icon: 'verified'
  },
  {
    id: 'd3',
    date: '1st March, 2026',
    title: 'Last Date for Registration',
    description: 'Final date to register for the conference and secure your participation.',
    icon: 'person_add'
  },
  {
    id: 'd4',
    date: '15th March, 2026',
    title: 'Camera Ready Paper Submission',
    description: 'Submission of the final corrected versions of accepted papers for publication.',
    icon: 'history_edu'
  },
  {
    id: 'd5',
    date: '9th - 10th April, 2026',
    title: 'Conference Date',
    description: 'The main event featuring keynote sessions, presentations, and networking.',
    icon: 'event_seat'
  }
];

// Targeted to April 9th, 2026 at 9:00 AM Indian Standard Time (GMT+5:30)
export const CONFERENCE_START_DATE = '2026-04-09T09:00:00+05:30';

export const COMMITTEE = [
  {
    title: 'Chief Patron',
    members: [
      {
        name: 'Dr. Joseph VG',
        designation: 'Chancellor',
        institution: 'Garden City University',
        image: 'https://icaisbi.gcu.edu.in/wp-content/uploads/2025/04/Dr.-Joseph-V-G-1.jpg'
      }
    ]
  },
  {
    title: 'Patron',
    members: [
      {
        name: 'Dr. Mark VG',
        designation: 'Pro-Chancellor',
        institution: 'Garden City University'
      }
    ]
  },
  {
    title: 'Conference Chair',
    members: [
      {
        name: 'Dr. Priya Sharma',
        designation: 'Vice Chancellor',
        institution: 'Garden City University'
      }
    ]
  },
  {
    title: 'Program Chair',
    members: [
      {
        name: 'Dr. Rajesh Kumar',
        designation: 'Dean, School of Computer Science',
        institution: 'Garden City University'
      },
      {
        name: 'Dr. Meera Nair',
        designation: 'Professor',
        institution: 'IIT Bangalore'
      }
    ]
  },
  {
    title: 'Organizing Committee',
    members: [
      {
        name: 'Dr. Suresh Babu',
        designation: 'HoD, Computer Science',
        institution: 'Garden City University'
      },
      {
        name: 'Dr. Anita Desai',
        designation: 'Associate Professor',
        institution: 'Garden City University'
      },
      {
        name: 'Dr. Vikram Singh',
        designation: 'Assistant Professor',
        institution: 'Garden City University'
      },
      {
        name: 'Ms. Kavitha R',
        designation: 'Assistant Professor',
        institution: 'Garden City University'
      }
    ]
  },
  {
    title: 'Technical Committee',
    members: [
      {
        name: 'Dr. James Wilson',
        designation: 'Professor',
        institution: 'MIT, USA'
      },
      {
        name: 'Dr. Chen Wei',
        designation: 'Associate Professor',
        institution: 'Tsinghua University, China'
      },
      {
        name: 'Dr. Sarah Johnson',
        designation: 'Senior Researcher',
        institution: 'Google Research'
      },
      {
        name: 'Dr. Mohammed Ali',
        designation: 'Professor',
        institution: 'King Saud University, Saudi Arabia'
      },
      {
        name: 'Dr. Akiko Tanaka',
        designation: 'Professor',
        institution: 'University of Tokyo, Japan'
      },
      {
        name: 'Dr. Hans Mueller',
        designation: 'Professor',
        institution: 'TU Munich, Germany'
      }
    ]
  }
];

export const ABOUT_CONFERENCE = {
  title: 'ICISSCT 2026',
  subtitle: 'International Conference on Intelligent Systems, Secure Computing & Emerging Technologies',
  description: 'The International Conference on Intelligent Systems, Secure Computing & Emerging Technologies (ICISSCT 2026) is organized by the Department of Computer Science and Engineering, Garden City University, Bengaluru. This premier gathering aims to bring together leading researchers, academics, and industry experts to share their latest findings and innovations in the rapidly evolving fields of intelligent systems and secure computing. The conference provides a platform for interdisciplinary dialogue, fostering collaborations that address global technological challenges and shape the future of sustainable computing.',
  objectives: [
    'To provide a platform for researchers to showcase cutting-edge innovations in AI and cybersecurity.',
    'To foster collaboration between academic experts and industry professionals.',
    'To discuss the impact of emerging technologies on global sustainability.',
    'To encourage interdisciplinary research in intelligent systems and secure computing.',
    'To provide networking opportunities for doctoral students and early-career researchers.'
  ],
  focusAreas: [
    'Artificial Intelligence & Machine Learning',
    'Deep Learning & Neural Networks',
    'Natural Language Processing (NLP)',
    'Computer Vision & Pattern Recognition',
    'Cybersecurity & Network Security',
    'Cryptography & Blockchain Technology',
    'Big Data Analytics & Data Science',
    'Cloud, Edge & Fog Computing',
    'Internet of Things (IoT) & Smart Systems',
    'Software Engineering & DevOps',
    'Human-Computer Interaction (HCI)',
    'Ethical AI & Sustainable Computing'
  ],
  stats: [
    { label: 'Attendees', value: '500+', icon: 'groups' },
    { label: 'Countries', value: '20+', icon: 'public' },
    { label: 'Research Papers', value: '150+', icon: 'description' },
    { label: 'Technical Tracks', value: '6', icon: 'schema' }
  ]
};

export const ABOUT_UNIVERSITY = {
  title: 'Garden City University',
  description: 'Garden City University is a premier institution of higher learning located in Bengaluru, India. Established with a vision to provide world-class education and foster a culture of research and innovation, the university has consistently been at the forefront of academic excellence. With a lush green campus, state-of-the-art infrastructure, and a diverse community of students and faculty from over 80 countries, GCU offers a vibrant environment for holistic development. Our commitment to sustainable practices and technological advancement makes it the ideal host for ICISSCT 2026.'
};

export const SPEAKERS = {
  keynote: [
    {
      name: 'Dr. Sarah Chen',
      designation: 'Professor & Director, AI Lab',
      institution: 'Stanford University, USA',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGxE-N-L4izI1xBJaDYcJ_IYIPPfoxYzIDQaVVI44fz5kl8cynGP_WdzB8fO2_DwB0Wih2zlpvil1c1GTwjnJepawe75SbBE0_xbfzLKh5lVYLKXJc0-2_MUttqMmCrdjL624faKFJPDagnPoGJIFphyi_EGgUv6ViIvtRqtsKI5sAknrTqQOyS4VpBrSihPkqhtprINtiQbqGyVHwEGjEtMhggvmG7FpkC30bIf3c6QrDftkRJ8V6jeNYJT1ntrpN1xLqDLBaAA0R',
      bio: 'Expert in sustainable AI and neural network optimization with over 20 years of research experience.'
    },
    {
      name: 'Dr. Michael Roberts',
      designation: 'Chief Scientist, GreenTech Solutions',
      institution: 'London, UK',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcMsxE-gFlMEONm2_g6RyO2-__2qJQVN43SMiO8u0TIC9M5b1hs_eufv9n1_J3bxhG3rXEddUQ9nUMgw0ksXBDBnf-W7BW6Qirc8X6hngzAMJY_zMe86O_wL48DRvdBTC9w1XMXFL1vYh_I2ms_XyEayyEyu806saDmHTJRPqKUV0XaG5zAJQArgjorlJ3gtGfzmZYdjwNrPQTRMes-9YFYqe19rgC1rslSmSA0jM3MVbdHzds9-G9j3nMlovAvFpO19mROcmOpuEc',
      bio: 'Leading researcher in smart grid technology and renewable energy integration.'
    }
  ],
  invited: [
    {
      name: 'Dr. Elena Petrova',
      designation: 'Associate Professor',
      institution: 'Technical University of Munich, Germany'
    },
    {
      name: 'Dr. Arjun Mehta',
      designation: 'Senior Scientist',
      institution: 'Indian Institute of Science (IISc)'
    },
    {
      name: 'Dr. Emily Watson',
      designation: 'Research Lead',
      institution: 'IBM Research, USA'
    }
  ]
};

export const SCHEDULE = [
  {
    day: 'Day 1: April 9, 2026',
    events: [
      { time: '09:00 AM - 10:30 AM', title: 'Inauguration Ceremony', description: 'Grand opening ceremony with Chief Guest and Patrons.' },
      { time: '10:30 AM - 11:00 AM', title: 'Coffee Break & Networking', description: 'Interact with fellow researchers over coffee.' },
      { time: '11:00 AM - 12:30 PM', title: 'Keynote Session 1', description: 'Dr. Sarah Chen on "Sustainable AI for Global Challenges".' },
      { time: '12:30 PM - 01:30 PM', title: 'Lunch Break', description: 'Multi-cuisine lunch buffet at GCU Dining Hall.' },
      { time: '01:30 PM - 04:30 PM', title: 'Technical Tracks (A1, B1, C1)', description: 'Parallel sessions for Green Energy, AI, and Eco-Materials.' }
    ]
  },
  {
    day: 'Day 2: April 10, 2026',
    events: [
      { time: '09:30 AM - 11:00 AM', title: 'Keynote Session 2', description: 'Dr. Michael Roberts on "Smart Grids and Future of Energy".' },
      { time: '11:00 AM - 11:30 AM', title: 'Coffee Break', description: 'Short break for networking.' },
      { time: '11:30 AM - 01:00 PM', title: 'Invited Expert Talks', description: 'Talks by industry leaders on emerging technologies.' },
      { time: '01:00 PM - 02:00 PM', title: 'Lunch Break', description: 'Networking lunch.' },
      { time: '02:00 PM - 04:00 PM', title: 'Poster Presentations', description: 'Showcasing doctoral research and early-career findings.' },
      { time: '04:00 PM - 05:00 PM', title: 'Valedictory Ceremony', description: 'Closing ceremony and Best Paper Awards.' }
    ]
  }
];

export const REGISTRATION_FEES = [
  { category: 'UG / PG Students', local: '₹3000', foreign: '$100' },
  { category: 'Research Scholars', local: '₹4000', foreign: '$150' },
  { category: 'Academicians', local: '₹5500', foreign: '$250' },
  { category: 'Industry Professionals', local: '₹7000', foreign: '$350' }
];

export const SUBMISSION_GUIDELINES = {
  steps: [
    'Prepare your full paper following the ICISSCT template.',
    'Ensure the paper adheres to the minimum 6-page requirement.',
    'Submit the PDF through the CMT submission portal.',
    'Wait for peer-review feedback from our technical committee.',
    'Upon acceptance, submit the camera-ready version and registration fee.'
  ],
  policies: [
    'Plagiarism must be less than 15% (Turnitin/iThenticate).',
    'All submissions must be original and not published elsewhere.',
    'Double-blind review process for all manuscripts.'
  ]
};

export const VENUE_INFO = {
  name: 'Garden City University',
  address: '16th KM, Old Madras Road, Bengaluru - 560049',
  mapUrl: 'https://maps.app.goo.gl/uZTct1CB7gANPRxQA',
  travel: [
    'International: Kempegowda International Airport (BLR) - 35km.',
    'National: KSR Bengaluru (Majestic) Railway Station - 18km.',
    'Local: Easy access via Metro and BMTC buses.'
  ]
};
