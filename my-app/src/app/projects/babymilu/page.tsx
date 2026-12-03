import type { Metadata } from "next";
import BabyMiluStory from "./BabyMiluStory";

export const metadata: Metadata = {
  title: "What do we owe people who welcome our AI into their lives? — BabyMilu | Yán Fēng",
  description:
    "BabyMilu, told from left to right: a shared question, a GoPro inside Kuromi, prototypes, factory floors, people's homes, and the responsibilities that remain.",
};

export default function BabyMiluPage() {
  return <BabyMiluStory />;
}
