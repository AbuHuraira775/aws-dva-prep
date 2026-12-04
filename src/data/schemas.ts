import { z } from 'zod';

export const optionIdSchema = z.enum(['A', 'B', 'C', 'D', 'E']);

export const examDomainSchema = z.enum([
  'development',
  'security',
  'deployment',
  'troubleshooting',
  'ai-ml-fundamentals',
  'genai-fundamentals',
  'foundation-models',
  'responsible-ai',
  'ai-security',
  'couchbase-overview',
  'capella-setup',
  'python-sdk',
  'sqlplusplus',
  'advanced-access',
]);

export const questionOptionSchema = z.object({
  id: optionIdSchema,
  text: z.string().min(1),
  isCorrect: z.boolean(),
  explanation: z.string().min(1),
});

export const questionSchema = z
  .object({
    id: z.string().min(1),
    examId: z.string().min(1),
    number: z.number().int().positive(),
    domain: examDomainSchema,
    topicTags: z.array(z.string().min(1)).min(1),
    type: z.enum(['single', 'multiple']),
    requiredSelections: z.number().int().positive(),
    stem: z.string().min(20),
    options: z.array(questionOptionSchema).min(2).max(5),
    overallExplanation: z.string().min(1),
    referenceLinks: z.array(z.string().url()),
    difficulty: z.enum(['easy', 'medium', 'hard']),
    isScored: z.boolean(),
  })
  .superRefine((question, ctx) => {
    const correctCount = question.options.filter((o) => o.isCorrect).length;

    if (question.type === 'single') {
      if (question.requiredSelections !== 1) {
        ctx.addIssue({
          code: 'custom',
          message: `Single question ${question.id} must require 1 selection`,
          path: ['requiredSelections'],
        });
      }
      if (correctCount !== 1) {
        ctx.addIssue({
          code: 'custom',
          message: `Single question ${question.id} must have exactly 1 correct option`,
          path: ['options'],
        });
      }
    }

    if (question.type === 'multiple') {
      if (question.requiredSelections < 2) {
        ctx.addIssue({
          code: 'custom',
          message: `Multiple question ${question.id} must require at least 2 selections`,
          path: ['requiredSelections'],
        });
      }
      if (correctCount !== question.requiredSelections) {
        ctx.addIssue({
          code: 'custom',
          message: `Multiple question ${question.id} correct count must equal requiredSelections`,
          path: ['options'],
        });
      }
    }

    const ids = question.options.map((o) => o.id);
    if (new Set(ids).size !== ids.length) {
      ctx.addIssue({
        code: 'custom',
        message: `Question ${question.id} has duplicate option ids`,
        path: ['options'],
      });
    }
  });

export const examDefinitionSchema = z
  .object({
    id: z.string().min(1),
    series: z.enum([
      'dva-c02',
      'dva-c03',
      'aif-c01',
      'aif-c01-predicted',
      'cb130py',
      'cb130py-predicted',
    ]),
    title: z.string().min(1),
    code: z.string().min(1),
    description: z.string().min(1),
    durationMinutes: z.number().int().positive(),
    questionCount: z.number().int().positive(),
    passingScore: z.number().int().min(100).max(1000),
    difficulty: z.enum(['easy', 'medium', 'hard']),
    unofficial: z.boolean().optional(),
    questions: z.array(questionSchema).min(1),
  })
  .superRefine((exam, ctx) => {
    if (exam.questions.length !== exam.questionCount) {
      ctx.addIssue({
        code: 'custom',
        message: `Exam ${exam.id} questionCount mismatch`,
        path: ['questions'],
      });
    }

    const numbers = exam.questions.map((q) => q.number);
    if (new Set(numbers).size !== numbers.length) {
      ctx.addIssue({
        code: 'custom',
        message: `Exam ${exam.id} has duplicate question numbers`,
        path: ['questions'],
      });
    }

    for (const question of exam.questions) {
      if (question.examId !== exam.id) {
        ctx.addIssue({
          code: 'custom',
          message: `Question ${question.id} examId mismatch`,
          path: ['questions'],
        });
      }
    }
  });

export const examVerdictSchema = z.object({
  chooseWhen: z.array(z.string().min(1)).min(1),
  vsAlternatives: z.array(z.string().min(1)).min(1),
  remember: z.array(z.string().min(1)).min(1),
  traps: z.array(z.string().min(1)).min(1),
  verdict: z.string().min(1),
});

export const syllabusTrackSchema = z.enum(['dva', 'aif', 'couchbase']);

export const syllabusServiceSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  track: syllabusTrackSchema.default('dva'),
  domain: examDomainSchema,
  shortDescription: z.string().min(1),
  likelyDvaC03: z.boolean().optional(),
  officialDocsUrl: z.string().url(),
  sections: z.object({
    whatIsIt: z.string().min(1),
    analogy: z.string().min(1),
    capabilities: z.array(z.string().min(1)).min(1),
    whenToUse: z.array(z.string().min(1)).min(1),
    architectureExample: z.string().min(1),
    cannotDo: z.array(z.string().min(1)).min(1),
    examVerdict: examVerdictSchema,
    snippet: z.object({
      language: z.enum(['typescript', 'bash', 'yaml', 'json', 'python']),
      label: z.string().min(1),
      code: z.string().min(1),
    }),
    relatedServices: z.array(z.string().min(1)),
  }),
});

export type QuestionInput = z.infer<typeof questionSchema>;
export type ExamDefinitionInput = z.infer<typeof examDefinitionSchema>;
export type SyllabusServiceInput = z.infer<typeof syllabusServiceSchema>;

export function parseExam(data: unknown): ExamDefinitionInput {
  return examDefinitionSchema.parse(data);
}

export function parseSyllabusService(data: unknown): SyllabusServiceInput {
  return syllabusServiceSchema.parse(data);
}
