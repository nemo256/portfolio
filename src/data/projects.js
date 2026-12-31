import budget1 from '../assets/projects/budget-1.svg';
import budget2 from '../assets/projects/budget-2.svg';
import finance1 from '../assets/projects/finance-1.svg';
import finance2 from '../assets/projects/finance-2.svg';
import sos1 from '../assets/projects/sos-1.svg';
import sos2 from '../assets/projects/sos-2.svg';
import barbershop1 from '../assets/projects/barbershop-1.svg';
import barbershop2 from '../assets/projects/barbershop-2.svg';
import neon1 from '../assets/projects/neon-1.svg';

export const projects = [
  {
    id: 1,
    title: 'BUDGET TRACKER',
    category: 'MOBILE APP · 2026',
    description:
      'Personal finance and budget management mobile app built with React Native and Expo Router, featuring animated spending analytics, category budget limits with alerts, savings goals, transaction tracking, and card management.',
    tags: ['REACT NATIVE', 'EXPO', 'TYPESCRIPT', 'MOBILE UI'],
    demo: '',
    github: 'https://github.com/graven1101-ship-it/mobileappFINAALICE',
    images: [budget1, budget2],
  },
  {
    id: 2,
    title: 'FINANCIAL MANAGEMENT SYSTEM',
    category: 'WEB DASHBOARD · 2026',
    description:
      'Multi-module financial operations and accounting web portal covering General Ledger, Accounts Payable, Accounts Receivable, Disbursement, Collection, Budget, and Tax Management with interactive Recharts visualizations and authentication flows.',
    tags: ['REACT', 'TYPESCRIPT', 'VITE', 'TAILWIND CSS', 'RECHARTS'],
    demo: '',
    github: 'https://github.com/graven1101-ship-it/test',
    images: [finance1, finance2],
  },
  {
    id: 3,
    title: 'SOS EMERGENCY',
    category: 'MOBILE APP · 2025',
    description:
      'Emergency response mobile application built with React Native and Expo, featuring a 10-second haptic SOS countdown trigger, one-tap emergency hotline directory, emergency contacts, and real-time safety updates.',
    tags: ['REACT NATIVE', 'EXPO', 'JAVASCRIPT', 'MOBILE APP'],
    demo: '',
    github: 'https://github.com/graven1101-ship-it/sosemerhe',
    images: [sos1, sos2],
  },
  {
    id: 4,
    title: "BONG D' BARBERSHOP",
    category: 'SCHOOL PROJECT · TEAM LEADER PROGRAMMER · 2025',
    description:
      "Appointment management system developed to streamline day-to-day bookings, customer scheduling, and queue operations for Bong D' Barbershop. Led the development team as Team Leader Programmer.",
    tags: ['APPOINTMENT SYSTEM', 'POSTGRESQL', 'JAVASCRIPT', 'TEAM LEAD'],
    demo: '',
    github: '',
    note: 'Contract available for verification upon request',
    images: [barbershop1, barbershop2],
  },
  {
    id: 5,
    title: 'NEON POSTGRESQL TESTER',
    category: 'DATABASE UTILITY · 2025',
    description:
      'Diagnostic web utility built with Node.js, Express, and pg to verify Neon cloud PostgreSQL connections, inspect server version and timestamps, and list active public schema tables.',
    tags: ['POSTGRESQL', 'NODE.JS', 'EXPRESS', 'NEON DB'],
    demo: '',
    github: 'https://github.com/graven1101-ship-it/testcon',
    images: [neon1],
  },
];
