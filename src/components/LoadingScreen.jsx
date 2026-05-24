import { motion } from 'framer-motion';

function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeInOut' } }}
    >
      <div className="relative flex flex-col items-center gap-6">
        <motion.div
          className="h-24 w-24 rounded-full border border-cyan-300/20 bg-cyan-400/10 shadow-[0_0_60px_rgba(34,211,238,0.15)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, ease: 'linear', repeat: Infinity }}
        >
          <div className="absolute inset-3 rounded-full border border-dashed border-violet-400/30" />
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.35),transparent_70%)] blur-xl" />
        </motion.div>

        <motion.div
          className="h-1.5 w-40 overflow-hidden rounded-full bg-white/10"
          initial={{ opacity: 0.7 }}
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-500"
            animate={{ x: ['-10%', '110%'] }}
            transition={{ duration: 1.25, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        <p className="font-display text-xs uppercase tracking-[0.4em] text-slate-400">
          Preparing the experience
        </p>
      </div>
    </motion.div>
  );
}

export default LoadingScreen;
