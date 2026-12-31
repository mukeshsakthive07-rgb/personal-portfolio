import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  House,
  ArrowLeft,
  Search
} from "lucide-react";
import SEO from "../components/seo/SEO";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
      <SEO title="Page Not Found" noindex={true} path="/404" />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-8xl font-bold text-purple-500 md:text-9xl"
      >
        404
      </motion.p>

      <Search
        size={32}
        className="mt-5 text-purple-400"
      />

      <h1 className="mt-4 text-3xl font-semibold text-white">
        Page not found
      </h1>

      <p className="mt-3 max-w-md leading-7 text-zinc-400">
        The page you are looking for does not exist or may have moved.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 text-sm text-white hover:bg-purple-500"
        >
          <House size={18} />
          Home
        </Link>

        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm text-zinc-300 hover:border-purple-500"
        >
          <ArrowLeft size={18} />
          View Projects
        </Link>
      </div>
    </section>
  );
}
