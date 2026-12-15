import { Element, ElementContent, Root, RootContent } from "hast"
import { toString } from "hast-util-to-string"
import { QuartzTransformerPlugin } from "../types"

// Copied into quartz/plugins/custom/ at build time by scripts/build-wiki.sh.
// Hides each worked example's answer behind a "Show answer" toggle, so readers can try
// the problem first. Notes don't change: an example is a heading that starts with
// "Example" (e.g. `#### Example 6.1: Comparing two numbers`) and runs until the next
// heading or horizontal rule. Its first block is the question, plus anything that
// belongs with it (see questionLength); the rest goes in a <details> (styled in custom.scss).
// To mark the split by hand, put `<span class="answer-starts"></span>` on its own line
// where the answer begins; the toggle starts there instead. Likewise put
// `<span class="answer-ends"></span>` where the answer ends, if prose that follows it
// shouldn't be folded away.
// Where the answer should show and only the working is folded, put
// `<span class="solution-starts"></span>` where the working begins: everything before it
// stays visible, and the rest goes behind a "Show detailed solution" toggle.

const EXAMPLE_HEADING = /^((worked\s+)?example|question)\s+\S/i
const isHeading = (n: RootContent): n is Element =>
  n.type === "element" && /^h[1-6]$/.test(n.tagName)
const classes = (n: Element) => {
  const c = n.properties?.className
  return Array.isArray(c) ? c.map(String) : typeof c === "string" ? c.split(" ") : []
}
const has = (n: Element, test: (el: Element) => boolean): boolean =>
  test(n) || n.children.some((c) => c.type === "element" && has(c, test))
const isMath = (n: Element) =>
  classes(n).some((c) => c === "math-display" || c === "katex-display")
const isMarker = (n: RootContent) =>
  n.type === "element" && has(n, (el) => classes(el).includes("answer-starts"))
const isSolutionMarker = (n: RootContent) =>
  n.type === "element" && has(n, (el) => classes(el).includes("solution-starts"))
// `<span class="answer-ends"></span>` on its own line: the answer stops there, and the
// blocks after it (the next explanation) stay outside the toggle
const isEndMarker = (n: RootContent) =>
  n.type === "element" && has(n, (el) => classes(el).includes("answer-ends"))

// Blocks that go with the question when they come right after it: code, figures
// (an image and its italic caption) and interactive diagrams. Display equations don't:
// in a worked example they're usually the first step of the answer.
const isMedia = (n: Element) => {
  if (["pre", "figure", "img"].includes(n.tagName)) return true
  if (classes(n).some((c) => c.startsWith("melon-"))) return true
  if (n.tagName !== "p") return false
  // A paragraph that is only an image (and its caption)
  const prose = n.children.filter(
    (c) =>
      !(c.type === "text" && !c.value.trim()) &&
      !(c.type === "element" && ["img", "em", "br"].includes(c.tagName)),
  )
  return prose.length === 0 && has(n, (el) => el.tagName === "img")
}
// Quartz wraps each table in a <div class="table-container">
const isTable = (n: Element) =>
  n.tagName === "table" ||
  (classes(n).includes("table-container") && has(n, (el) => el.tagName === "table"))
const text = (n: Element) => toString(n).replace(/\s+/g, " ").trim()
// A short line that asks something: "What does this print?", "Find H(s)."
const ASKS =
  /^(find|determine|calculate|compute|sketch|show|write|explain|classify|draw|design|evaluate|simplify|convert|give|name|identify|predict|list|trace|fill|what|which|how|why|is|does|will)\b/i
const asks = (n: Element) =>
  n.tagName === "p" &&
  text(n).length < 240 &&
  !text(n).endsWith(":") &&
  (text(n).includes("?") || ASKS.test(text(n)))

// How many of an example's blocks make up the question
const questionLength = (blocks: Element[]) => {
  // A callout before the question ("Ties together Examples 7.4 and 7.5") is part of it
  let n = 0
  while (n < blocks.length - 1 && blocks[n].tagName === "blockquote") n++
  const first = blocks[n++]
  // Once the question has been asked, the next line of prose is the answer
  let asked = first.tagName === "p" && text(first).includes("?")
  while (n < blocks.length) {
    const prev = blocks[n - 1]
    const next = blocks[n]
    const intro = prev.tagName === "p" ? text(prev) : ""
    // "...for each of these:" introduces a list that is part of the question
    if (/:$/.test(intro) && (next.tagName === "ul" || next.tagName === "ol")) n++
    // "...for this truth table." The table holds the given data
    else if (isTable(next) && /\b(this|the following|below)\b[^.?]*\btable\b/i.test(intro)) n++
    // Data first, then the question: a table followed by "Find H(s)."
    else if (isTable(next) && /:$/.test(intro) && blocks[n + 1] && asks(blocks[n + 1])) n++
    else if (isMedia(next)) n++
    // Code (or a figure) first, then the question ("What does this print?")
    else if (!asked && prev.tagName !== "p" && asks(next)) {
      asked = true
      n++
    } else break
  }
  return n
}

// Tables that hold both the given inputs and the answers (a latch's S and R rows, with
// its Q row in bold): the question gets a copy with the bold answer rows replaced by "?".
// Only when each answer row is bold all the way across (after its label), and some rows
// aren't: a table with bold cells scattered among explanations stays in the answer.
const bold = (cell: Element) => {
  const kids = cell.children.filter((c) => !(c.type === "text" && !c.value.trim()))
  return kids.length > 0 && kids.every((c) => c.type === "element" && c.tagName === "strong")
}
const elements = (n: Element, tag: string): Element[] =>
  n.children.flatMap((c) =>
    c.type !== "element" ? [] : c.tagName === tag ? [c] : elements(c, tag),
  )
const maskedTable = (table: Element): Element | null => {
  const copy = structuredClone(table)
  const rows = elements(copy, "tr")
    .map((tr) => elements(tr, "td").slice(1))
    .filter((cells) => cells.length > 0)
  const answers = rows.filter((cells) => cells.some(bold))
  if (answers.length === 0 || answers.length === rows.length) return null
  if (!answers.every((cells) => cells.every(bold))) return null
  for (const cells of answers)
    for (const c of cells) {
      c.children = [{ type: "text", value: "?" }]
      c.properties = { ...c.properties, className: ["melon-answer-blank"] }
    }
  return copy
}

// ---- Examples made of parts, each with its own question and answer ----------------------
// Concept checks are written as `**(a) Which describes a PMOS?** It has a p-type drain...`
// (or as a list of `- **What's K?** answer`). Each part keeps its question visible and gets
// its own toggle. A part starts at a paragraph or list item whose first child is a bold run
// containing "?", or at one holding an inline `<span class="answer-starts"></span>` (for
// parts whose question is plain text before the marker, or whose bold label has no "?").
const isWhite = (c: ElementContent) => c.type === "text" && !c.value.trim()
const firstContent = (n: Element) => n.children.find((c) => !isWhite(c))
const isMarkerSpan = (c: ElementContent) =>
  c.type === "element" && classes(c).includes("answer-starts")
// A marker that sits among other content (a marker alone in its block is the
// whole-example kind handled by the original code)
const hasInlineMarker = (n: Element): boolean => {
  const alone = n.children.every((c) => isMarkerSpan(c) || isWhite(c))
  return n.children.some(
    (c) =>
      c.type === "element" && ((isMarkerSpan(c) && !alone) || (c.tagName === "p" && hasInlineMarker(c))),
  )
}
// A bold lead-in that asks something: "**(a) Which describes a PMOS?**"
const askingStrong = (n: Element) => {
  const first = firstContent(n)
  return first?.type === "element" && first.tagName === "strong" && toString(first).includes("?")
}
// The item's own inline content (a list item's text may sit in a <p> of its own)
const inlineHost = (n: Element): Element => {
  const first = firstContent(n)
  return n.tagName === "li" && first?.type === "element" && first.tagName === "p" ? first : n
}
// A bare label like "**(b)**" or "**(b) Fastest response.**" starts a part only once the
// example is already known to be made of parts (loose); it can't open one by itself
const labelStrong = (n: Element) => {
  const first = firstContent(n)
  return (
    first?.type === "element" &&
    first.tagName === "strong" &&
    /^\(?[a-z]\)/i.test(toString(first).trim())
  )
}
const isPartStart = (n: Element, loose = false) =>
  (n.tagName === "p" || n.tagName === "li") &&
  (askingStrong(inlineHost(n)) || hasInlineMarker(n) || (loose && labelStrong(inlineHost(n))))
const isPartList = (n: Element, loose = false) =>
  (n.tagName === "ul" || n.tagName === "ol") &&
  n.children.some((c) => c.type === "element" && c.tagName === "li" && isPartStart(c, loose))
// A new bold lead-in ("**Finding the carrier sign.**") ends the part before it
const startsNewSection = (n: Element) => {
  if (n.tagName !== "p") return false
  const first = firstContent(n)
  return (
    first?.type === "element" &&
    first.tagName === "strong" &&
    !/^\(?[a-z]\)/i.test(toString(first).trim())
  )
}
// Does the example open with parts (after at most one plain line of givens)?
const opensWithParts = (blocks: Element[]) => {
  if (blocks.some((b) => b.tagName === "p" && hasInlineMarker(b))) return true
  const part = (b?: Element) => !!b && (isPartList(b) || (b.tagName === "p" && askingStrong(b)))
  return part(blocks[0]) || (blocks[0].tagName === "p" && part(blocks[1]))
}

// Split a part's inline content into its question and the start of its answer
const splitPart = (host: Element): [ElementContent[], ElementContent[]] => {
  const kids = host.children
  const m = kids.findIndex(isMarkerSpan)
  const at = m >= 0 ? m : kids.findIndex((c) => !isWhite(c)) + 1 // past the bold question
  const answer = kids.slice(at + (m >= 0 ? 1 : 0))
  while (answer.length && isWhite(answer[0])) answer.shift()
  if (answer[0]?.type === "text") answer[0] = { ...answer[0], value: answer[0].value.trimStart() }
  return [kids.slice(0, at), answer]
}
const hasContent = (xs: ElementContent[]) => xs.some((c) => !isWhite(c))
const para = (children: ElementContent[]): Element => ({
  type: "element",
  tagName: "p",
  properties: {},
  children,
})

// One part: the question stays visible and the answer goes in its own toggle
const partOut = (block: Element, rest: ElementContent[]): ElementContent[] => {
  const host = inlineHost(block)
  const [question, head] = splitPart(host)
  if (block.tagName === "li") {
    // The toggle sits inside the list item, under the question
    const others = block.children.filter((c) => c !== host)
    const answer = host === block ? head : [...(hasContent(head) ? [para(head)] : []), ...others]
    if (!hasContent(answer)) return [block]
    host.children = question
    block.children = host === block ? [...question, toggle(answer, true)] : [host, toggle(answer, true)]
    return [block]
  }
  // A <details> can't live inside a <p>: emit the question as its own paragraph
  const answer = [...(hasContent(head) ? [para(head)] : []), ...rest]
  if (!hasContent(answer)) return [block]
  return [{ ...block, children: question }, { type: "text", value: "\n" }, toggle(answer, true)]
}

// Rebuild an example's body in parts mode: whatever comes before the first part stays visible
const partsBody = (body: RootContent[]): RootContent[] => {
  const out: RootContent[] = []
  let i = 0
  while (i < body.length) {
    const n = body[i++]
    if (n.type !== "element") out.push(n)
    else if (isPartList(n, true)) {
      for (const li of n.children)
        if (li.type === "element" && li.tagName === "li" && isPartStart(li, true)) partOut(li, [])
      out.push(n)
    } else if (n.tagName === "p" && isPartStart(n, true)) {
      // The answer carries on over the blocks that follow, up to the next part or section
      const rest: ElementContent[] = []
      while (i < body.length) {
        const m = body[i]
        if (m.type === "element" && (isPartStart(m, true) || isPartList(m, true) || startsNewSection(m))) break
        rest.push(m as ElementContent)
        i++
      }
      while (rest.length && isWhite(rest[rest.length - 1])) rest.pop()
      out.push(...partOut(n, rest))
    } else out.push(n)
  }
  return out
}

const toggle = (answer: ElementContent[], part = false, label = "answer"): Element => ({
  type: "element",
  tagName: "details",
  properties: { className: part ? ["melon-answer", "melon-answer-part"] : ["melon-answer"] },
  children: [
    {
      type: "element",
      tagName: "summary",
      properties: {},
      children: [
        {
          type: "element",
          tagName: "span",
          properties: { className: ["melon-answer-show"] },
          children: [{ type: "text", value: `Show ${label}` }],
        },
        {
          type: "element",
          tagName: "span",
          properties: { className: ["melon-answer-hide"] },
          children: [{ type: "text", value: `Hide ${label}` }],
        },
      ],
    },
    { type: "text", value: "\n" },
    ...answer,
  ],
})

export const MelonExamples: QuartzTransformerPlugin = () => ({
  name: "MelonExamples",
  htmlPlugins() {
    return [
      () => (tree: Root) => {
        const out: RootContent[] = []
        const nodes = tree.children
        let i = 0
        while (i < nodes.length) {
          const node = nodes[i++]
          out.push(node)
          if (!isHeading(node) || !EXAMPLE_HEADING.test(toString(node).trim())) continue
          // The example's nodes, up to the next heading or rule
          const start = i
          while (
            i < nodes.length &&
            !isHeading(nodes[i]) &&
            !(nodes[i].type === "element" && (nodes[i] as Element).tagName === "hr")
          )
            i++
          const body = nodes.slice(start, i)
          const endAt = body.findIndex(isEndMarker)
          const tail = endAt >= 0 ? body.splice(endAt).slice(1) : []
          const emit = (...xs: RootContent[]) => out.push(...xs, ...tail)
          // The answer stays visible and only the working is folded
          const solutionAt = body.findIndex(isSolutionMarker)
          if (solutionAt >= 0) {
            const working = body.slice(solutionAt + 1) as ElementContent[]
            emit(...body.slice(0, solutionAt), toggle(working, false, "detailed solution"))
            continue
          }
          const blocks = body.filter((n): n is Element => n.type === "element")
          // Parts, each with its own question and answer: a toggle per part
          if (blocks.length > 0 && opensWithParts(blocks)) {
            emit(...partsBody(body))
            continue
          }
          let split: number
          const marker = body.findIndex(isMarker)
          if (marker >= 0) {
            split = marker
            body.splice(marker, 1)
          } else {
            if (blocks.length < 2) {
              emit(...body)
              continue
            }
            const first = blocks[questionLength(blocks)]
            split = first ? body.indexOf(first) : -1
          }
          if (split < 0 || !body.slice(split).some((n) => n.type === "element")) {
            emit(...body)
            continue
          }
          const question = body.slice(0, split)
          const answer = body.slice(split)
          const firstAnswer = answer.find((n): n is Element => n.type === "element")
          const blank = firstAnswer && isTable(firstAnswer) ? maskedTable(firstAnswer) : null
          if (blank) question.push({ type: "text", value: "\n" }, blank)
          emit(...question, toggle(answer as ElementContent[]))
        }
        tree.children = out
      },
    ]
  },
})
