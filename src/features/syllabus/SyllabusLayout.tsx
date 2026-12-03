import { Outlet } from 'react-router-dom';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { SyllabusSidebar } from '@/components/syllabus/SyllabusSidebar';
import { selectSidebarOpen, useUiStore } from '@/stores/uiStore';

export function SyllabusLayout() {
  const sidebarOpen = useUiStore(selectSidebarOpen);
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);

  return (
    <div className="container-page py-8">
      <div className="mb-4 flex items-center justify-between gap-3 lg:hidden">
        <h1 className="text-lg font-semibold">Syllabus</h1>
        <button
          type="button"
          onClick={toggleSidebar}
          className="inline-flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-sm text-text-muted"
        >
          {sidebarOpen ? (
            <PanelLeftClose className="h-4 w-4" />
          ) : (
            <PanelLeftOpen className="h-4 w-4" />
          )}
          {sidebarOpen ? 'Hide nav' : 'Show nav'}
        </button>
      </div>
      <div className="flex flex-col gap-8 lg:flex-row">
        <SyllabusSidebar />
        <div className="min-w-0 flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
