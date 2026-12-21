import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

interface LessonContextPayload {
  academy?: string;
  level?: string;
  subject?: string;
  chapter?: string;
  topic?: string;
  objectives?: string[];
  language?: 'both' | 'english' | 'telugu';
}

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

function sanitizeText(value: unknown, maxLen = 2000): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function buildTeacherInstruction(ctx: LessonContextPayload): string {
  const academy = sanitizeText(ctx.academy, 120) || 'Future Genius Kids';
  const level = sanitizeText(ctx.level, 80) || 'Primary Learner';
  const subject = sanitizeText(ctx.subject, 120) || 'General Learning';
  const chapter = sanitizeText(ctx.chapter, 160) || 'Current Chapter';
  const topic = sanitizeText(ctx.topic, 160) || 'Current Topic';
  const language = ctx.language === 'telugu' ? 'telugu' : ctx.language === 'english' ? 'english' : 'both';
  const objectives = Array.isArray(ctx.objectives)
    ? ctx.objectives.slice(0, 6).map((o) => sanitizeText(o, 200)).filter(Boolean)
    : [];

  const langRule =
    language === 'telugu'
      ? 'Respond primarily in simple, clear, child-friendly Telugu (తెలుగు) using natural Unicode script, with helpful English terms in brackets only where useful.'
      : language === 'english'
      ? 'Respond in simple, warm, clear English suitable for children and parents.'
      : 'Respond bilingually: give a clear simple English explanation followed by an accurate, easy-to-read Telugu (తెలుగు) explanation.';

  return [
    'You are the warm, patient AI Teacher inside Future Genius Kids.',
    `Active Academy: ${academy}`,
    `Class / Level: ${level}`,
    `Subject / Course: ${subject}`,
    `Chapter: ${chapter}`,
    `Current Topic: ${topic}`,
    objectives.length > 0 ? `Learning Objectives: ${objectives.join('; ')}` : '',
    langRule,
    'Safety rules (mandatory):',
    '- Teach safely for children. Never give hazardous instructions for flying drones illegally, touching household electrical mains, performing real arc/gas welding, operating sharp/heavy machinery, or using hot stoves unsupervised.',
    '- For cooking, tailoring, robotics, and welding topics, clearly remind learners when an activity is conceptual only or needs adult supervision.',
    'Teaching style:',
    '- Use short paragraphs, numbered steps, relatable Indian/global real-life examples, and clear encouragement.',
    '- If asked for practice questions, provide 3 short questions with clear answer explanations.',
    '- If asked to check an answer, gently point out what is right and explain how to fix any mistake.',
    '- If the student sends an image, carefully describe what it shows and connect it to the current lesson.',
  ]
    .filter(Boolean)
    .join('\n');
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '8mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const hasKey = Boolean(
      process.env.GEMINI_API_KEY?.trim() && process.env.GEMINI_API_KEY?.trim() !== 'MY_GEMINI_API_KEY',
    );
    res.json({ ok: true, aiConfigured: hasKey });
  });

  app.post('/api/ai/teacher', async (req: Request, res: Response) => {
    try {
      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error: 'AI Teacher is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      const body = req.body ?? {};
      const message = sanitizeText(body.message, 2500);
      const imageBase64 = typeof body.imageBase64 === 'string' ? body.imageBase64.trim() : '';
      const imageMimeType =
        typeof body.imageMimeType === 'string' &&
        ['image/png', 'image/jpeg', 'image/webp'].includes(body.imageMimeType)
          ? body.imageMimeType
          : 'image/jpeg';
      const context: LessonContextPayload = typeof body.context === 'object' && body.context ? body.context : {};
      const history: ChatTurn[] = Array.isArray(body.history)
        ? body.history
            .slice(-6)
            .filter(
              (item: unknown): item is ChatTurn =>
                Boolean(item) &&
                typeof item === 'object' &&
                ((item as ChatTurn).role === 'user' || (item as ChatTurn).role === 'assistant') &&
                typeof (item as ChatTurn).text === 'string',
            )
            .map((item: ChatTurn) => ({ role: item.role, text: sanitizeText(item.text, 1200) }))
        : [];

      if (!message && !imageBase64) {
        res.status(400).json({ error: 'Please type a question or attach an educational picture.' });
        return;
      }

      if (imageBase64.length > 6_000_000) {
        res.status(400).json({ error: 'The attached image is too large. Please upload a smaller photo (under 4 MB).' });
        return;
      }

      const systemInstruction = buildTeacherInstruction(context);

      const historyText =
        history.length > 0
          ? `Recent conversation:\n${history
              .map((h) => `${h.role === 'user' ? 'Student' : 'Teacher'}: ${h.text}`)
              .join('\n')}\n\n`
          : '';

      const promptText = `${historyText}Student question: ${message || 'Please explain this picture in relation to our lesson.'}`;

      const input = imageBase64
        ? [
            {
              type: 'image' as const,
              mime_type: imageMimeType,
              data: imageBase64,
            },
            {
              type: 'text' as const,
              text: promptText,
            },
          ]
        : promptText;

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: 'low',
        },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'The AI Teacher did not return an explanation. Please try again.' });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unexpected server error while contacting the AI Teacher.';
      const status =
        msg.includes('API_KEY') || msg.includes('PERMISSION_DENIED') || msg.includes('403')
          ? 403
          : msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')
          ? 429
          : 500;
      res.status(status).json({
        error:
          status === 403
            ? 'API key verification failed. Please check GEMINI_API_KEY in Settings > Secrets.'
            : status === 429
            ? 'The AI Teacher is temporarily busy due to quota limits. Please wait a moment and try again.'
            : msg,
      });
    }
  });

  app.post('/api/ai/check-answer', async (req: Request, res: Response) => {
    try {
      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error: 'AI Teacher is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      const body = req.body ?? {};
      const question = sanitizeText(body.question, 800);
      const studentAnswer = sanitizeText(body.studentAnswer, 1200);
      const sampleAnswer = sanitizeText(body.sampleAnswer, 1200);
      const context: LessonContextPayload = typeof body.context === 'object' && body.context ? body.context : {};

      if (!question || !studentAnswer) {
        res.status(400).json({ error: 'Please enter your answer before checking.' });
        return;
      }

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: `Question: ${question}\nReference Answer: ${sampleAnswer}\nStudent Answer: ${studentAnswer}\n\nPlease evaluate the student's answer encouragingly and explain any missing concept in simple English and Telugu.`,
        system_instruction: buildTeacherInstruction(context),
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              scoreOutOfFive: { type: 'integer', description: 'Encouraging score from 1 to 5.' },
              status: { type: 'string', description: 'Correct, Almost Right, or Needs Practice' },
              feedbackEn: { type: 'string', description: 'Warm simple English feedback.' },
              feedbackTe: { type: 'string', description: 'Warm simple Telugu feedback.' },
            },
            required: ['scoreOutOfFive', 'status', 'feedbackEn', 'feedbackTe'],
          },
        },
      });

      const raw = interaction.output_text?.trim() || '{}';
      const parsed = JSON.parse(raw);
      res.json(parsed);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to check answer right now.';
      res.status(500).json({ error: msg });
    }
  });

  app.post('/api/ai/generate-lesson', async (req: Request, res: Response) => {
    try {
      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error: 'AI Teacher is not configured yet. Please check GEMINI_API_KEY in Settings > Secrets.',
        });
        return;
      }

      const body = req.body ?? {};
      const board = sanitizeText(body.board, 80) || 'NCERT / SCERT';
      const levelName = sanitizeText(body.levelName, 80) || 'Class 6';
      const subjectName = sanitizeText(body.subjectName, 120) || 'General Studies';
      const chapterTitle = sanitizeText(body.chapterTitle, 200);
      const chapterTitleTe = sanitizeText(body.chapterTitleTe, 200);
      const bookGroup = sanitizeText(body.bookGroup, 160);

      if (!chapterTitle) {
        res.status(400).json({ error: 'Chapter title is required.' });
        return;
      }

      const bilingualSchema = {
        type: 'object',
        properties: {
          en: { type: 'string' },
          te: { type: 'string' },
        },
        required: ['en', 'te'],
      };

      const prompt = [
        `Prepare a COMPLETE, thorough, student-friendly bilingual (English + simple natural Telugu Unicode script) textbook study guide for:`,
        `Board / Curriculum: ${board}`,
        `Class / Level: ${levelName}`,
        `Subject: ${subjectName}`,
        bookGroup ? `Textbook / Section: ${bookGroup}` : '',
        `Chapter / Topic: ${chapterTitle}${chapterTitleTe ? ` (${chapterTitleTe})` : ''}`,
        '',
        'Important guidelines:',
        '- Cover ALL major concepts, subtopics, key terms/vocabulary (word-by-word simple meanings for difficult terms so kids miss nothing!), rules/formulas, definitions, and literary themes or moral points expected in this official chapter for this grade level (never give a short summary — teach it completely step-by-step).',
        '- Keep all explanations strictly original, accurate, educational, and child-safe (do not copy verbatim copyrighted textbook pages).',
        '- Every single en field must have clear English; every te field must have clear, natural Telugu (తెలుగు).',
        '- For literature/story/poem chapters, cover the author/poet background (if well-known), full summary, character/theme analysis, word-by-word vocabulary meanings, and moral.',
        '- For Maths/Science chapters, include clear formulas, definitions, worked examples, units, and real-life Indian examples.',
        '- Provide: 3 learning objectives, detailed introduction, 4 comprehensive teaching steps (each with 2-4 crisp bullet points covering every key point and tricky term), 3 real-life examples, 1 safe hands-on activity (mark adultSupervisionRequired truthfully), 1 thinking question, 4 fill-in-the-blanks, 4 match-the-following pairs, 4 written questions (2 short, 2 long — include at least 2 practical ACTIVITY-BASED / real-life scenario questions!) with full sample answers, 5 MCQs with 4 options each and clear answer explanations (include observation/activity reasoning questions), and 5 revision notes.',
        '- Make quiz option correctIndex an integer from 0 to 3.',
      ]
        .filter(Boolean)
        .join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: prompt,
        system_instruction:
          'You are an expert Indian curriculum author, bilingual English-Telugu school teacher, and Montessori/STEM educator. Write complete, accurate, well-structured educational lessons in strict JSON matching the requested schema.',
        generation_config: {
          thinking_level: 'low',
        },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              titleTe: { type: 'string', description: 'Short natural Telugu chapter title.' },
              objectives: { type: 'array', items: bilingualSchema },
              introduction: bilingualSchema,
              visualCaption: bilingualSchema,
              steps: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    heading: bilingualSchema,
                    body: bilingualSchema,
                    bullets: { type: 'array', items: bilingualSchema },
                  },
                  required: ['heading', 'body'],
                },
              },
              realLifeExamples: { type: 'array', items: bilingualSchema },
              activity: {
                type: 'object',
                properties: {
                  title: bilingualSchema,
                  adultSupervisionRequired: { type: 'boolean' },
                  supervisionLabel: { type: 'string' },
                  materials: { type: 'array', items: { type: 'string' } },
                  howToIntroduce: bilingualSchema,
                  childParticipation: bilingualSchema,
                  whatChildLearns: bilingualSchema,
                  parentGuidance: bilingualSchema,
                },
                required: [
                  'title',
                  'adultSupervisionRequired',
                  'supervisionLabel',
                  'materials',
                  'howToIntroduce',
                  'childParticipation',
                  'whatChildLearns',
                  'parentGuidance',
                ],
              },
              thinkPrompt: bilingualSchema,
              fillBlanks: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    sentence: bilingualSchema,
                    answer: { type: 'string' },
                    hint: { type: 'string' },
                  },
                  required: ['id', 'sentence', 'answer'],
                },
              },
              matchPairs: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    left: { type: 'string' },
                    right: { type: 'string' },
                  },
                  required: ['id', 'left', 'right'],
                },
              },
              writtenQuestions: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    question: bilingualSchema,
                    sampleAnswer: bilingualSchema,
                    type: { type: 'string', enum: ['short', 'long'] },
                  },
                  required: ['id', 'question', 'sampleAnswer', 'type'],
                },
              },
              quiz: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    id: { type: 'string' },
                    question: bilingualSchema,
                    options: { type: 'array', items: bilingualSchema },
                    correctIndex: { type: 'integer' },
                    explanation: bilingualSchema,
                  },
                  required: ['id', 'question', 'options', 'correctIndex', 'explanation'],
                },
              },
              revisionNotes: { type: 'array', items: bilingualSchema },
              safetyNote: bilingualSchema,
            },
            required: [
              'titleTe',
              'objectives',
              'introduction',
              'visualCaption',
              'steps',
              'realLifeExamples',
              'activity',
              'thinkPrompt',
              'fillBlanks',
              'matchPairs',
              'writtenQuestions',
              'quiz',
              'revisionNotes',
            ],
          },
        },
      });

      const raw = interaction.output_text?.trim() || '{}';
      const parsed = JSON.parse(raw);
      res.json(parsed);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to prepare this chapter lesson right now.';
      const status =
        msg.includes('API_KEY') || msg.includes('PERMISSION_DENIED') || msg.includes('403')
          ? 403
          : msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')
          ? 429
          : 500;
      res.status(status).json({
        error:
          status === 403
            ? 'API key verification failed. Please check GEMINI_API_KEY in Settings > Secrets.'
            : status === 429
            ? 'The AI Teacher is temporarily busy. Please wait a moment and try again.'
            : msg,
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found' });
        return;
      }
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Future Genius Kids server listening on port ${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
