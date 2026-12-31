import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download, Code2 } from 'lucide-react';
import Button from '../common/Button';

export default function HeroSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden px-6 py-24 md:py-32">

      <div aria-hidden="true" className="absolute right-0 top-0 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2"
      >

        <div>
          <p className="mb-5 text-sm uppercase tracking-[0.3em] text-secondary">
            Learn. Build. Innovate.
          </p>

          <h1 className="font-heading text-5xl font-bold leading-tight md:text-6xl">
            Hello, I'm
            <br />
            <span className="text-primary">MUKESH.</span>
          </h1>

          <p className="mt-6 text-xl text-white">
            Electronics & Communication Engineering Student
          </p>

          <p className="mt-4 max-w-xl leading-relaxed text-text-secondary">
            Exploring artificial intelligence, machine learning, electronics and software development through practical projects.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button to="/projects">
              View Projects <ArrowRight size={18} />
            </Button>

            <Button to="/resume" variant="secondary">
              <Download size={18} /> View Resume
            </Button>
          </div>
        </div>

        <div aria-hidden="true" className="flex justify-center">
          <div className="flex aspect-square w-full max-w-sm items-center justify-center rounded-3xl border border-primary/30 bg-card shadow-[0_0_80px_rgba(139,92,246,0.15)]">
            <Code2 size={120} strokeWidth={1} className="text-primary" />
          </div>
        </div>

      </motion.div>
    </section>
  );
}
