import { contactLinks, profile } from "../content/profile";

type FooterLink = { label: string; href: string };

const connectLinks = [
  { label: "X", href: contactLinks.x, icon: <path d="M4 4h4l12 16h-4L4 4Zm0 16 7-8m2-2 7-6" /> },
  { label: "LinkedIn", href: contactLinks.linkedin, icon: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v6m0-9v.1m4 8.9v-6m0 2.5a2.5 2.5 0 0 1 5 0V16" /></> },
  { label: "GitHub", href: contactLinks.github, icon: <path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.4c0-1 .1-1.4-.5-2 2.8-.3 5.8-1.4 5.8-6.1A4.7 4.7 0 0 0 19 6.5a4.3 4.3 0 0 0-.1-3.3s-1.1-.3-3.5 1.3a12 12 0 0 0-6.4 0C6.6 2.9 5.5 3.2 5.5 3.2a4.3 4.3 0 0 0-.1 3.3 4.7 4.7 0 0 0-1.3 3.3c0 4.7 3 5.8 5.8 6.1-.5.6-.5 1.2-.5 2v3.4" /> },
  { label: "Email", href: contactLinks.email, icon: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></> },
] as const;

export function ContactFooter({ navigation }: { navigation: readonly FooterLink[] }) {
  return (
    <footer id="contact" className="portfolio-footer">
      <div className="footer-groups">
        <nav aria-labelledby="footer-navigation">
          <h2 id="footer-navigation">Navigate</h2>
          <ul className="footer-navigation" role="list">
            {navigation.map(({ label, href }) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 id="footer-connect">Connect</h2>
          <ul className="footer-connect" role="list" aria-labelledby="footer-connect">
            {connectLinks.map(({ label, href, icon }) => (
              <li key={label}>
                <a href={href} aria-label={label}>
                  <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    {icon}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="footer-copyright">© {new Date().getUTCFullYear()} {profile.name}</p>
    </footer>
  );
}
