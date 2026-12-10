import { Hero } from "../features/landing/Hero";
import { JustHappened } from "../features/landing/JustHappened";
import { NextUp } from "../features/landing/NextUp";
import { SceneSoFar } from "../features/landing/SceneSoFar";
import { useSharedPosition } from "../lib/position";

/** "/": the hero, the next jams near the visitor, the latest results and the scene in numbers
 * (DESIGN.md §6 Landing). */
export function LandingPage() {
  // Never prompts on load: only a position the visitor already shares is read.
  const [position, setPosition] = useSharedPosition();
  return (
    <>
      <title>BreakingJam</title>
      <Hero position={position} />
      <NextUp position={position} onPosition={setPosition} />
      <JustHappened />
      <SceneSoFar />
    </>
  );
}
