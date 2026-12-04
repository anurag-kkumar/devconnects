import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaTwitter, FaYoutube, FaDiscord } from 'react-icons/fa';

const social = [
  { label: 'GitHub', href: 'https://github.com', Icon: FaGithub },
  { label: 'LinkedIn', href: 'https://linkedin.com', Icon: FaLinkedin },
  { label: 'X', href: 'https://x.com', Icon: FaTwitter },
  { label: 'YouTube', href: 'https://youtube.com', Icon: FaYoutube },
  { label: 'Discord', href: 'https://discord.com', Icon: FaDiscord },
];

const linkClass = 'block py-1.5 text-slate-300 hover:text-orange-300 transition';

function Footer() {
  return (
    <footer className="bg-[#0B1220] text-white mt-auto">
      <div className="container mx-auto px-6 pt-16 pb-8">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="max-w-xs">
            <h3 className="font-display text-2xl font-bold">DEV<span className="text-orange-400">Connect</span></h3>
            <p className="mt-3 text-slate-300 leading-relaxed">
              A community where developers find teammates, mentors, and momentum.
            </p>
            <div className="mt-5 flex gap-2.5">
              {social.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-orange-700 transition"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-16">
            <div>
              <p className="font-semibold mb-2">Company</p>
              <Link to="/" className={linkClass}>About</Link>
              <Link to="/" className={linkClass}>FAQs</Link>
              <Link to="/" className={linkClass}>Contact</Link>
            </div>
            <div>
              <p className="font-semibold mb-2">Community</p>
              <a href="https://github.com" className={linkClass}>GitHub</a>
              <Link to="/home_eventslist" className={linkClass}>Events</Link>
              <Link to="/" className={linkClass}>Blog</Link>
            </div>
            <div>
              <p className="font-semibold mb-2">Legal</p>
              <Link to="/" className={linkClass}>Terms</Link>
              <Link to="/" className={linkClass}>Privacy</Link>
            </div>
          </div>
        </div>

        <p className="mt-12 border-t border-white/10 pt-6 text-sm text-slate-400">
          &copy; {new Date().getFullYear()} DEVConnect. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
