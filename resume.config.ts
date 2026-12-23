import { defineResume } from "./src/resume.ts";

export default defineResume({
  site: {
    url: "https://jawsomejason.github.io/resume/",
    lang: "en-US",
    title: "Resume · LCARS — Jason Featheringham",
    description:
      "Jason Featheringham's resume — Frontend & Design Systems Engineer building fast, consistent, accessible interfaces.",
  },

  theme: {
    ground: "#242626",
    frame: "#3054a5",
    block: "#4f71b7",
    accent: "#97c3e1",
    text: "#dadada",
    dim: "#9f9f9f",
  },

  name: "Jason Featheringham",

  recent: {
    code: "RW",
    title: "Selected Recent Work",
    points: [
      ["Published an open-source library of ", { text: "agent skills", href: "https://github.com/JawsomeJason/agent-skill-library" }, " for coding standards and UI measurement, with a spec linter and 164 tests in CI."],
    ],
  },

  experience: {
    code: "WE",
    title: "Work Experience",
    present: "present",
    roles: [
      {
        employer: "Independent Consultant",
        title: "Frontend & Design Systems Engineer",
        start: "2026-03",
        location: "Philadelphia area, PA (remote)",
        points: [
          ["Built an ", { text: "offline single-file web app", href: "https://github.com/JawsomeJason/interview-kit" }, " in plain JavaScript and CSS, with cascade layers and about 90 design tokens, covered by about 500 tests across Chromium, Firefox and WebKit."],
        ],
      },
      {
        employer: "Kickstarter",
        href: "https://kickstarter.com",
        title: "Senior Front-End Engineer",
        start: "2023-03",
        end: "2026-02",
        location: "New York, NY (remote)",
        points: [
          "Sole engineer on a design team of 5; owned the Kickstarter Design System (KDS) from its inception, in React and TypeScript.",
          "Built a unified design-to-code pipeline with Design and Product teams.",
          "Modernized legacy pages into performant, maintainable React/KDS/Tailwind implementations.",
          "Championed accessibility and mentored engineers in front-end best practices.",
        ],
      },
      {
        employer: "Humu",
        href: "https://humu.com",
        title: "Senior Front-End Engineer",
        start: "2022-06",
        end: "2023-03",
        location: "San Francisco, CA (remote)",
        points: [
          "Led front-end tech specs and planning for the Insights user-engagement reports for administrators.",
          "Major contributor and evangelist for the Humu Design System component library using Material UI.",
          "Department-wide lead and mentor for all things CSS and accessibility.",
        ],
      },
      {
        employer: "Unicycle",
        href: "https://unicycle.co",
        title: "Senior Front-End Engineer",
        start: "2021-10",
        end: "2022-04",
        location: "San Francisco, CA",
        points: [
          "Established and shared expertise, methodologies, and axioms for architecture, CSS, and accessibility.",
          "Technical Lead on most projects, managing planning, effort, resources and stakeholder updates.",
          "Supported and mentored fellow teammates with skillsets, project management and documentation.",
        ],
      },
      {
        employer: "Brightwheel",
        href: "https://www.mybrightwheel.com",
        title: "Lead Front-End Engineer",
        start: "2019-07",
        end: "2021-09",
        location: "San Francisco, CA",
        points: [
          "Lead engineer for the web app and front-end component library.",
          "Implemented a standard color and typography toolset, enabling faster product/design delivery.",
        ],
      },
      {
        employer: "Clover Health",
        href: "https://cloverhealth.com",
        title: "Senior Front-End Engineer",
        start: "2018-02",
        end: "2019-06",
        location: "San Francisco, CA",
        points: [
          ["Led accessibility and redesign work for ", { text: "cloverhealth.com", href: "https://cloverhealth.com" }, " during the public enrollment period."],
          "Recouped provider payments rose over 300% year over year, on payments recovered from medical firms that billed incorrectly or gamed billing codes.",
        ],
      },
      {
        employer: "NerdWallet",
        href: "https://nerdwallet.com",
        title: "Senior UX Engineer",
        start: "2016-11",
        end: "2017-11",
        location: "San Francisco, CA",
        points: [
          ["Implemented responsive redesigns of the Banking ", { text: "marketplace", href: "https://www.nerdwallet.com/rates/banking/checking-accounts" }, " and product finder."],
          ["Key contributor to the ", { text: "NerdWallet design system", href: "https://www.nerdwallet.style/" }, " and front-end component infrastructure."],
        ],
      },
      {
        employer: "PagerDuty",
        href: "https://pagerduty.com",
        title: "UX Engineer",
        start: "2014-07",
        end: "2016-04",
        location: "San Francisco, CA",
        points: [
          "Spearheaded accessibility and usability improvements for on-call scheduling and user management.",
          "Sass owner and evangelist.",
        ],
      },
    ],
    previous: {
      label: "Previous",
      logos: [
        { file: "one-kings-lane.png", name: "One Kings Lane, New York", height: 36, href: "https://onekingslane.com" },
        { file: "food-network.png", name: "Food Network", height: 28 },
        { file: "hgtv.png", name: "HGTV — Home & Garden Television", height: 20 },
        { file: "gac.png", name: "GAC", height: 22 },
        { file: "diy-network.png", name: "DIY Network", height: 17 },
      ],
    },
  },

  skills: {
    code: "TS",
    title: "Technical Skills",
    outOf: "out of 10",
    items: [
      { label: "Accessibility", level: 10 },
      { label: "React", level: 9 },
      { label: "CSS / Sass", level: 10 },
      { label: "Responsive Design", level: 10 },
      { label: "HTML5", level: 10 },
      { label: "Scrum / Agile", level: 8 },
      { label: "JavaScript", level: 10 },
      { label: "Figma", level: 7 },
    ],
  },

  contact: {
    label: "Contact",
    items: [
      { label: "Mail", text: "thejase@gmail.com", href: "mailto:thejase@gmail.com?subject=%F0%9F%96%96%20Hey%2C%20let%27s%20chat..." },
      { label: "WWW", text: "thejase.com", href: "https://thejase.com" },
      { label: "Git", text: "jawsomejason", href: "https://github.com/jawsomejason" },
      { label: "Loc", text: "Philadelphia area, PA", href: "https://maps.app.goo.gl/YX5eUumgR9u8k8TK6" },
      { label: "PDF", text: "resume.pdf", href: "https://thejase.com/resume.pdf" },
    ],
  },

  education: {
    code: "EC",
    title: "Education",
    items: [{ degree: "B.S., Computer Science", school: "University of Tennessee, Knoxville" }],
  },
});
