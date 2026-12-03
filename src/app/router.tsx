import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';

const LandingPage = lazy(() =>
  import('@/features/landing/LandingPage').then((m) => ({ default: m.LandingPage })),
);
const NotFoundPage = lazy(() =>
  import('@/features/shared/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);
const ExamLibraryPage = lazy(() =>
  import('@/features/exam/ExamLibraryPage').then((m) => ({ default: m.ExamLibraryPage })),
);
const ExamIntroPage = lazy(() =>
  import('@/features/exam/ExamIntroPage').then((m) => ({ default: m.ExamIntroPage })),
);
const TakeExamPage = lazy(() =>
  import('@/features/exam/TakeExamPage').then((m) => ({ default: m.TakeExamPage })),
);
const ExamReviewPage = lazy(() =>
  import('@/features/exam/ExamReviewPage').then((m) => ({ default: m.ExamReviewPage })),
);
const ResultsPage = lazy(() =>
  import('@/features/results/ResultsPage').then((m) => ({ default: m.ResultsPage })),
);
const HistoryPage = lazy(() =>
  import('@/features/history/HistoryPage').then((m) => ({ default: m.HistoryPage })),
);
const SyllabusLayout = lazy(() =>
  import('@/features/syllabus/SyllabusLayout').then((m) => ({ default: m.SyllabusLayout })),
);
const SyllabusHomePage = lazy(() =>
  import('@/features/syllabus/SyllabusHomePage').then((m) => ({ default: m.SyllabusHomePage })),
);
const ServiceDetailPage = lazy(() =>
  import('@/features/syllabus/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage })),
);
const ComparisonsPage = lazy(() =>
  import('@/features/syllabus/ComparisonsPage').then((m) => ({ default: m.ComparisonsPage })),
);
const StudyPage = lazy(() =>
  import('@/features/study/StudyPage').then((m) => ({ default: m.StudyPage })),
);

function RouteFallback() {
  return (
    <div className="container-page flex min-h-[40vh] items-center justify-center text-sm text-text-muted">
      Loading…
    </div>
  );
}

export function AppRouter() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<LandingPage />} />
          <Route path="exams" element={<ExamLibraryPage />} />
          <Route path="exams/:examId/intro" element={<ExamIntroPage />} />
          <Route path="exams/:examId/take" element={<TakeExamPage />} />
          <Route path="exams/:examId/review" element={<ExamReviewPage />} />
          <Route path="results/:attemptId" element={<ResultsPage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="syllabus" element={<SyllabusLayout />}>
            <Route index element={<SyllabusHomePage />} />
            <Route path="comparisons" element={<ComparisonsPage />} />
            <Route path=":serviceSlug" element={<ServiceDetailPage />} />
          </Route>
          <Route path="study" element={<StudyPage />} />
          <Route path="home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
