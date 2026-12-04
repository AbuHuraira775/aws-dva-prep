import type { ExamDomain } from '@/types/exam';
import type {
  ExamVerdict,
  SyllabusCodeSnippet,
  SyllabusService,
  SyllabusTrack,
} from '@/types/syllabus';

interface CreateServiceInput {
  slug: string;
  name: string;
  domain: ExamDomain;
  track?: SyllabusTrack;
  shortDescription: string;
  likelyDvaC03?: boolean;
  officialDocsUrl: string;
  whatIsIt: string;
  analogy: string;
  capabilities: string[];
  whenToUse: string[];
  architectureExample: string;
  cannotDo: string[];
  examVerdict: ExamVerdict;
  snippet: SyllabusCodeSnippet;
  relatedServices: string[];
}

export function createService(input: CreateServiceInput): SyllabusService {
  return {
    slug: input.slug,
    name: input.name,
    track: input.track ?? 'dva',
    domain: input.domain,
    shortDescription: input.shortDescription,
    likelyDvaC03: input.likelyDvaC03,
    officialDocsUrl: input.officialDocsUrl,
    sections: {
      whatIsIt: input.whatIsIt,
      analogy: input.analogy,
      capabilities: input.capabilities,
      whenToUse: input.whenToUse,
      architectureExample: input.architectureExample,
      cannotDo: input.cannotDo,
      examVerdict: input.examVerdict,
      snippet: input.snippet,
      relatedServices: input.relatedServices,
    },
  };
}
