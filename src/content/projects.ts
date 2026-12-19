// Personal projects: things built on my own time, living at their own addresses.
// Kept out of the timeline on purpose so the career reads as one line.

export const projectsIntro =
  "Two things I built because I wanted them to exist, and both are out. DexFlip is on the App Store, and No Mulligans has a new hole every day."

export type ProjectStatus = "Live" | "TestFlight beta" | "In progress"

export interface PersonalProject {
  id: string
  name: string
  /** The app's own icon, a square file in /public/projects. Drawn beside the name. */
  logo: string
  /** Mono kicker: what kind of thing it is and where it lives. */
  platform: string
  /** Rendered next to the platform, so nobody clicks expecting more than is there. */
  status: ProjectStatus
  /** One line under the name. */
  tagline: string
  /** Two to four sentences, Collin's voice. */
  body: string
  tech: string[]
  /** Somewhere real to go: the live app, its store listing, its public docs. Most important first. */
  links?: { label: string; href: string }[]
}

// Add to `links` only when the URL is real.
export const projects: PersonalProject[] = [
  {
    id: "dexflip",
    name: "DexFlip",
    logo: "/projects/dexflip.svg",
    platform: "iOS app",
    status: "Live",
    tagline: "Scan a pile of Pokémon cards, list the whole pile on eBay.",
    body:
      "I collect Pokémon cards (it's in the About section, I'm not hiding it), and listing them on eBay one at a time is miserable: find the set, find the card number, type a title, guess at a price. DexFlip works the pile instead of the card: scan everything, confirm each match, start every price at the day's TCGplayer market price, then publish singles or lots of up to 92 cards to your own eBay account in one go. Recognition runs on the phone against a bundled catalogue of more than 21,000 cards, so scanning and review work with no connection. The only server is a small Cloudflare Worker that keeps the eBay client secret out of the app, and it only answers devices that pass App Attest.",
    tech: [
      "Swift",
      "SwiftUI",
      "SwiftData",
      "Core ML",
      "Vision",
      "StoreKit",
      "App Attest",
      "eBay API",
      "Google Sheets API",
      "Cloudflare Workers",
    ],
    links: [
      { label: "Get it on the App Store", href: "https://apps.apple.com/us/app/dexflip/id6814974858" },
      { label: "Read the docs", href: "https://dexflip.app" },
    ],
  },
  {
    id: "no-mulligans",
    name: "No Mulligans",
    logo: "/projects/no-mulligans.svg",
    platform: "Web game",
    status: "Live",
    tagline: "One mini golf hole a day, one attempt, against your friends.",
    body:
      "A daily mini golf game for a friend group: everybody plays the same hole, you get one attempt, and you only see your friends' putts after you finish, replayed on top of yours as a ghost race. The physics is deterministic, so a putt is stored as three integers and the server replays every one with the same code the browser ran. A set of 500 recorded shots has to come out identical in Node, Deno, Chromium and WebKit. It started as a spec handed to a team of Claude agents, which built the first playable version overnight. Since then it has picked up a stage and production pipeline, and an MCP server so new holes can be designed in conversation.",
    tech: [
      "React",
      "TypeScript",
      "Canvas",
      "Supabase",
      "Postgres",
      "Deno",
      "Playwright",
      "MCP",
      "Vercel",
    ],
    links: [{ label: "Play today's hole", href: "https://nomulligans.app" }],
  },
]
