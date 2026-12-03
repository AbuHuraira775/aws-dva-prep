import { Link } from 'react-router-dom';
import { Logo } from '@/components/layout/Logo';

const footerLinks = [
  { to: '/exams', label: 'Practice Exams' },
  { to: '/syllabus', label: 'Syllabus' },
  { to: '/study', label: 'Study Checklist' },
  { to: '/history', label: 'History' },
] as const;

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-bg-elevated">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-md text-sm leading-relaxed text-text-muted">
            Original practice content for AWS Certified Developer – Associate (DVA-C02) and
            predicted DVA-C03. Built for developers who want confident, exam-ready preparation.
          </p>
          <p className="text-xs text-text-subtle">
            Not affiliated with Amazon Web Services. AWS and related marks are trademarks of
            Amazon.com, Inc. or its affiliates.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:justify-self-end">
          <div>
            <h2 className="mb-3 text-sm font-semibold text-text">Product</h2>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-text-muted no-underline hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-3 text-sm font-semibold text-text">Exam focus</h2>
            <ul className="space-y-2 text-sm text-text-muted">
              <li>DVA-C02 practice</li>
              <li>DVA-C03 predicted</li>
              <li>40+ AWS services</li>
              <li>4 exam domains</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-4 text-xs text-text-subtle sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} DVA Prep. Original practice content.</span>
          <span>Pass with confidence — study smart, not just harder.</span>
        </div>
      </div>
    </footer>
  );
}
