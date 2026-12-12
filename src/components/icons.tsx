import type { ReactNode } from "react";

type IconProps = { className?: string };

function LineIcon({ className = "nav-icon", children }: IconProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export const DashboardIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </LineIcon>
);

export const ClientsIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <circle cx="9" cy="8" r="3.6" />
    <path d="M2.5 20v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1M16 4.6a3.6 3.6 0 0 1 0 6.8M18 14.5a5 5 0 0 1 3.5 4.8v.7" />
  </LineIcon>
);

export const CalendarIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <rect x="3" y="5" width="18" height="16" rx="3" />
    <path d="M7 3v4m10-4v4M3 10h18M8 14h2m4 0h2m-8 3.5h2" />
  </LineIcon>
);

export const AnalyticsIcon = (props: IconProps) => (
  <LineIcon {...props}><path d="M3 3v17a1 1 0 0 0 1 1h17M8 16v-5m5 5V4m5 12V8" /></LineIcon>
);

export const CareTeamIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <path d="M12 21 4 13C-2 6 6 0 12 6c6-6 14 0 8 7Z" />
    <path d="M9 11.5h6m-3-3v6" />
  </LineIcon>
);

export const SettingsIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <path d="m9.5 4 .7-2h3.6l.7 2 2.8 1.6 2.1-.4 1.8 3.2-1.4 1.5v4.2l1.4 1.5-1.8 3.2-2.1-.4-2.8 1.6-.7 2h-3.6l-.7-2-2.8-1.6-2.1.4-1.8-3.2 1.4-1.5V9.9L2.8 8.4l1.8-3.2 2.1.4Z" />
    <circle cx="12" cy="12" r="3.4" />
  </LineIcon>
);

export const AboutIcon = ({ className = "toolbar-icon" }: IconProps) => (
  <LineIcon className={className}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M11 11h1v5m-1.5 0h3M12 7.5v.2" />
  </LineIcon>
);

export const SignOutIcon = (props: IconProps) => (
  <LineIcon {...props}><path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5m-1-8h12m-4-4 4 4-4 4" /></LineIcon>
);

export const NoteIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10Zm0 0v7h7M8 14h8m-8 3h5" />
  </LineIcon>
);

export const FolderIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <path d="M2 6a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Zm0 4h20" />
  </LineIcon>
);

export const ClipboardIcon = (props: IconProps) => (
  <LineIcon {...props}>
    <rect x="8" y="2" width="8" height="5" rx="2" />
    <path d="M8 4.5H6a2 2 0 0 0-2 2V20a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6.5a2 2 0 0 0-2-2h-2M8.5 14l2.5 2.5 5-5" />
  </LineIcon>
);

export const SearchIcon = ({ className = "toolbar-icon" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M10.5 4a6.5 6.5 0 1 0 4.03 11.6l4.44 4.44 1.41-1.41-4.44-4.44A6.5 6.5 0 0 0 10.5 4Zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z" fill="currentColor" />
  </svg>
);

export const SortIcon = ({ className = "toolbar-icon" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M7 6h10v2H7V6Zm-2 5h14v2H5v-2Zm4 5h6v2H9v-2Z" fill="currentColor" />
  </svg>
);

export const PlusIcon = ({ className = "toolbar-icon" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6V5Z" fill="currentColor" />
  </svg>
);

export const CollapseIcon = ({ collapsed }: { collapsed: boolean }) => (
  <svg viewBox="0 0 24 24" className="collapse-icon" aria-hidden="true">
    {collapsed ? (
      <path d="m9 6 6 6-6 6-1.4-1.4 4.6-4.6-4.6-4.6L9 6Z" fill="currentColor" />
    ) : (
      <path d="m15 6 1.4 1.4-4.6 4.6 4.6 4.6L15 18l-6-6 6-6Z" fill="currentColor" />
    )}
  </svg>
);
