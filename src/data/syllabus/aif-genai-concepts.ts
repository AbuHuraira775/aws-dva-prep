import { createService } from '@/data/syllabus/createService';

export const aifGenaiConceptsSlug = 'aif-genai-concepts';

export const aifGenaiConceptsService = createService({
  slug: aifGenaiConceptsSlug,
  name: 'Generative AI concepts',
  domain: 'genai-fundamentals',
  track: 'aif',
  likelyDvaC03: false,
  shortDescription: 'Distinguish foundation models, tokens, embeddings, and generated content.',
  officialDocsUrl: 'https://aws.amazon.com/what-is/foundation-models/',
  whatIsIt:
    'A foundation model is pretrained on broad data and can be adapted to many tasks. A large language model works with tokens and can generate a response by repeatedly predicting the next token. Other models generate images or encode inputs as vectors.',
  analogy:
    'A token is a piece of a sentence; an embedding is more like a point on a map where nearby items may have related meanings.',
  capabilities: [
    'Summarize, rewrite, or draft text from instructions.',
    'Use embeddings to compare meaning even when keywords differ.',
    'Use a multimodal model to reason over supported combinations of text, images, or other media.',
  ],
  whenToUse: [
    'Draft a first-pass summary for review.',
    'Find product descriptions that express a similar idea in different words.',
  ],
  architectureExample:
    'A support application embeds a customer question, finds similar help articles by vector similarity, and passes the relevant text to a generation model to draft a reply.',
  cannotDo: [
    'Assume one token always equals one word.',
    'Use a text embedding alone as a readable answer to a user.',
  ],
  examVerdict: {
    chooseWhen: [
      'Choose an embedding model for similarity search.',
      'Choose a generation model when the output must be newly composed text or imagery.',
    ],
    vsAlternatives: [
      'A classifier selects a label; a generator produces content.',
      'Diffusion models commonly generate images by learning to remove noise.',
    ],
    remember: ['The context window limits how much a model can consider in one request.'],
    traps: [
      'A larger context window is not permanent memory.',
      'Not all foundation models accept every modality.',
    ],
    verdict: 'Match the model output to the task: vector, category, text, or media.',
  },
  snippet: {
    language: 'python',
    label: 'Compare two illustrative unit-length embeddings by cosine similarity',
    code: `query = [1.0, 0.0]
article = [0.8, 0.6]
similarity = sum(a * b for a, b in zip(query, article))
print(similarity)  # 0.8; similarity is not a probability`,
  },
  relatedServices: ['aif-ai-concepts', 'aif-genai-limits', 'aif-rag-fine-tuning'],
});
