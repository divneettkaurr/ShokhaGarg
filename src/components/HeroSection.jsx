import { motion } from 'framer-motion';
import { ArrowRight, Mail, ShieldCheck, Sparkles, Zap } from 'lucide-react';

const floatingCards = [
  {
    title: 'Future-ready',
    icon: Sparkles,
    copy: 'Designed for modern teams and ambitious launches.',
    className: 'left-[5%] top-[22%] hidden xl:block',
  },
  {
    title: 'Fast rollout',
    icon: Zap,
    copy: 'Built for momentum with thoughtful product execution.',
    className: 'right-[7%] top-[26%] hidden lg:block',
  },
  {
    title: 'Trusted launch',
    icon: ShieldCheck,
    copy: 'Security, polish, and confidence from day one.',
    className: 'bottom-[14%] right-[14%] hidden xl:block',
  },
];

function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center px-4 pb-20 pt-32 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-7xl place-items-center">
        {floatingCards.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.div
              key={card.title}
              className={`absolute ${card.className} max-w-xs rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-2xl`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.15, duration: 0.8 }}
              whileHover={{ y: -6, scale: 1.02 }}
            >
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 shadow-glow">
                <Icon className="h-5 w-5" />
              </div>
              <p className="mb-2 font-display text-lg text-white">{card.title}</p>
              <p className="text-sm leading-6 text-slate-300/80">{card.copy}</p>
            </motion.div>
          );
        })}

        <div className="relative text-center">
          <motion.div
            className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 backdrop-blur-xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.35 }}
          >
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,0.9)]" />
            Launching a refined digital experience
          </motion.div>

          <motion.div
            className="absolute inset-x-0 top-8 -z-10 mx-auto h-52 w-[88%] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.25),rgba(139,92,246,0.18),transparent_72%)] blur-3xl"
            animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.78, 0.45] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.h1
            className="font-display text-5xl font-semibold uppercase tracking-[0.32em] text-white sm:text-7xl lg:text-[7rem]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.45 }}
          >
            Coming Soon
          </motion.h1>

          <motion.p
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300/80 sm:text-lg"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.58 }}
          >
            We&apos;re building something amazing. Stay tuned for the launch.
          </motion.p>

          <motion.form
            id="notify"
            className="mx-auto mt-10 flex w-full max-w-2xl flex-col gap-3 rounded-[2rem] border border-white/10 bg-white/5 p-3 shadow-[0_20px_80px_rgba(15,23,42,0.45)] backdrop-blur-2xl sm:flex-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.7 }}
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="flex flex-1 items-center gap-3 rounded-[1.4rem] border border-white/10 bg-slate-950/60 px-4 py-4">
              <Mail className="h-5 w-5 text-cyan-300" />
              <input
                type="email"
                placeholder="Enter your email for launch updates"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500 sm:text-base"
                aria-label="Email address"
              />
            </div>

            <motion.button
              type="submit"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[1.4rem] border border-cyan-300/30 bg-gradient-to-r from-cyan-400/90 via-sky-400/90 to-violet-500/90 px-6 py-4 font-medium text-slate-950 shadow-[0_0_35px_rgba(56,189,248,0.3)] transition-transform duration-300"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.45),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute inset-0 rounded-[1.4rem] border border-white/30" />
              <span className="relative">Notify Me</span>
              <ArrowRight className="relative h-4 w-4" />
            </motion.button>
          </motion.form>

          <motion.div
            className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-4 text-sm text-slate-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.95, duration: 0.8 }}
          >
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-lg">
              Premium branding system
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-lg">
              Responsive across every device
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-lg">
              Crafted with elegant motion
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
