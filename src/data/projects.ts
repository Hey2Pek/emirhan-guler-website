import type { Locale } from './i18n';

type Localized = Record<Locale, string>;

export interface Experience {
  company: string;
  role: Localized;
  period: string;
  points: Record<Locale, string[]>;
  stack: string[];
}

export interface Project {
  name: string;
  tagline: Localized;
  badge?: Localized;
  period: string;
  summary: Localized;
  stack: string[];
  links: { label: Localized; href: string }[];
}

export const experience: Experience[] = [
  {
    company: 'HUBX',
    role: { tr: 'Makine Öğrenmesi Mühendisi Stajyeri', en: 'Machine Learning Engineer Intern' },
    period: '07/2026 – 09/2026',
    points: {
      tr: [
        'NSFW içerik denetim servisine video analizi ekledim ve text-to-video denetim iş akışını yeni dahili çıkarım platformuna taşıdım; kod incelemesinden sonra canlıya alıp izledim.',
        'Arka plan kaldırma ve SeedVR2 görüntü iyileştirme modellerini, girdi, çıktı ve hata sözleşmeleri tanımlanmış MCP araçları olarak yapay zekâ ajanlarına açtım.',
        'Ekibe Google ADK ajan demoları hazırlayıp sundum; ajan altyapısı için SearXNG, ajan belleği, GCP Pub/Sub ve GCP Workflows değerlendirdim.',
      ],
      en: [
        'Extended the NSFW content-moderation service with video analysis and migrated the text-to-video moderation workflow to a new internal inference platform; shipped it after code review and monitored it in production.',
        'Exposed background-removal and SeedVR2 upscaling models as MCP tools for AI agents, with defined input, output and error contracts.',
        'Built and presented Google ADK agent demos; evaluated SearXNG, agent memory, GCP Pub/Sub and GCP Workflows for agent infrastructure.',
      ],
    },
    stack: ['Python', 'MCP', 'Google ADK', 'Docker', 'FastAPI', 'GCP'],
  },
  {
    company: 'T.C. Sanayi ve Teknoloji Bakanlığı',
    role: { tr: 'Stajyer', en: 'Intern, Ministry of Industry and Technology' },
    period: '08/2025 – 09/2025',
    points: {
      tr: ['Birimin veri düzenleme ve raporlama iş akışlarını ileri düzey Excel ile otomatikleştirerek iç raporların hazırlanmasındaki elle yapılan işi azalttım.'],
      en: ['Automated the department’s data organization and reporting workflows with advanced Excel, reducing manual work in preparing internal reports.'],
    },
    stack: ['Excel'],
  },
];

export const projects: Project[] = [
  {
    name: 'SINAPS',
    tagline: { tr: 'Yapay zekâ destekli hafif C4ISR prototipi', en: 'AI-supported lightweight C4ISR prototype' },
    badge: { tr: 'TEKNOFEST 2026 Finalisti', en: 'TEKNOFEST 2026 Finalist' },
    period: '10/2025 – 07/2026',
    summary: {
      tr: 'Bitirme projesi, takım çalışması. Drone (MQTT), taktik akıllı saat (HTTP) ve simülatörlerden gelen telemetriyi tehdit değerlendirme mantığıyla tek bir taktik tabloda birleştiren veri füzyonu API’sini geliştirdim. Raspberry Pi 5 üzerinde YOLO ile uçta nesne tespiti ve React/Leaflet komuta paneli; donanım ve yazılımın paralel geliştirilmesini sağlayan MQTT simülatörleri.',
      en: 'Senior capstone, team project. I built the data-fusion API that aligns telemetry from drones (MQTT), tactical smartwatches (HTTP) and simulators into one tactical picture with threat-assessment logic. Edge object detection with YOLO on Raspberry Pi 5, a React/Leaflet command dashboard, and MQTT simulators that let hardware and software be developed in parallel.',
    },
    stack: ['Python', 'FastAPI', 'Spring Boot', 'React', 'MQTT', 'PostGIS', 'Raspberry Pi 5', 'YOLO'],
    links: [{ label: { tr: 'GitHub', en: 'GitHub' }, href: 'https://github.com/muratcanbarcin/AI-Supported-Lightweight-C4ISR-Prototype-SINAPS' }],
  },
  {
    name: 'Context-Aware Talking IoT',
    tagline: { tr: 'İlaç güvenliği asistanı', en: 'Medication safety assistant' },
    period: '10/2025 – 01/2026',
    summary: {
      tr: 'İki kişilik ders projesi. Quantize edilmiş YOLOv8 modeli (TensorFlow Lite, INT8) Raspberry Pi 3 üzerinde ilaçları tanır; tanınmayan durumlarda Gemini bulutta yedek olarak devreye girer. Önbellekli gTTS ile sesli uyarılar, GPIO ile iki düğmeli kontrol ve çevre birimleri için Arduino Nano.',
      en: 'Two-person course project. A quantized YOLOv8 model (TensorFlow Lite, INT8) recognizes medication on a Raspberry Pi 3, with Gemini as a cloud fallback for unknown items. Spoken warnings with cached gTTS audio, two-button GPIO control and an Arduino Nano for peripheral I/O.',
    },
    stack: ['Python', 'YOLOv8', 'TensorFlow Lite', 'OpenCV', 'Gemini API', 'Raspberry Pi 3', 'Arduino'],
    links: [],
  },
  {
    name: 'Cyber Agent',
    tagline: { tr: 'Yapay zekâ destekli ağ güvenliği prototipi', en: 'AI-assisted network security prototype' },
    period: '10/2025 – 01/2026',
    summary: {
      tr: 'Kitsune tabanlı anomali tespitiyle canlı ağ trafiğinde DoS gibi saldırıları işaretleyen, ele geçirilmiş uç noktaları gerçek zamanlı olarak ağdan yalıtan ve saldırı geçmişini SQLite’ta tutan bir aktif savunma prototipi.',
      en: 'An active-defense prototype that flags attacks such as DoS in live traffic with Kitsune-based anomaly detection, isolates compromised endpoints in real time and keeps attack history in SQLite.',
    },
    stack: ['Python', 'Kitsune', 'SQLite', 'Network Security'],
    links: [],
  },
  {
    name: 'KARMA',
    tagline: { tr: 'Topluluk konaklama platformu', en: 'Community accommodation platform' },
    period: '09/2024 – 01/2025',
    summary: {
      tr: 'Takım projesi. Konaklama ilanları, token ödül sistemi ve ev sahibi/misafir rolleri olan, REST API ile çalışan tam yığın bir web uygulaması.',
      en: 'Team project. A full-stack web app with accommodation listings, token rewards and role-based host and guest access over a REST API.',
    },
    stack: ['React', 'Node.js', 'Express', 'MySQL'],
    links: [{ label: { tr: 'GitHub', en: 'GitHub' }, href: 'https://github.com/muratcanbarcin/Karma-Web-App' }],
  },
];
