import React from "react";
import Link from "next/link";
import { ReturnLink } from "@/components/HomeReturn";

export const metadata = {
  title: "What would make cooperation the rational choice? — Yán Fēng",
};

export default function MultiPage() {
  return (
    <main className="essay-page">
      <ReturnLink className="essay-back" />
      {/* Content Grid */}
      <div className="essay-content">
        {/* Title Section */}
        <p className="essay-dek">Multi-agent research</p>
        <h1 className="col-span-12 text-6xl text-left mb-8">
          What would make cooperation the rational choice?
        </h1>
        <p className="essay-dek">
          Get It Cooperating: Enhancing Generative Agent Cooperation with
          Commitment Devices
        </p>
        <figure className="essay-hero essay-hero-multi-agent">
          <img
            src="/images/agent.jpg"
            alt="Agents in a simulated game environment"
          />
        </figure>

        {/* Time and Collaborator Section */}
        <div className="col-span-12 text-left mb-10">
          <p>
            <strong>Time:</strong> 2023
          </p>
          <p>
            <strong>Publication</strong> 2024 ICML Agentic Markets Workshop
          </p>
          <p>
            <strong>Collaborators:</strong> Xinyuan Sun, Qitian Hu, Nan Jiang
          </p>
          <p>
            <strong>Sponsor:</strong> Flashbots
          </p>
          <p>
            <strong>Paper:</strong>{" "}
            <Link
              href="https://openreview.net/pdf/36430ccfabce0520a279f42165b931577f2d1c67.pdf"
              className="underline text-black hover:text-gray-700"
              target="_blank"
            >
              View Paper
            </Link>
          </p>
        </div>

        {/* Summary Section */}
        <h2 className="col-span-12 text-4xl font-bold text-left mb-6">
          Summary
        </h2>
        <p className="col-span-12 text-lg text-left mb-10">
          How can agents collaborate when following their individual interests
          can leave everyone worse off, as in the Prisoner’s Dilemma?
        </p>
        <p className="col-span-12 text-lg text-left mb-10">
          This paper examines the effectiveness of CDs in fostering cooperative
          behavior among LLM agents within game-theoretic contexts. We
          investigate the ability of LLM agents to utilize CDs to achieve
          socially optimal outcomes while balancing their individual interests.
        </p>
        <p className="col-span-12 text-lg text-left mb-10">
          Our experimental range includes various game structures, such as the
          classic Prisoner’s Dilemma, Public Goods games, and the more complex
          dynamic Harvest game. We introduce a framework for agents to use CDs
          in these games to achieve higher socially optimal outcomes.
        </p>
        <p className="col-span-12 text-lg text-left mb-10">
          Our preliminary experiments show that in simpler game scenarios,
          agents successfully use CDs to reach socially optimal outcomes (the
          new Nash Equilibrium of the game with CDs). In more complex dynamic
          games, however, agents exhibit limitations in strategically applying
          CDs, resulting in more nuanced performance improvements. These
          findings suggest that while commitment devices can enhance cooperation
          among generative agents, further work in fundamental model-level
          improvement is necessary for optimal results in complex, realistic
          game scenarios.
        </p>
      </div>
    </main>
  );
}
