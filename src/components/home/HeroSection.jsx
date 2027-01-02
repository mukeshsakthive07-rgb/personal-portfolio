import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import Button from '../common/Button';
import HeroPhoto from '../common/HeroPhoto';

export default function HeroSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden px-5 py-12 sm:px-6 sm:py-20 md:py-28">

      <div aria-hidden="true" className="absolute right-0 top-0 -z-10 h-72 w-72 rounded-full bg-primary/10 blur-[120px] sm:h-96 sm:w-96" />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16"
      >

        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.28em] text-secondary sm:mb-5 sm:text-sm sm:tracking-[0.3em]">
            Learn. Build. Innovate.
          </p>

          <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
            Hello, I'm
            <br />
            <span className="text-primary">MUKESH.</span>
          </h1>

          <p className="mt-4 text-lg text-white sm:mt-6 sm:text-xl">
            Electronics & Communication Engineering Student
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary sm:mt-4 sm:text-base">
            Exploring artificial intelligence, machine learning, electronics and software development through practical projects.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
            <Button to="/projects" className="flex-1 sm:flex-initial">
              View Projects <ArrowRight size={18} />
            </Button>

            <Button to="/resume" variant="secondary" className="flex-1 sm:flex-initial">
              <Download size={18} /> View Resume
            </Button>
          </div>
        </div>

        <div className="order-first flex justify-center lg:order-last">
          <HeroPhoto />
        </div>

      </motion.div>
    </section>
  );
}
