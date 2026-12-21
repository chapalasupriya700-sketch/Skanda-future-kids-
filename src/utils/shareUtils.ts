import type { Academy, SubjectOrCourse, Topic } from '../data/types.ts';
import { ACADEMIES } from '../data/academies.ts';

export function buildFullCurriculumText(includeTelugu = true): string {
  const lines: string[] = [
    'FUTURE GENIUS KIDS — FULL SYLLABUS',
    '==================================',
    '',
  ];

  for (const academy of ACADEMIES) {
    lines.push(`${academy.orderNumber}. ${academy.title}`);
    if (includeTelugu) lines.push(`   ${academy.titleTe}`);
    lines.push(`   (${academy.scopeSummary})`);
    for (const lvl of academy.levels) {
      lines.push(`   - ${lvl.name}${includeTelugu ? ` (${lvl.nameTe})` : ''}:`);
      for (const sub of lvl.subjects) {
        const topicNames = sub.chapters.flatMap((c) => c.topics.map((t) => t.title));
        lines.push(`     • ${sub.name}${includeTelugu ? ` [${sub.nameTe}]` : ''} — ${topicNames.length} topics`);
      }
    }
    lines.push('');
  }

  lines.push('Study · Robotics · Drone · Electronics · Tailoring · Welding · Cooking · Skills · Montessori');
  lines.push('Shared via Future Genius Kids');
  return lines.join('\n');
}

export function buildAcademySyllabusText(academy: Academy, includeTelugu = true): string {
  const lines: string[] = [
    'FUTURE GENIUS KIDS',
    `${academy.title}`,
  ];
  if (includeTelugu) lines.push(academy.titleTe);
  lines.push('------------------------------');

  for (const lvl of academy.levels) {
    lines.push(`\n[${lvl.name}${includeTelugu ? ` / ${lvl.nameTe}` : ''}]`);
    for (const sub of lvl.subjects) {
      lines.push(`\n* ${sub.name}${includeTelugu ? ` (${sub.nameTe})` : ''}`);
      for (const ch of sub.chapters) {
        for (const t of ch.topics) {
          const mark = t.contentStatus === 'complete' ? '[Lesson]' : '[Syllabus]';
          lines.push(`  - ${mark} ${t.title}`);
        }
      }
    }
  }
  return lines.join('\n');
}

export function buildSubjectSyllabusText(
  academyTitle: string,
  levelName: string,
  subject: SubjectOrCourse,
  includeTelugu = true,
): string {
  const lines: string[] = [
    'FUTURE GENIUS KIDS',
    `${academyTitle} · ${levelName}`,
    `Course: ${subject.name}`,
  ];
  if (includeTelugu) lines.push(subject.nameTe);
  lines.push('------------------------------');
  for (const ch of subject.chapters) {
    lines.push(`\nUnit ${ch.unitNumber}: ${ch.title}`);
    for (const t of ch.topics) {
      lines.push(`  • ${t.title}${includeTelugu ? ` (${t.titleTe})` : ''}`);
    }
  }
  return lines.join('\n');
}

export function buildTopicReceiptText(
  academyTitle: string,
  levelName: string,
  subjectName: string,
  topic: Topic,
  learnerName: string,
): string {
  const lines: string[] = [
    '================================',
    '       FUTURE GENIUS KIDS       ',
    '   Learning & Revision Receipt  ',
    '================================',
    `Learner : ${learnerName}`,
    `Academy : ${academyTitle}`,
    `Level   : ${levelName}`,
    `Course  : ${subjectName}`,
    `Topic   : ${topic.title}`,
    `Date    : ${new Date().toLocaleDateString('en-IN')}`,
    '--------------------------------',
  ];

  if (topic.lesson) {
    lines.push('OBJECTIVES:');
    for (const obj of topic.lesson.objectives) {
      lines.push(`- ${obj.en}`);
    }
    lines.push('\nKEY REVISION NOTES:');
    for (const rn of topic.lesson.revisionNotes) {
      lines.push(`* ${rn.en}`);
    }
    if (topic.lesson.safetyNote) {
      lines.push('\nSAFETY NOTE:');
      lines.push(topic.lesson.safetyNote.en);
    }
  } else {
    lines.push('Status: Syllabus Topic Ready');
    if (topic.summary?.en) lines.push(topic.summary.en);
  }

  lines.push('================================');
  lines.push('  Keep Learning & Ask AI Tutor  ');
  lines.push('================================');
  return lines.join('\n');
}

export function getWhatsAppShareUrl(text: string): string {
  // Keep URL length safe for WhatsApp deep link limits (~3200 chars encoded)
  const truncated = text.length > 2600 ? text.slice(0, 2550) + '\n\n... (Open app for full syllabus)' : text;
  return `https://wa.me/?text=${encodeURIComponent(truncated)}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.focus();
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export async function shareViaDevice(title: string, text: string): Promise<'shared' | 'fallback'> {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      await navigator.share({ title, text });
      return 'shared';
    }
  } catch {
    return 'fallback';
  }
  return 'fallback';
}
