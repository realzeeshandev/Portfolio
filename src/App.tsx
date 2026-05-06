import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Preloader from "./components/Preloader";
import ScrollProgress from "./components/ScrollProgress";

const About = lazy(() => import("./components/About"));
const Skills = lazy(() => import("./components/Skills"));
const Projects = lazy(() => import("./components/Projects"));
const Journey = lazy(() => import("./components/Journey"));
const Contact = lazy(() => import("./components/Contact"));

function SectionFallback() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
      <div className="h-28 animate-pulse rounded-[2rem] bg-white/[0.04]" />
    </div>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 950);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-slate-100 antialiased">
      <ScrollProgress />
      <AnimatePresence>{isLoading ? <Preloader /> : null}</AnimatePresence>
      <Header />
      <main>
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <About />
          <Skills />
          <Projects />
          <Journey />
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
