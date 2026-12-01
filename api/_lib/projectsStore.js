const PROJECTS_KEY = 'portfolio:projects';

export const DEFAULT_PROJECTS = [
  {
    id: 'safemind-ai',
    title: 'SafeMind AI – RAG-Based Mental Health Support Assistant',
    subtitle: 'Final Year Project (FYP)',
    period: '2026',
    category: 'GenAI',
    featured: true,
    description:
      'RAG-based GenAI mental-health assistant using Google Colab and Hugging Face, with a vetted knowledge base synthesized from WHO guidelines and public mental-health resources.',
    longDescription:
      'SafeMind AI addresses critical accessibility barriers in psychological first aid. It features multilingual conversational support, medical Q&A grounded strictly in the knowledge base, voice interaction (speech-to-text and text-to-speech), real-time emotion detection, and high-urgency crisis-risk classification with immediate escalation protocols.',
    researchDirection:
      'Safety-aware, multimodal AI for accessible mental-health support, crisis prevention, and therapist-support systems.',
    tags: [
      'Generative AI',
      'LLMs',
      'RAG',
      'NLP',
      'Speech AI',
      'Emotion Detection',
      'Google Colab',
      'Hugging Face',
    ],
    link: 'https://lnkd.in/dc6j_Csb',
    highlights: [
      'Multilingual conversational support & medical Q&A',
      'Grounded in verified WHO mental health literature',
      'Full voice interaction (speech input & output)',
      'Real-time emotion & crisis-risk detection',
    ],
  },
  {
    id: 'agribot',
    title: 'Agribot – AI-Based Multilingual Agricultural Assistant',
    subtitle: 'Research & Practical AI Initiative',
    period: 'Jun 2026 – Present',
    category: 'GenAI',
    featured: true,
    description:
      'Intelligent multilingual conversational agent answering complex agricultural queries across languages including Urdu, combining GenAI and Computer Vision for real-time crop-disease detection and precision farmer decision support.',
    longDescription:
      'Built to empower smallholder farmers who lack access to agronomists. Agribot interprets spoken or typed queries in local languages (including Urdu and Balti context) and processes crop leaf imagery to detect pathogens, outputting actionable remedies, fertilizer schedules, and yield forecasts.',
    researchDirection:
      'Multimodal neuro-symbolic reasoning and localized computer vision for high-impact agricultural diagnostics.',
    tags: [
      'Generative AI',
      'Multilingual NLP',
      'Computer Vision',
      'Decision Support',
      'Urdu NLP',
      'PyTorch',
    ],
    link: 'https://github.com/placeholder/agribot',
    highlights: [
      'Bilingual & multilingual queries including Urdu',
      'Computer vision for visual leaf disease detection',
      'Data-driven agronomic decision support',
      'Actionable treatment suggestions for smallholder farmers',
    ],
  },
  {
    id: 'crystal-mountain-lodge',
    title: 'Crystal Mountain Lodge, Skardu',
    subtitle: 'Online Hospitality Booking System with AI Agent',
    period: 'Sep 2026',
    category: 'Web',
    featured: false,
    description:
      'Modern online hospitality booking system powered by a custom RAG-based AI support agent providing 24/7 guest concierging and reservation management.',
    longDescription:
      'Complete production web application deployed on Firebase Hosting. Incorporates an intelligent RAG agent trained on local tourism itineraries, room availability, seasonal weather insights, and instant booking coordination.',
    tags: ['React.js', 'Node.js', 'RAG Agent', 'Firebase', 'Tailwind CSS'],
    link: 'https://crystal-mountain-lodge.web.app',
    highlights: [
      'Interactive 24/7 RAG concierge agent',
      'Real-time room availability & booking engine',
      'Responsive luxury UI with fast load speeds',
    ],
  },
  {
    id: 'railsa-hotel',
    title: 'Railsa Hotel & Event Management Complex, Skardu',
    subtitle: 'Full-Stack Enterprise Booking System',
    period: 'Mar 2026',
    category: 'Web',
    featured: false,
    description:
      'Full-stack reservation and event scheduling platform equipped with an intelligent RAG customer support agent for seamless guest inquiries and banquet coordination.',
    longDescription:
      'Engineered with React + Node.js backend architecture to handle hotel accommodations, conference hall reservations, and dining services with an integrated AI customer service agent.',
    tags: ['React.js', 'Node.js', 'Express', 'RAG Support Agent', 'REST API'],
    link: 'https://railsa-skardu.web.app',
    highlights: [
      'Full-stack reservation architecture',
      'Event & banquet management pipeline',
      'Automated FAQ & itinerary resolution agent',
    ],
  },
  {
    id: 'pearl-of-skardu',
    title: 'Pearl of Skardu Resort & Restaurant',
    subtitle: 'AI-Integrated Hospitality Platform',
    period: 'Oct 2025',
    category: 'Web',
    featured: false,
    description:
      'AI-integrated booking and dining showcase for a premier Northern Pakistan resort, featuring an automated RAG assistant for tourism and reservation guidance.',
    longDescription:
      'Designed to present resort amenities and mountain view villas with seamless direct booking workflows, coupled with a retrieval-augmented concierge assisting travelers visiting Skardu.',
    tags: ['React.js', 'Node.js', 'AI Assistant', 'RAG', 'Tailwind CSS'],
    link: 'https://pearlofskarduresort.web.app',
    highlights: [
      'AI-driven guest concierge',
      'Restaurant & villa reservation workflows',
      'High performance visual showcase',
    ],
  },
  {
    id: 'gas-detection-system',
    title: 'Gas Detection and Alert System',
    subtitle: 'Hardware Sensor IoT Safety System',
    period: 'Mar 2024',
    category: 'Hardware',
    featured: false,
    description:
      'Real-time hazardous gas monitoring and emergency alert system engineered using C++ and hardware sensors for industrial and domestic safety.',
    longDescription:
      'Embedded systems project utilizing MQ-series gas sensors coupled to microcontrollers. Features real-time ppm threshold detection for combustible gases and carbon monoxide, triggering acoustic alarms and remote notification relays.',
    tags: [
      'C++',
      'Hardware Sensors',
      'Microcontroller',
      'Real-Time Monitoring',
      'Embedded Systems',
      'IoT',
    ],
    link: 'https://github.com/placeholder/gas-detection-alert',
    highlights: [
      'Sub-second sensor calibration & ppm sampling',
      'Automated acoustic and visual alarm triggers',
      'Fault-tolerant fail-safe circuit design',
    ],
  },
];

function getRedisConfig() {
  const url =
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL ||
    '';
  const token =
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    '';
  return { url: url.replace(/\/$/, ''), token };
}

export function isStorageConfigured() {
  const { url, token } = getRedisConfig();
  return Boolean(url && token);
}

async function runRedisCommand(commandArgs) {
  const { url, token } = getRedisConfig();
  if (!url || !token) {
    throw new Error(
      'Cloud database not configured. Connect Upstash Redis in Vercel Storage and redeploy.'
    );
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commandArgs),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Redis API error (${response.status}): ${text}`);
  }

  const data = await response.json();
  if (data.error) {
    throw new Error(`Redis command failed: ${data.error}`);
  }
  return data.result;
}

export async function readProjects() {
  if (!isStorageConfigured()) {
    return DEFAULT_PROJECTS;
  }

  const raw = await runRedisCommand(['GET', PROJECTS_KEY]);
  if (!raw) {
    // Seed initial projects on first run
    await saveProjects(DEFAULT_PROJECTS);
    return DEFAULT_PROJECTS;
  }

  try {
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return Array.isArray(parsed) ? parsed : DEFAULT_PROJECTS;
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export async function saveProjects(projects) {
  await runRedisCommand(['SET', PROJECTS_KEY, JSON.stringify(projects)]);
}

export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || 'admin123';
}

export function isAuthorized(req) {
  const provided = req.headers['x-admin-password'];
  return Boolean(provided && provided === getAdminPassword());
}

export function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body;
}

export function normalizeArray(val) {
  if (Array.isArray(val)) return val.map((s) => String(s).trim()).filter(Boolean);
  if (typeof val === 'string') {
    return val
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

export function generateSlug(title) {
  return (
    String(title)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || `project-${Date.now().toString(36)}`
  );
}

export function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-admin-password');
}
