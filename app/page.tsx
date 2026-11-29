import { CurrentFocus } from "@/components/home/CurrentFocus";
import { Hero } from "@/components/home/Hero";
import { JourneyPreview } from "@/components/home/JourneyPreview";
import { LearnedLately } from "@/components/home/LearnedLately";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CurrentFocus />
      <LearnedLately />
      <JourneyPreview />
    </>
  );
}
