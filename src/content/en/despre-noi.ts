// English translation of src/content/ro/despre-noi.ts (Claude, 2026-11-23); approved by Vali, 2026-11-27.
/** One question of “The story”; `mark` is the sentence shown highlighted, `after` the text that follows it. */
type Qa = { q: string; a: { text: string; mark?: string; after?: string } };

export const DESPRE = {
  hero: {
    name: "Alessia Văideanu",
    role: "founder",
    photoAlt: "Alessia Văideanu, founder of AVA Art & Soul",
    lede: "I’m Alessia, a ceramic artist and accredited personal development counsellor.",
    body: "I graduated in Psychology and I’m now a master’s student in experiential therapies and art therapy. I love creating events where people give themselves permission to be present, and helping them stay curious about what takes shape in their hands, without pressure and without feeling they have to “know how”.",
  },
  povestea: {
    title: "The story",
    qa: [
      {
        q: "How did you come to clay, and how did it feel to work with it?",
        a: {
          text: "In my first year of university I felt the need for an activity that would help me reconnect with my creative, playful side, which I had suppressed more and more as I grew up. ",
          mark: "That’s how I came to clay, without knowing how much it would change my path.",
          after:
            " Working with it, I felt calm and curiosity, and today it’s the way that helps me get closer to my inner child.",
        },
      },
      {
        q: "When did you realise it isn’t only about ceramics, but about people?",
        a: {
          text: "Over time I realised that modelling clay isn’t just a chance to connect with yourself, but also with the other people sitting at the table with you. ",
          mark: "When hands are busy, people start to talk differently: more honestly, more gently, closer to one another.",
        },
      },
      {
        q: "Why did you create AVA Art & Soul?",
        a: {
          text: "AVA started from a passion, but along the way I discovered that while the hands work, the mind quietens and people let themselves relax. That’s how AVA became a place of connection, community and presence, where we create together, consciously.",
        },
      },
    ] as readonly Qa[],
  },
  formari: {
    title: "Training",
    items: [
      { title: "Personal development counsellor", where: "Sandonia Institute", when: "2026" },
      { title: "Bachelor’s degree in Psychology", where: "Transilvania University of Brașov", when: "2026" },
      {
        title: "Master’s: Psychodiagnosis, Unifying Experiential Psychotherapy and Personal Development",
        where: "FPSE, University of Bucharest",
        when: "in progress",
      },
      { title: "Ceramics", where: "Specialist courses in Brașov", when: "3+ years" },
    ],
  },
  comunitate: {
    title: "The AVA community",
    intro:
      "The AVA community means the people I create alongside and those who take part in our events. AVA is my project, but I also love creating experiences with other artists and entrepreneurs who believe in the same things I do.",
    people: [
      { name: "Samargiu Casandra", role: "Social Media & Brand Manager" },
      { name: "Ramona Nichifor", role: "Collaborator · Art & Stories" },
      { name: "Iuliana Petrescu", role: "Collaborator · Facilitator" },
      { name: "Valentin Stefanescu", role: "IT Specialist" },
    ],
  },
} as const;
