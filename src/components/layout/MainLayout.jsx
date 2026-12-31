import { useEffect, useState } from "react";
import {
  Outlet,
  useLocation
} from "react-router-dom";

import { AnimatePresence } from "framer-motion";

import Navbar from "./Navbar";
import Footer from "./Footer";

import SkipLink from "../accessibility/SkipLink";
import CursorGlow from "../effects/CursorGlow";
import ScrollProgress from "../effects/ScrollProgress";
import BackgroundEffects from "../effects/BackgroundEffects";
import BackToTop from "../effects/BackToTop";
import LoadingScreen from "../common/LoadingScreen";

export default function MainLayout() {
  const location = useLocation();

  const [loading, setLoading] = useState(() => {
    try {
      return sessionStorage.getItem("portfolio-loaded") !== "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!loading) return;

    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem("portfolio-loaded", "true");
      } catch {
        // Storage is optional.
      }

      setLoading(false);
    }, 850);

    return () => window.clearTimeout(timer);
  }, [loading]);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant"
    });
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#09090B] text-white">
      <SkipLink />
      <BackgroundEffects />
      <CursorGlow />
      <ScrollProgress />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          <Outlet />
        </main>

        <Footer />
      </div>

      <BackToTop />

      <AnimatePresence>
        {loading && <LoadingScreen key="loader" />}
      </AnimatePresence>
    </div>
  );
}
