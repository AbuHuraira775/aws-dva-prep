import { COMPARISON_TABLES } from '@/data/syllabus';
import { Callout } from '@/components/ui/Callout';
import { TableOfContents } from '@/components/syllabus/TableOfContents';

export function ComparisonsPage() {
  const toc = COMPARISON_TABLES.map((table) => ({ id: table.id, title: table.title }));

  return (
    <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_220px]">
      <article>
        <h1 className="text-3xl font-bold">Which service?</h1>
        <p className="mt-3 text-text-muted">
          Quick comparison sheets for common DVA decision points. Prefer the option that matches the
          constraint the question emphasizes (cost, ops, ordering, rotation, traffic shifting).
        </p>
        <Callout tone="info">
          These tables are study aids, not official AWS guidance. Always verify current quotas in
          the docs when a question hinges on a specific limit.
        </Callout>

        {COMPARISON_TABLES.map((table) => (
          <section key={table.id} id={table.id} className="mt-10 scroll-mt-28">
            <h2 className="text-2xl font-semibold">{table.title}</h2>
            <div className="mt-4 overflow-x-auto rounded-xl border border-border">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-bg-elevated text-text-muted">
                  <tr>
                    {table.columns.map((column) => (
                      <th key={column} className="px-4 py-3 font-semibold">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row) => (
                    <tr key={row[0]} className="border-t border-border">
                      {row.map((cell, index) => (
                        <td
                          key={`${row[0]}-${index}`}
                          className={`px-4 py-3 align-top ${index === 0 ? 'font-medium text-text' : 'text-text-muted'}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </article>
      <TableOfContents items={toc} />
    </div>
  );
}
