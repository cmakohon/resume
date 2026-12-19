import { AnimatePresence, motion, useInView } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { useMotionUITheme, useMotionUITransition } from "@/components/motion-ui/ui-theme"

/** Same mask breathing room as SplitReveal, so descenders survive the clip. */
const MASK_BREATHING = "0.16em"
const BELOW = "translateY(120%)"
const ABOVE = "translateY(-120%)"
const REST = "translateY(0%)"

export interface RotatingWordProps {
  /** Words to cycle through, in order. The first is the resting word. */
  words: readonly string[]
  /** Seconds each word holds before the next one rolls in. */
  hold?: number
  /** Whether the cycle may run yet. Lets a parent wait for its own entrance. */
  start?: boolean
  className?: string
}

/**
 * One word in a sentence that rolls through a list. Letters leave upward and
 * the next word's letters rise from below, staggered, inside the same mask the
 * headline uses.
 *
 * The slot is always as wide as the widest word, with the current word centred
 * in it, so nothing around it moves and the sentence never re-wraps.
 *
 * Assistive tech gets the first word only: a sentence that rewrites itself
 * every few seconds is noise when read aloud. Calm mode crossfades in place;
 * still mode never leaves the first word.
 */
export function RotatingWord({ words, hold = 2.4, start = true, className }: RotatingWordProps) {
  const theme = useMotionUITheme()
  const ui = useMotionUITransition("ui")
  const still = theme.motionMode === "off"
  const calm = theme.motionMode === "calm"

  const [index, setIndex] = useState(0)
  const word = words[index % words.length]

  const slotRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(slotRef)
  const running = start && inView && !still && words.length > 1

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setIndex((current) => (current + 1) % words.length), hold * 1000)
    return () => clearInterval(timer)
  }, [running, hold, words.length])

  const stagger = calm ? 0 : theme.stagger.tight

  return (
    <span ref={slotRef} className={`relative inline-grid whitespace-nowrap ${className ?? ""}`}>
      <span className="sr-only">{words[0]}</span>
      {/* Every word, unseen, stacked in one grid cell: the cell is as wide as
          the widest and sits on the sentence's baseline. */}
      {words.map((each) => (
        <span key={each} aria-hidden="true" className="invisible col-start-1 row-start-1 inline-flex">
          {Array.from(each, (char, position) => (
            <span key={position} className="inline-block">
              {char}
            </span>
          ))}
        </span>
      ))}
      <AnimatePresence initial={false}>
        <motion.span
          key={word}
          aria-hidden="true"
          // Centred in the slot with no leading of its own, which lands on the
          // same baseline and lets the mask hug the letters.
          className="absolute inset-0 m-auto inline-flex size-fit overflow-y-clip leading-none"
          style={{ paddingBlock: MASK_BREATHING }}
          variants={{
            below: { transition: { staggerChildren: stagger } },
            rest: { transition: { staggerChildren: stagger } },
            above: { transition: { staggerChildren: stagger } },
          }}
          initial="below"
          animate="rest"
          exit="above"
        >
          {Array.from(word, (char, position) => (
            <motion.span
              // Position is the identity here: the letters never reorder.
              key={position}
              className="inline-block"
              variants={{
                // Literal transform strings keep the roll on the compositor.
                below: { opacity: 0, transform: calm ? REST : BELOW },
                rest: { opacity: 1, transform: REST, transition: { ...ui } },
                above: { opacity: 0, transform: calm ? REST : ABOVE, transition: { ...ui } },
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
