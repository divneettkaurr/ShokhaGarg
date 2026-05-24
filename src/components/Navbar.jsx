import { motion } from 'framer-motion';
import { Bell, Sparkles } from 'lucide-react';

const navItems = ['Home', 'About', 'Services', 'Contact'];

function Navbar() {
  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-30 px-4 py-4 sm:px-6 lg:px-10"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-white/5 px-4 py-3 shadow-[0_12px_40px_rgba(15,23,42,0.35)] backdrop-blur-xl sm:px-6">
        <a href="#home" className="flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 shadow-glow">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/40 via-sky-500/10 to-violet-500/30 blur-md" />
            <Sparkles className="relative h-5 w-5 text-cyan-300" />
          </div>
          <div>
            <p className="font-display text-sm uppercase tracking-[0.38em] text-slate-300/80">
              Shokha Garg
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="group relative text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-white"
            >
              {item}
              <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-cyan-400 to-violet-400 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <motion.a
          href="#notify"
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-cyan-300/25 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-xl transition-colors duration-300 hover:bg-white/14 sm:px-5"
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(103,232,249,0.22),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="absolute inset-0 rounded-full border border-cyan-300/40 shadow-[0_0_25px_rgba(103,232,249,0.25)]" />
          <Bell className="relative h-4 w-4 text-cyan-200" />
          <span className="relative hidden sm:inline">Get Notified</span>
        </motion.a>
      </div>
    </motion.header>
  );
}

export default Navbar;
