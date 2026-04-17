import { Hero } from "@/components/sections/Hero";
import { Moment } from "@/components/sections/Moment";
import { Manifesto } from "@/components/sections/Manifesto";
import { Pillars } from "@/components/sections/Pillars";
import { WaysToGive } from "@/components/sections/WaysToGive";
import { Megastar } from "@/components/sections/Megastar";
import { Institution } from "@/components/sections/Institution";
import { Events } from "@/components/sections/Events";
import { Campaigns } from "@/components/sections/Campaigns";
import { DonorWall } from "@/components/sections/DonorWall";
import { Leaderboard } from "@/components/sections/Leaderboard";
import { ThinkTank } from "@/components/sections/ThinkTank";
import { LegacyCTA } from "@/components/sections/LegacyCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Moment />
      <Manifesto />
      <Pillars />
      <WaysToGive />
      <Megastar />
      <Institution />
      <Events />
      <Campaigns />
      <DonorWall />
      <Leaderboard />
      <ThinkTank />
      <LegacyCTA />
    </>
  );
}
