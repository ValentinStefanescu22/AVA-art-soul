// English translation of src/content/ro/ce-oferim.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
import { fromLei } from "@/content/ateliere";
import type { ServiceTab } from "@/content/ro/ce-oferim";

export type { ServiceCard, ServiceTab } from "@/content/ro/ce-oferim";

export const CE_OFERIM = {
  title: "What we offer",
  lede: "Clay workshops, counselling and retreats for the moments when you need to hear yourself again. For you or for your team.",
  tabsLabel: "Who it’s for",
  tabs: [
    {
      id: "tine",
      label: "For you",
      icon: "vase",
      cards: [
        {
          page: "ateliereDeGrup",
          name: "Group workshops",
          line: "Every month we gather around the clay, with a new theme each time.",
          meta: `3 hours · max. 8 people · from ${fromLei()} lei`,
          link: "See the next workshops",
          image: "placeholder-grup",
          alt: "A group working at the potter’s wheel in a ceramics workshop (temporary photo)",
          focus: "50% 45%",
        },
        {
          page: "atelierPrivat",
          name: "Growth through art",
          line: "The clay, you and me. A modelling workshop at your pace, with no group and no rush.",
          meta: "1–3 people · adults and children · from 220 lei",
          link: "Find out more",
          image: "placeholder-privat",
          alt: "A woman shaping a clay bowl at a table (temporary photo)",
          focus: "50% 35%",
        },
        {
          page: "consiliere",
          name: "1:1 counselling",
          line: "I support you on your journey and guide you towards your authentic self.",
          meta: "60–90 min · online or in person · 180 lei / hour",
          link: "Find out more",
          image: "placeholder-consiliere",
          alt: "Two people sitting at a table, each holding a mug (temporary photo)",
          focus: "50% 50%",
        },
        {
          page: "retreaturi",
          name: "Retreats",
          line: "A few days away from the city, with clay, nature, quiet and people looking for the same thing as you.",
          meta: "coming soon",
          link: "Let me know at launch",
          image: "placeholder-retreat",
          alt: "A wooden cabin in a pine forest (temporary photo)",
          focus: "50% 60%",
        },
      ],
    },
    {
      id: "companii",
      label: "For companies",
      icon: "people",
      cards: [
        {
          page: "pentruCompanii",
          name: "For companies",
          line: "Self-discovery and connection events for teams, with clay as the tool.",
          meta: "4–16 people · at your place or at partner venues · tailored offer",
          link: "Ask for an offer",
          image: "placeholder-companii",
          alt: "Hands passing a clay bowl from one to another (temporary photo)",
          focus: "50% 40%",
          formats: [
            "3-hour clay modelling workshop",
            "Half a day with clay and wellbeing themes",
            "Monthly wellbeing programme",
            "Team building on request",
          ],
        },
      ],
    },
    {
      id: "copii",
      label: "For schools and children",
      icon: "sun",
      cards: [
        {
          page: "scoliCopii",
          name: "For schools and children",
          line: "Clay modelling for schools and after-school clubs, through play: children learn about clay and take their piece home.",
          meta: "from age 6 · from 50 lei / child",
          link: "Find out more",
          image: "placeholder-copii",
          alt: "A child smiling, holding a clay bowl (temporary photo)",
          focus: "60% 35%",
        },
      ],
    },
  ] satisfies readonly ServiceTab[],
  deCe: {
    title: "Why choose AVA Art & Soul?",
    // en: Claude; approved by Vali, 2026-11-27
    points: [
      {
        title: "Experiences shaped around you",
        text: "Every workshop, programme or retreat starts from the people it is made for. For a team, a group of friends or just for you, I adapt the theme, the pace and the format.",
      },
      {
        title: "Real, genuine connections",
        text: "To me, people are not participants on a list. I like getting to know them, listening to them and staying in touch. Many who come once come back, and that says more than anything.",
      },
      {
        title: "The details make the experience",
        text: "From the first message to the very end: how the table is set, the theme we choose, the homemade snack, how you feel when you walk through the door. Small things make the difference between just another activity and an experience you remember.",
      },
    ],
  },
};
