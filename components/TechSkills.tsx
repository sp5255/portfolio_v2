"use client";

import type { ComponentType, SVGProps } from "react";

import type { Skill, SkillCluster, SkillIconName } from "@/lib/data";
import { skillClusters } from "@/lib/data";
import {
  ChakraUIIcon,
  CssIcon,
  ExpressJSIcon,
  GitHubActionsIcon,
  GitHubIcon,
  GitIcon,
  HtmlIcon,
  JavaScriptIcon,
  LinuxIcon,
  MaterialUIIcon,
  MongoDBIcon,
  NextIcon,
  NodeJSIcon,
  ReactIcon,
  ReactQueryIcon,
  ReduxIcon,
  RestAPIIcon,
  ScssIcon,
  TailwindIcon,
  Typescript,
  WebSocketIcon,
} from "@/icons";
import { Reveal, RevealLines, StaggerGroup, StaggerItem } from "./motion";

const skillIcons = {
  javascript: JavaScriptIcon,
  typescript: Typescript,
  html: HtmlIcon,
  css: CssIcon,
  scss: ScssIcon,
  react: ReactIcon,
  next: NextIcon,
  redux: ReduxIcon,
  reactQuery: ReactQueryIcon,
  tailwind: TailwindIcon,
  materialUI: MaterialUIIcon,
  chakraUI: ChakraUIIcon,
  node: NodeJSIcon,
  express: ExpressJSIcon,
  mongoDB: MongoDBIcon,
  restAPI: RestAPIIcon,
  webSocket: WebSocketIcon,
  git: GitIcon,
  github: GitHubIcon,
  githubActions: GitHubActionsIcon,
  linux: LinuxIcon,
} satisfies Record<
  SkillIconName,
  ComponentType<SVGProps<SVGSVGElement>>
>;

function SkillItem({ skill }: { skill: Skill }) {
  const Icon = skillIcons[skill.icon];

  return (
    <StaggerItem>
      <div className="group flex flex-col items-center gap-2">
        {/* Circular technology logo */}
        <div
          className="
            relative flex p-2
            items-center justify-center
            rounded-full border border-(--node-line)
          
            transition-all duration-300
            group-hover:-translate-y-1
            group-hover:scale-110
          "
        >
          <Icon aria-hidden="true" />
        </div>

        {/* Technology name */}
        <span
          className="
            max-w-25 text-center
            text-xs font-medium tracking-wide
            text-(--fg)
            transition-colors duration-300
            group-hover:text-(--accent)
          "
        >
          {skill.name}
        </span>
      </div>
    </StaggerItem>
  );
}

function SkillCluster({
  cluster,
  index,
}: {
  cluster: SkillCluster;
  index: number;
}) {
  return (
    <Reveal delay={index * 0.08} y={24}>
      <section
        className="
          h-full rounded-lg border
           p-5
          border-(--line) hover:border-(--node-line)
          transition-all duration-300
          hover:bg-(--card)
        "
      >
        {/* Cluster heading */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-lg bg-(--accent)" />

            <p
              className="
                text-xs font-semibold uppercase text-(--fg)
                tracking-[0.18em]
              "
            >
              {cluster.title}
            </p>
          </div>

          <span className="text-[10px] tracking-wider muted">
            {String(cluster.skills.length).padStart(2, "0")} SKILLS
          </span>
        </div>

        {/* Animated technology logos */}
        <StaggerGroup
          className="
            grid grid-cols-3 gap-x-3 gap-y-7
            sm:grid-cols-4
          "
          stagger={0.07}
          delay={0.05}
        >
          {cluster.skills.map((skill) => (
            <SkillItem key={skill.name} skill={skill} />
          ))}
        </StaggerGroup>
      </section>
    </Reveal>
  );
}

export default function TechnicalSkills() {
  return (
    <section className="section">
      <Reveal y={10}>
        <div className="eyebrow">{"// 05. TECHNOLOGY ECOSYSTEM"}</div>
      </Reveal>
      <RevealLines lines={["Connected capabilities."]} />
      <div
        id="technical-skills"
        className="
        relative overflow-hidden border border-(--line)
        rounded-lg
        bg-(--card)/50
        px-5 py-12 
        text-white
        sm:px-8
      "
      >
        {/* Background glow */}
        <div
          className="
          pointer-events-none absolute
          left-1/2 top-20
          h-72 w-72
          -translate-x-1/2
          rounded-full
          bg-(--accent)/6
          blur-[110px]
        "
        />

        <div className="relative mx-auto max-w-5xl">
          {/* Section heading */}
          <div className="mb-12 text-center">
            <Reveal delay={0.1} y={15}>
              <p
                className="
                mb-3 text-[10px] font-semibold
                tracking-[0.3em] accent
              "
              >
                MY DEVELOPER TOOLKIT
              </p>
            </Reveal>
          </div>

          {/* Central developer element */}
          <Reveal
            delay={0.2}
            y={25}
            className="mb-12 flex flex-col items-center"
          >
            <div
              className="
              flex
              items-center justify-center
              rounded-full border border-(--line)
              bg-(--accent)/8
              shadow-[0_0_35px_color-mix(in_srgb,var(--accent)_12%,transparent)] p-5
            "
            >
              {/* Code Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                shapeRendering="geometricPrecision"
                textRendering="geometricPrecision"
                imageRendering="optimizeQuality"
                fillRule="evenodd"
                clipRule="evenodd"
                viewBox="0 0 512 331.617"
                className="fill-(--accent) w-6 h-6"
              >
                <path
                  fillRule="nonzero"
                  d="M271.099 21.308C274.787 6.304 289.956-2.873 304.96.815c15.005 3.688 24.181 18.857 20.493 33.862l-68.491 275.632c-3.689 15.005-18.857 24.181-33.862 20.493-15.005-3.688-24.181-18.857-20.493-33.862l68.492-275.632zm-118.45 224.344c11.616 10.167 12.795 27.834 2.628 39.45-10.168 11.615-27.835 12.794-39.45 2.627L9.544 194.604C-2.071 184.437-3.25 166.77 6.918 155.155c.873-.997 1.8-1.912 2.767-2.75l106.142-93.001c11.615-10.168 29.282-8.989 39.45 2.626 10.167 11.616 8.988 29.283-2.628 39.45l-82.27 72.086 82.27 72.086zm243.524 42.077c-11.615 10.167-29.282 8.988-39.45-2.627-10.167-11.616-8.988-29.283 2.628-39.45l82.27-72.086-82.27-72.086c-11.616-10.167-12.795-27.834-2.628-39.45 10.168-11.615 27.835-12.794 39.45-2.626l106.142 93.001a28.366 28.366 0 012.767 2.75c10.168 11.615 8.989 29.282-2.626 39.449l-106.283 93.125z"
                />
              </svg>
            </div>

            <h3 className="mt-4 text-base font-semibold">Frontend Developer</h3>

            <span
              className="
              mt-1 text-xs
              tracking-[0.2em] muted
            "
            >
              CORE TECHNOLOGY
            </span>

            <div
              className="
              mt-5 h-8 w-px
              bg-linear-to-b
              from-(--accent)/50 to-transparent
            "
            />
          </Reveal>

          {/* Technology clusters */}
          <div className="grid gap-5 md:grid-cols-2">
            {skillClusters.map((cluster, index) => (
              <SkillCluster
                key={cluster.title}
                cluster={cluster}
                index={index}
              />
            ))}
          </div>

          {/* Footer */}
          <Reveal
            delay={0.2}
            y={15}
            className="mt-12 flex items-center justify-center gap-2"
          >
            {/* <Sparkles size={13} className="text-cyan-400" /> */}

            <p
              className="
              text-center text-xs
              tracking-[0.25em] muted
            "
            >
              BUILT WITH CURIOSITY. POWERED BY ENGINEERING.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
