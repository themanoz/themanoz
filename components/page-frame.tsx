import type { ReactNode } from "react";

export function PageFrame({ children, header, footer, contentClassName }: {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
  contentClassName?: string;
}) {
  const content = (
    <>
      {header}
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
    </>
  );

  return (
    <div className="page-frame">
      <a className="skip-link" href="#main-content">Skip to content</a>
      {contentClassName ? <div className={contentClassName}>{content}</div> : content}
      {footer}
    </div>
  );
}
