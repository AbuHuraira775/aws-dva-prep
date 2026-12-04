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
            Original practice content for AWS DVA-C02/C03, AWS AI Practitioner (AIF-C01), and
            Couchbase Associate Python Developer (CB130py).
          </p>
          <p className="text-xs text-text-subtle">
            Not affiliated with Amazon Web Services or Couchbase. AWS, Couchbase, and related marks
            are trademarks of their respective owners.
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
              <li>DVA-C02 / DVA-C03</li>
              <li>AIF-C01 AI Practitioner</li>
              <li>CB130py Couchbase</li>
              <li>40+ AWS services</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-4 text-xs text-text-subtle sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Cert Prep. Original practice content.</span>
          <span>Pass with confidence — study smart, not just harder.</span>
        </div>
      </div>
    </footer>
  );
}
