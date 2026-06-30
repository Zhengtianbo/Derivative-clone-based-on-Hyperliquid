import type { ReactNode } from 'react';

interface DashboardLayoutProps {
  title: string;
  subtitle?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
}

export default function DashboardLayout({ title, subtitle, actions, children }: DashboardLayoutProps) {
  return (
    <div className="min-h-full p-6 space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">{title}</h1>
          {subtitle && <p className="text-sm mt-1" style={{ color: '#9CA3AF' }}>{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
      </div>
      {children}
    </div>
  );
}
