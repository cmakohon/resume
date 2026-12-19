// Single source of truth for everything the page renders.
// Anything marked EDIT-ME needs Collin's input before launch.

export const site = {
  name: "Collin Makohon",
  role: "Senior Fullstack Engineer",
  location: "Charlotte, NC",
  email: "cmakohon@me.com",
  github: "https://github.com/cmakohon",
  linkedin: "https://www.linkedin.com/in/collin-makohon-3b1a67126",
  /** Generated at build from src/content (src/lib/resume.ts). */
  resumePdf: "/CollinMakohonResume2026.pdf",
  // EDIT-ME: a longer summary for the top of the resume PDF. Falls back to
  // hero.deck while it's unset.
  resumeSummary: undefined as string | undefined,
  /**
   * Header jump links. Each `id` matches a section's DOM id. `from` is the
   * smallest breakpoint a link shows at, so phones keep the few that matter.
   */
  nav: [
    { id: "timeline", label: "Work", from: "xs" },
    { id: "how-i-work", label: "How I work", from: "lg" },
    { id: "skills", label: "Toolbox", from: "lg" },
    { id: "projects", label: "Projects", from: "lg" },
    { id: "about", label: "About", from: "sm" },
    { id: "contact", label: "Contact", from: "base" },
  ],
  hero: {
    headline: "I love solving problems for people.",
    deck: "Senior Fullstack Engineer, building with agentic tools every day. Consulting, banking, retail, and now security.",
    /**
     * The hero rolls through these in place of the first one, which has to
     * appear in `deck` word for word. Everywhere else (the tab title, the
     * Markdown export, the resume PDF) the deck stays as written above.
     */
    qualifiers: ["Fullstack", "Security", "Agentic", "Frontend", "Whatever"],
    subline:
      "I've been writing software for nine-plus years. The tools keep changing (I do miss hunting for the perfect CSS property), but the goal hasn't: build things that make someone's day a little better.",
    /** Mono credential strip under the calls to action. Chronological. */
    credentials: ["9+ years", "CapTech", "Bank of America", "Lowe's", "Cyera"],
  },
  // EDIT-ME: headshot at /public/headshot.jpg
  personalNote:
    "I'm a husband and a father, and I love spending time with my family. I've lived in Charlotte my whole life, and you'll find us at the White Water Center most warm weekends. Off the clock it's video games, playing music, Pokémon, 3D printing, fantasy football, and board games. I'm a perfectionist by nature, and I have a hard time turning my brain off when there's a problem left to solve.",
} as const
