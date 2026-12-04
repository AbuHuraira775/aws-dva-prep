import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-7xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
      <p className="mt-3 max-w-md text-text-muted">
        That route is not part of Cert Prep. Head back to the landing page or jump into the exam
        library.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="no-underline">
          <Button variant="primary">Go home</Button>
        </Link>
        <Link to="/exams" className="no-underline">
          <Button variant="secondary">Browse exams</Button>
        </Link>
      </div>
    </div>
  );
}
