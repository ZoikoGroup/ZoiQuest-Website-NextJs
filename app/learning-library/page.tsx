import type { Metadata } from "next";
import { Manrope, Onest } from "next/font/google";
import {
  AccessibleLearning,
  EditorialWorkflow,
  Faq,
  Hero,
  InsideTutorial,
  KeepGoing,
  LearningPaths,
  LevelsBand,
  MethodLesson,
  SampleDataTrust,
  StartHere,
  TopicsGrid,
  WaysToLearn,
  WhatWontAppear,
  WorkedExample,
} from "@/components/learning-library";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
});

const onestHero = Onest({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-onest-hero",
});

export const metadata: Metadata = {
  title: "Learning Library | ZoiQuest",
  description:
    "Learn SEO, answer engines and AI search step by step with tutorials, worked examples, clear prerequisites, and accessible formats.",
};

export default function LearningLibraryPage() {
  return (
    <div className={`${manrope.className} ${manrope.variable} ${onestHero.variable}`}>
      <Hero />
      <WaysToLearn />
      <LearningPaths />
      <TopicsGrid />
      <LevelsBand />
      <StartHere />
      <InsideTutorial />
      <WorkedExample />
      <MethodLesson />
      <SampleDataTrust />
      <WhatWontAppear />
      <AccessibleLearning />
      <EditorialWorkflow />
      <KeepGoing />
      <Faq />
    </div>
  );
}
