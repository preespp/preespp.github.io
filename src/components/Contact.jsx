const contactLinks = [
  { label: 'preed2027@berkeley.edu', href: 'mailto:preed2027@berkeley.edu' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pree-d/' },
  { label: 'GitHub', href: 'https://github.com/preespp' },
];

const Contact = () => (
  <footer id="contact" className="border-t border-jetLight bg-night font-poppins text-timberWolf">
    <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-16">
      <div>
        <h2 className="text-lg font-semibold text-flashWhite">Contact</h2>
        <p className="mt-1 text-sm text-french">Rev: <time dateTime="2026-11">Nov 2026</time></p>
      </div>
      <nav aria-label="Contact links">
        <ul className="flex flex-wrap items-center gap-x-6">
          {contactLinks.map(({ label, href }) => (
            <li key={href}>
              <a
                className="inline-flex min-h-[44px] items-center text-sm font-medium underline decoration-french underline-offset-4 hover:text-flashWhite focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flashWhite"
                href={href}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </footer>
);

export default Contact;
