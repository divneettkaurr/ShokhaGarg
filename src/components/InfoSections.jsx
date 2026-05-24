import { motion } from 'framer-motion';
import { Layers3, Orbit, Radar } from 'lucide-react';

const sections = [
  {
    id: 'about',
    label: 'About',
    title: 'A launch experience shaped by clarity, speed, and design-led thinking.',
    copy:
      'We are crafting a next-generation brand presence with a premium feel, intentional motion, and a platform built to make first impressions memorable.',
    icon: Orbit,
  },
  {
    id: 'services',
    label: 'Services',
    title: 'Strategy, product storytelling, and digital systems that feel distinctly modern.',
    copy:
      'From identity direction to immersive web experiences, every layer is being tuned to feel polished, adaptable, and ready for high-growth moments.',
    icon: Layers3,
  },
  {
    id: 'contact',
    label: 'Contact',
    title: 'Join the early circle and hear first when the doors open.',
    copy:
      'We are building quietly and carefully. If you want launch updates, partnership opportunities, or first access, the notify list is the best place to start.',
    icon: Radar,
  },
];

function InfoSections() {
  return (
    <section className="relative px-4 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
        {sections.map((section, index) => {
          const Icon = section.icon;

          return (
            <motion.article
              key={section.id}
              id={section.id}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-7 shadow-[0_20px_70px_rgba(15,23,42,0.3)] backdrop-blur-2xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.1 * index }}
              whileHover={{ y: -6 }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.12),transparent_38%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10 text-cyan-300 shadow-glow">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-lg text-white">{section.label}</p>
                  <p className="text-sm text-slate-400">Built for a premium rollout</p>
                </div>
              </div>

              <h2 className="relative mt-8 text-2xl font-semibold leading-tight text-white">
                {section.title}
              </h2>
              <p className="relative mt-4 text-sm leading-7 text-slate-300/78">{section.copy}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export default InfoSections;
