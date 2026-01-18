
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
  map: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcMsxE-gFlMEONm2_g6RyO2-__2qJQVN43SMiO8u0TIC9M5b1hs_eufv9n1_J3bxhG3rXEddUQ9nUMgw0ksXBDBnf-W7BW6Qirc8X6hngzAMJY_zMe86O_wL48DRvdBTC9w1XMXFL1vYh_I2ms_XyEayyEyu806saDmHTJRPqKUV0XaG5zAJQArgjorlJ3gtGfzmZYdjwNrPQTRMes-9YFYqe19rgC1rslSmSA0jM3MVbdHzds9-G9j3nMlovAvFpO19mROcmOpuEc"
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
