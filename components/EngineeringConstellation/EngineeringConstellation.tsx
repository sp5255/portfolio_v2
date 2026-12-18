// "use client";
// import React, { useState } from "react";
// import "./EngineeringConstellation.css";

// const branches = [
//   {
//     id: "frontend",
//     label: "Frontend Engineering",
//     color: "#9ee879",
//     x: 125,
//     y: 125,
//     skills: [
//       ["React.js", "react"],
//       ["Next.js", "nextdotjs"],
//       ["TypeScript", "typescript"],
//       ["JavaScript", "javascript"],
//       ["Redux Toolkit", "redux"],
//       ["React Query", "tanstackquery"],
//     ],
//   },
//   {
//     id: "foundations",
//     label: "Web Foundations",
//     color: "#8bd7d0",
//     x: 125,
//     y: 570,
//     skills: [
//       ["HTML5", "html5"],
//       ["CSS3", "css"],
//       ["SCSS", "sass"],
//     ],
//   },
//   {
//     id: "backend",
//     label: "Backend & Data",
//     color: "#e8c783",
//     x: 875,
//     y: 125,
//     skills: [
//       ["Node.js", "nodedotjs"],
//       ["Express.js", "express"],
//       ["MongoDB", "mongodb"],
//       ["REST APIs", null],
//     ],
//   },
//   {
//     id: "realtime",
//     label: "Real-time Systems",
//     color: "#c49df2",
//     x: 875,
//     y: 365,
//     skills: [
//       ["WebSockets", null],
//       ["Pusher", "pusher"],
//     ],
//   },
//   {
//     id: "tooling",
//     label: "Developer Tooling",
//     color: "#8eb6f1",
//     x: 700,
//     y: 625,
//     skills: [
//       ["Git", "git"],
//       ["GitHub", "github"],
//       ["GitHub Actions", "githubactions"],
//       ["Linux", "linux"],
//     ],
//   },
//   {
//     id: "additional",
//     label: "Additional Technologies",
//     color: "#e5a6b5",
//     x: 300,
//     y: 625,
//     skills: [
//       ["Ruby on Rails", "rubyonrails"],
//       ["ERB", null],
//       ["Algolia", "algolia"],
//       ["A/B Testing", null],
//     ],
//   },
//   {
//     id: "styling",
//     label: "UI & Styling",
//     color: "#e4bd83",
//     x: 500,
//     y: 95,
//     skills: [
//       ["Tailwind CSS", "tailwindcss"],
//       ["Material UI", "mui"],
//       ["Chakra UI", "chakraui"],
//     ],
//   },
// ];

// const positions = {
//   frontend: [
//     [65, 45],
//     [65, 110],
//     [65, 175],
//     [185, 45],
//     [185, 110],
//     [185, 175],
//   ],
//   foundations: [
//     [65, 520],
//     [125, 570],
//     [185, 520],
//   ],
//   backend: [
//     [815, 45],
//     [815, 110],
//     [815, 175],
//     [935, 110],
//   ],
//   realtime: [
//     [815, 335],
//     [935, 335],
//   ],
//   tooling: [
//     [640, 570],
//     [700, 570],
//     [760, 570],
//     [700, 680],
//   ],
//   additional: [
//     [240, 570],
//     [300, 570],
//     [360, 570],
//     [300, 680],
//   ],
//   styling: [
//     [440, 35],
//     [500, 35],
//     [560, 35],
//   ],
// };

// const root = { x: 500, y: 350 };

// function Logo({ slug, name, color }) {
//   if (!slug) {
//     return (
//       <text
//         textAnchor="middle"
//         dominantBaseline="central"
//         fill={color}
//         fontSize="12"
//         fontWeight="700"
//       >
//         {name.slice(0, 2).toUpperCase()}
//       </text>
//     );
//   }

//   return (
//     <image
//       href={`https://cdn.simpleicons.org/${slug}`}
//       x="-11"
//       y="-11"
//       width="22"
//       height="22"
//       preserveAspectRatio="xMidYMid meet"
//     />
//   );
// }

// export default function EngineeringConstellation() {
//   const [active, setActive] = useState<any>(null);

//   const selectedBranch = branches.find((branch) => branch.id === active);

//   const selectedSkill = active?.startsWith("skill:") ? active.slice(6) : null;

//   return (
//     <section className="constellation">
//       <div className="constellation-heading">
//         <span className="eyebrow">// 05 — ENGINEERING CONSTELLATION</span>
//         <h2>A universe of technologies.</h2>
//         <p>The technologies, tools and systems behind the products I build.</p>
//       </div>

//       <div className="constellation-canvas">
//         <svg
//           className="constellation-svg"
//           viewBox="0 0 1000 760"
//           role="group"
//           aria-label="Interactive engineering technology tree"
//         >
//           <defs>
//             <radialGradient id="coreGlow">
//               <stop offset="0%" stopColor="#a4ed7b" stopOpacity=".2" />
//               <stop offset="100%" stopColor="#a4ed7b" stopOpacity="0" />
//             </radialGradient>
//             <filter id="nodeGlow">
//               <feGaussianBlur stdDeviation="4" result="blur" />
//               <feMerge>
//                 <feMergeNode in="blur" />
//                 <feMergeNode in="SourceGraphic" />
//               </feMerge>
//             </filter>
//           </defs>

//           {/* Background constellation */}
//           <circle
//             cx="500"
//             cy="350"
//             r="165"
//             fill="none"
//             stroke="#819b7b"
//             strokeOpacity=".12"
//             strokeDasharray="3 8"
//           />
//           <circle
//             cx="500"
//             cy="350"
//             r="285"
//             fill="none"
//             stroke="#819b7b"
//             strokeOpacity=".08"
//             strokeDasharray="2 10"
//           />

//           {/* Branch connections */}
//           {branches.map((branch) => (
//             <g key={branch.id}>
//               <path
//                 className={`branch-line ${
//                   active === branch.id ? "active" : ""
//                 }`}
//                 d={`M ${root.x} ${root.y}
//                     Q ${(root.x + branch.x) / 2} ${
//                       branch.y < root.y ? branch.y - 65 : branch.y + 65
//                     }
//                     ${branch.x} ${branch.y}`}
//                 stroke={branch.color}
//                 fill="none"
//                 strokeWidth={active === branch.id ? 2 : 1.2}
//               />

//               <circle cx={branch.x} cy={branch.y} r="5" fill={branch.color} />

//               <text
//                 x={branch.x}
//                 y={branch.y - 25}
//                 fill={branch.color}
//                 textAnchor="middle"
//                 className="branch-title"
//               >
//                 {branch.label}
//               </text>

//               {branch.skills.map(([name, slug], index) => {
//                 const [x, y] = positions[branch.id][index];
//                 const isActive = selectedSkill === name;

//                 return (
//                   <g
//                     key={name}
//                     className={`technology-node ${isActive ? "selected" : ""}`}
//                     transform={`translate(${x}, ${y})`}
//                     role="button"
//                     tabIndex="0"
//                     aria-label={name}
//                     onClick={() => setActive(`skill:${name}`)}
//                     onKeyDown={(event) => {
//                       if (event.key === "Enter" || event.key === " ") {
//                         event.preventDefault();
//                         setActive(`skill:${name}`);
//                       }
//                     }}
//                   >
//                     <line
//                       x1="0"
//                       y1="0"
//                       x2={branch.x - x}
//                       y2={branch.y - y}
//                       stroke={branch.color}
//                       strokeOpacity=".24"
//                       strokeWidth="1"
//                     />

//                     <circle
//                       r="23"
//                       fill="#111b16"
//                       stroke={branch.color}
//                       strokeOpacity={isActive ? "1" : ".55"}
//                       strokeWidth={isActive ? "2" : "1"}
//                     />

//                     <Logo slug={slug} name={name} color={branch.color} />

//                     <text
//                       y="39"
//                       textAnchor="middle"
//                       className="technology-label"
//                     >
//                       {name}
//                     </text>
//                   </g>
//                 );
//               })}
//             </g>
//           ))}

//           {/* Engineering root */}
//           <circle cx="500" cy="350" r="105" fill="url(#coreGlow)" />
//           <circle
//             cx="500"
//             cy="350"
//             r="66"
//             fill="#14241a"
//             stroke="#a4ed7b"
//             strokeWidth="1.5"
//           />
//           <circle
//             cx="500"
//             cy="350"
//             r="57"
//             fill="none"
//             stroke="#a4ed7b"
//             strokeOpacity=".25"
//           />
//           <text
//             x="500"
//             y="345"
//             fill="#a4ed7b"
//             textAnchor="middle"
//             fontSize="13"
//             fontWeight="700"
//           >
//             ENGINEERING
//           </text>
//           <text
//             x="500"
//             y="365"
//             fill="#e7efe8"
//             textAnchor="middle"
//             fontSize="13"
//           >
//             CORE
//           </text>
//         </svg>
//       </div>

//       {/* Selected technology detail */}
//       <div className="constellation-detail" aria-live="polite">
//         {selectedSkill ? (
//           <>
//             <span>SELECTED TECHNOLOGY</span>
//             <strong>{selectedSkill}</strong>
//             <button onClick={() => setActive(null)}>Clear selection</button>
//           </>
//         ) : selectedBranch ? (
//           <>
//             <span>SELECTED BRANCH</span>
//             <strong>{selectedBranch.label}</strong>
//           </>
//         ) : (
//           <>
//             <span>EXPLORE THE CONSTELLATION</span>
//             <strong>Select any technology node</strong>
//           </>
//         )}
//       </div>
//     </section>
//   );
// }
