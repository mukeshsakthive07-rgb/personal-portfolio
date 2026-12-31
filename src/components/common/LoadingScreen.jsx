import {
  motion,
  useReducedMotion
} from "framer-motion";

export default function LoadingScreen() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09090B]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      role="status"
      aria-label="Loading portfolio"
    >
      <motion.div
        initial={reduceMotion ? false : { scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex h-20 w-20 items-center justify-center rounded-3xl border border-purple-500/40 bg-purple-500/10 text-4xl font-bold text-purple-400"
      >
        M
      </motion.div>

      <p className="mt-6 font-display text-xl font-semibold tracking-[0.3em] text-white">
        MUKESH
      </p>

      <div className="mt-6 h-1 w-36 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full bg-purple-500"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          style={{ originX: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.8 }}
        />
      </div>
    </motion.div>
  );
}
