import type { ReactNode } from "react";

export function PageFrame({ children, header, footer }: {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="page-frame">
      <a className="skip-link" href="#main-content">Skip to content</a>
      {header}
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      {footer}
    </div>
  );
}
