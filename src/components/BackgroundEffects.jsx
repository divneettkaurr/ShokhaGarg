import { motion } from 'framer-motion';

function BackgroundEffects({ particles }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.3),rgba(2,6,23,0.95)_55%)]" />
      <div className="absolute inset-0 bg-hero-grid bg-[size:72px_72px] opacity-[0.08]" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(6,182,212,0.12),transparent_36%,transparent_64%,rgba(139,92,246,0.16))]" />

      <motion.div
        className="absolute left-1/2 top-24 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-cyan-400/18 blur-[150px]"
        animate={{ scale: [1, 1.12, 1], opacity: [0.28, 0.42, 0.28] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="absolute bottom-12 right-0 h-[28rem] w-[28rem] rounded-full bg-violet-500/16 blur-[140px]"
        animate={{ y: [0, -26, 0], opacity: [0.22, 0.35, 0.22] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute ${particle.size} rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-3xl`}
          style={{ left: particle.left, top: particle.top }}
          animate={{
            y: [0, -24, 0],
            x: [0, 14, 0],
            rotate: [0, 8, 0],
          }}
          transition={{
            duration: 10 + particle.id,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: particle.delay,
          }}
        >
          <div className="absolute inset-[18%] rounded-full border border-cyan-300/10" />
        </motion.div>
      ))}
    </div>
  );
}

export default BackgroundEffects;
