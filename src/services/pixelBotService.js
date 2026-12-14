import {
  PROFILE_DATA,
  SKILL_CATEGORIES,
  PROJECTS,
  CONTACT_DATA,
} from '../data/portfolioData';

/**
 * ============================================================================
 * PIXELBOT AI SERVICE
 * ============================================================================
 * Mendukung dua mode:
 * 1. Built-in Smart Knowledge Base (aktif otomatis tanpa API key)
 * 2. Opsional External AI API via VITE_GEMINI_API_KEY di file .env
 */

export const AI_CONFIG = {
  apiKey: import.meta.env.VITE_GEMINI_API_KEY || '',
  endpoint:
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
};

export const QUICK_PROMPTS = [
  { id: 'about', label: 'Tentang Berlyana' },
  { id: 'maumakan', label: 'Detail MauMakan' },
  { id: 'scrapify', label: 'Detail Scrapify' },
  { id: 'carrental', label: 'Detail CarRental' },
  { id: 'contact', label: 'Kontak & GitHub' },
];

function buildSystemContext() {
  const skillSummary = SKILL_CATEGORIES.map(
    (cat) => `${cat.title}: ${cat.items.map((item) => item.name).join(', ')}`
  ).join(' | ');

  const projectSummary = PROJECTS.map(
    (p) => `${p.title} (${p.category}): ${p.shortDesc} | GitHub: ${p.repoUrl}`
  ).join('\n');

  return `Kamu adalah PixelBot, asisten AI portofolio Berlyana Avriliyanti bergaya ramah dan ringkas.
Jawab dalam Bahasa Indonesia yang jelas dan profesional dengan sapaan akrab seperti "kamu" atau "pengunjung".
Profil: ${PROFILE_DATA.bio}
Keahlian: ${skillSummary}
Proyek:\n${projectSummary}
Kontak: WhatsApp ${CONTACT_DATA.whatsappDisplay}, Email ${CONTACT_DATA.email}, GitHub ${CONTACT_DATA.githubUrl}.`;
}

function getProjectReply(project) {
  return {
    text: `**${project.title}** (${project.category})\n\n${project.shortDesc}\n\n**Fitur Utama:**\n• ${project.keyFeatures.join('\n• ')}\n\n**Teknologi:** ${project.techStack.join(', ')}`,
    actionType: 'project',
    target: project.id,
    actionLabel: `Buka Detail ${project.title}`,
    secondaryUrl: project.repoUrl,
    secondaryLabel: 'Buka GitHub',
  };
}

function getLocalSmartReply(userMessage) {
  const q = userMessage.toLowerCase().trim();

  if (q.includes('maumakan') || q.includes('mau makan') || q.includes('makanan')) {
    const p = PROJECTS.find((item) => item.id === 'maumakan');
    if (p) return getProjectReply(p);
  }

  if (q.includes('scrapify') || q.includes('pinterest') || q.includes('gambar')) {
    const p = PROJECTS.find((item) => item.id === 'scrapify');
    if (p) return getProjectReply(p);
  }

  if (q.includes('carrental') || q.includes('car rental') || q.includes('rental') || q.includes('mobil')) {
    const p = PROJECTS.find((item) => item.id === 'carrental');
    if (p) return getProjectReply(p);
  }

  if (
    q.includes('skill') ||
    q.includes('keahlian') ||
    q.includes('bisa apa') ||
    q.includes('laravel') ||
    q.includes('react') ||
    q.includes('figma') ||
    q.includes('canva') ||
    q.includes('word') ||
    q.includes('mysql') ||
    q.includes('backend')
  ) {
    return {
      text: `Keahlian teknis Berlyana terbagi ke dalam tiga kelompok utama:\n\n• **Frontend & Mobile:** HTML, CSS, JavaScript, React Native\n• **Backend & Database:** Laravel, PHP & Backend Logic, MySQL\n• **Design, Docs & Workflow:** Figma, Canva, MS Word, Git & GitHub`,
      actionType: 'section',
      target: '#skills',
      actionLabel: 'Lihat Daftar Skills',
    };
  }

  if (q.includes('proyek') || q.includes('project') || q.includes('karya') || q.includes('portofolio')) {
    return {
      text: `Ada 3 proyek unggulan yang bisa langsung kamu buka detailnya:\n1. **MauMakan** — Dashboard pemesanan makanan & minuman berbasis Laravel, MySQL, dan PHP\n2. **Scrapify** — Aplikasi mobile referensi gambar bergaya Pinterest berbasis React Native\n3. **CarRental** — Sistem penyewaan mobil berbasis Laravel, MySQL, dan PHP\n\nKamu bisa menanyakan detail tiap proyek atau langsung melompat ke bagian Projects!`,
      actionType: 'section',
      target: '#projects',
      actionLabel: 'Lihat Bagian Projects',
    };
  }

  if (
    q.includes('kontak') ||
    q.includes('contact') ||
    q.includes('github') ||
    q.includes('hubungi') ||
    q.includes('email') ||
    q.includes('wa') ||
    q.includes('whatsapp')
  ) {
    return {
      text: `Berikut kontak resmi Berlyana:\n\n• **WhatsApp:** ${CONTACT_DATA.whatsappDisplay}\n• **Email:** ${CONTACT_DATA.email}\n• **GitHub:** ${CONTACT_DATA.githubUsername} (github.com/${CONTACT_DATA.githubUsername})\n\nKamu dapat langsung menyalin email, membuka WhatsApp, atau mengirim pesan lewat formulir di bagian Contact.`,
      actionType: 'section',
      target: '#contact',
      actionLabel: 'Pergi ke Contact',
    };
  }

  if (
    q.includes('tentang') ||
    q.includes('siapa') ||
    q.includes('berlyana') ||
    q.includes('profil') ||
    q.includes('magang') ||
    q.includes('radar') ||
    q.includes('sekolah') ||
    q.includes('halo') ||
    q.includes('hai')
  ) {
    return {
      text: `Halo! **${PROFILE_DATA.name}** adalah siswi jurusan **Rekayasa Perangkat Lunak (RPL)** di **SMK Negeri 6 Kota Tangerang Selatan** yang berfokus pada pengembangan aplikasi **Web & Mobile**.\n\nSaat ini Berlyana sedang menjalani magang di **PT Radar Teknologi** untuk membangun sistem informasi, menyesuaikan fitur, serta menguji stabilitas aplikasi di industri.`,
      actionType: 'section',
      target: '#about',
      actionLabel: 'Lihat Bagian About Me',
    };
  }

  return {
    text: `Saya **PixelBot**, asisten interaktif portofolio **Berlyana Avriliyanti**.\n\nCoba klik salah satu tombol cepat di bawah atau tanyakan mengenai **Tentang Berlyana**, **Skill**, detail proyek **MauMakan**, **Scrapify**, **CarRental**, maupun **Kontak & GitHub**.`,
    actionType: 'section',
    target: '#projects',
    actionLabel: 'Jelajahi Proyek',
  };
}

export async function askPixelBot(userMessage) {
  if (AI_CONFIG.apiKey) {
    try {
      const response = await fetch(`${AI_CONFIG.endpoint}?key=${AI_CONFIG.apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: `${buildSystemContext()}\n\nPertanyaan Pengunjung: ${userMessage}`,
                },
              ],
            },
          ],
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (aiText) {
          const fallbackMeta = getLocalSmartReply(userMessage);
          return {
            ...fallbackMeta,
            text: aiText.trim(),
            source: 'api',
          };
        }
      }
    } catch {
      // Lanjut ke knowledge base lokal jika API tidak dapat dihubungi
    }
  }

  return {
    ...getLocalSmartReply(userMessage),
    source: 'local',
  };
}
