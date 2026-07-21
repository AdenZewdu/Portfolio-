function Footer() {
  const year = new Date().getFullYear();

  const socials = [
    { icon: "🐙", href: "https://github.com/", label: "GitHub" },
    { icon: "💼", href: "https://linkedin.com/", label: "LinkedIn" },
    { icon: "🐦", href: "https://twitter.com/", label: "Twitter" },
    { icon: "📧", href: "mailto:adenzewdu91@gmail.com", label: "Email" },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span className="footer-logo">Aden.dev</span>

        <div className="footer-socials">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label={s.label}
              title={s.label}
            >
              {s.icon}
            </a>
          ))}
        </div>

        <p className="footer-copy">
          © {year} Aden. Crafted with ✦ and lots of ☕
        </p>
      </div>
    </footer>
  );
}

export default Footer;