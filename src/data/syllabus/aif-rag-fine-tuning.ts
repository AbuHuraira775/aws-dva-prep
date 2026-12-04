import { createService } from '@/data/syllabus/createService';

export const aifRagFineTuningSlug = 'aif-rag-fine-tuning';

export const aifRagFineTuningService = createService({
  slug: aifRagFineTuningSlug,
  name: 'Retrieval, fine-tuning, and continued pretraining',
  domain: 'foundation-models',
  track: 'aif',
  likelyDvaC03: false,
  shortDescription:
    'Decide whether a model needs new evidence at request time or different learned behavior.',
  officialDocsUrl: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html',
  whatIsIt:
    'Retrieval-augmented generation (RAG) supplies relevant passages to the prompt at inference time. Supervised fine-tuning updates weights using example inputs and desired outputs. Continued pretraining further trains a model on domain text without requiring labeled request-response pairs.',
  analogy:
    'RAG opens the current policy manual during a call. Fine-tuning is coaching with examples before the call so replies follow a consistent style.',
  capabilities: [
    'Chunk and index source documents for retrieval.',
    'Embed queries and passages to search by meaning.',
    'Adapt supported models to a repeated task with curated training examples.',
  ],
  whenToUse: [
    'Choose RAG for changing policies and traceable source passages.',
    'Consider fine-tuning for stable terminology, response style, or task behavior when prompting is inadequate.',
  ],
  architectureExample:
    'A benefits assistant reindexes a revised handbook and retrieves applicable sections for each question. If the answers cite the right rules but consistently ignore the required writing style, evaluate training on approved response examples.',
  cannotDo: [
    'Update model weights by adding documents to a vector index.',
    'Reliably remove an obsolete fact or supply citations by fine-tuning alone.',
  ],
  examVerdict: {
    chooseWhen: ['Use retrieval for missing facts; use tuning for a persistent behavior change.'],
    vsAlternatives: [
      'Few-shot prompting provides examples per request without a training job.',
      'Continued pretraining uses domain text rather than supervised target responses.',
    ],
    remember: [
      'Evaluate retrieval relevance separately from whether the answer is supported.',
      'Retrieval and fine-tuning can be combined.',
    ],
    traps: [
      'A vector store is not an access-control system; retrieve only material the caller may see.',
    ],
    verdict:
      'If tomorrow’s policy revision must appear in tomorrow’s answer, update the retrieval source.',
  },
  snippet: {
    language: 'json',
    label: 'Illustrative retrieved evidence supplied with a question',
    code: `{
  "question": "When can I change my benefit selection?",
  "passages": [{
    "source": "handbook-v4#enrollment",
    "text": "Changes are accepted during open enrollment."
  }]
}`,
  },
  relatedServices: ['aif-prompt-engineering', 'aif-bedrock', 'aif-model-evaluation'],
});
