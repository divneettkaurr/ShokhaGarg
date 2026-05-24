import { motion } from 'framer-motion';
import { Github, Instagram, Linkedin, Twitter } from 'lucide-react';

const socialLinks = [
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Github, label: 'GitHub', href: '#' },
];

function Footer() {
  return (
    <footer className="relative z-20 border-t border-white/10 bg-slate-950/40 px-4 py-10 backdrop-blur-lg sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          {socialLinks.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="group relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 backdrop-blur-xl transition-colors duration-300 hover:text-white"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.12 * index, duration: 0.55 }}
                whileHover={{ y: -4, scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                <span className="absolute inset-0 rounded-2xl border border-cyan-300/0 transition duration-300 group-hover:border-cyan-300/40 group-hover:shadow-[0_0_24px_rgba(34,211,238,0.22)]" />
                <Icon className="h-5 w-5" />
              </motion.a>
            );
          })}
        </div>

        <p className="text-center text-sm text-slate-400">
          © 2026 COMPANY NAME. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
