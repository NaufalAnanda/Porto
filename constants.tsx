
import React from 'react';
import { 
  Code2, 
  Database, 
  Layout, 
  Cpu, 
  Globe, 
  Terminal, 
  Shield, 
  Github, 
  Linkedin, 
  Twitter, 
  Mail,
  Zap,
  Layers,
  Search,
  Award,
  Smartphone,
  Map
} from 'lucide-react';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export const PROFILE = {
  name: 'Naufal Pramudya Ananda',
  role: 'Mobile & Web Developer',
  typingRoles: [
    'Mobile Developer',
    'Web Developer',
    'Google Student Ambassador',
    'Informatics Student'
  ],
  description: 'Fokus dalam membangun solusi digital yang inklusif dan efisien. Berpengalaman dalam pengembangan aplikasi mobile dan web yang berorientasi pada kebutuhan pengguna.',
  socials: {
    github: 'https://github.com/naufalananda',
    linkedin: '#',
    twitter: '#',
    email: 'naufalananda79@gmail.com'
  }
};

export const SKILLS = [
  { name: 'React/Next.js', icon: <Layout className="w-6 h-6" />, category: 'Frontend', color: 'text-blue-400' },
  { name: 'Node.js/Laravel', icon: <Terminal className="w-6 h-6" />, category: 'Backend', color: 'text-red-400' },
  { name: 'MySQL/NoSQL', icon: <Database className="w-6 h-6" />, category: 'Database', color: 'text-purple-400' },
  { name: 'System Design', icon: <Cpu className="w-6 h-6" />, category: 'Architecture', color: 'text-orange-400' },
];

export const STATS = [
  { label: 'Ambassador', value: 'GDSC', icon: <Award className="w-4 h-4" /> },
  { label: 'Projects', value: '12+', icon: <Layers className="w-4 h-4" /> },
  { label: 'Focus', value: 'Mobile/Web', icon: <Smartphone className="w-4 h-4" /> },
];

export const PROJECTS = [
  {
    id: 1,
    title: 'SELARA',
    description: 'Sistem Informasi Amal Rakyat. Platform digital untuk memfasilitasi kegiatan beramal secara transparan dan terorganisir bagi masyarakat.',
    tags: ['Web', 'Laravel', 'MySQL'],
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?q=80&w=800&auto=format&fit=crop',
    liveLink: '#',
    repoLink: '#',
    size: 'large'
  },
  {
    id: 2,
    title: 'Karir Terbuka',
    description: 'Platform pencarian kerja inklusif yang dirancang khusus untuk memudahkan penyandang disabilitas dalam menemukan peluang karir yang setara.',
    tags: ['React Native', 'Node.js', 'Inklusi'],
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=800&auto=format&fit=crop',
    liveLink: '#',
    repoLink: '#',
    size: 'medium'
  },
  {
    id: 3,
    title: 'WebGIS BPN',
    description: 'Sistem informasi geografis untuk simulasi pertanahan BPN dalam memvisualisasikan dan menganalisis data wilayah secara akurat.',
    tags: ['Leaflet', 'GeoJSON', 'WebGIS'],
    image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=800&auto=format&fit=crop',
    liveLink: '#',
    repoLink: '#',
    size: 'medium'
  }
];
