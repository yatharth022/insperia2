import { useCallback, useState } from "react";
import Footer from "./Footer";
import Hero from "./Hero";
import Intro from "./Intro";
import Navbar from "./Navbar";
import NeuralCanvas from "./NeuralCanvas";
import Schedule from "./Schedule";
import Testimonials from "./Testimonials";
import "./App.css";

export default function App() {
  const [ready, setReady] = useState(
    () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [runId, setRunId] = useState(0);

  const handleReady = useCallback(() => setReady(true), []);

  return (
    <div className="app-shell">
      <NeuralCanvas />

      <Intro
        ready={ready}
        runId={runId}
        onReady={handleReady}
        onSkip={handleReady}
      />

      <Navbar ready={ready} />

      <main className="main-flow">
        <Hero ready={ready} />
        {ready && (
          <>
            <Schedule />
            <Testimonials />
          </>
        )}
      </main>

      {ready && <Footer />}
    </div>
  );
}
