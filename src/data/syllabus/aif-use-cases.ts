import { createService } from '@/data/syllabus/createService';

export const aifUseCasesSlug = 'aif-use-cases';

export const aifUseCasesService = createService({
  slug: aifUseCasesSlug,
  name: 'Choosing an AI use case',
  domain: 'ai-ml-fundamentals',
  track: 'aif',
  likelyDvaC03: false,
  shortDescription:
    'Match the input and required output to a purpose-built service or a custom model.',
  officialDocsUrl: 'https://aws.amazon.com/textract/',
  whatIsIt:
    'Start with the business decision: what input is available, what output is needed, and how much does a mistake cost? A pretrained AWS AI service is often enough for a common task.',
  analogy:
    'Use a barcode reader to read a barcode. Building a new camera model makes sense only if the existing tool cannot recognize what matters.',
  capabilities: [
    'Amazon Textract extracts text, form fields, and tables from documents.',
    'Amazon Transcribe turns speech into text; Amazon Polly turns text into speech.',
    'Amazon Comprehend analyzes text for signals such as entities and sentiment; Amazon Rekognition analyzes images and video.',
  ],
  whenToUse: [
    'Extract fields from scanned applications to reduce rekeying.',
    'Transcribe recorded calls so analysts can search them.',
    'Build a custom predictor when the target is specific to the business.',
  ],
  architectureExample:
    'An insurer uploads scanned forms to S3, extracts key-value pairs with Textract, and routes low-confidence or high-value claims to staff. It measures corrected fields and time saved per claim.',
  cannotDo: [
    'Treat a confidence score as proof that an extracted value is correct.',
    'Justify using ML where a deterministic calculation already meets the requirement.',
  ],
  examVerdict: {
    chooseWhen: [
      'Prefer a managed AI API when the task is standard and the team lacks training data.',
      'Consider SageMaker AI when the team must build and train its own model.',
    ],
    vsAlternatives: [
      'Textract reads document structure; Comprehend interprets the meaning of text.',
      'Transcribe recognizes speech, not the sentiment of the resulting transcript.',
    ],
    remember: [
      'Check data availability, operational cost, and the cost of errors against a non-AI baseline.',
    ],
    traps: [
      'A scanned invoice is an image, but the requirement for form fields points to document analysis.',
    ],
    verdict: 'Choose by the requested output rather than the input file extension.',
  },
  snippet: {
    language: 'bash',
    label: 'Extract forms and tables from a single-page document in S3',
    code: `aws textract analyze-document \\
  --document '{"S3Object":{"Bucket":"example-claims","Name":"claim.png"}}' \\
  --feature-types FORMS TABLES`,
  },
  relatedServices: ['aif-ai-concepts', 'aif-ml-lifecycle', 'aif-bedrock'],
});
