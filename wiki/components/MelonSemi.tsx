import { QuartzComponent, QuartzComponentConstructor } from "../types"

// Copied into quartz/components/custom/ at build time by scripts/build-wiki.sh.
// Interactive semiconductor diagrams for PCS 224. A note asks for one with an empty div:
//
//   <div class="melon-semi" data-view="hall"></div>
//     The Hall effect (Figure 4.2). Pick p- or n-type and the direction of B. Carriers bend
//     toward one edge, charge piles up, the Hall field E_H grows until F_E balances F_m, and
//     the voltmeter settles on V_H. The force never changes with carrier type, only the sign
//     of the charge on the edge does.
//
//   <div class="melon-semi" data-view="fermi"></div>
//     The Fermi function (Figure 5.3). Slide the temperature and the position of E_F and see
//     states in the bands fill and empty at random with probability f(E), next to the curve.
//
//   <div class="melon-semi" data-view="carriers"></div>
//     Counting carriers (Figure 6.1). Bands, states g(E), the Fermi function f(E) and the
//     resulting electron and hole distributions share one energy axis. Slide E_F and T and watch
//     n_0 and p_0 trade places while n_0 p_0 stays pinned at n_i^2.
//
//   <div class="melon-semi" data-view="pnform"></div>
//     How a p-n junction forms (Figure 7.1). The physical cross-section and the band diagram
//     share one x-axis. Press play: carriers diffuse across and recombine, fixed ions are
//     exposed, a field builds and pushes back, and the bands bend until E_F is flat. Pick equal
//     or unequal doping, or scrub the time slider.
//
//   <div class="melon-semi" data-view="pn"></div>
//     The p-n junction (Figure 7.2). Slide the bias and the doping: the charge, field
//     and potential profiles and the band diagram all follow, and carriers cross the barrier
//     in forward bias.
//
//   <div class="melon-semi" data-view="plates"></div>
//     A charge crossing two plates (Ch 1). Pick electron or proton, the plate voltage, gap and
//     starting energy; it speeds up, slows or turns around, next to U, K and K + U along the way.
//
//   <div class="melon-semi" data-view="photo"></div>
//     The photoelectric effect (Ch 2). Wavelength, brightness, collector voltage and work
//     function; electrons fly (or turn back), with the I-V curve and K_max against f.
//
//   <div class="melon-semi" data-view="drift"></div>
//     Drift in a silicon bar (Ch 3). Random thermal motion plus a slow drift, electrons against
//     E and holes along it, with v_d, sigma and J for the chosen doping and field.
//
//   <div class="melon-semi" data-view="solar"></div>
//     A solar cell and its load (Ch 8). Light and R move the operating point where the load line
//     crosses the I-V curve; the power rectangle and the maximum power point are shown.
//
//   <div class="melon-semi" data-view="solaranim"></div>
//     The solar cell process, animated (Ch 8). Photons make pairs in the depletion region, the
//     field splits them, and each electron either goes round the wire through R (useful current)
//     or leaks back across the self-forward-biased junction. Short circuit, load or open circuit.
//
//   <div class="melon-semi" data-view="jcap"></div>
//     Junction capacitance (Ch 8). Slide V_R on a p+n junction: the depletion gap w widens,
//     C' = eps_s/w falls, and 1/C'^2 against V_R is a straight line whose slope gives N_d.
//
//   <div class="melon-semi" data-view="ek"></div>
//     Absorption on an E-k plot (Ch 8). Si or GaAs and a photon energy: the photon arrow points
//     straight up, below the gap it passes through, and in Si a phonon supplies the momentum.
//
//   <div class="melon-semi" data-view="pin"></div>
//     A reverse-biased photodiode (Ch 8). Fire photons: pairs in the depletion region are swept
//     out at once (prompt), pairs in the neutral regions diffuse (delayed) or recombine (lost).
//     Switch to a PIN diode and the wide intrinsic layer makes almost everything prompt.
//
//   <div class="melon-semi" data-view="neutral"></div>
//     Static (Ch 7): neutral p and n regions, each ion beside its carrier, vs the depletion region
//     of bare ions, with the field drawn only over the depletion region.
//
//   <div class="melon-semi" data-view="pnsteps"></div>
//     A junction forming in six slow-motion steps (Ch 7): touch, diffuse, recombine, bare ions,
//     field pushes back, equilibrium with the V_bi voltage step. Back / Next / Replay step.
//
//   <div class="melon-semi" data-view="revbias"></div>
//     A junction with a battery (Ch 7). Reverse bias pulls carriers out to the contacts and widens
//     the depletion region (orange leak pairs); forward bias narrows it and carriers cross.
//
//   <div class="melon-semi" data-view="hill"></div>
//     The battery and the electron energy hill (Ch 7): counts of uphill climbers vs the downhill
//     leak over the last 5 s; the hill is e(V_bi - V_a) tall.
//
//   <div class="melon-semi" data-view="dopant"></div>
//     Why doped silicon is neutral (Ch 4): boron or phosphorus in three steps, with a charge count.
//
//   <div class="melon-semi" data-view="capsteps"></div>
//     Junction capacitance in six steps (Ch 8): parallel plates, a narrower gap, the depletion
//     slabs as plates, the new-charge slivers dQ for a 1 V step, thinner slivers at high bias, C = eps/w.
//
//   <div class="melon-semi" data-view="mosfet"></div>
//     An NMOS (Ch 9). V_GS and V_DS shape the channel (tapering, then pinching off) and move the
//     point on the I_D-V_DS curves.
//
//   <div class="melon-semi" data-view="cmos"></div>
//     The CMOS inverter (Ch 10). Slide V_I: which transistor is on and in which region, the point
//     on the transfer curve, and the two current curves crossing at V_O.
//
//   <div class="melon-semi" data-view="mosc"></div>
//     The MOS capacitor (Ch 11). Slide V_G through accumulation, depletion and inversion: band
//     bending, charges, x_d and the high / low frequency C-V curves.
//
// The script below fills them in on every page load (the text inside the div is only a
// fallback for Obsidian and link previews). Styles are in wiki/custom.scss, which shares the
// op amp diagrams' oa-* classes and adds the sm-* ones.

const MelonSemi: QuartzComponent = () => null

MelonSemi.afterDOMLoaded = `
(() => {
  const calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x))
  const minus = (s) => String(s).replace(/-/g, "\\u2212")
  const SUP = { "-": "\\u207b", "0": "\\u2070", "1": "\\u00b9", "2": "\\u00b2", "3": "\\u00b3", "4": "\\u2074", "5": "\\u2075", "6": "\\u2076", "7": "\\u2077", "8": "\\u2078", "9": "\\u2079" }
  const sup = (n) => String(n).split("").map((c) => SUP[c] || c).join("")
  // 2.13e-10 -> "2.1x10^-10" with a real superscript; ordinary numbers keep their digits
  const sci = (x, d) => {
    d = d === undefined ? 1 : d
    if (x === 0) return "0"
    if (Math.abs(x) >= 0.01 && Math.abs(x) < 1000) return minus(x.toFixed(Math.abs(x) < 1 ? 3 : 1))
    const [m, e] = x.toExponential(d).split("e")
    return minus(m) + "\\u00d710" + sup(parseInt(e, 10))
  }
  // 0.0312 V -> "31.2 mV"
  const eng = (x, u) => {
    const a = Math.abs(x)
    if (a < 5e-13) return "0 " + u
    let s = x, p = ""
    if (a >= 1) { /* as is */ }
    else if (a >= 1e-3) { s = x * 1e3; p = "m" }
    else if (a >= 1e-6) { s = x * 1e6; p = "\\u00b5" }
    else { s = x * 1e9; p = "n" }
    const d = Math.abs(s) >= 100 ? 0 : Math.abs(s) >= 10 ? 1 : 2
    return minus(s.toFixed(d)) + " " + p + u
  }
  const sub = (base, s) => base + '<tspan class="oa-sub" dy="4">' + s + '</tspan><tspan dy="-4">&#8203;</tspan>'

  const infoPanel = '<div class="oa-info" aria-live="polite"><div class="oa-info-title"></div><div class="oa-info-text"></div></div>'
  const chipRow = (list, label, group) =>
    '<div class="oa-chips" role="group" aria-label="' + label + '">' +
    list.map(([key, text]) => '<button type="button" class="oa-chip" data-group="' + group + '" data-key="' + key + '" aria-pressed="false">' + text + "</button>").join("") +
    "</div>"
  const slider = (key, label, min, max, step, val) =>
    '<label><span>' + label + '</span><input type="range" data-k="' + key + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"><output></output></label>'
  const svgNS = "http://www.w3.org/2000/svg"
  let uid = 0

  // Runs fn(dt) every frame while the diagram is on screen; stops for good once the page
  // swaps it out (Quartz replaces the page body on navigation). The first time the diagram
  // scrolls into view it fires "sm-visible", so a build-up can play when you get to it.
  function animate(root, fn) {
    let visible = typeof IntersectionObserver === "undefined"
    let first = true
    if (!visible) {
      new IntersectionObserver((entries) => {
        visible = entries[entries.length - 1].isIntersecting
        if (visible && first) { first = false; root.dispatchEvent(new CustomEvent("sm-visible")) }
      }, { threshold: 0.35 }).observe(root)
    }
    let prev = 0
    const frame = (now) => {
      if (!root.isConnected) return
      requestAnimationFrame(frame)
      if (!visible) { prev = 0; return }
      const dt = prev ? Math.min(0.1, (now - prev) / 1000) : 0
      prev = now
      if (dt > 0) fn(dt)
    }
    requestAnimationFrame(frame)
  }

  // Writes only what changed since the last frame: rewriting an attribute with the same
  // value still costs the page a fresh layout and paint. key is "text", "html",
  // "style.<prop>" or an attribute name.
  const seen = new WeakMap()
  const put = (el, key, v) => {
    v = String(v)
    let m = seen.get(el)
    if (!m) seen.set(el, (m = {}))
    if (m[key] === v) return
    m[key] = v
    if (key === "text") el.textContent = v
    else if (key === "html") el.innerHTML = v
    else if (key.startsWith("style.")) el.style[key.slice(6)] = v
    else el.setAttribute(key, v)
  }
  const mk = (tag, attrs, parent) => {
    const el = document.createElementNS(svgNS, tag)
    for (const k in attrs) el.setAttribute(k, attrs[k])
    if (parent) parent.appendChild(el)
    return el
  }
  // Chips in one group act like radio buttons
  function chipGroup(root, group, onPick) {
    const chips = Array.from(root.querySelectorAll('.oa-chip[data-group="' + group + '"]'))
    const mark = (key) => chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.key === key)))
    chips.forEach((c) => c.addEventListener("click", () => onPick(c.dataset.key, mark)))
    return mark
  }

  // =====================================================================================
  // The Hall effect
  // =====================================================================================

  function buildHall(root) {
    const id = "sm" + ++uid
    const X0 = 60, X1 = 480, Y0 = 80, Y1 = 200, YM = 140
    const I_A = 0.01, D_M = 1e-3, QE = 1.602e-19 // 10 mA through a 1 mm thick strip
    const TAU = 0.7 // how fast the edge charge builds, in seconds

    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 330" role="img" aria-label="A current-carrying strip in a magnetic field, with a voltmeter across its width">' +
      '<defs>' +
      ['m', 'e', 'g'].map((k) => '<marker id="' + id + k + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="sm-ah sm-ah-' + k + '" d="M0 0 L10 5 L0 10 z"/></marker>').join("") +
      '</defs>' +
      '<rect class="sm-strip" x="' + X0 + '" y="' + Y0 + '" width="' + (X1 - X0) + '" height="' + (Y1 - Y0) + '"/>' +
      '<g class="sm-bgrid"></g>' +
      '<rect class="sm-edge" data-val="etop" x="' + X0 + '" y="' + Y0 + '" width="' + (X1 - X0) + '" height="14"/>' +
      '<rect class="sm-edge" data-val="ebot" x="' + X0 + '" y="' + (Y1 - 14) + '" width="' + (X1 - X0) + '" height="14"/>' +
      '<g class="sm-esyms"></g>' +
      '<g class="sm-carriers"></g>' +
      '<g class="sm-eh"></g>' +
      '<text class="oa-label sm-ehlab" data-val="ehlab" x="283" y="145">E<tspan class="oa-sub" dy="4">H</tspan></text>' +
      // current in and out
      '<line class="sm-wire" x1="14" y1="' + YM + '" x2="' + (X0 - 2) + '" y2="' + YM + '" marker-end="url(#' + id + 'g)"/>' +
      '<line class="sm-wire" x1="' + (X1 + 2) + '" y1="' + YM + '" x2="518" y2="' + YM + '" marker-end="url(#' + id + 'g)"/>' +
      '<text class="oa-label" x="36" y="128" text-anchor="middle">I</text>' +
      '<text class="oa-label" data-val="blabel" x="' + X0 + '" y="62"></text>' +
      // voltmeter across the width
      '<polyline class="sm-wire" points="420,' + Y0 + ' 420,50 560,50 560,110"/>' +
      '<polyline class="sm-wire" points="420,' + Y1 + ' 420,230 560,230 560,170"/>' +
      '<circle class="sm-probe" cx="420" cy="' + Y0 + '" r="3.5"/><circle class="sm-probe" cx="420" cy="' + Y1 + '" r="3.5"/>' +
      '<circle class="sm-meter" cx="560" cy="140" r="30"/>' +
      '<text class="oa-sign" x="571" y="106">+</text><text class="oa-sign" x="571" y="184">&minus;</text>' +
      '<text class="oa-label" x="560" y="164" text-anchor="middle">' + sub("V", "H") + '</text>' +
      '<line class="sm-needle" data-val="needle" x1="560" y1="152" x2="560" y2="122"/>' +
      '<circle class="sm-hub" cx="560" cy="152" r="3"/>' +
      '<text class="oa-val sm-vh" data-val="vh" x="560" y="256" text-anchor="middle"></text>' +
      '<text class="oa-caption" x="560" y="276" text-anchor="middle">top &minus; bottom</text>' +
      // free-body diagram of one carrier
      '<text class="oa-caption" x="110" y="222" text-anchor="middle">forces on one carrier</text>' +
      '<line class="sm-force sm-force-m" data-val="fm" x1="92" y1="272" x2="92" y2="272" marker-end="url(#' + id + 'm)"/>' +
      '<line class="sm-force sm-force-e" data-val="fe" x1="128" y1="272" x2="128" y2="272" marker-end="url(#' + id + 'e)"/>' +
      '<circle class="sm-fbd" data-val="fbd" cx="110" cy="272" r="9"/>' +
      '<text class="oa-label sm-lab-m" x="40" y="276" text-anchor="middle">' + sub("F", "m") + '</text>' +
      '<text class="oa-label sm-lab-e" x="180" y="276" text-anchor="middle">' + sub("F", "E") + '</text>' +
      '<text class="oa-small" data-val="balance" x="110" y="312" text-anchor="middle"></text>' +
      // key
      '<circle class="sm-dot sm-hole" cx="290" cy="262" r="5"/><text class="oa-small" x="300" y="266">hole</text>' +
      '<circle class="sm-dot sm-elec" cx="290" cy="284" r="5"/><text class="oa-small" x="300" y="288">electron</text>' +
      '</svg>' +
      chipRow([["p", "p-type (holes)"], ["n", "n-type (electrons)"]], "Carrier type", "type") +
      chipRow([["in", "B into the page"], ["off", "B off"], ["out", "B out of the page"], ["restart", "Replay"]], "Magnetic field", "field") +
      infoPanel +
      '<div class="oa-controls">' +
      slider("b", "B", 0.1, 1, 0.05, 0.5) +
      slider("n", "log n", 14, 17, 0.1, 15) +
      "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const bIn = root.querySelector('input[data-k="b"]')
    const nIn = root.querySelector('input[data-k="n"]')
    const outs = root.querySelectorAll("output")
    const carriersG = root.querySelector(".sm-carriers")
    const ehG = root.querySelector(".sm-eh")
    const symsG = root.querySelector(".sm-esyms")
    const bgrid = root.querySelector(".sm-bgrid")
    const infoTitle = root.querySelector(".oa-info-title")
    const infoText = root.querySelector(".oa-info-text")
    const readout = root.querySelector(".oa-readout")

    const st = { type: "p", dir: 1, h: 0 }

    const gridCells = []
    for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++)
      gridCells.push(mk("text", { class: "sm-b", x: X0 + (c + 0.5) * 60, y: 117 + r * 24, "text-anchor": "middle" }, bgrid))
    const edgeSyms = { top: [], bot: [] }
    for (let k = 0; k < 11; k++) {
      edgeSyms.top.push(mk("text", { class: "sm-sym", x: X0 + (k + 0.5) * ((X1 - X0) / 11), y: Y0 + 12, "text-anchor": "middle" }, symsG))
      edgeSyms.bot.push(mk("text", { class: "sm-sym", x: X0 + (k + 0.5) * ((X1 - X0) / 11), y: Y1 - 2, "text-anchor": "middle" }, symsG))
    }
    // the sideways field E_H: three arrows between the edges
    const ehArrows = [150, 270, 390].map((x) => mk("line", { class: "sm-force sm-force-eh", x1: x, x2: x, y1: YM, y2: YM, "marker-end": "url(#" + id + "e)" }, ehG))

    const N = 28
    const dots = []
    for (let k = 0; k < N; k++) {
      const el = mk("circle", { class: "sm-dot", r: 4.5 }, carriersG)
      dots.push({ el, x: X0 + 6 + (k * (X1 - X0 - 12)) / N, y: Y0 + 22 + Math.random() * (Y1 - Y0 - 44) })
    }

    const typeSign = () => (st.type === "p" ? 1 : -1)
    const target = () => st.dir * (+bIn.value) // + means toward the top edge
    const vh1T = () => I_A / (QE * Math.pow(10, +nIn.value) * 1e6 * D_M) // V_H per tesla, n in m^-3

    const draw = () => {
      const h = st.h, tgt = target(), ts = typeSign()
      const net = tgt - h
      const vNorm = ts * h // + means the top edge is at the higher potential
      dots.forEach((d) => {
        put(d.el, "cx", d.x.toFixed(1))
        put(d.el, "cy", d.y.toFixed(1))
        put(d.el, "class", "sm-dot " + (st.type === "p" ? "sm-hole" : "sm-elec"))
      })
      // the carriers' sign collects on the edge they were pushed to
      const topPos = ts * h >= 0
      const mag = Math.abs(h)
      const topCol = topPos ? "var(--sm-pos)" : "var(--sm-neg)"
      const botCol = topPos ? "var(--sm-neg)" : "var(--sm-pos)"
      put($("etop"), "style.fill", topCol); put($("etop"), "style.opacity", (0.6 * mag).toFixed(2))
      put($("ebot"), "style.fill", botCol); put($("ebot"), "style.opacity", (0.6 * mag).toFixed(2))
      const topCh = topPos ? "+" : "\\u2212", botCh = topPos ? "\\u2212" : "+"
      edgeSyms.top.forEach((s) => { put(s, "text", topCh); put(s, "style.opacity", mag.toFixed(2)); put(s, "style.fill", topCol) })
      edgeSyms.bot.forEach((s) => { put(s, "text", botCh); put(s, "style.opacity", mag.toFixed(2)); put(s, "style.fill", botCol) })
      // E_H runs from the + edge to the - edge
      const down = vNorm > 0 ? 1 : -1
      const half = mag * 34
      ehArrows.forEach((a) => {
        put(a, "y1", (YM - down * half).toFixed(1)); put(a, "y2", (YM + down * half).toFixed(1))
        put(a, "style.opacity", half > 3 ? 1 : 0)
      })
      put($("ehlab"), "style.opacity", half > 3 ? 1 : 0)
      // meter
      put($("needle"), "transform", "rotate(" + (55 * clamp(vNorm, -1, 1)).toFixed(1) + " 560 152)")
      const vh = vNorm * vh1T()
      put($("vh"), "html", sub("V", "H") + " = " + (vh > 0 && Math.abs(vh) > 5e-13 ? "+" : "") + eng(vh, "V"))
      // the forces on one carrier (up is toward the top edge)
      const L = 46
      const arrow = (el, up) => {
        const len = Math.abs(up) * L
        put(el, "y2", (272 - Math.sign(up) * len).toFixed(1))
        put(el, "style.opacity", len > 2 ? 1 : 0)
      }
      arrow($("fm"), tgt); arrow($("fe"), -h)
      put($("fbd"), "class", "sm-fbd " + (st.type === "p" ? "sm-hole" : "sm-elec"))
      const balanced = Math.abs(net) < 0.04
      put($("balance"), "html", balanced ? (tgt === 0 && mag < 0.04 ? "no forces" : sub("F", "E") + " = " + sub("F", "m") + ": balanced") : sub("F", "m") + " &gt; " + sub("F", "E") + ": still bending")
      put($("balance"), "style.fill", balanced && mag >= 0.04 ? "var(--secondary)" : "var(--gray)")
    }

    const info = () => {
      const tgt = target(), h = st.h, net = tgt - h
      const pt = st.type === "p"
      const car = pt ? "holes" : "electrons"
      const edge = st.dir > 0 ? "top" : "bottom"
      if (st.dir === 0 && Math.abs(h) < 0.03)
        return ["No magnetic field, no Hall voltage", "The " + car + " drift straight along the bar. There is no sideways force, so no charge builds up and the voltmeter reads 0. Turn B on to start."]
      if (st.dir === 0)
        return ["Field removed", "The edge charge is still there, so E<sub>H</sub> now pushes the " + car + " back across. The charge drains away and V<sub>H</sub> falls to 0."]
      if (Math.abs(net) > 0.05)
        return ["1\\u20133. The force bends the path and charge piles up", "F<sub>m</sub> points along <b>I &times; B</b> (toward the " + edge + " edge), for holes <em>and</em> electrons. So the " + car + " drift that way. That edge collects " + (pt ? "positive" : "negative") + " charge and the opposite edge is left with " + (pt ? "negative" : "positive") + ". The charge makes E<sub>H</sub>, which pushes back with F<sub>E</sub>. F<sub>E</sub> is still smaller than F<sub>m</sub>, so the path is still curving."]
      return ["4. Balanced: the carriers go straight again", "F<sub>E</sub> = F<sub>m</sub>, so qE<sub>H</sub> = qv<sub>d</sub>B. The " + edge + " edge holds " + (pt ? "+" : "&minus;") + " charge, so it is at " + (pt ? "a higher" : "a lower") + " potential than the other edge, and since the meter reads top &minus; bottom it shows V<sub>H</sub> " + ((pt === (st.dir > 0)) ? "&gt; 0" : "&lt; 0") + ". Swap the carrier type: the forces and the edge don&rsquo;t change, only the sign of the charge on it does."]
    }

    const refresh = () => {
      outs[0].textContent = (+bIn.value).toFixed(2) + " T"
      outs[1].textContent = sci(Math.pow(10, +nIn.value), 1) + " cm\\u207b\\u00b3"
      gridCells.forEach((c) => {
        put(c, "text", st.dir > 0 ? "\\u00d7" : st.dir < 0 ? "\\u2022" : "")
        put(c, "style.opacity", (0.18 + 0.4 * +bIn.value).toFixed(2))
      })
      put($("blabel"), "text", st.dir > 0 ? "B into the page (\\u00d7)" : st.dir < 0 ? "B out of the page (\\u2022)" : "B = 0")
      const B = +bIn.value
      const full = typeSign() * st.dir * vh1T() * B
      readout.innerHTML = st.dir === 0
        ? "V<sub>H</sub> = IB/(qnd) = 0 &nbsp;(B = 0)"
        : "V<sub>H</sub> = IB/(qnd) = (10 mA)(" + B.toFixed(2) + " T) / (q &middot; " + sci(Math.pow(10, +nIn.value), 1) + " cm<sup>&minus;3</sup> &middot; 1 mm) = <b>" + (full > 0 ? "+" : "") + eng(full, "V") + "</b>. More doping (a bigger n) gives a smaller V<sub>H</sub>."
      draw()
    }

    chipGroup(root, "type", (k, mark) => { st.type = k; mark(k); refresh() })
    const markField = chipGroup(root, "field", (k, mark) => {
      if (k === "restart") { st.h = 0; if (calm) st.h = target(); refresh(); return }
      st.dir = k === "in" ? 1 : k === "out" ? -1 : 0
      mark(k)
      if (calm) st.h = target()
      refresh()
    })
    root.querySelector('.oa-chip[data-key="p"]').setAttribute("aria-pressed", "true")
    markField("in")
    ;[bIn, nIn].forEach((s) => s.addEventListener("input", () => { if (calm) st.h = target(); refresh() }))
    root.addEventListener("sm-visible", () => { if (!calm) st.h = 0 })

    if (calm) st.h = target()
    refresh()
    animate(root, (dt) => {
      const tgt = target()
      if (!calm) {
        st.h += (tgt - st.h) * (1 - Math.exp(-dt / TAU))
        if (Math.abs(tgt - st.h) < 5e-4) st.h = tgt
        const net = tgt - st.h
        const vx = (st.type === "p" ? 1 : -1) * 80
        dots.forEach((d) => {
          d.x += vx * dt
          d.y = clamp(d.y - net * 95 * dt, Y0 + 20, Y1 - 20)
          if (d.x > X1 - 5 || d.x < X0 + 5) {
            d.x = vx > 0 ? X0 + 5 : X1 - 5
            d.y = Y0 + 22 + Math.random() * (Y1 - Y0 - 44)
          }
        })
      }
      draw()
      const d = info()
      put(infoTitle, "html", d[0]); put(infoText, "html", d[1])
    })
  }

  // =====================================================================================
  // The Fermi function
  // =====================================================================================

  function buildFermi(root) {
    const KB = 8.617e-5
    const yE = (E) => 170 - E * 118 // E in eV from mid-gap
    const xF = (f) => 330 + f * 280
    const P = { eg: 1.12, ef: 0, T: 300, play: false }
    const view = { eg: 1.12, ef: 0, T: 300 } // what is drawn: eases toward P

    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 340" role="img" aria-label="Band diagram with states filling at random, next to the Fermi function">' +
      '<rect class="sm-band" data-val="cb" x="60" width="190"/>' +
      '<rect class="sm-band" data-val="vb" x="60" width="190"/>' +
      '<g class="sm-slots"></g>' +
      '<line class="sm-guide" data-val="gc" x1="60" x2="610"/><line class="sm-guide" data-val="gv" x1="60" x2="610"/>' +
      '<text class="oa-label" data-val="lc" x="54" text-anchor="end">' + sub("E", "c") + '</text>' +
      '<text class="oa-label" data-val="lv" x="54" text-anchor="end">' + sub("E", "v") + '</text>' +
      '<text class="oa-caption" x="155" y="22" text-anchor="middle">conduction band</text>' +
      '<text class="oa-caption" x="155" y="328" text-anchor="middle">valence band</text>' +
      '<line class="sm-ef-line" data-val="gef" x1="60" x2="610"/>' +
      '<text class="oa-label sm-ef" data-val="lef" x="256">' + sub("E", "F") + '</text>' +
      '<line class="sm-axis" x1="330" y1="30" x2="330" y2="310"/><line class="sm-guide" x1="610" y1="30" x2="610" y2="310"/><line class="sm-guide" x1="470" y1="30" x2="470" y2="310"/>' +
      '<text class="oa-small" x="330" y="326" text-anchor="middle">0</text><text class="oa-small" x="470" y="326" text-anchor="middle">&frac12;</text><text class="oa-small" x="610" y="326" text-anchor="middle">1</text>' +
      '<text class="oa-caption" x="470" y="22" text-anchor="middle">chance a state is filled, f(E)</text>' +
      '<path class="sm-curve" data-val="curve"/>' +
      '<circle class="sm-mark" data-val="mhalf" r="5"/>' +
      '<circle class="sm-mark sm-mark-c" data-val="mc" r="5"/><circle class="sm-mark sm-mark-v" data-val="mv" r="5"/>' +
      '<text class="oa-val" data-val="tc"></text><text class="oa-val" data-val="tv"></text>' +
      '</svg>' +
      chipRow([["0.66", "Ge (0.66 eV)"], ["1.12", "Si (1.12 eV)"], ["1.42", "GaAs (1.42 eV)"], ["play", "Warm up \\u25b6\\ufe0e"]], "Material and animation", "mat") +
      infoPanel +
      '<div class="oa-controls">' +
      slider("t", "T", 0, 900, 10, 300) +
      slider("ef", "E<sub>F</sub>", -0.56, 0.56, 0.01, 0) +
      "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const tIn = root.querySelector('input[data-k="t"]')
    const efIn = root.querySelector('input[data-k="ef"]')
    const outs = root.querySelectorAll("output")
    const slotsG = root.querySelector(".sm-slots")
    const infoTitle = root.querySelector(".oa-info-title")
    const infoText = root.querySelector(".oa-info-text")
    const readout = root.querySelector(".oa-readout")
    const playChip = root.querySelector('.oa-chip[data-key="play"]')

    // States: 8 columns by 7 rows above E_c and below E_v. Each has a random number u, and
    // is filled when u < f(E). The numbers drift, so the filled ones flicker like real
    // occupation does.
    const slots = []
    for (let b = 0; b < 2; b++) for (let r = 0; r < 7; r++) for (let c = 0; c < 8; c++) {
      const el = mk("circle", { class: "sm-slot", r: 3.6, cx: 74 + c * 23 }, slotsG)
      slots.push({ el, band: b, off: 0.04 + r * 0.07, u: Math.random() })
    }
    const fOf = (E, T, ef) => {
      const kT = KB * T
      if (kT < 2e-4) return E < ef ? 1 : E > ef ? 0 : 0.5
      const z = (E - ef) / kT
      return z > 700 ? 0 : z < -700 ? 1 : 1 / (1 + Math.exp(z))
    }

    const draw = () => {
      const { eg, ef, T } = view
      const Ec = eg / 2, Ev = -eg / 2
      const yc = yE(Ec), yv = yE(Ev)
      put($("cb"), "y", 30); put($("cb"), "height", Math.max(0, yc - 30).toFixed(1))
      put($("vb"), "y", yv.toFixed(1)); put($("vb"), "height", Math.max(0, 310 - yv).toFixed(1))
      ;[["gc", yc], ["gv", yv]].forEach(([k, y]) => { put($(k), "y1", y.toFixed(1)); put($(k), "y2", y.toFixed(1)) })
      put($("lc"), "y", (yc + 4).toFixed(1)); put($("lv"), "y", (yv + 4).toFixed(1))
      put($("gef"), "y1", yE(ef).toFixed(1)); put($("gef"), "y2", yE(ef).toFixed(1))
      put($("lef"), "y", (yE(ef) - 6).toFixed(1))
      slots.forEach((s) => {
        const E = s.band === 0 ? Ec + s.off : Ev - s.off
        put(s.el, "cy", yE(E).toFixed(1))
        put(s.el, "class", "sm-slot" + (s.u < fOf(E, T, ef) ? " is-full" : ""))
      })
      let d = ""
      for (let k = 0; k <= 90; k++) {
        const E = -1.2 + (2.4 * k) / 90
        d += (k ? "L" : "M") + xF(fOf(E, T, ef)).toFixed(1) + " " + yE(E).toFixed(1)
      }
      put($("curve"), "d", d)
      const fc = fOf(Ec, T, ef), fv = fOf(Ev, T, ef)
      put($("mhalf"), "cx", xF(0.5)); put($("mhalf"), "cy", yE(ef).toFixed(1))
      put($("mc"), "cx", xF(fc).toFixed(1)); put($("mc"), "cy", yc.toFixed(1))
      put($("mv"), "cx", xF(fv).toFixed(1)); put($("mv"), "cy", yv.toFixed(1))
      const tc = $("tc"), tv = $("tv")
      put(tc, "y", (yc - 9).toFixed(1)); put(tc, "html", "f(" + sub("E", "c") + ") = " + sci(fc))
      put(tc, "text-anchor", fc > 0.5 ? "end" : "start"); put(tc, "x", (xF(fc) + (fc > 0.5 ? -10 : 10)).toFixed(1))
      put(tv, "y", (yv + 20).toFixed(1)); put(tv, "html", "f(" + sub("E", "v") + ") = " + sci(fv))
      put(tv, "text-anchor", fv > 0.5 ? "end" : "start"); put(tv, "x", (xF(fv) + (fv > 0.5 ? -10 : 10)).toFixed(1))
    }

    const info = () => {
      const { eg, ef, T } = P
      const kT = KB * T, Ec = eg / 2, Ev = -eg / 2
      if (T < 1) return ["T = 0: a perfect step", "Every state below E<sub>F</sub> is full and every state above is empty. With E<sub>F</sub> in the gap, the valence band is completely filled and the conduction band is empty, so nothing can move. Warm it up."]
      const fc = fOf(Ec, T, ef), pv = 1 - fOf(Ev, T, ef)
      if (ef > Ec - 0.05 || ef < Ev + 0.05)
        return ["E<sub>F</sub> at a band edge", "At E = E<sub>F</sub> the probability is exactly &frac12;, at every temperature. Park E<sub>F</sub> at E<sub>c</sub> and half the states there are filled. That is what a heavily n-type semiconductor looks like."]
      return ["Warming smears the step over a few k<sub>B</sub>T", "Here k<sub>B</sub>T = " + (kT * 1000).toFixed(1) + " meV, tiny next to the gap, so the tails reach the bands with a very small probability: f(E<sub>c</sub>) = " + sci(fc) + " for an electron, and " + sci(pv) + " for a missing electron (a hole) at E<sub>v</sub>. Those few filled and empty states are the carriers. Move E<sub>F</sub> and watch the tail at E<sub>c</sub> grow or shrink."]
    }
    const refresh = () => {
      outs[0].textContent = Math.round(P.T) + " K"
      outs[1].textContent = (P.ef >= 0 ? "+" : "\\u2212") + Math.abs(P.ef).toFixed(2) + " eV"
      const d = info()
      infoTitle.innerHTML = d[0]
      infoText.innerHTML = d[1]
      const kT = KB * P.T
      readout.innerHTML = "k<sub>B</sub>T = " + (kT * 1000).toFixed(1) + " meV &nbsp;&middot;&nbsp; E<sub>c</sub> &minus; E<sub>F</sub> = " + (P.eg / 2 - P.ef).toFixed(2) + " eV = " + (kT > 0 ? ((P.eg / 2 - P.ef) / kT).toFixed(1) : "\\u221e") + " k<sub>B</sub>T &nbsp;&middot;&nbsp; E<sub>F</sub> is measured from mid-gap (E<sub>i</sub>)"
    }

    const setPlay = (on) => { P.play = on; playChip.setAttribute("aria-pressed", String(on)) }
    ;[tIn, efIn].forEach((s) => s.addEventListener("input", () => {
      setPlay(false)
      P.T = +tIn.value; P.ef = +efIn.value
      refresh()
    }))
    const markMat = chipGroup(root, "mat", (k, mark) => {
      if (k === "play") {
        setPlay(!P.play)
        if (P.play && P.T > 850) P.T = 0
        return
      }
      P.eg = +k
      mark(k)
      const lim = P.eg / 2
      efIn.min = -lim; efIn.max = lim
      P.ef = clamp(P.ef, -lim, lim); efIn.value = P.ef
      refresh()
    })
    markMat("1.12")
    playChip.setAttribute("aria-pressed", "false")

    refresh()
    draw()
    let dir = 1
    animate(root, (dt) => {
      if (P.play) {
        P.T = clamp(P.T + dir * 140 * dt, 0, 900)
        if (P.T >= 900) dir = -1
        if (P.T <= 0) dir = 1
        tIn.value = Math.round(P.T / 10) * 10
        refresh()
      }
      const k = calm ? 1 : 1 - Math.exp(-dt * 8)
      view.eg += (P.eg - view.eg) * k
      view.ef += (P.ef - view.ef) * k
      view.T += (P.T - view.T) * k
      if (!calm) slots.forEach((s) => { if (Math.random() < dt * 0.7) s.u = Math.random() })
      draw()
    })
  }

  // =====================================================================================
  // The p-n junction
  // =====================================================================================

  function buildPN(root) {
    const KT = 0.02585, NI = 1e10, ES = 11.7 * 8.854e-14, Q = 1.602e-19, EG = 1.12
    const CX = 190, HALF = 130 // the profile panels run from CX-HALF to CX+HALF
    const BX = 490, EPX = 46 // band diagram: centre, pixels per eV
    const P = { vd: 0, a: 17, b: 16 }
    const view = { vd: 0, a: 17, b: 16 }
    const BASE = [68, 158, 348]

    root.innerHTML =
      '<svg class="oa-svg sm-svg sm-pn" viewBox="0 0 640 380" role="img" aria-label="Charge density, electric field, potential and band diagram of a p-n junction">' +
      ['\\u03c1 (charge density)', 'E (electric field)', '\\u03c6 (potential)'].map((t, i) =>
        '<text class="sm-ptitle" x="60" y="' + [22, 132, 252][i] + '">' + t + '</text>' +
        '<line class="sm-zero" x1="60" x2="320" y1="' + BASE[i] + '" y2="' + BASE[i] + '"/>').join("") +
      ['xp', 'x0', 'xn'].map((k) => '<line class="sm-guide" data-val="v-' + k + '" y1="28" y2="352"/>').join("") +
      '<rect class="sm-rho sm-rho-p" data-val="rhop"/><rect class="sm-rho sm-rho-n" data-val="rhon"/>' +
      '<path class="sm-prof sm-prof-e" data-val="pe"/><path class="sm-prof sm-prof-v" data-val="pv"/>' +
      '<text class="oa-small" data-val="xlab-p" y="368" text-anchor="middle">&minus;x<tspan class="oa-sub" dy="4">p</tspan></text>' +
      '<text class="oa-small" data-val="xlab-0" y="368" text-anchor="middle">0</text>' +
      '<text class="oa-small" data-val="xlab-n" y="368" text-anchor="middle">x<tspan class="oa-sub" dy="4">n</tspan></text>' +
      '<text class="oa-small" x="62" y="58">p</text><text class="oa-small" x="318" y="58" text-anchor="end">n</text>' +
      '<text class="oa-caption" x="' + BX + '" y="22" text-anchor="middle">band diagram</text>' +
      '<path class="sm-bandline" data-val="ec"/><path class="sm-bandline" data-val="ev"/>' +
      '<line class="sm-ef-line" data-val="efp"/><line class="sm-ef-line" data-val="efn"/>' +
      '<line class="sm-evd" data-val="evd"/><text class="oa-label sm-evdlab" data-val="evdlab">' + sub("eV", "D") + '</text>' +
      '<text class="oa-label" x="' + (BX - HALF) + '" data-val="lc">' + sub("E", "c") + '</text>' +
      '<text class="oa-label" x="' + (BX - HALF) + '" data-val="lv">' + sub("E", "v") + '</text>' +
      '<text class="oa-label sm-ef" x="' + (BX - HALF) + '" data-val="lef">' + sub("E", "F") + '</text>' +
      '<g class="sm-flow"></g>' +
      '</svg>' +
      chipRow([["-2", "Reverse \\u22122 V"], ["0", "Equilibrium"], ["0.5", "Forward +0.5 V"]], "Bias presets", "bias") +
      infoPanel +
      '<div class="oa-controls">' +
      slider("vd", "V<sub>D</sub>", -2, 0.7, 0.02, 0) +
      slider("a", "log N<sub>a</sub>", 15, 18, 0.1, 17) +
      slider("b", "log N<sub>d</sub>", 15, 18, 0.1, 16) +
      "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const ins = { vd: root.querySelector('input[data-k="vd"]'), a: root.querySelector('input[data-k="a"]'), b: root.querySelector('input[data-k="b"]') }
    const outs = root.querySelectorAll("output")
    const flowG = root.querySelector(".sm-flow")
    const infoTitle = root.querySelector(".oa-info-title")
    const infoText = root.querySelector(".oa-info-text")
    const readout = root.querySelector(".oa-readout")

    // The junction for given doping and bias (cgs: cm, V, V/cm)
    const calc = (a, b, vd) => {
      const Na = Math.pow(10, a), Nd = Math.pow(10, b)
      const vbi = KT * Math.log((Na * Nd) / (NI * NI))
      const v = Math.min(vd, vbi - 0.04)
      const vt = vbi - v
      const widths = (V) => {
        const xn = Math.sqrt((((2 * ES * V) / Q) * (Na / Nd)) / (Na + Nd))
        return { xn, xp: (xn * Nd) / Na }
      }
      const w = widths(vt)
      const ref = widths(vbi + 2)
      return { Na, Nd, vbi, v, vt, xn: w.xn, xp: w.xp, w: w.xn + w.xp, emax: (2 * vt) / (w.xn + w.xp), ref, vtRef: vbi + 2, eRef: (2 * (vbi + 2)) / (ref.xn + ref.xp) }
    }
    const phiAt = (c, x) => {
      if (x <= -c.xp) return 0
      if (x < 0) return ((Q * c.Na) / (2 * ES)) * Math.pow(x + c.xp, 2)
      if (x < c.xn) return c.vt - ((Q * c.Nd) / (2 * ES)) * Math.pow(c.xn - x, 2)
      return c.vt
    }

    // carriers in the band diagram: forward, electrons and holes cross; reverse, a trickle
    const flow = []
    for (let k = 0; k < 16; k++) {
      const hole = k >= 8
      flow.push({ el: mk("circle", { class: "sm-dot " + (hole ? "sm-hole" : "sm-elec"), r: 4 }, flowG), hole, s: (k % 8) / 8 })
    }
    let cur = null // the junction last drawn
    let curSc = 1 // and its pixels per cm

    const draw = () => {
      const c = calc(view.a, view.b, view.vd)
      cur = c
      const span = 1.08 * Math.max(c.ref.xn, c.ref.xp) // fits the widest case, 2 V of reverse bias
      const sc = HALF / span
      curSc = sc
      const X = (x) => CX + x * sc
      const xp = X(-c.xp), x0 = X(0), xn = X(c.xn)
      ;[["xp", xp], ["x0", x0], ["xn", xn]].forEach(([k, x]) => { put($("v-" + k), "x1", x.toFixed(1)); put($("v-" + k), "x2", x.toFixed(1)) })
      put($("xlab-p"), "x", xp.toFixed(1)); put($("xlab-0"), "x", x0.toFixed(1)); put($("xlab-n"), "x", xn.toFixed(1))
      // charge: blocks, heights set by the doping relative to the heavier side (p is negative, so it hangs down)
      const top = Math.max(c.Na, c.Nd)
      const hp = (c.Na / top) * 32, hn = (c.Nd / top) * 32
      put($("rhop"), "x", xp.toFixed(1)); put($("rhop"), "width", (x0 - xp).toFixed(1)); put($("rhop"), "y", 68); put($("rhop"), "height", hp.toFixed(1))
      put($("rhon"), "x", x0.toFixed(1)); put($("rhon"), "width", (xn - x0).toFixed(1)); put($("rhon"), "y", (68 - hn).toFixed(1)); put($("rhon"), "height", hn.toFixed(1))
      // field: a triangle hanging below its baseline (it points toward p, so it is negative)
      const eh = 62 * (c.emax / c.eRef)
      put($("pe"), "d", "M60 158 L" + xp.toFixed(1) + " 158 L" + x0.toFixed(1) + " " + (158 + eh).toFixed(1) + " L" + xn.toFixed(1) + " 158 L320 158")
      // potential, from 0 on the p side to V_total on the n side
      const vs = 70 / c.vtRef
      let d = "M60 348 L" + xp.toFixed(1) + " 348"
      for (let k = 1; k <= 40; k++) { const x = -c.xp + ((c.xp + c.xn) * k) / 40; d += " L" + X(x).toFixed(1) + " " + (348 - phiAt(c, x) * vs).toFixed(1) }
      put($("pv"), "d", d + " L320 " + (348 - c.vt * vs).toFixed(1))
      // bands: E_c(x) = E_c,p - phi(x), with the p side at the top
      const pts = [[BX - HALF, 0]] // E_c(x) samples: [px, phi]
      for (let k = 0; k <= 40; k++) { const x = -c.xp + ((c.xp + c.xn) * k) / 40; pts.push([BX + x * sc, phiAt(c, x)]) }
      pts.push([BX + HALF, c.vt])
      const path = (off) => pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + (70 + EPX * (p[1] + off)).toFixed(1)).join("")
      put($("ec"), "d", path(0)); put($("ev"), "d", path(EG))
      const dn = Math.max(0.03, KT * Math.log(2.8e19 / c.Nd))
      const dp = Math.max(0.03, EG - c.vbi - dn) // E_F - E_v on the p side
      const yEfp = 70 + EPX * EG - EPX * dp
      const yEfn = yEfp - EPX * c.v // the n side's Fermi level sits eV_D higher in forward bias
      const mid = BX + ((-c.xp + c.xn) / 2) * sc
      put($("efp"), "x1", BX - HALF); put($("efp"), "x2", mid.toFixed(1)); put($("efp"), "y1", yEfp.toFixed(1)); put($("efp"), "y2", yEfp.toFixed(1))
      put($("efn"), "x1", mid.toFixed(1)); put($("efn"), "x2", BX + HALF); put($("efn"), "y1", yEfn.toFixed(1)); put($("efn"), "y2", yEfn.toFixed(1))
      put($("lc"), "y", 62); put($("lv"), "y", (70 + EPX * EG + 16).toFixed(1)); put($("lef"), "y", (yEfp - 6).toFixed(1))
      const showD = Math.abs(c.v) > 0.04
      put($("evd"), "x1", BX + HALF - 6); put($("evd"), "x2", BX + HALF - 6); put($("evd"), "y1", yEfp.toFixed(1)); put($("evd"), "y2", yEfn.toFixed(1)); put($("evd"), "style.opacity", showD ? 1 : 0)
      put($("evdlab"), "x", BX + HALF - 12); put($("evdlab"), "y", ((yEfp + yEfn) / 2 + 4).toFixed(1)); put($("evdlab"), "text-anchor", "end"); put($("evdlab"), "style.opacity", showD ? 1 : 0)
    }

    // where a carrier sits on a band at parameter t (0 = p side, 1 = n side)
    const bandPoint = (t, hole) => {
      const x = BX - HALF + t * 2 * HALF
      const phi = phiAt(cur, (x - BX) / curSc)
      return [x, 70 + EPX * (phi + (hole ? EG : 0)) + (hole ? 7 : -7)]
    }

    const info = () => {
      const c = cur || calc(P.a, P.b, P.vd)
      if (Math.abs(c.v) < 0.03)
        return ["Equilibrium: one Fermi level", "Diffusion pushes carriers across and drift in the junction field pushes the same number back, so the net current is zero. The barrier is eV<sub>bi</sub> and the two sides share one flat E<sub>F</sub>."]
      if (c.v > 0)
        return ["Forward bias: the barrier shrinks", "The applied voltage opposes the built-in one, so V<sub>total</sub> = V<sub>bi</sub> &minus; V<sub>D</sub> falls. The depletion region narrows (w &prop; &radic;V<sub>total</sub>), the peak field drops, and the Fermi levels split by eV<sub>D</sub>. Electrons and holes climb the lowered barrier in large numbers, and the current grows as e<sup>V<sub>D</sub>/V<sub>t</sub></sup>."]
      return ["Reverse bias: the barrier grows", "V<sub>total</sub> = V<sub>bi</sub> + |V<sub>D</sub>| rises, so the depletion region widens and the field peaks higher. The barrier is too tall for the majority carriers. Only a thin trickle of minority carriers slides down the hill, which is why the reverse current saturates at I<sub>s</sub>."]
    }

    const refresh = () => {
      const c = calc(P.a, P.b, P.vd)
      outs[0].textContent = (P.vd > 0 ? "+" : "") + minus(P.vd.toFixed(2)) + " V" + (P.vd > c.vbi - 0.04 ? " (max)" : "")
      outs[1].textContent = sci(c.Na, 1) + " cm\\u207b\\u00b3"
      outs[2].textContent = sci(c.Nd, 1) + " cm\\u207b\\u00b3"
      const d = info()
      infoTitle.innerHTML = d[0]
      infoText.innerHTML = d[1]
      const um = (x) => (x * 1e4).toFixed(x * 1e4 >= 0.1 ? 2 : 3) + " \\u00b5m"
      readout.innerHTML =
        "V<sub>bi</sub> = " + c.vbi.toFixed(3) + " V &nbsp;&middot;&nbsp; V<sub>total</sub> = V<sub>bi</sub> &minus; V<sub>D</sub> = " + c.vt.toFixed(3) + " V<br>" +
        "x<sub>p</sub> = " + um(c.xp) + " &nbsp;&middot;&nbsp; x<sub>n</sub> = " + um(c.xn) + " &nbsp;&middot;&nbsp; w = " + um(c.w) + " &nbsp;&middot;&nbsp; |E<sub>max</sub>| = " + sci(c.emax, 1) + " V/cm<br>" +
        "I/I<sub>s</sub> = e<sup>V<sub>D</sub>/V<sub>t</sub></sup> &minus; 1 = " + sci(Math.exp(c.v / KT) - 1, 1) + " &nbsp;(Si, 300 K, n<sub>i</sub> = 10<sup>10</sup> cm<sup>&minus;3</sup>)"
    }

    const markBias = chipGroup(root, "bias", (k, mark) => { mark(k); P.vd = +k; ins.vd.value = k; refresh() })
    ;["vd", "a", "b"].forEach((k) => ins[k].addEventListener("input", () => {
      P[k] = +ins[k].value
      root.querySelectorAll('.oa-chip[data-group="bias"]').forEach((c) => c.setAttribute("aria-pressed", "false"))
      refresh()
    }))
    markBias("0")

    refresh()
    draw()
    animate(root, (dt) => {
      const k = calm ? 1 : 1 - Math.exp(-dt * 9)
      let moved = false
      for (const key of ["vd", "a", "b"]) {
        const diff = P[key] - view[key]
        if (Math.abs(diff) > 1e-4) { view[key] += diff * k; moved = true } else view[key] = P[key]
      }
      if (moved) draw()
      // carriers
      const c = cur
      const lvl = c.v > 0.03 ? clamp(Math.pow(c.v / (c.vbi - 0.04), 1.4), 0.05, 1) : 0
      const nF = Math.round(lvl * 8)
      const trickle = c.v < -0.1 ? 1 : 0
      flow.forEach((f, i) => {
        const idx = i % 8
        const rev = lvl === 0
        const on = !calm && (rev ? idx < trickle : idx < nF)
        if (!on) { put(f.el, "style.opacity", 0); return }
        // forward: holes go p -> n and electrons n -> p. Reverse: the minority carriers slide downhill the other way.
        const dirn = (f.hole ? 1 : -1) * (rev ? -1 : 1)
        f.s = (f.s + dirn * dt * (rev ? 0.14 : 0.2 + 0.5 * lvl) + 1) % 1
        const [x, y] = bandPoint(f.s, f.hole)
        put(f.el, "cx", x.toFixed(1)); put(f.el, "cy", y.toFixed(1)); put(f.el, "style.opacity", rev ? 0.55 : 1)
      })
      const d = info()
      put(infoTitle, "html", d[0]); put(infoText, "html", d[1])
    })
  }

  // =====================================================================================
  // How a p-n junction forms
  // =====================================================================================

  function buildPNForm(root) {
    const id = "sm" + ++uid
    const X0 = 60, X1 = 580, JX = 320, SY0 = 30, SY1 = 130 // the slab, in pixels
    const YCN = 262, GAP = 80, BARRIER = 48 // band diagram: n-side E_c, the gap, and eV_bi
    const WMAX = 124 // the final depletion width
    const TOTAL = 10 // seconds for the whole build-up
    const NCAR = 22 // mobile carriers drawn on each side
    const BAR_X = 190, BAR_W = 230
    const RATIO = { eq: 1, p: 4, n: 0.25 } // N_a / N_d
    const RTXT = { eq: "1 : 1", p: "4 : 1", n: "1 : 4" }
    const st = { u: calm ? 1 : 0, play: false, dop: "eq" }
    const view = { s: calm ? 1 : 0, r: 1 }
    // s is how far the junction is toward equilibrium (0 = just touching, 1 = done). Time
    // runs fast at first, when the gradient is steep, and slows as the barrier builds.
    const ease = (u) => 1 - (1 - u) * (1 - u)

    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 442" role="img" aria-label="A p-n junction forming: the physical cross-section with carriers and fixed ions above, and the matching band diagram below">' +
      '<defs><marker id="' + id + 'f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="sm-ah sm-ah-e" d="M0 0 L10 5 L0 10 z"/></marker></defs>' +
      '<text class="oa-caption" x="' + X0 + '" y="16">physical picture</text>' +
      '<circle class="sm-dot sm-hole" cx="372" cy="12" r="4.5"/><text class="oa-small" x="381" y="16">hole</text>' +
      '<circle class="sm-dot sm-elec" cx="424" cy="12" r="4.5"/><text class="oa-small" x="433" y="16">electron</text>' +
      '<rect class="sm-ion sm-ion-n is-on" x="492" y="7" width="10" height="10" rx="2"/><text class="oa-small" x="508" y="16">fixed ion</text>' +
      '<rect class="sm-strip" x="' + X0 + '" y="' + SY0 + '" width="' + (X1 - X0) + '" height="' + (SY1 - SY0) + '"/>' +
      '<rect class="sm-zn sm-zn-p" data-val="zp" y="' + SY0 + '" height="' + (SY1 - SY0) + '"/>' +
      '<rect class="sm-zn sm-zn-n" data-val="zn" y="' + SY0 + '" height="' + (SY1 - SY0) + '"/>' +
      '<g class="sm-ions"></g>' +
      '<line class="sm-guide" data-val="gj" y1="' + SY0 + '" y2="' + SY1 + '"/>' +
      '<line class="sm-guide" data-val="gl" y1="' + SY1 + '" y2="364"/><line class="sm-guide" data-val="gr" y1="' + SY1 + '" y2="364"/>' +
      '<g class="sm-carriers"></g><g class="sm-flashes"></g>' +
      '<text class="oa-label" x="170" y="150" text-anchor="middle">p-type</text><text class="oa-label" x="470" y="150" text-anchor="middle">n-type</text>' +
      '<line class="sm-force sm-force-e" data-val="fe" y1="142" y2="142" marker-end="url(#' + id + 'f)"/>' +
      '<text class="oa-small" data-val="felab" x="' + JX + '" y="166" text-anchor="middle">depletion region, field E</text>' +
      // the band diagram
      '<text class="oa-caption" x="' + X0 + '" y="192">energy picture</text><text class="oa-small" x="' + X1 + '" y="192" text-anchor="end">electron energy increases upward</text>' +
      '<path class="sm-band" data-val="cb"/><path class="sm-band" data-val="vb"/>' +
      '<path class="sm-bandline" data-val="ec"/><path class="sm-bandline" data-val="ev"/>' +
      '<line class="sm-ef-line" data-val="efp" x1="' + X0 + '" x2="' + JX + '"/><line class="sm-ef-line" data-val="efn" x1="' + JX + '" x2="' + X1 + '"/>' +
      '<line class="sm-mis" data-val="mis" x1="' + JX + '" x2="' + JX + '"/>' +
      '<text class="oa-small sm-mislab" data-val="mislab" x="' + (JX + 8) + '">' + sub("E", "F") + ' differ</text>' +
      '<text class="oa-label" x="54" text-anchor="end" data-val="lc">' + sub("E", "c") + '</text>' +
      '<text class="oa-label" x="54" text-anchor="end" data-val="lv">' + sub("E", "v") + '</text>' +
      '<text class="oa-label sm-ef" x="66" data-val="lefp">' + sub("E", "F") + '</text>' +
      '<text class="oa-label sm-ef" x="574" text-anchor="end" data-val="lefn">' + sub("E", "F") + '</text>' +
      '<line class="sm-evd" data-val="bk" x1="592" x2="592"/><line class="sm-evd" data-val="bk1" x1="586" x2="598"/><line class="sm-evd" data-val="bk2" x1="586" x2="598" y1="' + YCN + '" y2="' + YCN + '"/>' +
      '<text class="oa-label sm-evdlab" data-val="bklab" x="600"></text>' +
      '<g class="sm-bcars"></g><g class="sm-bflashes"></g>' +
      // who is winning: diffusion or drift
      '<text class="oa-small" x="' + X0 + '" y="392">diffusion (p &rarr; n)</text><rect class="sm-bar sm-bar-d" data-val="bd" x="' + BAR_X + '" y="384" height="8"/>' +
      '<text class="oa-small" x="' + X0 + '" y="410">drift (n &rarr; p)</text><rect class="sm-bar sm-bar-r" data-val="br" x="' + BAR_X + '" y="402" height="8"/>' +
      '<text class="oa-small" x="' + X0 + '" y="428">net current</text><rect class="sm-bar sm-bar-n" data-val="bn" x="' + BAR_X + '" y="420" height="8"/>' +
      '</svg>' +
      (calm ? "" : chipRow([["play", "Play"], ["replay", "Replay"]], "Animation", "go")) +
      chipRow([["eq", "Equal doping"], ["p", "Heavier p side"], ["n", "Heavier n side"]], "Doping", "dop") +
      infoPanel +
      '<div class="oa-controls">' + slider("u", "Time", 0, 1, 0.005, st.u) + "</div>" +
      '<p class="oa-readout"></p>'

    const el = {}
    root.querySelectorAll("[data-val]").forEach((n) => { el[n.dataset.val] = n })
    const $ = (k) => el[k]
    const uIn = root.querySelector('input[data-k="u"]')
    const out = root.querySelector("output")
    const infoTitle = root.querySelector(".oa-info-title")
    const infoText = root.querySelector(".oa-info-text")
    const readout = root.querySelector(".oa-readout")
    const playChip = root.querySelector('.oa-chip[data-key="play"]')

    // Fixed dopant ions: acceptors (-) on the p side, donors (+) on the n side. They are
    // outlined while a carrier covers them and filled once the carrier is gone.
    const ionsG = root.querySelector(".sm-ions")
    const ions = []
    ;[[0, 48], [13, 80], [0, 112]].forEach(([off, y]) => {
      for (let k = 0; k < (off ? 9 : 10); k++) for (const side of [-1, 1]) {
        const x = (side < 0 ? 74 : 332) + off + 26 * k
        const rect = mk("rect", { class: "sm-ion " + (side < 0 ? "sm-ion-p" : "sm-ion-n"), x: x - 6, y: y - 6, width: 12, height: 12, rx: 2 }, ionsG)
        const sign = mk("text", { class: "sm-ion-sign", x, y: y + 4.5 }, ionsG)
        sign.textContent = side < 0 ? "\\u2212" : "+"
        ions.push({ x, side, rect, sign })
      }
    })

    // Mobile carriers, each drawn twice: as a dot in the slab and as a dot riding its band
    const carG = root.querySelector(".sm-carriers"), bcarG = root.querySelector(".sm-bcars")
    const cars = []
    for (let k = 0; k < NCAR * 2; k++) {
      const hole = k < NCAR
      const cls = "sm-dot " + (hole ? "sm-hole" : "sm-elec")
      cars.push({
        hole, x: 0, y: 0, vx: 0, vy: 0, q: 0, fade: 1, cross: false, depth: 0,
        el: mk("circle", { class: cls, r: 4.5 }, carG), bel: mk("circle", { class: cls, r: 3.8 }, bcarG),
      })
    }
    // Recombination flashes, in both pictures at once
    const flG = root.querySelector(".sm-flashes"), bflG = root.querySelector(".sm-bflashes")
    const flashes = []
    for (let k = 0; k < 12; k++)
      flashes.push({ el: mk("circle", { class: "sm-flash", r: 4 }, flG), bel: mk("circle", { class: "sm-flash", r: 4 }, bflG), t: -1, x: 0, y: 0, by: 0 })

    // Depletion approximation: how far the region reaches into each side (pixels), and the
    // shape of the potential step across it (0 on the p side, 1 on the n side)
    const geom = (s, r) => {
      const w = WMAX * Math.sqrt(s) // w goes as the square root of V_total, which grows as s
      return { xp: w / (1 + r), xn: (w * r) / (1 + r) }
    }
    const phi = (x, g) => {
      const w = g.xp + g.xn
      if (w < 0.5) return x < JX ? 0 : 1
      if (x <= JX - g.xp) return 0
      if (x >= JX + g.xn) return 1
      if (x < JX) return (g.xp / w) * Math.pow((x - (JX - g.xp)) / g.xp, 2)
      return 1 - (g.xn / w) * Math.pow((JX + g.xn - x) / g.xn, 2)
    }
    const ecAt = (x, s, g) => YCN - BARRIER * s * (1 - phi(x, g))
    const bandY = (c, s, g) => { const ec = ecAt(c.x, s, g); return c.hole ? ec + GAP + 5 + c.q * 13 : ec - 5 - c.q * 13 }

    // Put a carrier on its own side: anywhere, or (when it replaces one that recombined)
    // in the far part, and fade it in
    const place = (c, anywhere) => {
      const g = geom(view.s, view.r)
      const lo = c.hole ? X0 + 10 : JX + g.xn + 6
      const hi = c.hole ? JX - g.xp - 6 : X1 - 10
      const span = Math.max(4, hi - lo)
      const f = anywhere ? Math.random() : Math.random() * 0.6
      c.x = c.hole ? lo + f * span : hi - f * span
      c.y = SY0 + 9 + Math.random() * (SY1 - SY0 - 18)
      c.vx = 0; c.vy = 0; c.q = Math.random(); c.cross = false; c.fade = anywhere ? 1 : 0
    }
    const flash = (x, y, by) => {
      const f = flashes.find((q) => q.t < 0)
      if (f) { f.t = 0; f.x = x; f.y = y; f.by = by }
    }
    const die = (c, s, g) => { flash(c.x, c.y, bandY(c, s, g)); place(c, false) }
    const scatter = () => { cars.forEach((c) => place(c, true)); flashes.forEach((f) => { f.t = -1 }) }

    // One time step of the carriers: thermal jostling, a pull toward the junction while the
    // concentration gradient is steep, and a barrier at the edge of the depletion region
    // that fewer and fewer get over
    const step = (dt) => {
      const s = view.s, g = geom(s, view.r)
      const ZL = JX - g.xp, ZR = JX + g.xn
      const sq = Math.sqrt(dt)
      cars.forEach((c) => {
        if (c.fade < 1) c.fade = Math.min(1, c.fade + dt * 2.5)
        const dir = c.hole ? 1 : -1 // toward the junction
        c.vx += -3 * c.vx * dt + 260 * (Math.random() - 0.5) * sq
        c.vy += -3 * c.vy * dt + 260 * (Math.random() - 0.5) * sq
        if (c.cross) c.vx = dir * 90
        else c.vx += dir * 120 * (1 - s) * dt
        c.x += c.vx * dt
        c.y += c.vy * dt
        if (c.y < SY0 + 9) { c.y = SY0 + 9; c.vy = Math.abs(c.vy) }
        else if (c.y > SY1 - 9) { c.y = SY1 - 9; c.vy = -Math.abs(c.vy) }
        if (c.hole && c.x < X0 + 9) { c.x = X0 + 9; c.vx = Math.abs(c.vx) }
        else if (!c.hole && c.x > X1 - 9) { c.x = X1 - 9; c.vx = -Math.abs(c.vx) }
        if (c.cross) {
          // it made it across: it meets a carrier of the other kind and they recombine
          if (c.hole ? c.x >= JX + c.depth : c.x <= JX - c.depth) die(c, s, g)
          return
        }
        const over = c.hole ? c.x - ZL : ZR - c.x // how far into the depletion region
        if (over > 5) { die(c, s, g); return } // the region grew over it
        if (over > 0) {
          if (Math.random() < Math.exp(-4 * s)) { c.cross = true; c.depth = Math.random() * 14 }
          else { c.x = c.hole ? ZL - 1 : ZR + 1; c.vx = -dir * (30 + Math.random() * 30) } // turned back by the field
        }
      })
      flashes.forEach((f) => { if (f.t >= 0) { f.t += dt; if (f.t > 0.6) f.t = -1 } })
    }

    let lastKey = ""
    const draw = () => {
      const s = view.s, g = geom(s, view.r)
      const ZL = JX - g.xp, ZR = JX + g.xn
      put($("zp"), "x", ZL.toFixed(1)); put($("zp"), "width", g.xp.toFixed(1))
      put($("zn"), "x", JX); put($("zn"), "width", g.xn.toFixed(1))
      ;[["gj", JX], ["gl", ZL], ["gr", ZR]].forEach(([k, x]) => { put($(k), "x1", x.toFixed(1)); put($(k), "x2", x.toFixed(1)) })
      put($("gl"), "style.opacity", s > 0.02 ? 1 : 0); put($("gr"), "style.opacity", s > 0.02 ? 1 : 0)
      ions.forEach((i) => {
        const a = clamp(((i.side < 0 ? i.x - ZL : ZR - i.x) / 12) + 0.5, 0, 1)
        const on = a > 0.5 ? " is-on" : ""
        put(i.rect, "class", "sm-ion " + (i.side < 0 ? "sm-ion-p" : "sm-ion-n") + on)
        put(i.sign, "class", "sm-ion-sign" + on)
        put(i.rect, "style.opacity", (0.4 + 0.6 * a).toFixed(2))
        put(i.sign, "style.opacity", (0.4 + 0.6 * a).toFixed(2))
      })
      // the field the exposed ions make, pointing n -> p
      const fo = clamp((s - 0.06) * 4, 0, 1)
      put($("fe"), "x1", (ZR - 4).toFixed(1)); put($("fe"), "x2", (ZL + 4).toFixed(1)); put($("fe"), "style.opacity", fo.toFixed(2))
      put($("felab"), "style.opacity", fo.toFixed(2))
      // carriers
      cars.forEach((c) => {
        put(c.el, "cx", c.x.toFixed(1)); put(c.el, "cy", c.y.toFixed(1)); put(c.el, "style.opacity", c.fade.toFixed(2))
        put(c.bel, "cx", c.x.toFixed(1)); put(c.bel, "cy", bandY(c, s, g).toFixed(1)); put(c.bel, "style.opacity", c.fade.toFixed(2))
      })
      flashes.forEach((f) => {
        const on = f.t >= 0
        const k = on ? f.t / 0.6 : 0
        put(f.el, "cx", f.x.toFixed(1)); put(f.el, "cy", f.y.toFixed(1)); put(f.el, "r", (4 + 16 * k).toFixed(1)); put(f.el, "style.opacity", on ? (1 - k).toFixed(2) : 0)
        put(f.bel, "cx", f.x.toFixed(1)); put(f.bel, "cy", f.by.toFixed(1)); put(f.bel, "r", (4 + 16 * k).toFixed(1)); put(f.bel, "style.opacity", on ? (1 - k).toFixed(2) : 0)
      })
      // bands: the p side rises by s * eV_bi, and the edges bend across the depletion region
      const key = s.toFixed(4) + "|" + view.r.toFixed(3)
      if (key !== lastKey) {
        lastKey = key
        const xs = []
        for (let x = X0; x <= X1; x += 10) xs.push(x)
        xs.push(ZL, JX, ZR)
        xs.sort((a, b) => a - b)
        const line = (off) => xs.map((x, i) => (i ? "L" : "M") + x.toFixed(1) + " " + (ecAt(x, s, g) + off).toFixed(1)).join("")
        const ec = line(0), ev = line(GAP)
        put($("ec"), "d", ec); put($("ev"), "d", ev)
        put($("cb"), "d", ec + "L" + X1 + " 204L" + X0 + " 204Z")
        put($("vb"), "d", ev + "L" + X1 + " 364L" + X0 + " 364Z")
      }
      const ecp = YCN - BARRIER * s
      put($("lc"), "y", (ecp + 4).toFixed(1)); put($("lv"), "y", (ecp + GAP + 4).toFixed(1))
      // Fermi levels: they differ until the bands have shifted by eV_bi
      const yEFn = YCN + 16, yEFp = YCN + GAP - 16 - BARRIER * s
      put($("efp"), "y1", yEFp.toFixed(1)); put($("efp"), "y2", yEFp.toFixed(1))
      put($("efn"), "y1", yEFn); put($("efn"), "y2", yEFn)
      put($("lefp"), "y", (yEFp - 5).toFixed(1)); put($("lefn"), "y", yEFn - 5)
      const mo = clamp((yEFp - yEFn) / 6, 0, 1).toFixed(2)
      put($("mis"), "y1", yEFp.toFixed(1)); put($("mis"), "y2", yEFn); put($("mis"), "style.opacity", mo)
      put($("mislab"), "y", ((yEFp + yEFn) / 2 + 4).toFixed(1)); put($("mislab"), "style.opacity", mo)
      // the barrier, eV
      const bo = BARRIER * s > 5 ? 1 : 0
      put($("bk"), "y1", ecp.toFixed(1)); put($("bk"), "y2", YCN); put($("bk"), "style.opacity", bo)
      put($("bk1"), "y1", ecp.toFixed(1)); put($("bk1"), "y2", ecp.toFixed(1)); put($("bk1"), "style.opacity", bo)
      put($("bk2"), "style.opacity", bo)
      put($("bklab"), "y", ((ecp + YCN) / 2 + 4).toFixed(1)); put($("bklab"), "html", "eV" + (s > 0.97 ? '<tspan class="oa-sub" dy="4">bi</tspan>' : "")); put($("bklab"), "style.opacity", bo)
      // diffusion falls to meet drift, and the net current goes to zero (schematic scale)
      const dv = 1 - 0.8 * s, dr = 0.2 * s
      put($("bd"), "width", (BAR_W * dv).toFixed(1)); put($("br"), "width", (BAR_W * dr).toFixed(1)); put($("bn"), "width", (BAR_W * Math.max(0, dv - dr)).toFixed(1))
      // words
      const d = info(s)
      put(infoTitle, "html", d[0]); put(infoText, "html", d[1])
      out.textContent = Math.round(s * 100) + "% of the way to equilibrium"
      put(readout, "html", "Barrier so far: " + Math.round(s * 100) + "% of eV<sub>bi</sub> &nbsp;&middot;&nbsp; depletion width: " + Math.round(Math.sqrt(s) * 100) + "% of its final size (w &prop; &radic;V<sub>total</sub>) &nbsp;&middot;&nbsp; x<sub>n</sub> : x<sub>p</sub> = N<sub>a</sub> : N<sub>d</sub> = " + RTXT[st.dop])
    }

    function info(s) {
      if (s < 0.02)
        return ["Two pieces, just touching", "The p side is full of holes and the n side is full of electrons. Every mobile carrier is matched by a fixed dopant ion of the opposite charge, so both sides are neutral. The two pieces start with their Fermi levels at different heights (low in p, high in n) and with the bands level with each other. Press play."]
      if (s < 0.55)
        return ["1&ndash;2. Diffusion and recombination", "Holes diffuse right and electrons diffuse left, down their concentration gradients. A carrier that gets across meets one of the other kind and the pair recombine (the flashes). Every carrier that goes leaves its fixed ion <b>uncovered</b>: a &minus; acceptor on the p side and a + donor on the n side. The depletion region starts to grow, and as electrons leave n the bands shift so that the Fermi levels can line up."]
      if (s < 0.97)
        return ["3. The exposed ions build a field", "The uncovered ions make an electric field pointing from n to p. It pushes holes back toward p and electrons back toward n. In the band picture a carrier now has to climb the barrier, so fewer make it across: watch more of them turn back at the edge. The Fermi levels are almost level."]
      const note = st.dop === "eq" ? "" : st.dop === "p" ? " With N<sub>a</sub> &gt; N<sub>d</sub>, the n side gives up more width: N<sub>a</sub>x<sub>p</sub> = N<sub>d</sub>x<sub>n</sub>, so x<sub>n</sub> is the larger one." : " With N<sub>d</sub> &gt; N<sub>a</sub>, the p side gives up more width: N<sub>a</sub>x<sub>p</sub> = N<sub>d</sub>x<sub>n</sub>, so x<sub>p</sub> is the larger one."
      return ["4. Equilibrium", "Diffusion (down the gradient) and drift (the field pushing back) now cancel, so there is no net current. Both are still there: the occasional carrier still makes it over the top, and the same number is pushed back. The depletion region has stopped growing, E<sub>F</sub> is one flat line and the bands are bent by eV<sub>bi</sub>." + note]
    }

    const setPlay = (on) => {
      st.play = on
      if (playChip) { playChip.setAttribute("aria-pressed", String(on)); playChip.textContent = on ? "Pause" : "Play \\u25b6\\ufe0e" }
    }
    const reset = () => { st.u = 0; uIn.value = 0; view.s = 0; scatter() }
    const replay = () => { reset(); setPlay(true) }

    chipGroup(root, "go", (k) => {
      if (k === "replay") { replay(); return }
      if (!st.play && st.u >= 1) reset()
      setPlay(!st.play)
    })
    const markDop = chipGroup(root, "dop", (k, mark) => {
      st.dop = k
      mark(k)
      if (calm) { view.r = RATIO[k]; scatter() }
    })
    uIn.addEventListener("input", () => {
      const before = view.s
      st.u = +uIn.value
      setPlay(false)
      view.s = ease(st.u)
      if (calm || view.s < before - 0.02) scatter()
      draw()
    })
    markDop("eq")
    if (playChip) playChip.setAttribute("aria-pressed", "false")
    if (!calm) {
      root.addEventListener("sm-visible", replay)
      if (typeof IntersectionObserver === "undefined") setPlay(true)
    }

    scatter()
    draw()
    animate(root, (dt) => {
      if (st.play) {
        st.u = Math.min(1, st.u + dt / TOTAL)
        uIn.value = st.u
        if (st.u >= 1) setPlay(false)
      }
      const k = calm ? 1 : 1 - Math.exp(-dt * 9)
      const sT = ease(st.u), rT = RATIO[st.dop]
      view.s = Math.abs(sT - view.s) < 1e-4 ? sT : view.s + (sT - view.s) * k
      view.r = Math.abs(rT - view.r) < 1e-3 ? rT : view.r + (rT - view.r) * k
      if (!calm) step(dt)
      draw()
    })
  }

  // =====================================================================================
  // Counting carriers
  // =====================================================================================

  function buildCarriers(root) {
    const KB = 8.617e-5
    const EG = 1.12, NC0 = 2.8e19, NV0 = 1.04e19 // silicon at 300 K
    const EC = EG / 2, EV = -EG / 2 // energies in eV from mid-gap
    const yE = (E) => 180 - E * 125
    const X_G = 250, W_G = 110, X_F = 400, W_F = 110, X_N = 550, W_N = 150
    const EMAX = 1.2, DMAX = EMAX - EC // how far above E_c (below E_v) the panels reach
    const xBar = (v) => 100 + (clamp(Math.log10(Math.max(v, 1)), 0, 20) / 20) * 560
    const P = { ef: 0, T: 300 }
    const view = { ef: 0, T: 300 }
    const cm3 = "cm\\u207b\\u00b3"

    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 760 430" role="img" aria-label="Bands, states available, Fermi function and the resulting electron and hole counts on one shared energy axis">' +
      '<rect class="sm-band" data-val="cb" x="60" width="130"/>' +
      '<rect class="sm-band" data-val="vb" x="60" width="130"/>' +
      '<line class="sm-guide" data-val="gc" x1="60" x2="710"/><line class="sm-guide" data-val="gv" x1="60" x2="710"/>' +
      '<line class="sm-ef-line" data-val="gef" x1="60" x2="710"/>' +
      '<text class="oa-label" data-val="lc" x="54" text-anchor="end">' + sub("E", "c") + '</text>' +
      '<text class="oa-label" data-val="lv" x="54" text-anchor="end">' + sub("E", "v") + '</text>' +
      '<text class="oa-label sm-ef" data-val="lef" x="196">' + sub("E", "F") + '</text>' +
      '<text class="oa-caption" x="125" y="18" text-anchor="middle">1 &middot; bands</text>' +
      '<text class="oa-caption" x="' + (X_G + 55) + '" y="18" text-anchor="middle">2 &middot; states, g(E)</text>' +
      '<text class="oa-caption" x="' + (X_F + 55) + '" y="18" text-anchor="middle">3 &middot; chance filled, f(E)</text>' +
      '<text class="oa-caption" x="' + (X_N + 70) + '" y="18" text-anchor="middle">4 &middot; carriers</text>' +
      '<line class="sm-axis" x1="' + X_G + '" y1="30" x2="' + X_G + '" y2="330"/>' +
      '<line class="sm-axis" x1="' + X_F + '" y1="30" x2="' + X_F + '" y2="330"/>' +
      '<line class="sm-guide" x1="' + (X_F + W_F) + '" y1="30" x2="' + (X_F + W_F) + '" y2="330"/>' +
      '<line class="sm-axis" x1="' + X_N + '" y1="30" x2="' + X_N + '" y2="330"/>' +
      '<text class="oa-small" x="' + X_G + '" y="344" text-anchor="middle">0</text>' +
      '<text class="oa-small" x="' + (X_G + W_G / 2) + '" y="344" text-anchor="middle">more states &rarr;</text>' +
      '<text class="oa-small" x="' + X_F + '" y="344" text-anchor="middle">0</text>' +
      '<text class="oa-small" x="' + (X_F + W_F) + '" y="344" text-anchor="middle">1</text>' +
      '<text class="oa-small" x="' + (X_N + W_N / 2) + '" y="344" text-anchor="middle">more carriers &rarr;</text>' +
      '<path class="sm-prof sm-prof-e" data-val="gcurve"/>' +
      '<path class="sm-curve" data-val="fcurve"/>' +
      '<circle class="sm-mark" data-val="mhalf" r="5"/>' +
      '<path class="sm-area sm-area-e" data-val="an"/><path class="sm-area sm-area-h" data-val="ap"/>' +
      '<text class="oa-small" x="' + (X_N + 6) + '" y="44">electrons = g &times; f</text>' +
      '<text class="oa-small" x="' + (X_N + 6) + '" y="322">holes = g &times; (1 &minus; f)</text>' +
      '<text class="oa-caption" x="100" y="368">how many carriers, per ' + cm3 + ' (log scale, 1 to 10<tspan class="oa-sub" dy="-5">20</tspan><tspan dy="5">)</tspan></text>' +
      '<text class="oa-label" x="92" y="387" text-anchor="end">n<tspan class="oa-sub" dy="4">0</tspan></text>' +
      '<text class="oa-label" x="92" y="411" text-anchor="end">p<tspan class="oa-sub" dy="4">0</tspan></text>' +
      '<rect class="sm-area sm-area-e" data-val="rn" x="100" y="376" height="14"/>' +
      '<rect class="sm-area sm-area-h" data-val="rp" x="100" y="400" height="14"/>' +
      '<text class="oa-val" data-val="tn" y="387"></text><text class="oa-val" data-val="tp" y="411"></text>' +
      '<line class="sm-evd" data-val="ni" y1="372" y2="418" style="opacity:1;stroke-dasharray:4 3"/>' +
      '<text class="oa-label" data-val="nilab" y="427" text-anchor="middle">' + sub("n", "i") + '</text>' +
      '</svg>' +
      chipRow([["i", "Intrinsic"], ["n", "n-type"], ["p", "p-type"]], "Preset position of the Fermi level", "pre") +
      infoPanel +
      '<div class="oa-controls">' +
      slider("t", "T", 100, 600, 10, 300) +
      slider("ef", "E<sub>F</sub>", -0.5, 0.5, 0.01, 0) +
      "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const tIn = root.querySelector('input[data-k="t"]')
    const efIn = root.querySelector('input[data-k="ef"]')
    const outs = root.querySelectorAll("output")
    const infoTitle = root.querySelector(".oa-info-title")
    const infoText = root.querySelector(".oa-info-text")
    const readout = root.querySelector(".oa-readout")

    const fOf = (E, T, ef) => {
      const z = (E - ef) / (KB * T)
      return z > 700 ? 0 : z < -700 ? 1 : 1 / (1 + Math.exp(z))
    }
    const calc = (T, ef) => {
      const kT = KB * T, s = Math.pow(T / 300, 1.5)
      const Nc = NC0 * s, Nv = NV0 * s
      return {
        kT, Nc, Nv,
        n: Nc * Math.exp(-(EC - ef) / kT),
        p: Nv * Math.exp(-(ef - EV) / kT),
        ni: Math.sqrt(Nc * Nv) * Math.exp(-EG / (2 * kT)),
        ei: (kT / 2) * Math.log(Nv / Nc),
      }
    }

    // Start at the true intrinsic level (a little below mid-gap), so n0 and p0 match at first
    P.ef = view.ef = calc(300, 0).ei
    efIn.value = P.ef

    // g(E) never changes, so draw it once
    let gd = ""
    for (let k = 0; k <= 60; k++) { const d = (DMAX * k) / 60; gd += (k ? "L" : "M") + (X_G + (Math.sqrt(d / DMAX)) * W_G).toFixed(1) + " " + yE(EC + d).toFixed(1) }
    for (let k = 0; k <= 60; k++) { const d = (DMAX * k) / 60; gd += (k ? "L" : "M") + (X_G + (Math.sqrt(d / DMAX)) * W_G).toFixed(1) + " " + yE(EV - d).toFixed(1) }
    $("gcurve").setAttribute("d", gd)

    // Area under g(E)f(E) above E_c (hole = true: g(E)(1-f(E)) below E_v), scaled so the
    // tallest point is W_N wide. Samples bunch up near the band edge, where everything happens.
    const area = (T, ef, hole) => {
      const N = 140, pts = []
      let peak = 0
      for (let k = 0; k <= N; k++) {
        const d = DMAX * Math.pow(k / N, 2)
        const E = hole ? EV - d : EC + d
        const f = fOf(E, T, ef)
        const v = Math.sqrt(d) * (hole ? 1 - f : f)
        pts.push([E, v]); if (v > peak) peak = v
      }
      if (!(peak > 1e-30)) return ""
      let d = "M" + X_N + " " + yE(hole ? EV : EC).toFixed(1)
      pts.forEach(([E, v]) => { d += "L" + (X_N + (v / peak) * W_N).toFixed(1) + " " + yE(E).toFixed(1) })
      return d + "L" + X_N + " " + yE(pts[N][0]).toFixed(1) + "Z"
    }

    const draw = () => {
      const { ef, T } = view
      const c = calc(T, ef)
      const yc = yE(EC), yv = yE(EV)
      put($("cb"), "y", 30); put($("cb"), "height", Math.max(0, yc - 30).toFixed(1))
      put($("vb"), "y", yv.toFixed(1)); put($("vb"), "height", Math.max(0, 330 - yv).toFixed(1))
      ;[["gc", yc], ["gv", yv]].forEach(([k, y]) => { put($(k), "y1", y.toFixed(1)); put($(k), "y2", y.toFixed(1)) })
      put($("lc"), "y", (yc + 4).toFixed(1)); put($("lv"), "y", (yv + 4).toFixed(1))
      put($("gef"), "y1", yE(ef).toFixed(1)); put($("gef"), "y2", yE(ef).toFixed(1))
      put($("lef"), "y", (yE(ef) - 6).toFixed(1))
      let d = ""
      for (let k = 0; k <= 90; k++) {
        const E = -EMAX + ((2 * EMAX) * k) / 90
        d += (k ? "L" : "M") + (X_F + fOf(E, T, ef) * W_F).toFixed(1) + " " + yE(E).toFixed(1)
      }
      put($("fcurve"), "d", d)
      put($("mhalf"), "cx", (X_F + W_F / 2).toFixed(1)); put($("mhalf"), "cy", yE(ef).toFixed(1))
      put($("an"), "d", area(T, ef, false)); put($("ap"), "d", area(T, ef, true))
      const wn = xBar(c.n) - 100, wp = xBar(c.p) - 100
      put($("rn"), "width", Math.max(1, wn).toFixed(1)); put($("rp"), "width", Math.max(1, wp).toFixed(1))
      put($("tn"), "x", (xBar(c.n) + 8).toFixed(1)); put($("tn"), "html", sci(c.n))
      put($("tp"), "x", (xBar(c.p) + 8).toFixed(1)); put($("tp"), "html", sci(c.p))
      const xi = xBar(c.ni)
      put($("ni"), "x1", xi.toFixed(1)); put($("ni"), "x2", xi.toFixed(1)); put($("nilab"), "x", xi.toFixed(1))
    }

    const info = () => {
      const { ef, T } = P
      const c = calc(T, ef)
      const dn = EC - ef, dp = ef - EV
      const edge = dn < 3 * c.kT || dp < 3 * c.kT
      let t, x
      if (Math.abs(ef - c.ei) < 0.03) {
        t = "Intrinsic: E<sub>F</sub> sits about mid-gap"
        x = "Both carrier types have to be thermally generated in pairs, so they match: n<sub>0</sub> &asymp; p<sub>0</sub> &asymp; n<sub>i</sub> = " + sci(c.ni) + " " + cm3 + ". The two bars are the same length."
      } else if (ef > c.ei) {
        t = "n-type: E<sub>F</sub> is closer to E<sub>c</sub>"
        x = "Column 3 is higher at E<sub>c</sub> (a state there is more likely to be filled), so column 4 shows plenty of electrons. At E<sub>v</sub>, E<sub>F</sub> is far away, so the states there are almost all filled and only a few holes appear. The n<sub>0</sub> bar grows by the same factor that the p<sub>0</sub> bar shrinks."
      } else {
        t = "p-type: E<sub>F</sub> is closer to E<sub>v</sub>"
        x = "Now f(E) is lower at E<sub>v</sub>, so more states in the valence band are empty: those empty states are the holes in column 4. Far up at E<sub>c</sub> almost nothing is filled, so electrons are rare. The p<sub>0</sub> bar grows by the same factor that the n<sub>0</sub> bar shrinks."
      }
      if (edge) x += " <em>E<sub>F</sub> is within 3k<sub>B</sub>T of a band edge here, where the simple exponential formulas for n<sub>0</sub> and p<sub>0</sub> start to fail. The curves above still use the full Fermi function.</em>"
      return [t, x]
    }

    const refresh = () => {
      outs[0].textContent = Math.round(P.T) + " K"
      outs[1].textContent = (P.ef >= 0 ? "+" : "\\u2212") + Math.abs(P.ef).toFixed(2) + " eV"
      const d = info()
      infoTitle.innerHTML = d[0]
      infoText.innerHTML = d[1]
      const c = calc(P.T, P.ef)
      readout.innerHTML = "n<sub>0</sub> = " + sci(c.n) + " &nbsp;&middot;&nbsp; p<sub>0</sub> = " + sci(c.p) + " &nbsp;&middot;&nbsp; n<sub>0</sub>p<sub>0</sub> = " + sci(c.n * c.p) + " = n<sub>i</sub><sup>2</sup> &nbsp;&middot;&nbsp; n<sub>i</sub> = " + sci(c.ni) + " " + cm3 + " &nbsp;&middot;&nbsp; E<sub>F</sub> is measured from mid-gap (silicon, E<sub>g</sub> = 1.12 eV)"
    }

    const markPre = chipGroup(root, "pre", (k, mark) => {
      const c = calc(P.T, 0)
      P.ef = k === "n" ? 0.35 : k === "p" ? -0.38 : clamp(c.ei, -0.5, 0.5)
      efIn.value = P.ef
      mark(k)
      refresh()
    })
    ;[tIn, efIn].forEach((s) => s.addEventListener("input", () => {
      P.T = +tIn.value; P.ef = +efIn.value
      markPre("")
      refresh()
    }))

    markPre("")
    refresh()
    draw()
    animate(root, (dt) => {
      const k = calm ? 1 : 1 - Math.exp(-dt * 8)
      view.ef += (P.ef - view.ef) * k
      view.T += (P.T - view.T) * k
      draw()
    })
  }

  // =====================================================================================
  // Shared bits for the plotted views below (Chapters 1, 2, 3, 8, 9, 10, 11)
  // =====================================================================================

  // A straight-line map from data to pixels, and a list of [x, y] pixels as SVG points
  const lin = (d0, d1, p0, p1) => (v) => p0 + ((v - d0) / (d1 - d0)) * (p1 - p0)
  const ptsOf = (arr) => arr.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ")
  // A fixed-decimal number with a real minus sign (and no "-0.00")
  const fx = (x, d) => minus((Math.abs(x) < 0.5 * Math.pow(10, -d) ? 0 : x).toFixed(d))
  const ticks = (a, b, step, d) => {
    const out = []
    for (let v = a; v <= b + 1e-9; v += step) out.push([v, fx(v, d || 0)])
    return out
  }
  // Axes for a plot box (y0 is the top); ticks are [value, label] pairs
  function axesSvg(X, Y, x0, x1, y0, y1, xt, yt, xlab) {
    let s = '<line class="sm-axis" x1="' + x0 + '" y1="' + y1 + '" x2="' + x1 + '" y2="' + y1 + '"/>' +
      '<line class="sm-axis" x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '"/>'
    xt.forEach(([v, l]) => {
      const x = X(v).toFixed(1)
      s += '<line class="sm-axis" x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + (y1 + 4) + '"/>' +
        '<text class="oa-small" x="' + x + '" y="' + (y1 + 16) + '" text-anchor="middle">' + l + '</text>'
    })
    yt.forEach(([v, l]) => {
      const y = Y(v)
      s += '<line class="sm-axis" x1="' + (x0 - 4) + '" y1="' + y.toFixed(1) + '" x2="' + x0 + '" y2="' + y.toFixed(1) + '"/>' +
        '<text class="oa-small" x="' + (x0 - 7) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end">' + l + '</text>'
    })
    if (xlab) s += '<text class="oa-small" x="' + ((x0 + x1) / 2) + '" y="' + (y1 + 31) + '" text-anchor="middle">' + xlab + '</text>'
    return s
  }
  // The info panel (title, what's going on) and the numbers under the sliders
  const say = (root, title, text, read) => {
    put(root.querySelector(".oa-info-title"), "html", title)
    put(root.querySelector(".oa-info-text"), "html", text)
    put(root.querySelector(".oa-readout"), "html", read)
  }
  const flag = (s) => '<span class="oa-flag">' + s + "</span>"
  const signed = (x, d) => (x > 0 ? "+" : "") + fx(x, d)
  // An arrowhead marker for this diagram, coloured by the class on its path
  const arrowDefs = (id, kinds) =>
    "<defs>" + kinds.map((k) => '<marker id="' + id + k + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="sm-ah sm-ah-' + k + '" d="M0 0 L10 5 L0 10 z"/></marker>').join("") + "</defs>"

  // =====================================================================================
  // Chapter 1: a charge crossing the gap between two plates
  // =====================================================================================

  function buildPlates(root) {
    const id = "sm" + ++uid
    const AX = 70, BX = 290, TOP = 60, BOT = 230, MID = 145
    const PX0 = 385, PX1 = 600, PY0 = 50, PY1 = 230
    const X = lin(0, 1, PX0, PX1)
    const MASS = { e: 9.11e-31, p: 1.673e-27 }

    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 300" role="img" aria-label="Two charged plates with a particle crossing the gap, next to its energy along the way">' +
      arrowDefs(id, ["e"]) +
      '<text class="oa-caption" x="180" y="24" text-anchor="middle">the plates</text>' +
      '<text class="oa-caption" x="492" y="24" text-anchor="middle">energy along the way</text>' +
      '<g class="sm-field"></g>' +
      '<rect class="sm-plate" x="' + (AX - 10) + '" y="' + TOP + '" width="10" height="' + (BOT - TOP) + '"/>' +
      '<rect class="sm-plate" x="' + BX + '" y="' + TOP + '" width="10" height="' + (BOT - TOP) + '"/>' +
      '<text class="oa-label" x="' + (AX - 5) + '" y="' + (TOP - 10) + '" text-anchor="middle">A</text>' +
      '<text class="oa-label" x="' + (BX + 5) + '" y="' + (TOP - 10) + '" text-anchor="middle">B</text>' +
      '<text class="oa-sign" data-val="sa" x="' + (AX - 26) + '" y="' + (MID + 5) + '" text-anchor="middle"></text>' +
      '<text class="oa-sign" data-val="sb" x="' + (BX + 26) + '" y="' + (MID + 5) + '" text-anchor="middle"></text>' +
      '<text class="oa-val" x="' + (AX - 5) + '" y="' + (BOT + 18) + '" text-anchor="middle">0 V</text>' +
      '<text class="oa-val" data-val="vb" x="' + (BX + 5) + '" y="' + (BOT + 18) + '" text-anchor="middle"></text>' +
      '<text class="oa-small" data-val="elab" x="180" y="' + (BOT + 44) + '" text-anchor="middle"></text>' +
      '<line class="sm-guide sm-guide-strong" data-val="turn" x1="0" y1="' + (TOP + 8) + '" x2="0" y2="' + (BOT - 8) + '"/>' +
      '<circle class="sm-dot" data-val="q" cx="' + AX + '" cy="' + MID + '" r="9"/>' +
      '<text class="sm-qsign" data-val="qs" x="' + AX + '" y="' + (MID + 4) + '" text-anchor="middle"></text>' +
      // energy plot: U(x) against position, the constant total K + U, and K as the gap between
      axesSvg(X, null, PX0, PX1, PY0, PY1, [[0, "A"], [1, "B"]], [], "position") +
      '<text class="oa-small" x="' + PX0 + '" y="' + (PY0 - 12) + '">energy (eV), with U = 0 at A</text>' +
      '<line class="sm-zero" data-val="u0" x1="' + PX0 + '" x2="' + PX1 + '" y1="0" y2="0"/>' +
      '<line class="sm-guide sm-guide-strong" data-val="tot" x1="' + PX0 + '" x2="' + PX1 + '" y1="0" y2="0"/>' +
      '<line class="sm-prof sm-prof-v" data-val="uline" x1="0" y1="0" x2="0" y2="0"/>' +
      '<line class="sm-kbar" data-val="kbar" x1="0" y1="0" x2="0" y2="0"/>' +
      '<circle class="sm-mark" data-val="umark" r="4.5"/>' +
      '<text class="oa-small sm-accent" data-val="totlab" x="' + (PX1 + 5) + '" y="0">K + U</text>' +
      '<text class="oa-small" data-val="ulab" x="' + (PX1 + 5) + '" y="0">U</text>' +
      '<text class="oa-small sm-klab" data-val="klab" x="0" y="0">K</text>' +
      '<text class="oa-small" data-val="ytop" x="' + (PX0 - 7) + '" y="0" text-anchor="end"></text>' +
      '<text class="oa-small" data-val="ybot" x="' + (PX0 - 7) + '" y="0" text-anchor="end"></text>' +
      '<text class="oa-small" data-val="yzero" x="' + (PX0 - 7) + '" y="0" text-anchor="end">0</text>' +
      "</svg>" +
      chipRow([["e", "Electron (&minus;e)"], ["p", "Proton (+e)"]], "Particle", "kind") +
      chipRow([["ex4", "Example 1.4"], ["ex5", "Example 1.5"], ["go", "Release again"]], "Presets", "pre") +
      infoPanel +
      '<div class="oa-controls">' +
      slider("dv", "V<sub>B</sub>&minus;V<sub>A</sub>", -400, 400, 1, 300) +
      slider("d", "gap d", 1, 50, 0.5, 8) +
      slider("k0", "K at A", 0, 400, 1, 0) +
      "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const dvIn = root.querySelector('input[data-k="dv"]'), dIn = root.querySelector('input[data-k="d"]'), kIn = root.querySelector('input[data-k="k0"]')
    const outs = root.querySelectorAll("output")
    const fieldG = root.querySelector(".sm-field")
    const arrows = []
    for (let k = 0; k < 9; k++) arrows.push(mk("line", { class: "sm-force sm-force-e", "marker-end": "url(#" + id + "e)" }, fieldG))

    const st = { kind: "e", f: 0, dir: 1, wait: 0.4, done: false }
    const sgn = () => (st.kind === "p" ? 1 : -1) // the charge, in units of e
    const dU = () => sgn() * +dvIn.value // U at B minus U at A, in eV
    const K = (f) => +kIn.value - dU() * f // kinetic energy (eV) a fraction f of the way across
    const stuck = () => +kIn.value === 0 && dU() >= 0
    const turnAt = () => {
      const du = dU()
      if (du <= 0 || stuck()) return null
      const f = +kIn.value / du
      return f < 1 ? f : null
    }
    const restart = () => { st.f = 0; st.dir = 1; st.wait = 0.4; st.done = false }

    const draw = () => {
      const k0 = +kIn.value, du = dU()
      const px = AX + st.f * (BX - AX)
      put($("q"), "cx", px.toFixed(1)); put($("qs"), "x", px.toFixed(1))
      const lo = Math.min(0, du), hi = Math.max(k0, du, 1)
      const pad = (hi - lo) * 0.1
      const Y = lin(lo - pad, hi + pad, PY1 - 4, PY0 + 4)
      ;["u0", "tot"].forEach((k, i) => { const y = Y(i ? k0 : 0).toFixed(1); put($(k), "y1", y); put($(k), "y2", y) })
      put($("totlab"), "y", (Y(k0) + 4).toFixed(1))
      put($("uline"), "x1", X(0)); put($("uline"), "y1", Y(0).toFixed(1)); put($("uline"), "x2", X(1)); put($("uline"), "y2", Y(du).toFixed(1))
      put($("ulab"), "y", (Y(du) + (Math.abs(Y(du) - Y(k0)) < 13 ? 15 : 4)).toFixed(1))
      const ux = X(st.f), uy = Y(du * st.f), ky = Y(k0)
      put($("umark"), "cx", ux.toFixed(1)); put($("umark"), "cy", uy.toFixed(1))
      put($("kbar"), "x1", ux.toFixed(1)); put($("kbar"), "x2", ux.toFixed(1)); put($("kbar"), "y1", uy.toFixed(1)); put($("kbar"), "y2", ky.toFixed(1))
      put($("klab"), "x", (ux + 7).toFixed(1)); put($("klab"), "y", ((uy + ky) / 2 + 4).toFixed(1))
      put($("klab"), "style.opacity", Math.abs(uy - ky) > 14 ? 1 : 0)
      put($("ytop"), "y", (Y(hi) + 4).toFixed(1)); put($("ytop"), "text", fx(hi, 0))
      put($("ybot"), "y", (Y(lo) + 4).toFixed(1)); put($("ybot"), "text", lo < 0 ? fx(lo, 0) : "")
      put($("yzero"), "y", (Y(0) + 4).toFixed(1)); put($("yzero"), "style.opacity", lo < 0 && hi > 0 ? 1 : 0)
      const t = turnAt()
      put($("turn"), "style.opacity", t === null ? 0 : 1)
      if (t !== null) { const tx = (AX + t * (BX - AX)).toFixed(1); put($("turn"), "x1", tx); put($("turn"), "x2", tx) }
    }

    const refresh = () => {
      const dv = +dvIn.value, d = +dIn.value, k0 = +kIn.value, s = sgn(), du = dU()
      outs[0].textContent = signed(dv, 0) + " V"
      outs[1].textContent = d.toFixed(1) + " mm"
      outs[2].textContent = k0 + " eV"
      const E = Math.abs(dv) / (d * 1e-3)
      put($("q"), "class", "sm-dot " + (s > 0 ? "sm-hole" : "sm-elec"))
      put($("qs"), "text", s > 0 ? "+" : "\\u2212")
      put($("vb"), "text", signed(dv, 0) + " V")
      // the plate at the higher potential is the + plate, and E points away from it
      put($("sa"), "text", dv < 0 ? "+" : dv > 0 ? "\\u2212" : "")
      put($("sb"), "text", dv > 0 ? "+" : dv < 0 ? "\\u2212" : "")
      const dir = dv > 0 ? -1 : 1 // +1: E points from A to B
      const len = 34 + 22 * Math.min(1, E / 4e4)
      arrows.forEach((a, k) => {
        const cx = AX + ((k % 3) + 0.5) * ((BX - AX) / 3), cy = TOP + 28 + Math.floor(k / 3) * 57
        put(a, "x1", (cx - (dir * len) / 2).toFixed(1)); put(a, "x2", (cx + (dir * len) / 2).toFixed(1))
        put(a, "y1", cy); put(a, "y2", cy)
        put(a, "style.opacity", dv === 0 ? 0 : 0.75)
      })
      put($("elab"), "html", dv === 0 ? "E = 0" : "E = " + sci(E, 2) + " V/m, pointing " + (dir > 0 ? "A &rarr; B" : "B &rarr; A"))
      draw()

      const who = s > 0 ? "proton" : "electron"
      const t = turnAt()
      let read = "E = |&Delta;V|/d = " + Math.abs(dv) + " V / " + d.toFixed(1) + " mm = <b>" + sci(E, 2) + " V/m</b>. " +
        "&Delta;U<sub>A&rarr;B</sub> = q&Delta;V = (" + (s > 0 ? "+e" : "&minus;e") + ")(" + signed(dv, 0) + " V) = " + signed(du, 0) + " eV. "
      if (stuck()) read += "From rest, the force pushes it back into A, so it never leaves."
      else if (t !== null) read += "It runs out of kinetic energy " + flag((t * d).toFixed(1) + " mm from A") + " (where U = " + k0 + " eV), then turns back."
      else {
        const kb = k0 - du
        read += "K at B = " + k0 + " &minus; (" + signed(du, 0) + ") = <b>" + kb + " eV</b>, so v = &radic;(2K/m) = <b>" + sci(Math.sqrt((2 * kb * 1.602e-19) / MASS[st.kind]), 2) + " m/s</b>."
      }
      let title, text
      if (dv === 0) { title = "No field"; text = "Both plates are at the same potential, so E = 0 and nothing pushes the " + who + ". Its kinetic energy never changes." }
      else if (du < 0) { title = "Downhill: U falls, K rises"; text = "The " + who + "&rsquo;s potential energy U = qV falls from A to B (the solid line slopes down), so its kinetic energy grows by the same amount and K + U stays on the dashed line. K is the gap between them. " + (s < 0 ? "An electron speeds up going toward <b>higher</b> potential, against E." : "A positive charge speeds up going toward <b>lower</b> potential, along E.") }
      else if (t !== null || stuck()) { title = "Uphill: it turns around"; text = "Going from A to B raises U by " + du + " eV, but the " + who + " only has " + k0 + " eV of kinetic energy. Where the solid U line meets the dashed total, K = 0 and it turns back (the dashed line between the plates)." }
      else { title = "Uphill: it slows but makes it"; text = "U rises by " + du + " eV from A to B, so K falls by the same amount. It starts with " + k0 + " eV, enough to reach B with " + (k0 - du) + " eV left." }
      say(root, title, text, read)
    }

    const markKind = chipGroup(root, "kind", (k, mark) => { st.kind = k; mark(k); restart(); refresh() })
    chipGroup(root, "pre", (k) => {
      if (k === "ex4") { st.kind = "e"; markKind("e"); dvIn.value = 300; dIn.value = 8; kIn.value = 0 }
      if (k === "ex5") { st.kind = "p"; markKind("p"); dvIn.value = 12; dIn.value = 40; kIn.value = 10 }
      restart(); refresh()
    })
    markKind("e")
    ;[dvIn, dIn, kIn].forEach((s) => s.addEventListener("input", () => { restart(); refresh() }))
    root.addEventListener("sm-visible", restart)
    refresh()

    animate(root, (dt) => {
      if (calm || stuck()) {
        const t = turnAt()
        st.f = stuck() ? 0 : t === null ? 1 : t
        draw()
        return
      }
      if (st.wait > 0) { st.wait -= dt; if (st.wait <= 0 && st.done) restart(); return }
      const k0 = +kIn.value, du = dU()
      const kmax = Math.max(k0, k0 - du, 1)
      st.f += st.dir * (0.06 + 0.7 * Math.sqrt(Math.max(0, K(st.f)) / kmax)) * dt
      if (st.dir > 0 && K(st.f) <= 0) st.dir = -1
      if (st.f >= 1) { st.f = 1; st.done = true; st.wait = 0.9 }
      if (st.f <= 0 && st.dir < 0) { st.f = 0; st.done = true; st.wait = 0.9 }
      draw()
    })
  }

  // =====================================================================================
  // Chapter 2: the photoelectric effect
  // =====================================================================================

  function buildPhoto(root) {
    const EX = 74, CX = 262, TOP = 100, BOT = 220
    const IX0 = 400, IX1 = 615, IY0 = 48, IY1 = 136
    const FX0 = 400, FX1 = 615, FY0 = 196, FY1 = 286
    const XV = lin(-3, 3, IX0, IX1), YI = lin(0, 1.1, IY1, IY0)
    const XF = lin(0, 2.1, FX0, FX1), YK = lin(-5, 7, FY1, FY0) // f in units of 10^15 Hz, K in eV
    const H = 4.136e-15 // Planck's constant in eV s
    // A wavelength (nm) as a hue you can see; ultraviolet is drawn violet
    const hue = (l) => l < 440 ? 270 - Math.max(0, l - 380) * 0.5 : l < 490 ? 240 - (l - 440) * 1.2 : l < 510 ? 180 - (l - 490) * 3 : l < 580 ? 120 - (l - 510) * (60 / 70) : l < 645 ? 60 - (l - 580) * (60 / 65) : 0

    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 330" role="img" aria-label="A photoelectric tube with light on the emitter, next to the current against voltage and the maximum kinetic energy against frequency">' +
      '<text class="oa-caption" x="168" y="24" text-anchor="middle">the tube</text>' +
      '<polygon class="sm-beam" data-val="beam" points="14,42 50,30 ' + (EX - 2) + "," + (TOP + 16) + " " + (EX - 2) + "," + (BOT - 28) + '"/>' +
      '<text class="oa-small" data-val="uv" x="22" y="76"></text>' +
      '<rect class="sm-tube" x="44" y="' + (TOP - 22) + '" width="248" height="' + (BOT - TOP + 44) + '" rx="34"/>' +
      '<rect class="sm-plate" x="' + (EX - 8) + '" y="' + TOP + '" width="8" height="' + (BOT - TOP) + '"/>' +
      '<rect class="sm-plate" data-val="col" x="' + CX + '" y="' + TOP + '" width="8" height="' + (BOT - TOP) + '"/>' +
      '<text class="oa-small" x="' + (EX - 4) + '" y="' + (TOP - 30) + '" text-anchor="middle">emitter</text>' +
      '<text class="oa-small" x="' + (CX + 4) + '" y="' + (TOP - 30) + '" text-anchor="middle">collector</text>' +
      '<g class="sm-carriers"></g>' +
      // the circuit under the tube: emitter, battery, ammeter, collector
      '<polyline class="sm-wire" points="' + (EX - 4) + "," + BOT + " " + (EX - 4) + ',290 140,290"/>' +
      '<line class="sm-wire" x1="140" y1="279" x2="140" y2="301"/><line class="sm-wire sm-wire-bold" x1="150" y1="285" x2="150" y2="295"/>' +
      '<polyline class="sm-wire" points="150,290 197,290"/>' +
      '<circle class="sm-meter" cx="214" cy="290" r="17"/><text class="oa-label" x="214" y="295" text-anchor="middle">A</text>' +
      '<polyline class="sm-wire" points="231,290 ' + (CX + 4) + ",290 " + (CX + 4) + "," + BOT + '"/>' +
      '<text class="oa-val" data-val="vlab" x="100" y="320" text-anchor="middle"></text>' +
      '<text class="oa-val" data-val="ilab" x="226" y="320" text-anchor="middle"></text>' +
      // I against V
      axesSvg(XV, YI, IX0, IX1, IY0, IY1, ticks(-3, 3, 1), [], "V (collector &minus; emitter)") +
      '<text class="oa-small" x="' + IX0 + '" y="' + (IY0 - 12) + '">current I</text>' +
      '<line class="sm-guide" x1="' + XV(0) + '" y1="' + IY0 + '" x2="' + XV(0) + '" y2="' + IY1 + '"/>' +
      '<polyline class="sm-curve" data-val="iv" points=""/>' +
      '<line class="sm-guide sm-guide-strong" data-val="vsline" x1="0" y1="' + IY1 + '" x2="0" y2="' + (IY0 + 10) + '"/>' +
      '<text class="oa-small sm-accent" data-val="vslab" x="0" y="' + (IY0 + 4) + '" text-anchor="middle"></text>' +
      '<circle class="sm-mark" data-val="iop" r="5"/>' +
      // K_max against f
      axesSvg(XF, YK, FX0, FX1, FY0, FY1, [[0, "0"], [0.5, "0.5"], [1, "1.0"], [1.5, "1.5"], [2, "2.0"]], [[-4, minus("-4")], [0, "0"], [4, "4"]], "f (&times;10&sup1;&#8309; Hz)") +
      '<text class="oa-small" x="' + FX0 + '" y="' + (FY0 - 12) + '">' + sub("K", "max") + " (eV)</text>" +
      '<rect class="sm-visband" x="' + XF(0.43).toFixed(1) + '" y="' + (FY1 - 4) + '" width="' + (XF(0.75) - XF(0.43)).toFixed(1) + '" height="4"/>' +
      '<line class="sm-zero" x1="' + FX0 + '" y1="' + YK(0) + '" x2="' + FX1 + '" y2="' + YK(0) + '"/>' +
      '<line class="sm-guide" data-val="kext" x1="0" y1="0" x2="0" y2="0"/>' +
      '<line class="sm-curve" data-val="kline" x1="0" y1="0" x2="0" y2="0"/>' +
      '<text class="oa-small sm-accent" data-val="f0lab" x="0" y="' + (YK(0) + 15) + '" text-anchor="middle">' + sub("f", "0") + "</text>" +
      '<text class="oa-small" data-val="philab" x="' + (FX0 + 6) + '" y="0"></text>' +
      '<circle class="sm-mark" data-val="kop" r="5"/>' +
      "</svg>" +
      chipRow([["2.10", "&phi; = 2.10 eV (Example 2.5)"], ["3.10", "&phi; = 3.10 eV (Example 2.4)"], ["4.50", "&phi; = 4.50 eV"]], "Work function", "metal") +
      infoPanel +
      '<div class="oa-controls">' +
      slider("lam", "&lambda;", 150, 700, 1, 250) +
      slider("int", "light", 0, 100, 1, 60) +
      slider("v", "V", -3, 3, 0.01, 0) +
      "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const lIn = root.querySelector('input[data-k="lam"]'), bIn = root.querySelector('input[data-k="int"]'), vIn = root.querySelector('input[data-k="v"]')
    const outs = root.querySelectorAll("output")
    const carG = root.querySelector(".sm-carriers")
    const st = { phi: 3.1, flash: 0, acc: 0 }
    const dots = []
    for (let k = 0; k < 48; k++) dots.push({ el: mk("circle", { class: "sm-dot sm-elec", r: 4, opacity: 0 }, carG), live: false, x: 0, y: 0, k0: 0, dir: 1 })

    const E = () => 1240 / +lIn.value // photon energy, eV
    const kmax = () => E() - st.phi
    // Fraction of the emitted electrons that reach the collector: K is spread evenly from 0 to K_max
    const frac = (v) => { const km = kmax(); if (km <= 0) return 0; return v >= 0 ? 1 : clamp(1 + v / km, 0, 1) }
    const current = () => (+bIn.value / 100) * frac(+vIn.value) // in µA, 1 µA at full brightness

    const refresh = () => {
      const lam = +lIn.value, b = +bIn.value / 100, v = +vIn.value
      outs[0].textContent = lam + " nm"; outs[1].textContent = Math.round(b * 100) + " %"; outs[2].textContent = signed(v, 2) + " V"
      const e = E(), km = kmax()
      const f = 2.998e8 / (lam * 1e-9) / 1e15 // in 10^15 Hz
      const f0 = st.phi / H / 1e15
      put($("beam"), "style.fill", "hsl(" + hue(lam).toFixed(0) + ", 85%, 55%)")
      put($("beam"), "style.opacity", (0.06 + 0.45 * b).toFixed(2))
      put($("uv"), "text", lam < 380 ? "UV" : "")
      put($("vlab"), "text", "V = " + signed(v, 2) + " V")
      put($("ilab"), "text", "I = " + current().toFixed(2) + " \\u00b5A")
      // I against V: the plateau is set by the brightness, the foot at -|V_s| by K_max
      const pts = []
      for (let x = -3; x <= 3.0001; x += 0.02) pts.push([XV(x), YI(b * frac(x))])
      put($("iv"), "points", ptsOf(pts))
      put($("iop"), "cx", XV(v).toFixed(1)); put($("iop"), "cy", YI(current()).toFixed(1))
      const vsOn = km > 0 && km <= 3
      const vsx = XV(Math.max(-3, -km)).toFixed(1)
      put($("vsline"), "x1", vsx); put($("vsline"), "x2", vsx); put($("vsline"), "style.opacity", vsOn ? 1 : 0)
      put($("vslab"), "x", vsx); put($("vslab"), "html", vsOn ? "&minus;|" + sub("V", "s") + "|" : "")
      // K_max against f: a line of slope h through f0, dashed back to -phi at f = 0
      const fEnd = Math.min(2.1, (7 + st.phi) / (H * 1e15))
      const kAt = (q) => q * 1e15 * H - st.phi
      put($("kline"), "x1", XF(f0).toFixed(1)); put($("kline"), "y1", YK(0).toFixed(1)); put($("kline"), "x2", XF(fEnd).toFixed(1)); put($("kline"), "y2", YK(kAt(fEnd)).toFixed(1))
      put($("kext"), "x1", XF(0).toFixed(1)); put($("kext"), "y1", YK(-st.phi).toFixed(1)); put($("kext"), "x2", XF(f0).toFixed(1)); put($("kext"), "y2", YK(0).toFixed(1))
      put($("f0lab"), "x", XF(f0).toFixed(1))
      put($("philab"), "y", (YK(-st.phi) + 4).toFixed(1)); put($("philab"), "html", "&minus;&phi; = &minus;" + st.phi.toFixed(2))
      put($("kop"), "cx", XF(Math.min(2.1, f)).toFixed(1)); put($("kop"), "cy", YK(Math.max(0, km)).toFixed(1))
      put($("kop"), "class", km > 0 ? "sm-mark" : "sm-mark sm-mark-hollow")

      const lam0 = 1240 / st.phi
      let read = "E = 1240/&lambda; = 1240/" + lam + " = <b>" + e.toFixed(2) + " eV</b> per photon (f = " + sci(f * 1e15, 2) + " Hz). "
      if (km > 0) read += "K<sub>max</sub> = E &minus; &phi; = " + e.toFixed(2) + " &minus; " + st.phi.toFixed(2) + " = <b>" + km.toFixed(2) + " eV</b>, so |V<sub>s</sub>| = <b>" + km.toFixed(2) + " V</b>."
      else read += "That&rsquo;s below &phi; = " + st.phi.toFixed(2) + " eV: " + flag("no emission") + " Threshold: &lambda;<sub>0</sub> = 1240/&phi; = " + lam0.toFixed(0) + " nm, f<sub>0</sub> = &phi;/h = " + sci(f0 * 1e15, 2) + " Hz."
      let title, text
      if (km <= 0) { title = "Below threshold: nothing comes out"; text = "Each photon carries only " + e.toFixed(2) + " eV, less than the " + st.phi.toFixed(2) + " eV it costs to free an electron. Photons can&rsquo;t team up, so turning up the brightness does nothing. Shorten &lambda; below " + lam0.toFixed(0) + " nm." }
      else if (b === 0) { title = "No light"; text = "Brightness 0 means no photons, so no electrons. Turn it up: the current rises, but K<sub>max</sub> stays where it is." }
      else if (v >= 0) { title = "Every electron is collected"; text = "The collector is at the same or a higher potential, so every electron that escapes reaches it, and the current sits on its plateau (the saturation current). Brighter light means more photons, so more electrons and a taller plateau, but the foot of the curve at &minus;|V<sub>s</sub>| doesn&rsquo;t move." }
      else if (-v < km) { title = "Some electrons are turned back"; text = "The collector is " + fx(-v, 2) + " V below the emitter: a hill " + fx(-v, 2) + " eV high. Electrons that left with less kinetic energy than that turn around before reaching it (watch some reverse), so only part of the current gets through. At V = &minus;" + km.toFixed(2) + " V even the fastest are stopped." }
      else { title = "Stopped: past the stopping potential"; text = "The hill is " + fx(-v, 2) + " eV high, more than K<sub>max</sub> = " + km.toFixed(2) + " eV, so every electron turns back and I = 0. That&rsquo;s how K<sub>max</sub> is measured: K<sub>max</sub> = e|V<sub>s</sub>|." }
      say(root, title, text, read)
    }

    const markMetal = chipGroup(root, "metal", (k, mark) => { st.phi = +k; mark(k); refresh() })
    markMetal("3.10")
    ;[lIn, bIn, vIn].forEach((s) => s.addEventListener("input", refresh))
    refresh()

    animate(root, (dt) => {
      if (calm) return
      const km = kmax(), b = +bIn.value / 100, v = +vIn.value
      // the emission rate follows the brightness, and is zero below threshold
      st.acc += (km > 0 ? b * 26 : 0) * dt
      while (st.acc >= 1) {
        st.acc -= 1
        const d = dots.find((q) => !q.live)
        if (d) { d.live = true; d.x = EX + 2; d.y = TOP + 18 + Math.random() * (BOT - TOP - 36); d.k0 = km * Math.random(); d.dir = 1 }
      }
      dots.forEach((d) => {
        if (d.live) {
          const k = d.k0 + v * ((d.x - EX) / (CX - EX)) // gains e|V| on the way to a higher-potential collector
          if (d.dir > 0 && k <= 0) d.dir = -1
          d.x += d.dir * (16 + 120 * Math.sqrt(Math.max(0, k) / 3)) * dt
          if (d.x >= CX - 3) { d.live = false; st.flash = 0.2 }
          if (d.x <= EX) d.live = false
        }
        put(d.el, "cx", d.x.toFixed(1)); put(d.el, "cy", d.y.toFixed(1)); put(d.el, "opacity", d.live ? 1 : 0)
      })
      st.flash = Math.max(0, st.flash - dt)
      put($("col"), "class", "sm-plate" + (st.flash > 0 ? " is-hit" : ""))
    })
  }

  // =====================================================================================
  // Chapter 3: drift current in a silicon bar
  // =====================================================================================

  function buildDrift(root) {
    const id = "sm" + ++uid
    const BX0 = 70, BX1 = 570, BY0 = 78, BY1 = 198
    const MUN = 1350, MUP = 480, NI = 1.5e10, QE = 1.602e-19
    const PXS = 60 / (MUN * 200) // pixels per second of drift, per cm/s (an electron at 200 V/cm moves 60 px/s)

    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 280" role="img" aria-label="Electrons and holes drifting in a silicon bar with a field across it">' +
      arrowDefs(id, ["e", "ne", "nh"]) +
      '<rect class="sm-strip" x="' + BX0 + '" y="' + BY0 + '" width="' + (BX1 - BX0) + '" height="' + (BY1 - BY0) + '"/>' +
      '<rect class="sm-plate" x="' + (BX0 - 12) + '" y="' + (BY0 - 8) + '" width="12" height="' + (BY1 - BY0 + 16) + '"/>' +
      '<rect class="sm-plate" x="' + BX1 + '" y="' + (BY0 - 8) + '" width="12" height="' + (BY1 - BY0 + 16) + '"/>' +
      '<text class="oa-sign" x="' + (BX0 - 28) + '" y="' + ((BY0 + BY1) / 2 + 6) + '" text-anchor="middle">+</text>' +
      '<text class="oa-sign" x="' + (BX1 + 28) + '" y="' + ((BY0 + BY1) / 2 + 6) + '" text-anchor="middle">&minus;</text>' +
      '<line class="sm-force sm-force-e" data-val="earrow" x1="320" y1="44" x2="320" y2="44" marker-end="url(#' + id + 'e)"/>' +
      '<text class="oa-label sm-lab-e" data-val="elab" x="320" y="34" text-anchor="middle">E</text>' +
      '<text class="sm-ptitle" data-val="tlab" x="' + BX0 + '" y="' + (BY0 - 18) + '"></text>' +
      '<g class="sm-carriers"></g>' +
      // the drift velocities and the current
      '<line class="sm-arr sm-arr-e" data-val="ve" x1="0" y1="226" x2="0" y2="226" marker-end="url(#' + id + 'ne)"/>' +
      '<text class="oa-small" data-val="velab" x="0" y="230"></text>' +
      '<line class="sm-arr sm-arr-h" data-val="vh" x1="0" y1="250" x2="0" y2="250" marker-end="url(#' + id + 'nh)"/>' +
      '<text class="oa-small" data-val="vhlab" x="0" y="254"></text>' +
      "</svg>" +
      chipRow([["n", "n-type"], ["p", "p-type"], ["i", "Intrinsic (undoped)"], ["ex", "Example 3.7"]], "Doping", "type") +
      chipRow([["on", "Random thermal motion on"], ["off", "Drift only"]], "Motion", "motion") +
      infoPanel +
      '<div class="oa-controls">' +
      slider("e", "E", 0, 200, 1, 100) +
      slider("n", "log N", 14, 17, 0.1, 16) +
      "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const eIn = root.querySelector('input[data-k="e"]'), nIn = root.querySelector('input[data-k="n"]')
    const outs = root.querySelectorAll("output")
    const carG = root.querySelector(".sm-carriers")
    const st = { type: "n", thermal: true }
    const dots = []
    for (let k = 0; k < 34; k++) {
      const a = Math.random() * 6.283
      dots.push({ el: mk("circle", { class: "sm-dot", r: 5 }, carG), x: BX0 + 8 + Math.random() * (BX1 - BX0 - 16), y: BY0 + 8 + Math.random() * (BY1 - BY0 - 16), a, q: 1 })
    }
    const conc = () => {
      const N = Math.pow(10, +nIn.value)
      if (st.type === "i") return { n: NI, p: NI }
      return st.type === "n" ? { n: N, p: (NI * NI) / N } : { n: (NI * NI) / N, p: N }
    }
    // How many of the dots are electrons: the majority fill the bar, the minority are far too few to draw
    const assign = () => {
      const ne = st.type === "n" ? dots.length : st.type === "p" ? 0 : dots.length / 2
      dots.forEach((d, k) => { d.q = k < ne ? -1 : 1; put(d.el, "class", "sm-dot " + (d.q < 0 ? "sm-elec" : "sm-hole")) })
    }

    const refresh = () => {
      const E = +eIn.value
      const c = conc()
      outs[0].textContent = E + " V/cm"
      outs[1].innerHTML = st.type === "i" ? "(n<sub>i</sub>)" : sci(Math.pow(10, +nIn.value), 1) + " cm<sup>&minus;3</sup>"
      const L = E === 0 ? 0 : 24 + 70 * (E / 200)
      put($("earrow"), "x1", (320 - L / 2).toFixed(1)); put($("earrow"), "x2", (320 + L / 2).toFixed(1)); put($("earrow"), "style.opacity", E === 0 ? 0 : 1)
      put($("elab"), "html", E === 0 ? "E = 0" : "E = " + E + " V/cm")
      put($("tlab"), "text", st.type === "n" ? "n-type silicon: electrons are the majority" : st.type === "p" ? "p-type silicon: holes are the majority" : "intrinsic silicon: n₀ = p₀ = nᵢ")
      const vn = MUN * E, vp = MUP * E
      // arrows: electrons drift left (against E), holes right (along E), both currents point right
      const lv = (v) => (v === 0 ? 0 : 10 + 130 * (v / (MUN * 200)))
      put($("ve"), "x1", 300); put($("ve"), "x2", (300 - lv(vn)).toFixed(1)); put($("ve"), "style.opacity", E ? 1 : 0)
      put($("velab"), "x", 310); put($("velab"), "html", E ? "electrons drift against E: " + sci(vn, 2) + " cm/s" : "")
      put($("vh"), "x1", 300); put($("vh"), "x2", (300 + lv(vp)).toFixed(1)); put($("vh"), "style.opacity", E ? 1 : 0)
      put($("vhlab"), "x", (308 + lv(vp)).toFixed(1)); put($("vhlab"), "html", E ? "holes drift along E: " + sci(vp, 2) + " cm/s" : "")
      const sn = QE * MUN * c.n, sp = QE * MUP * c.p, sig = sn + sp
      const J = sig * E
      const cm3 = " cm<sup>&minus;3</sup>"
      const read = "v<sub>dn</sub> = &mu;<sub>n</sub>E = 1350 &times; " + E + " = " + sci(vn, 2) + " cm/s &nbsp;&middot;&nbsp; v<sub>dp</sub> = &mu;<sub>p</sub>E = 480 &times; " + E + " = " + sci(vp, 2) + " cm/s<br>" +
        "n<sub>0</sub> = " + sci(c.n, 2) + cm3 + ", p<sub>0</sub> = " + sci(c.p, 2) + cm3 + " &nbsp;&middot;&nbsp; &sigma; = e(&mu;<sub>n</sub>n<sub>0</sub> + &mu;<sub>p</sub>p<sub>0</sub>) = " + sci(sig, 3) + " S/cm (&rho; = " + sci(1 / sig, 3) + " &Omega;&middot;cm)<br>" +
        "J = &sigma;E = <b>" + sci(J, 3) + " A/cm<sup>2</sup></b>, " + flag("electrons carry " + (sn / sig > 0.999 ? "&asymp;100" : sn / sig < 0.001 ? "&asymp;0" : (100 * sn / sig).toFixed(0)) + "%")
      let title, text
      if (E === 0) { title = "No field: motion but no current"; text = "Every carrier zips around at its thermal speed (about 10<sup>7</sup> cm/s), but in random directions that average to zero, so no net charge crosses the bar. Turn on a field." }
      else { title = "Drift: electrons go left, holes go right, current goes right"; text = "The field pushes holes along E and electrons against it. A negative charge moving left is the same current as a positive charge moving right, so <b>both currents point along E and add</b>. Each carrier still bounces off the lattice constantly; the drift is a slow average sideways creep on top of that random motion (try &ldquo;Drift only&rdquo; to see it alone). Electrons drift " + (MUN / MUP).toFixed(1) + "&times; faster than holes, the ratio of their mobilities." }
      if (st.type !== "i") text += " The minority carriers (" + sci(st.type === "n" ? c.p : c.n, 1) + cm3 + ") are far too few to draw."
      say(root, title, text, read)
    }

    const markType = chipGroup(root, "type", (k, mark) => {
      if (k === "ex") { st.type = "n"; nIn.value = 16; eIn.value = 20; mark("n") }
      else { st.type = k; mark(k) }
      assign(); refresh()
    })
    const markMotion = chipGroup(root, "motion", (k, mark) => { st.thermal = k === "on"; mark(k) })
    markType("n"); markMotion("on")
    assign()
    ;[eIn, nIn].forEach((s) => s.addEventListener("input", refresh))
    refresh()

    const place = () => dots.forEach((d) => { put(d.el, "cx", d.x.toFixed(1)); put(d.el, "cy", d.y.toFixed(1)) })
    place()
    animate(root, (dt) => {
      if (calm) return
      const E = +eIn.value
      dots.forEach((d) => {
        if (Math.random() < 7 * dt) d.a = Math.random() * 6.283 // a collision sends it off in a new direction
        const vt = st.thermal ? 110 : 0
        const vd = (d.q > 0 ? MUP : -MUN) * E * PXS
        d.x += (vt * Math.cos(d.a) + vd) * dt
        d.y += vt * Math.sin(d.a) * dt
        if (d.y < BY0 + 6) { d.y = BY0 + 6; d.a = -d.a }
        if (d.y > BY1 - 6) { d.y = BY1 - 6; d.a = -d.a }
        // carriers leaving one end are replaced at the other, as the contacts do
        if (d.x > BX1 - 6) d.x = BX0 + 6
        if (d.x < BX0 + 6) d.x = BX1 - 6
      })
      place()
    })
  }

  // =====================================================================================
  // Chapter 8: a solar cell driving a load
  // =====================================================================================

  function buildSolar(root) {
    const id = "sm" + ++uid
    const IS = 1e-9, VT = 0.02586, EPH = 3.1 // A, V, and eV per 400 nm photon (Example 8.8)
    const PX0 = 285, PX1 = 610, PY0 = 46, PY1 = 262
    const X = lin(0, 0.4, PX0, PX1), Y = lin(0, 0.7, PY1, PY0) // V in volts, I in mA
    const IL = (p) => (p * 1e-3) / EPH // mW of light to amps of photocurrent
    const I = (il, v) => il - IS * (Math.exp(v / VT) - 1)
    const VOC = (il) => VT * Math.log(il / IS + 1)
    const opPoint = (il, r) => {
      let a = 0, b = VOC(il)
      for (let k = 0; k < 60; k++) { const m = (a + b) / 2; if (I(il, m) - m / r > 0) a = m; else b = m }
      return a
    }
    const mpp = (il) => {
      const voc = VOC(il)
      let best = 0, vb = 0
      for (let k = 1; k < 600; k++) { const v = (voc * k) / 600, p = v * I(il, v); if (p > best) { best = p; vb = v } }
      return vb
    }
    const fmtR = (r) => (r >= 1000 ? (r / 1000).toFixed(r >= 10000 ? 1 : 2) + " k&Omega;" : r.toFixed(0) + " &Omega;")
    const zig = []
    for (let k = 0; k <= 8; k++) zig.push([200 + (k === 0 || k === 8 ? 0 : k % 2 ? 9 : -9), 118 + k * 9])

    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 310" role="img" aria-label="A solar cell connected to a load resistor, next to its current against voltage with the load line">' +
      arrowDefs(id, ["g", "l"]) +
      '<text class="oa-caption" x="135" y="24" text-anchor="middle">the circuit</text>' +
      // light falling on the cell
      [0, 1, 2].map((k) => '<line class="sm-light" x1="' + (14 + k * 6) + '" y1="' + (96 + k * 22) + '" x2="' + (50 + k * 2) + '" y2="' + (124 + k * 14) + '" marker-end="url(#' + id + 'l)"/>').join("") +
      '<text class="oa-small" data-val="plab" x="12" y="62"></text>' +
      // the cell as a diode, p on top, and the load
      '<polyline class="sm-wire" points="70,124 70,80 200,80 200,118"/>' +
      '<polyline class="sm-wire" points="70,158 70,222 200,222 200,190"/>' +
      '<polygon class="sm-diode" points="54,126 86,126 70,156"/><line class="sm-wire" x1="54" y1="157" x2="86" y2="157"/>' +
      '<text class="oa-small" x="92" y="130">p</text><text class="oa-small" x="92" y="160">n</text>' +
      '<polyline class="sm-wire" points="' + ptsOf(zig) + '"/>' +
      '<text class="oa-label" x="216" y="146">R</text>' +
      '<text class="oa-val" data-val="rlab" x="216" y="162"></text>' +
      '<line class="sm-force sm-force-g" data-val="iarr" x1="112" y1="80" x2="160" y2="80" marker-end="url(#' + id + 'g)"/>' +
      '<text class="oa-label" x="136" y="70" text-anchor="middle">I</text>' +
      '<text class="oa-val" data-val="ilab" x="136" y="100" text-anchor="middle"></text>' +
      '<text class="oa-sign" x="180" y="104">+</text><text class="oa-sign" x="180" y="214">&minus;</text>' +
      '<text class="oa-val" data-val="vlab" x="135" y="196" text-anchor="middle"></text>' +
      '<text class="oa-small" x="135" y="250" text-anchor="middle">no battery: the cell makes its own V</text>' +
      // the I-V plot
      axesSvg(X, Y, PX0, PX1, PY0, PY1, ticks(0, 0.4, 0.1, 1), ticks(0, 0.6, 0.2, 1), "V across the cell (V)") +
      '<text class="oa-small" x="' + PX0 + '" y="' + (PY0 - 12) + '">I (mA), photocurrent direction</text>' +
      '<rect class="sm-power" data-val="prect" x="' + PX0 + '" y="0" width="0" height="0"/>' +
      '<polyline class="sm-curve" data-val="iv" points=""/>' +
      '<line class="sm-load" data-val="load" x1="' + PX0 + '" y1="' + PY1 + '" x2="0" y2="0"/>' +
      '<text class="oa-small sm-accent" data-val="loadlab" x="0" y="0">load line I = V/R</text>' +
      '<circle class="sm-mark sm-mark-hollow" data-val="mpp" r="4.5"/>' +
      '<text class="oa-small" data-val="mpplab" x="0" y="0" text-anchor="end">max power</text>' +
      '<text class="oa-small" data-val="isclab" x="' + (PX0 + 6) + '" y="0"></text>' +
      '<text class="oa-small" data-val="voclab" x="0" y="' + (PY1 - 8) + '" text-anchor="middle"></text>' +
      '<text class="oa-small" data-val="plab2" x="0" y="0" text-anchor="middle"></text>' +
      '<circle class="sm-mark" data-val="op" r="6"/>' +
      "</svg>" +
      chipRow([["ex", "Example 8.8: V = 0.9 V<sub>OC</sub>"], ["mp", "Maximum power"], ["sc", "Short circuit"], ["oc", "Open circuit"]], "Presets", "pre") +
      infoPanel +
      '<div class="oa-controls">' +
      slider("p", "light", 0.1, 2, 0.05, 1) +
      slider("r", "R", 1.5, 4.5, 0.005, Math.log10(1270)) +
      "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const pIn = root.querySelector('input[data-k="p"]'), rIn = root.querySelector('input[data-k="r"]')
    const outs = root.querySelectorAll("output")
    const markPre = chipGroup(root, "pre", (k, mark) => {
      if (k === "ex") { pIn.value = 1; rIn.value = Math.log10(1270) }
      const il = IL(+pIn.value)
      if (k === "mp") { const v = mpp(il); rIn.value = Math.log10(v / I(il, v)) }
      if (k === "sc") rIn.value = rIn.min
      if (k === "oc") rIn.value = rIn.max
      refresh(); mark(k)
    })

    function refresh() {
      const p = +pIn.value, r = Math.pow(10, +rIn.value)
      const il = IL(p), voc = VOC(il)
      outs[0].textContent = p.toFixed(2) + " mW"
      outs[1].innerHTML = fmtR(r)
      const v = opPoint(il, r), i = I(il, v)
      const vm = mpp(il), im = I(il, vm)
      const pts = []
      for (let k = 0; k <= 120; k++) { const x = (voc * k) / 120; pts.push([X(x), Y(Math.max(0, I(il, x)) * 1e3)]) }
      put($("iv"), "points", ptsOf(pts))
      // load line from the origin, clipped to the plot
      let lx = 0.4, ly = (0.4 / r) * 1e3
      if (ly > 0.7) { ly = 0.7; lx = (0.7e-3) * r }
      put($("load"), "x2", X(lx).toFixed(1)); put($("load"), "y2", Y(ly).toFixed(1))
      put($("loadlab"), "x", (X(lx) + (lx > 0.3 ? 0 : 6)).toFixed(1)); put($("loadlab"), "y", (Y(ly) + (lx > 0.3 ? 30 : 12)).toFixed(1)); put($("loadlab"), "text-anchor", lx > 0.3 ? "end" : "start")
      put($("prect"), "y", Y(i * 1e3).toFixed(1)); put($("prect"), "width", (X(v) - PX0).toFixed(1)); put($("prect"), "height", (PY1 - Y(i * 1e3)).toFixed(1))
      put($("plab2"), "x", ((PX0 + X(v)) / 2).toFixed(1)); put($("plab2"), "y", ((PY1 + Y(i * 1e3)) / 2 + 4).toFixed(1))
      put($("plab2"), "html", X(v) - PX0 > 60 && PY1 - Y(i * 1e3) > 24 ? "P = VI" : "")
      put($("op"), "cx", X(v).toFixed(1)); put($("op"), "cy", Y(i * 1e3).toFixed(1))
      put($("mpp"), "cx", X(vm).toFixed(1)); put($("mpp"), "cy", Y(im * 1e3).toFixed(1))
      put($("mpplab"), "x", (X(vm) - 8).toFixed(1)); put($("mpplab"), "y", (Y(im * 1e3) - 8).toFixed(1))
      put($("isclab"), "y", (Y(il * 1e3) - 8).toFixed(1)); put($("isclab"), "html", sub("I", "SC") + " = " + (il * 1e3).toFixed(3) + " mA")
      put($("voclab"), "x", (X(voc) + 14).toFixed(1)); put($("voclab"), "html", sub("V", "OC"))
      put($("plab"), "text", p.toFixed(2) + " mW, 400 nm")
      put($("rlab"), "html", fmtR(r))
      put($("ilab"), "text", (i * 1e3).toFixed(3) + " mA")
      put($("vlab"), "text", "V = " + v.toFixed(3) + " V")
      put($("iarr"), "style.opacity", i * 1e3 > 0.005 ? 1 : 0.2)

      const pw = v * i
      const read = "I<sub>L</sub> = I<sub>SC</sub> = e&middot;P/(3.10 eV) = <b>" + (il * 1e3).toFixed(3) + " mA</b> &nbsp;&middot;&nbsp; V<sub>OC</sub> = V<sub>t</sub> ln(I<sub>L</sub>/I<sub>S</sub> + 1) = <b>" + voc.toFixed(3) + " V</b> (I<sub>S</sub> = 1 nA)<br>" +
        "R = " + fmtR(r) + ": V = <b>" + v.toFixed(3) + " V</b> (" + ((100 * v) / voc).toFixed(0) + "% of V<sub>OC</sub>), I = I<sub>L</sub> &minus; I<sub>S</sub>(e<sup>V/V<sub>t</sub></sup> &minus; 1) = <b>" + (i * 1e3).toFixed(3) + " mA</b>, P = VI = <b>" + (pw * 1e6).toFixed(0) + " &micro;W</b> (" + ((100 * pw) / (p * 1e-3)).toFixed(1) + "% of the light). Best: " + (vm * im * 1e6).toFixed(0) + " &micro;W at " + vm.toFixed(3) + " V, R = " + fmtR(vm / im) + "."
      let title, text
      if (v < 0.25 * voc) { title = "Near short circuit: lots of current, little voltage"; text = "A small R barely lets a voltage build up, so the diode is hardly forward-biased and almost all the photocurrent flows: I &asymp; I<sub>SC</sub> = I<sub>L</sub>. But with V so small, the power rectangle is a thin sliver." }
      else if (i < 0.15 * il) { title = "Near open circuit: lots of voltage, little current"; text = "A large R lets the voltage climb until the diode&rsquo;s forward current eats almost all of the photocurrent. V approaches V<sub>OC</sub> but the current, and so the power, is small." }
      else if (Math.abs(v - vm) < 0.008) { title = "At the maximum power point"; text = "This load makes the rectangle under the operating point as big as it can be. Any other R gives a rectangle that is either too thin (more current, less voltage) or too short (more voltage, less current)." }
      else { title = "Where the load line crosses the curve"; text = "The cell and the resistor share one current and one voltage, so the operating point is where the cell&rsquo;s curve meets the load line I = V/R. The voltage the cell makes forward-biases its own junction, and that forward current is what bends the curve down near V<sub>OC</sub>. Raise the light: I<sub>SC</sub> grows in proportion, V<sub>OC</sub> only logarithmically." }
      say(root, title, text, read)
    }

    ;[pIn, rIn].forEach((s) => s.addEventListener("input", () => { markPre(""); refresh() }))
    refresh()
    markPre("ex")
  }

  // =====================================================================================
  // Chapter 8: the solar cell process, animated (photon -> EHP -> round the load, or leak back)
  // =====================================================================================

  function buildSolarAnim(root) {
    const IS = 1e-9, VT = 0.02586, EPH = 3.1 // same cell as Example 8.8
    const PX0 = 110, DX0 = 290, DX1 = 350, PX1 = 530, CY0 = 90, CY1 = 200, CM = 145, WY = 290
    const IL = (p) => (p * 1e-3) / EPH
    const VOC = (il) => VT * Math.log(il / IS + 1)
    const fmtR = (r) => (r >= 1000 ? (r / 1000).toFixed(r >= 10000 ? 1 : 2) + " k&Omega;" : r.toFixed(0) + " &Omega;")
    // the outside loop, from the n contact round through R to the p contact
    const loop = [[PX1, CM], [590, CM], [590, WY], [50, WY], [50, CM], [PX0, CM]]
    const segL = [], total = loop.slice(1).reduce((s, p, k) => { const l = Math.hypot(p[0] - loop[k][0], p[1] - loop[k][1]); segL.push(l); return s + l }, 0)
    const along = (s) => {
      for (let k = 0; k < segL.length; k++) {
        if (s <= segL[k]) { const f = s / segL[k]; return [loop[k][0] + f * (loop[k + 1][0] - loop[k][0]), loop[k][1] + f * (loop[k + 1][1] - loop[k][1])] }
        s -= segL[k]
      }
      return loop[loop.length - 1]
    }
    const zig = []
    for (let k = 0; k <= 8; k++) zig.push([270 + k * 12.5, WY + (k === 0 || k === 8 ? 0 : k % 2 ? -9 : 9)])

    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 330" role="img" aria-label="Animated solar cell: photons make electron-hole pairs, the field splits them, and electrons either go round the load resistor or leak back across the junction">' +
      '<text class="oa-caption" x="320" y="24" text-anchor="middle">light in, current out</text>' +
      '<rect class="sm-zn sm-zn-p" x="' + PX0 + '" y="' + CY0 + '" width="' + (DX0 - PX0) + '" height="' + (CY1 - CY0) + '"/>' +
      '<rect class="sm-zn sm-zn-n" x="' + DX1 + '" y="' + CY0 + '" width="' + (PX1 - DX1) + '" height="' + (CY1 - CY0) + '"/>' +
      '<rect class="sm-strip" x="' + DX0 + '" y="' + CY0 + '" width="' + (DX1 - DX0) + '" height="' + (CY1 - CY0) + '"/>' +
      '<text class="oa-label" x="' + ((PX0 + DX0) / 2) + '" y="' + (CY1 + 20) + '" text-anchor="middle">p</text>' +
      '<text class="oa-label" x="' + ((DX1 + PX1) / 2) + '" y="' + (CY1 + 20) + '" text-anchor="middle">n</text>' +
      '<text class="oa-small" x="' + ((DX0 + DX1) / 2) + '" y="' + (CY1 + 20) + '" text-anchor="middle">depletion</text>' +
      '<polyline class="sm-wire" points="' + PX1 + ',' + CM + ' 590,' + CM + ' 590,' + WY + ' 370,' + WY + '"/>' +
      '<polyline class="sm-wire" points="270,' + WY + ' 50,' + WY + ' 50,' + CM + ' ' + PX0 + ',' + CM + '"/>' +
      '<polyline class="sm-wire" data-val="zig" points="' + ptsOf(zig) + '"/>' +
      '<line class="sm-wire" data-val="short" x1="270" y1="' + WY + '" x2="370" y2="' + WY + '"/>' +
      '<line class="sm-load" data-val="cut1" x1="262" y1="' + (WY - 14) + '" x2="276" y2="' + (WY + 14) + '"/>' +
      '<text class="oa-val" data-val="rlab" x="320" y="' + (WY + 30) + '" text-anchor="middle"></text>' +
      '<text class="oa-sign" x="34" y="' + (CM + 6) + '" text-anchor="middle">+</text>' +
      '<text class="oa-sign" x="606" y="' + (CM + 6) + '" text-anchor="middle">&minus;</text>' +
      '<g class="sm-parts"></g>' +
      "</svg>" +
      chipRow([["sc", "Short circuit (R = 0)"], ["ex", "Example 8.8 load (1.27 k&Omega;)"], ["oc", "Open circuit (R = &infin;)"]], "Load", "pre") +
      infoPanel +
      '<div class="oa-controls">' +
      slider("p", "light", 0.1, 2, 0.05, 1) +
      slider("r", "R", 1.5, 4.5, 0.005, Math.log10(1270)) +
      "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const pIn = root.querySelector('input[data-k="p"]'), rIn = root.querySelector('input[data-k="r"]')
    const outs = root.querySelectorAll("output")
    const partG = root.querySelector(".sm-parts")
    const st = { mode: "", leak: 0 }
    let parts = []

    const markPre = chipGroup(root, "pre", (k, mark) => {
      st.mode = k === "ex" ? "" : k
      if (k === "ex") { pIn.value = 1; rIn.value = Math.log10(1270) }
      refresh(); mark(k)
    })

    function refresh() {
      const p = +pIn.value, il = IL(p), voc = VOC(il)
      const r = st.mode === "sc" ? 0 : st.mode === "oc" ? Infinity : Math.pow(10, +rIn.value)
      let v = 0
      if (r === Infinity) v = voc
      else if (r > 0) {
        let a = 0, b = voc
        for (let k = 0; k < 60; k++) { const m = (a + b) / 2; if (il - IS * (Math.exp(m / VT) - 1) - m / r > 0) a = m; else b = m }
        v = a
      }
      const ifw = r === Infinity ? il : IS * (Math.exp(v / VT) - 1)
      const i = Math.max(0, il - ifw) // open circuit: exactly zero, not a rounding "-0.000"
      st.leak = Math.min(1, ifw / il)
      outs[0].textContent = p.toFixed(2) + " mW"
      outs[1].innerHTML = r === 0 ? "0 (wire)" : r === Infinity ? "&infin; (cut)" : fmtR(r)
      put($("zig"), "style.opacity", r === 0 ? 0 : 1)
      put($("short"), "style.opacity", r === 0 ? 1 : 0)
      put($("cut1"), "style.opacity", r === Infinity ? 1 : 0)
      put($("rlab"), "html", r === 0 ? "a plain wire" : r === Infinity ? "wire cut" : "load R = " + fmtR(r))
      const read = "I<sub>L</sub> = " + (il * 1e3).toFixed(3) + " mA made by the light &nbsp;&middot;&nbsp; V = <b>" + v.toFixed(3) + " V</b> forward bias across the cell<br>" +
        "through the load: I = <b>" + (i * 1e3).toFixed(3) + " mA</b> &nbsp;&middot;&nbsp; leaking back: I<sub>S</sub>(e<sup>V/V<sub>t</sub></sup> &minus; 1) = <b>" + (ifw * 1e3).toFixed(3) + " mA</b> (" + (100 * st.leak).toFixed(0) + "%) &nbsp;&middot;&nbsp; P = VI = " + (v * i * 1e6).toFixed(0) + " &micro;W"
      let title, text
      if (r === 0) { title = "Short circuit: every electron goes round the loop"; text = "A plain wire lets no voltage build up, so the junction isn&rsquo;t forward-biased and no electron leaks back. All of the photocurrent flows: I = I<sub>SC</sub> = I<sub>L</sub>. But with V = 0 the load gets no power." }
      else if (r === Infinity) { title = "Open circuit: every electron leaks back"; text = "With the wire cut, electrons pile up on the n side until the voltage reaches V<sub>OC</sub>. That forward bias is just big enough that every photo-electron crosses back over the junction (grey) and recombines. No current leaves the cell, so no power." }
      else { title = "With a load: most go round, some leak back"; text = "Electrons that go round the wire and through R (coloured) are the useful current. The current through R makes a voltage, and that voltage forward-biases the cell&rsquo;s own junction, so some electrons turn back and cross the junction instead (grey). That is the forward diode current eating into I<sub>L</sub>. A bigger R means more voltage and more leaking." }
      say(root, title, text, read)
    }

    const dot = (cls) => mk("circle", { class: "sm-dot " + cls, r: 4.5 }, partG)
    const spawn = () => {
      const x = DX0 + 4 + Math.random() * (DX1 - DX0 - 8), ty = CY0 + 8 + Math.random() * (CY1 - CY0 - 16)
      parts.push({ k: "ph", x, y: 40, ty, el: mk("line", { class: "sm-light" }, partG) })
    }
    const drop = (q) => { q.dead = true; q.el.remove() }

    animate(root, (dt) => {
      if (calm) return
      if (Math.random() < 3.2 * +pIn.value * dt) spawn()
      parts.forEach((q) => {
        if (q.dead) return
        if (q.k === "ph") {
          q.y += 260 * dt
          put(q.el, "x1", q.x.toFixed(1)); put(q.el, "y1", (q.y - 14).toFixed(1)); put(q.el, "x2", q.x.toFixed(1)); put(q.el, "y2", q.y.toFixed(1))
          if (q.y >= q.ty) {
            drop(q)
            parts.push({ k: "e", s: "split", x: q.x, y: q.ty, lim: DX1 + 15 + Math.random() * 70, el: dot("sm-elec") })
            parts.push({ k: "h", x: q.x, y: q.ty, lim: PX0 + 20 + Math.random() * (DX0 - PX0 - 40), life: 0, el: dot("sm-hole") })
          }
          return
        }
        if (q.k === "h") {
          if (q.x > q.lim) q.x -= 90 * dt
          else { q.life += dt; put(q.el, "style.opacity", Math.max(0, 1 - q.life / 1.4).toFixed(2)); if (q.life > 1.4) drop(q) }
        } else if (q.s === "split") {
          q.x += 110 * dt
          if (q.x >= q.lim) { q.s = st.mode === "oc" || Math.random() < st.leak ? "back" : "out"; if (q.s === "back") put(q.el, "style.fill", "var(--gray)") }
        } else if (q.s === "back") {
          q.x -= 80 * dt
          if (q.x < DX0 - 10) { put(q.el, "style.opacity", Math.max(0, (q.x - (DX0 - 60)) / 50).toFixed(2)); if (q.x < DX0 - 60) drop(q) }
        } else if (q.s === "out") {
          const dx = PX1 - q.x, dy = CM - q.y, d = Math.hypot(dx, dy)
          if (d < 4) { q.s = "wire"; q.d = 0 } else { q.x += (dx / d) * 130 * dt; q.y += (dy / d) * 130 * dt }
        } else if (q.s === "wire") {
          q.d += 170 * dt
          const pt = along(q.d); q.x = pt[0]; q.y = pt[1]
          if (q.d >= total) q.s = "in"
        } else if (q.s === "in") {
          q.x += 80 * dt
          if (q.x > PX0 + 40) { put(q.el, "style.opacity", Math.max(0, (PX0 + 90 - q.x) / 50).toFixed(2)); if (q.x > PX0 + 90) drop(q) }
        }
        if (!q.dead) { put(q.el, "cx", q.x.toFixed(1)); put(q.el, "cy", q.y.toFixed(1)) }
      })
      parts = parts.filter((q) => !q.dead)
    })

    pIn.addEventListener("input", refresh)
    rIn.addEventListener("input", () => { st.mode = ""; markPre(""); refresh() })
    markPre("ex")
    refresh()
  }

  // =====================================================================================
  // Chapter 8: junction capacitance of a p+n junction against reverse bias
  // =====================================================================================

  function buildJCap(root) {
    const ES = 1.04e-12, QE = 1.602e-19, ND = 1e16, VBI = 0.81
    const W = (vr) => Math.sqrt((2 * ES * (VBI + vr)) / (QE * ND)) // cm
    const CP = (vr) => ES / W(vr) // F/cm2
    const JX = 200, BY0 = 46, BY1 = 106, PXU = 300 // pixels per micrometre of depletion width
    const AX0 = 70, AX1 = 290, BX0 = 390, BX1 = 610, PY0 = 170, PY1 = 290
    const XA = lin(0, 10, AX0, AX1), YA = lin(0, 35, PY1, PY0) // C' in nF/cm2
    const XB = lin(0, 10, BX0, BX1), YB = lin(0, 14, PY1, PY0) // 1/C'2 in 1e15 cm4/F2

    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 340" role="img" aria-label="A p-plus-n junction whose depletion width grows with reverse bias, next to plots of its capacitance and of one over the capacitance squared">' +
      '<rect class="sm-zn sm-zn-p" x="40" y="' + BY0 + '" width="' + (JX - 40) + '" height="' + (BY1 - BY0) + '"/>' +
      '<rect class="sm-zn sm-zn-n" x="' + JX + '" y="' + BY0 + '" width="' + (600 - JX) + '" height="' + (BY1 - BY0) + '"/>' +
      '<rect class="sm-strip" data-val="dep" x="' + JX + '" y="' + BY0 + '" width="0" height="' + (BY1 - BY0) + '"/>' +
      '<rect class="sm-rho-p" x="' + (JX - 6) + '" y="' + BY0 + '" width="6" height="' + (BY1 - BY0) + '"/>' +
      '<g class="sm-jions"></g>' +
      '<text class="oa-small" x="120" y="' + (BY0 - 10) + '" text-anchor="middle">p&#8314; side (heavy)</text>' +
      '<text class="oa-small" x="420" y="' + (BY0 - 10) + '" text-anchor="middle">n side (light, N<tspan dy="3" font-size="9">d</tspan><tspan dy="-3"> = 10&#185;&#8310; cm&#8315;&#179;)</tspan></text>' +
      '<line class="sm-guide-strong" data-val="wl" x1="' + JX + '" y1="' + (BY1 + 14) + '" x2="' + JX + '" y2="' + (BY1 + 14) + '"/>' +
      '<text class="oa-val" data-val="wt" x="' + JX + '" y="' + (BY1 + 30) + '" text-anchor="middle"></text>' +
      axesSvg(XA, YA, AX0, AX1, PY0, PY1, ticks(0, 10, 2, 0), ticks(0, 30, 10, 0), 'V<tspan dy="3" font-size="9">R</tspan><tspan dy="-3"> (V)</tspan>') +
      axesSvg(XB, YB, BX0, BX1, PY0, PY1, ticks(0, 10, 2, 0), ticks(0, 12, 4, 0), 'V<tspan dy="3" font-size="9">R</tspan><tspan dy="-3"> (V)</tspan>') +
      '<text class="oa-small" x="' + AX0 + '" y="' + (PY0 - 10) + '">C&#8242; (nF/cm&#178;): curves down</text>' +
      '<text class="oa-small" x="' + BX0 + '" y="' + (PY0 - 10) + '">1/C&#8242;&#178; (10&#185;&#8309; cm&#8308;/F&#178;): a straight line</text>' +
      '<polyline class="sm-curve" data-val="ca" points=""/>' +
      '<polyline class="sm-curve" data-val="cb" points=""/>' +
      '<circle class="sm-mark" data-val="da" r="5"/>' +
      '<circle class="sm-mark" data-val="db" r="5"/>' +
      "</svg>" +
      chipRow([["0", "No bias"], ["2", "V<sub>R</sub> = 2 V"], ["10", "V<sub>R</sub> = 10 V"]], "Presets", "pre") +
      infoPanel +
      '<div class="oa-controls">' + slider("v", "V<sub>R</sub>", 0, 10, 0.1, 0) + "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const vIn = root.querySelector('input[data-k="v"]')
    const out = root.querySelector("output")
    const ionG = root.querySelector(".sm-jions")
    const pa = [], pb = []
    for (let k = 0; k <= 50; k++) { const v = k / 5; pa.push([XA(v), YA(CP(v) * 1e9)]); pb.push([XB(v), YB(1 / (CP(v) * CP(v)) / 1e15)]) }
    put($("ca"), "points", ptsOf(pa)); put($("cb"), "points", ptsOf(pb))

    function refresh() {
      const v = +vIn.value, w = W(v), um = w * 1e4, cp = CP(v), inv = 1 / (cp * cp)
      out.textContent = v.toFixed(1) + " V"
      const px = um * PXU
      put($("dep"), "width", px.toFixed(1))
      put($("wl"), "x2", (JX + px).toFixed(1))
      put($("wt"), "x", (JX + px / 2).toFixed(1)); put($("wt"), "html", "w = " + um.toFixed(2) + " &micro;m")
      let g = ""
      for (let x = JX + 12; x < JX + px - 6; x += 24) for (let y = BY0 + 16; y < BY1; y += 22) g += '<text class="oa-small" x="' + x + '" y="' + y + '" text-anchor="middle">+</text>'
      put(ionG, "html", g)
      put($("da"), "cx", XA(v).toFixed(1)); put($("da"), "cy", YA(cp * 1e9).toFixed(1))
      put($("db"), "cx", XB(v).toFixed(1)); put($("db"), "cy", YB(inv / 1e15).toFixed(1))
      const read = "w = &radic;(2&epsilon;<sub>s</sub>(V<sub>bi</sub> + V<sub>R</sub>)/(eN<sub>d</sub>)) = <b>" + um.toFixed(3) + " &micro;m</b> &nbsp;&middot;&nbsp; C&#8242; = &epsilon;<sub>s</sub>/w = <b>" + (cp * 1e9).toFixed(1) + " nF/cm&#178;</b> &nbsp;&middot;&nbsp; 1/C&#8242;&#178; = " + sci(inv, 2) + " cm&#8308;/F&#178;<br>" +
        "slope of the line = 2/(e&epsilon;<sub>s</sub>N<sub>d</sub>) = " + sci(2 / (QE * ES * ND), 2) + " cm&#8308;/(F&#178;&middot;V), which gives back N<sub>d</sub> = 10&#185;&#8310; cm&#8315;&#179;; it reaches zero at V<sub>R</sub> = &minus;V<sub>bi</sub> = &minus;0.81 V"
      say(root, v < 0.05 ? "No bias: the narrowest gap and the biggest capacitance" : "Reverse bias widens the gap and lowers the capacitance",
        "The two plates are the thin sheet of &minus; charge on the heavy p&#8314; side and the + donor ions on the light n side. More reverse bias uncovers more donors, so the gap w grows like &radic;(V<sub>bi</sub> + V<sub>R</sub>) and C&#8242; = &epsilon;<sub>s</sub>/w falls. Plotted as 1/C&#8242;&#178; the same data is a straight line, and its slope gives the doping of the light side.", read)
    }
    const markPre = chipGroup(root, "pre", (k, mark) => { vIn.value = k; mark(k); refresh() })
    vIn.addEventListener("input", () => { markPre(""); refresh() })
    markPre("0")
    refresh()
  }

  // =====================================================================================
  // Chapter 8: absorption in a direct (GaAs) and an indirect (Si) gap, on an E-k plot
  // =====================================================================================

  function buildEK(root) {
    const id = "sm" + ++uid
    const MAT = { si: { eg: 1.12, xc: 470, name: "Si" }, ga: { eg: 1.42, xc: 300, name: "GaAs" } }
    const X0 = 300, Y0 = 250, S = 95, A = 0.004
    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 320" role="img" aria-label="Electron energy against momentum for silicon or gallium arsenide, with a photon lifting an electron from the valence band">' +
      arrowDefs(id, ["l", "g"]) +
      '<line class="sm-axis" x1="70" y1="305" x2="70" y2="20"/>' +
      '<line class="sm-axis" x1="70" y1="305" x2="610" y2="305"/>' +
      '<text class="oa-small" x="78" y="28">electron energy</text>' +
      '<text class="oa-small" x="606" y="296" text-anchor="end">momentum k</text>' +
      '<path class="sm-bandline" data-val="cb" d=""/>' +
      '<path class="sm-bandline" data-val="vb" d=""/>' +
      '<text class="oa-small" x="560" y="46" text-anchor="end">conduction band</text>' +
      '<text class="oa-small" x="430" y="292">valence band</text>' +
      '<line class="sm-light" data-val="ph" x1="' + X0 + '" y1="' + Y0 + '" x2="' + X0 + '" y2="' + Y0 + '" marker-end="url(#' + id + 'l)"/>' +
      '<text class="oa-small" data-val="phl" x="0" y="0" text-anchor="end">photon: hf, straight up</text>' +
      '<line class="sm-force sm-force-g" data-val="pn" x1="0" y1="0" x2="0" y2="0" stroke-dasharray="6 4" marker-end="url(#' + id + 'g)"/>' +
      '<text class="oa-small" data-val="pnl" x="0" y="0" text-anchor="middle">phonon supplies momentum</text>' +
      '<circle class="sm-dot sm-elec" data-val="el" r="5"/>' +
      '<circle class="sm-mark sm-mark-hollow" data-val="ho" r="5" cx="' + X0 + '" cy="' + Y0 + '"/>' +
      "</svg>" +
      chipRow([["si", "Si (indirect, 1.12 eV)"], ["ga", "GaAs (direct, 1.42 eV)"]], "Material", "mat") +
      infoPanel +
      '<div class="oa-controls">' + slider("h", "hf", 0.5, 2.4, 0.01, 0.9) + "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const hIn = root.querySelector('input[data-k="h"]')
    const out = root.querySelector("output")
    const st = { m: "si" }

    function refresh() {
      const g = MAT[st.m], hf = +hIn.value, yc = Y0 - g.eg * S
      out.textContent = hf.toFixed(2) + " eV"
      let c = "", v = ""
      for (let x = 100; x <= 600; x += 5) {
        c += (c ? "L" : "M") + x + " " + Math.max(34, yc - A * (x - g.xc) * (x - g.xc)).toFixed(1)
        v += (v ? "L" : "M") + x + " " + Math.min(300, Y0 + A * (x - X0) * (x - X0)).toFixed(1)
      }
      put($("cb"), "d", c); put($("vb"), "d", v)
      const ok = hf >= g.eg, ind = ok && st.m === "si"
      const yt = ind ? yc : Y0 - hf * S
      put($("ph"), "y2", yt.toFixed(1)); put($("ph"), "style.opacity", ok ? 1 : 0.35)
      put($("phl"), "x", X0 - 10); put($("phl"), "y", ((Y0 + yt) / 2 + 4).toFixed(1))
      put($("pn"), "x1", X0 + 4); put($("pn"), "y1", yc.toFixed(1)); put($("pn"), "x2", g.xc - 10); put($("pn"), "y2", yc.toFixed(1))
      put($("pn"), "style.opacity", ind ? 1 : 0); put($("pnl"), "style.opacity", ind ? 1 : 0)
      put($("pnl"), "x", ((X0 + g.xc) / 2).toFixed(1)); put($("pnl"), "y", (yc + 22).toFixed(1))
      put($("el"), "cx", ind ? g.xc : X0); put($("el"), "cy", (ok ? (ind ? yc : yt) : Y0).toFixed(1)); put($("el"), "style.opacity", ok ? 1 : 0)
      put($("ho"), "style.opacity", ok ? 1 : 0)
      const lam = 1240 / hf, lmax = 1240 / g.eg
      const read = "&lambda; = 1240/hf = <b>" + lam.toFixed(0) + " nm</b> &nbsp;&middot;&nbsp; " + g.name + ": E<sub>g</sub> = " + g.eg + " eV, &lambda;<sub>max</sub> = 1240/E<sub>g</sub> = " + lmax.toFixed(0) + " nm &nbsp;&middot;&nbsp; " +
        (ok ? "hf &ge; E<sub>g</sub> (&lambda; &le; &lambda;<sub>max</sub>): absorbed" : "hf &lt; E<sub>g</sub> (&lambda; &gt; &lambda;<sub>max</sub>): transparent")
      let title, text
      if (!ok) { title = "Below the gap: the photon passes through"; text = "The arrow of length hf stops inside the gap, where there are no states, so the electron can&rsquo;t take the energy. The photon isn&rsquo;t absorbed (and doesn&rsquo;t heat the material either). Brighter light doesn&rsquo;t help: one photon gives all its energy to one electron or none." }
      else if (ind) { title = "Silicon: absorbed, with help from a phonon"; text = "A photon carries energy but almost no momentum, so its arrow points straight up. In silicon the bottom of the conduction band sits at a different momentum, so a lattice vibration (a phonon) has to supply the sideways step. That makes recombination unlikely to give light: silicon absorbs fine but emits mostly heat." }
      else { title = st.m === "ga" ? "GaAs: a direct gap" : "Absorbed"; text = "The bottom of the conduction band sits right above the top of the valence band, so the photon lifts the electron straight up and no phonon is needed. The reverse works just as well: an electron can drop straight down and emit a photon of energy about E<sub>g</sub>, which is why LEDs use direct-gap materials. Any energy above E<sub>g</sub> is lost as heat as the electron settles to the band edge." }
      say(root, title, text, read)
    }
    const markMat = chipGroup(root, "mat", (k, mark) => { st.m = k; mark(k); refresh() })
    hIn.addEventListener("input", refresh)
    markMat("si")
    refresh()
  }

  // =====================================================================================
  // Chapter 8: a reverse-biased photodiode, prompt vs delayed photocurrent, and the PIN diode
  // =====================================================================================

  function buildPIN(root) {
    const BX0 = 40, BX1 = 600, BY0 = 54, BY1 = 174
    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 230" role="img" aria-label="Cross-section of a reverse-biased photodiode: pairs made in the depletion region are swept out at once, pairs made in the neutral regions diffuse slowly or recombine">' +
      '<rect class="sm-zn sm-zn-p" data-val="pr" x="' + BX0 + '" y="' + BY0 + '" width="0" height="' + (BY1 - BY0) + '"/>' +
      '<rect class="sm-zn sm-zn-n" data-val="nr" x="0" y="' + BY0 + '" width="0" height="' + (BY1 - BY0) + '"/>' +
      '<rect class="sm-strip" data-val="dr" x="0" y="' + BY0 + '" width="0" height="' + (BY1 - BY0) + '"/>' +
      '<text class="oa-small" data-val="pl" x="0" y="' + (BY0 - 10) + '" text-anchor="middle">p (neutral, no field)</text>' +
      '<text class="oa-small" data-val="dl" x="0" y="' + (BY0 - 10) + '" text-anchor="middle"></text>' +
      '<text class="oa-small" data-val="nl" x="0" y="' + (BY0 - 10) + '" text-anchor="middle">n (neutral, no field)</text>' +
      '<text class="oa-small" data-val="fl" x="0" y="' + (BY1 + 18) + '" text-anchor="middle">field n &rarr; p</text>' +
      '<text class="oa-small" x="' + BX0 + '" y="' + (BY1 + 42) + '">reverse biased: + on n, &minus; on p</text>' +
      '<g class="sm-parts"></g>' +
      "</svg>" +
      chipRow([["pn", "Ordinary p-n photodiode"], ["pin", "PIN photodiode"]], "Device", "dev") +
      '<div class="oa-chips" role="group" aria-label="Actions"><button type="button" class="oa-chip" data-act="fire">Fire 15 photons</button><button type="button" class="oa-chip" data-act="reset">Reset counts</button></div>' +
      infoPanel +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const partG = root.querySelector(".sm-parts")
    const st = { pin: false, L: 290, R: 350 }
    const cnt = { f: 0, s: 0, l: 0 }
    let parts = []

    function geo() {
      st.L = st.pin ? 150 : 290; st.R = st.pin ? 490 : 350
      put($("pr"), "width", st.L - BX0)
      put($("dr"), "x", st.L); put($("dr"), "width", st.R - st.L)
      put($("nr"), "x", st.R); put($("nr"), "width", BX1 - st.R)
      put($("pl"), "x", (BX0 + st.L) / 2); put($("nl"), "x", (st.R + BX1) / 2)
      put($("dl"), "x", (st.L + st.R) / 2); put($("fl"), "x", (st.L + st.R) / 2)
      put($("dl"), "text", st.pin ? "depletion (the whole i layer)" : "depletion")
    }
    function show() {
      const tot = cnt.f + cnt.s + cnt.l
      const pc = (n) => (tot ? ((100 * n) / tot).toFixed(0) + "%" : "&ndash;")
      const read = "prompt (swept out at once): <b>" + cnt.f + "</b> (" + pc(cnt.f) + ") &nbsp;&middot;&nbsp; delayed (diffused in first): <b>" + cnt.s + "</b> (" + pc(cnt.s) + ") &nbsp;&middot;&nbsp; lost (recombined): <b>" + cnt.l + "</b> (" + pc(cnt.l) + ")"
      say(root, st.pin ? "PIN: the depletion region fills the whole intrinsic layer" : "Ordinary p-n: a thin depletion region",
        (st.pin ? "The undoped i layer depletes completely under reverse bias, so most photons land where there is a field and are swept out at once. Almost all the current is prompt, which is what makes a PIN diode fast." :
          "Only photons absorbed in the thin dashed strip are swept out at once by the field. A pair made in a neutral region feels no field: its minority carrier has to wander (diffuse) to the strip before it counts, which is slow, and some recombine on the way and are lost.") +
        " Fire a few volleys, then switch device and compare the counts.", read)
    }
    const dot = (cls) => mk("circle", { class: "sm-dot " + cls, r: 4.5 }, partG)
    function fire() {
      for (let k = 0; k < 15; k++) {
        const x = BX0 + 6 + Math.random() * (BX1 - BX0 - 12), y = BY0 + 12 + Math.random() * (BY1 - BY0 - 24)
        const dep = x > st.L && x < st.R
        parts.push({ x0: x, ex: x, hx: x, y, dep, s: dep ? "sweep" : "diff", e: dot("sm-elec"), h: dot("sm-hole") })
      }
    }
    const kill = (q, k) => {
      q.dead = true; cnt[k]++
      put(q.e, "style.opacity", 0.2); put(q.h, "style.opacity", 0.2)
      setTimeout(() => { q.e.remove(); q.h.remove() }, 400)
      show()
    }
    root.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.act === "fire") fire()
      else { cnt.f = cnt.s = cnt.l = 0; show() }
    }))
    const markDev = chipGroup(root, "dev", (k, mark) => {
      st.pin = k === "pin"; mark(k)
      parts.forEach((q) => { q.e.remove(); q.h.remove() }); parts = []
      geo(); show()
    })
    markDev("pn"); geo(); show()

    animate(root, (dt) => {
      parts.forEach((q) => {
        if (q.dead) return
        if (q.s === "sweep") {
          if (q.ex < st.R + 6) q.ex += 240 * dt
          if (q.hx > st.L - 6) q.hx -= 240 * dt
          if (q.ex >= st.R + 6 && q.hx <= st.L - 6) kill(q, q.dep ? "f" : "s")
        } else {
          const fromP = q.x0 < st.L
          const mv = (Math.random() - 0.5) * 420 * dt + (fromP ? 9 : -9) * dt
          if (fromP) q.ex = clamp(q.ex + mv, BX0 + 2, BX1 - 2); else q.hx = clamp(q.hx + mv, BX0 + 2, BX1 - 2)
          if (Math.random() < 0.36 * dt) { kill(q, "l"); return }
          const m = fromP ? q.ex : q.hx
          if (m > st.L && m < st.R) { q.s = "sweep"; if (fromP) q.hx = st.L - 6; else q.ex = st.R + 6 }
        }
        put(q.e, "cx", q.ex.toFixed(1)); put(q.e, "cy", (q.y - 5).toFixed(1))
        put(q.h, "cx", q.hx.toFixed(1)); put(q.h, "cy", (q.y + 5).toFixed(1))
      })
      parts = parts.filter((q) => !q.dead)
    })
  }

  // =====================================================================================
  // Chapter 7 (and 4) teaching views: neutral regions, formation step by step, reverse bias,
  // the energy hill, and why doped silicon is neutral. They share these two helpers.
  // =====================================================================================

  // A fixed ion: a small square with its sign; side < 0 is an acceptor (p), side > 0 a donor (n)
  const ionMk = (g, x, y, side) => {
    const rect = mk("rect", { class: "sm-ion " + (side < 0 ? "sm-ion-p" : "sm-ion-n"), x: x - 6, y: y - 6, width: 12, height: 12, rx: 2 }, g)
    const sign = mk("text", { class: "sm-ion-sign", x, y: y + 4.5 }, g)
    sign.textContent = side < 0 ? "\\u2212" : "+"
    return { rect, sign, side, x, y }
  }
  // Bare (no carrier beside it) ions are drawn filled
  const ionBare = (i, on) => {
    put(i.rect, "class", "sm-ion " + (i.side < 0 ? "sm-ion-p" : "sm-ion-n") + (on ? " is-on" : ""))
    put(i.sign, "class", "sm-ion-sign" + (on ? " is-on" : ""))
  }
  const easeIO = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2)
  // Back / Next / Replay buttons and progress dots for the step-by-step views
  const stepBar = (n) =>
    '<div class="oa-chips" role="group" aria-label="Steps">' +
    '<button type="button" class="oa-chip" data-act="back">Back</button>' +
    '<button type="button" class="oa-chip" data-act="next">Next</button>' +
    '<button type="button" class="oa-chip" data-act="replay">Replay step</button>' +
    '<span class="sm-stepdots" aria-hidden="true">' + Array.from({ length: n }, () => "<i></i>").join("") + "</span>" +
    "</div>"

  // ----- Neutral regions vs the depletion region (static) -----
  function buildNeutral(root) {
    const id = "sm" + ++uid
    const PX0 = 40, DX0 = 250, DX1 = 390, PX1 = 600, Y0 = 40, Y1 = 170
    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 260" role="img" aria-label="In the neutral p and n regions every fixed ion has a free carrier beside it, so there is no net charge and no field; in the depletion region only bare ions remain and the field lives there">' +
      arrowDefs(id, ["e"]) +
      '<rect class="sm-zn sm-zn-p" x="' + PX0 + '" y="' + Y0 + '" width="' + (DX0 - PX0) + '" height="' + (Y1 - Y0) + '"/>' +
      '<rect class="sm-zn sm-zn-n" x="' + DX1 + '" y="' + Y0 + '" width="' + (PX1 - DX1) + '" height="' + (Y1 - Y0) + '"/>' +
      '<rect class="sm-strip" x="' + DX0 + '" y="' + Y0 + '" width="' + (DX1 - DX0) + '" height="' + (Y1 - Y0) + '"/>' +
      '<text class="oa-caption" x="' + ((PX0 + DX0) / 2) + '" y="28" text-anchor="middle">p region (neutral)</text>' +
      '<text class="oa-caption" x="' + ((DX0 + DX1) / 2) + '" y="28" text-anchor="middle">depletion</text>' +
      '<text class="oa-caption" x="' + ((DX1 + PX1) / 2) + '" y="28" text-anchor="middle">n region (neutral)</text>' +
      '<g class="sm-ions"></g><g class="sm-carriers"></g>' +
      '<line class="sm-force sm-force-e" x1="' + (DX1 - 12) + '" y1="198" x2="' + (DX0 + 12) + '" y2="198" marker-end="url(#' + id + 'e)"/>' +
      '<text class="oa-small sm-lab-e" x="' + ((DX0 + DX1) / 2) + '" y="220" text-anchor="middle">field only here (n &rarr; p)</text>' +
      '<text class="oa-small" x="' + ((PX0 + DX0) / 2) + '" y="198" text-anchor="middle">&minus; ion + hole = 0</text>' +
      '<text class="oa-small" x="' + ((PX0 + DX0) / 2) + '" y="216" text-anchor="middle">no field</text>' +
      '<text class="oa-small" x="' + ((DX1 + PX1) / 2) + '" y="198" text-anchor="middle">+ ion + electron = 0</text>' +
      '<text class="oa-small" x="' + ((DX1 + PX1) / 2) + '" y="216" text-anchor="middle">no field</text>' +
      '<rect class="sm-ion sm-ion-n is-on" x="40" y="236" width="10" height="10" rx="2"/><text class="oa-small" x="56" y="245">bare ion</text>' +
      '<rect class="sm-ion sm-ion-n" x="130" y="236" width="10" height="10" rx="2"/><text class="oa-small" x="146" y="245">ion with its carrier</text>' +
      '<circle class="sm-dot sm-hole" cx="268" cy="241" r="5"/><text class="oa-small" x="278" y="245">hole</text>' +
      '<circle class="sm-dot sm-elec" cx="330" cy="241" r="5"/><text class="oa-small" x="340" y="245">electron</text>' +
      "</svg>"
    const ionsG = root.querySelector(".sm-ions"), carG = root.querySelector(".sm-carriers")
    for (let y = 66; y < Y1; y += 36) {
      for (let x = 66; x < DX0; x += 46) { ionMk(ionsG, x, y, -1); mk("circle", { class: "sm-dot sm-hole", cx: x + 16, cy: y + 2, r: 5 }, carG) }
      for (let x = DX1 + 26; x < PX1; x += 46) { ionMk(ionsG, x, y, 1); mk("circle", { class: "sm-dot sm-elec", cx: x + 16, cy: y + 2, r: 5 }, carG) }
      ;[DX0 + 22, DX0 + 52].forEach((x) => ionBare(ionMk(ionsG, x, y, -1), true))
      ;[DX1 - 52, DX1 - 22].forEach((x) => ionBare(ionMk(ionsG, x, y, 1), true))
    }
  }

  // ----- A p-n junction forming, step by step in slow motion -----
  function buildPNSteps(root) {
    const id = "sm" + ++uid
    const J = 320, Y0 = 70, Y1 = 185
    const PC = [110, 140, 170, 200, 230, 260, 290], NC = [350, 380, 410, 440, 470, 500, 530], ROWS = [92, 127, 162]
    const depX = (x) => x >= 260 && x <= 380
    const STEPS = [
      ["1. Two separate pieces", "Each block is neutral on its own. Every &minus; acceptor ion in the p block has a hole beside it, and every + donor ion in the n block has an electron beside it. There is no field anywhere."],
      ["2. They touch", "The blocks join into one crystal. Now holes are crowded on the left and almost absent on the right, and electrons are the other way round."],
      ["3. Diffusion: carriers spread across", "Nothing pulls them yet. They just spread from crowded to empty, like a gas filling a room. Holes wander into n and electrons wander into p."],
      ["4. Recombination leaves bare ions", "Each carrier that crossed meets one of the opposite kind and both vanish (the flashes). The ions near the junction lose their partners and are left bare: &minus; on the p side, + on the n side. That strip is the depletion region."],
      ["5. The bare ions make a field", "The + ions on the right and the &minus; ions on the left create a field pointing from n to p. Watch the next hole and electron try to cross: the field shoves them back."],
      ["6. Equilibrium: the barrier V<sub>bi</sub>", "More crossing would mean more bare ions and a stronger push back, so it stops when the push back balances the spreading. The field across the strip makes a voltage step, the built-in potential V<sub>bi</sub>. No battery was involved."]]
    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 330" role="img" aria-label="A p-n junction forming in six steps: two neutral blocks touch, carriers diffuse across and recombine, bare ions are left behind, a field builds, and a voltage step results">' +
      arrowDefs(id, ["e", "g"]) +
      '<rect class="sm-zn sm-zn-p" data-val="pb" y="' + Y0 + '" width="220" height="' + (Y1 - Y0) + '"/>' +
      '<rect class="sm-zn sm-zn-n" data-val="nb" y="' + Y0 + '" width="220" height="' + (Y1 - Y0) + '"/>' +
      '<rect class="sm-strip" data-val="dep" x="245" y="' + Y0 + '" width="150" height="' + (Y1 - Y0) + '" style="opacity:0"/>' +
      '<text class="oa-caption" data-val="plab" y="58" text-anchor="middle">p-type</text>' +
      '<text class="oa-caption" data-val="nlab" y="58" text-anchor="middle">n-type</text>' +
      '<text class="oa-small" data-val="dlab" x="' + J + '" y="202" text-anchor="middle" style="opacity:0">depletion region</text>' +
      '<g class="sm-ions"></g><g class="sm-carriers"></g>' +
      '<line class="sm-force sm-force-e" data-val="fld" x1="380" y1="34" x2="380" y2="34" marker-end="url(#' + id + 'e)" style="opacity:0"/>' +
      '<text class="oa-small sm-lab-e" data-val="fldl" x="' + J + '" y="24" text-anchor="middle" style="opacity:0">field from the bare ions (n &rarr; p)</text>' +
      '<g data-val="prof" style="opacity:0">' +
      '<text class="oa-small" x="40" y="236">voltage</text>' +
      '<path class="sm-curve" d="M90 300 H245 C300 300 340 258 395 258 H550"/>' +
      '<line class="sm-force sm-force-g" x1="575" y1="298" x2="575" y2="262" marker-end="url(#' + id + 'g)"/>' +
      '<text class="oa-label" x="585" y="284">V<tspan class="oa-sub" dy="4">bi</tspan></text>' +
      '<text class="oa-small" x="' + J + '" y="322" text-anchor="middle">the barrier: a voltage step built by the ions</text>' +
      "</g>" +
      "</svg>" +
      stepBar(STEPS.length) +
      infoPanel + '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const ionsG = root.querySelector(".sm-ions"), carG = root.querySelector(".sm-carriers")
    const ions = [], cars = [], flashes = []
    ROWS.forEach((y) => PC.concat(NC).forEach((x) => ions.push(ionMk(ionsG, x, y, x < J ? -1 : 1))))
    ROWS.forEach((y, r) => {
      PC.forEach((x) => {
        const c = { side: -1, hx: x + 9, hy: y + 10, mode: "stay", el: mk("circle", { class: "sm-dot sm-hole", r: 4.5 }, carG) }
        if (depX(x) && r !== 1) { c.mode = "cross"; c.tx = (x === 290 ? 350 : 380) + 9 }
        if (depX(x) && r === 1) c.mode = "eaten"
        if (x === 230 && r === 1) c.mode = "bounce"
        cars.push(c)
      })
      NC.forEach((x) => {
        const c = { side: 1, hx: x + 9, hy: y + 10, mode: "stay", el: mk("circle", { class: "sm-dot sm-elec", r: 4.5 }, carG) }
        if (depX(x) && r === 1) { c.mode = "cross"; c.tx = (x === 350 ? 290 : 260) + 9 }
        if (depX(x) && r !== 1) c.mode = "eaten"
        if (x === 410 && r === 1) c.mode = "bounce"
        cars.push(c)
      })
      ;[260, 290, 350, 380].forEach((x) => flashes.push(mk("circle", { class: "sm-flash", cx: x + 9, cy: y + 10, r: 4 }, carG)))
    })

    const st = { s: 0, u: 1 }
    const render = () => {
      const s = st.s, u = st.u, e = easeIO(u)
      const o = s === 0 ? 34 : s === 1 ? 34 * (1 - e) : 0
      put($("pb"), "x", (80 - o).toFixed(1)); put($("nb"), "x", (340 + o).toFixed(1))
      put($("pb"), "width", 240)
      put($("plab"), "x", (190 - o).toFixed(1)); put($("nlab"), "x", (450 + o).toFixed(1))
      ions.forEach((i) => {
        put(i.rect, "x", (i.x - 6 + i.side * o).toFixed(1)); put(i.sign, "x", (i.x + i.side * o).toFixed(1))
        ionBare(i, depX(i.x) && (s > 3 || (s === 3 && u > 0.55)))
      })
      cars.forEach((c) => {
        let x = c.hx, vis = 1
        if (c.mode === "cross") { if (s === 2) x = c.hx + (c.tx - c.hx) * e; else if (s > 2) { x = c.tx; vis = s === 3 ? Math.max(0, 1 - u / 0.5) : 0 } }
        if (c.mode === "eaten" && s >= 3) vis = s === 3 ? Math.max(0, 1 - u / 0.5) : 0
        if (c.mode === "bounce" && s === 4) x = c.hx - c.side * 38 * Math.sin(Math.PI * Math.min(1, u * 1.3))
        put(c.el, "cx", (x + c.side * o).toFixed(1)); put(c.el, "cy", c.hy); put(c.el, "style.opacity", vis.toFixed(2))
      })
      const fa = s === 3 && u < 0.6 ? Math.sin((Math.PI * u) / 0.6) : 0
      flashes.forEach((f) => { put(f, "style.opacity", fa.toFixed(2)); put(f, "r", (4 + 10 * (s === 3 ? Math.min(1, u / 0.6) : 0)).toFixed(1)) })
      const dv = s > 3 ? 1 : s === 3 ? Math.max(0, (u - 0.5) * 2) : 0
      put($("dep"), "style.opacity", dv.toFixed(2)); put($("dlab"), "style.opacity", dv.toFixed(2))
      const fv = s > 4 ? 1 : s === 4 ? Math.min(1, u * 2) : 0
      put($("fld"), "style.opacity", fv.toFixed(2)); put($("fldl"), "style.opacity", fv.toFixed(2)); put($("fld"), "x2", (380 - 120 * fv).toFixed(1))
      put($("prof"), "style.opacity", s === 5 ? Math.min(1, u * 1.5).toFixed(2) : 0)
    }
    const dots = Array.from(root.querySelectorAll(".sm-stepdots i"))
    const go = (s) => {
      st.s = clamp(s, 0, STEPS.length - 1); st.u = calm ? 1 : 0
      dots.forEach((d, k) => d.classList.toggle("is-on", k === st.s))
      say(root, STEPS[st.s][0], STEPS[st.s][1], "Step " + (st.s + 1) + " of " + STEPS.length + (calm ? "" : " &middot; each step plays in slow motion; press Replay step to watch it again"))
      render()
    }
    root.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => {
      const a = b.dataset.act
      go(a === "back" ? st.s - 1 : a === "next" ? st.s + 1 : st.s)
    }))
    go(0)
    animate(root, (dt) => { if (st.u < 1) { st.u = Math.min(1, st.u + dt / 3.8); render() } })
  }

  // ----- A junction with a battery: reverse bias pulls carriers out, forward pushes them in -----
  function buildRevBias(root) {
    const J = 320, VBI = 0.7, VT = 0.02586, IS = 1e-12, PC = 56, NCX = 584
    const ROWS = [82, 112, 142]
    const zig = []
    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 320" role="img" aria-label="A p-n junction with a battery across it. In reverse bias the battery pulls holes and electrons away from the junction to the contacts, the depletion region widens and only a tiny leakage flows. In forward bias the region narrows and many carriers cross.">' +
      '<rect class="sm-zn sm-zn-p" x="80" y="62" width="240" height="100"/>' +
      '<rect class="sm-zn sm-zn-n" x="320" y="62" width="240" height="100"/>' +
      '<rect class="sm-strip" data-val="dep" y="62" height="100"/>' +
      '<text class="oa-caption" x="200" y="50" text-anchor="middle">p side</text>' +
      '<text class="oa-caption" x="440" y="50" text-anchor="middle">n side</text>' +
      '<text class="oa-small" data-val="dl" x="' + J + '" y="182" text-anchor="middle">depletion</text>' +
      '<g class="sm-ions"></g><g class="sm-carriers"></g><g class="sm-moving"></g>' +
      '<polyline class="sm-wire" points="80,112 50,112 50,262 300,262"/>' +
      '<polyline class="sm-wire" points="560,112 590,112 590,262 340,262"/>' +
      '<line class="sm-wire sm-wire-bold" data-val="pl" x1="312" x2="312"/>' +
      '<line class="sm-wire sm-wire-bold" data-val="pr" x1="328" x2="328"/>' +
      '<line class="sm-wire" data-val="sh" x1="300" y1="262" x2="340" y2="262"/>' +
      '<text class="oa-sign" data-val="sl" x="296" y="246" text-anchor="middle"></text>' +
      '<text class="oa-sign" data-val="sr" x="344" y="246" text-anchor="middle"></text>' +
      '<text class="oa-small" data-val="pt" x="50" y="100" text-anchor="middle"></text>' +
      '<text class="oa-small" data-val="nt" x="590" y="100" text-anchor="middle"></text>' +
      '<text class="oa-small" data-val="bl" x="' + J + '" y="306" text-anchor="middle">battery</text>' +
      '<rect class="sm-ion sm-ion-n is-on" x="400" y="198" width="10" height="10" rx="2"/><text class="oa-small" x="416" y="207">bare ion</text>' +
      '<circle class="sm-dot sm-hole" cx="100" cy="203" r="5"/><text class="oa-small" x="110" y="207">hole</text>' +
      '<circle class="sm-dot sm-elec" cx="160" cy="203" r="5"/><text class="oa-small" x="170" y="207">electron</text>' +
      '<circle class="sm-dot sm-leak" cx="240" cy="203" r="5"/><text class="oa-small" x="250" y="207">leak pair (I<tspan class="oa-sub" dy="4">S</tspan><tspan dy="-4">)</tspan></text>' +
      "</svg>" +
      chipRow([["rev", "Reverse 5 V"], ["zero", "No battery"], ["fwd", "Forward 0.6 V"]], "Bias", "pre") +
      infoPanel +
      '<div class="oa-controls">' + slider("v", "bias V<sub>D</sub>", -8, 0.6, 0.05, -5) + "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const vIn = root.querySelector('input[data-k="v"]'), out = root.querySelector("output")
    const ionsG = root.querySelector(".sm-ions"), carG = root.querySelector(".sm-carriers"), movG = root.querySelector(".sm-moving")
    const ions = []
    for (let x = 90; x < 560; x += 20) {
      if (Math.abs(x - J) < 6) continue
      ROWS.forEach((y) => {
        const i = ionMk(ionsG, x, y, x < J ? -1 : 1)
        i.c = mk("circle", { class: "sm-dot " + (x < J ? "sm-hole" : "sm-elec"), r: 4.5 }, carG)
        i.hx = x + 9; i.cx = i.hx; i.cy = y + 9; i.st = "home"
        ions.push(i)
      })
    }
    const st = { v: -5 }
    let mov = []
    const width = () => 60 * Math.sqrt(Math.max(0.05, VBI - st.v) / VBI)
    const markPre = chipGroup(root, "pre", (k, mark) => {
      vIn.value = k === "rev" ? -5 : k === "zero" ? 0 : 0.6
      mark(k); refresh()
    })

    function refresh() {
      st.v = +vIn.value
      const v = st.v, w = width(), rev = v < -0.02, fwd = v > 0.02, on = rev || fwd
      out.innerHTML = rev ? "reverse " + fx(-v, 2) + " V" : fwd ? "forward " + fx(v, 2) + " V" : "0 V"
      put($("dep"), "x", (J - w / 2).toFixed(1)); put($("dep"), "width", w.toFixed(1))
      put($("dl"), "text", rev ? "depletion (wider)" : fwd ? "depletion (narrower)" : "depletion")
      ;["pl", "pr", "sl", "sr", "bl"].forEach((k) => put($(k), "style.opacity", on ? 1 : 0))
      put($("sh"), "style.opacity", on ? 0 : 1)
      // the long plate is +; reverse puts + on the n side (right)
      put($("pl"), "y1", rev ? 248 : 240); put($("pl"), "y2", rev ? 276 : 284)
      put($("pr"), "y1", rev ? 240 : 248); put($("pr"), "y2", rev ? 284 : 276)
      put($("sl"), "html", rev ? "&minus;" : "+"); put($("sr"), "html", rev ? "+" : "&minus;")
      put($("pt"), "html", on ? (rev ? "&minus; to p" : "+ to p") : "")
      put($("nt"), "html", on ? (rev ? "+ to n" : "&minus; to n") : "")
      const i = IS * (Math.exp(v / VT) - 1)
      const read = "barrier V<sub>bi</sub> &minus; V<sub>D</sub> = 0.70 " + (v < 0 ? "+ " + fx(-v, 2) : "&minus; " + fx(v, 2)) + " = <b>" + fx(VBI - v, 2) + " V</b> &nbsp;&middot;&nbsp; depletion width <b>" + fx(w / 60, 2) + "&times;</b> its zero-bias value<br>" +
        "I<sub>D</sub> = I<sub>S</sub>(e<sup>V<sub>D</sub>/V<sub>t</sub></sup> &minus; 1) = <b>" + (Math.abs(i) < 1e-9 ? minus((i * 1e12).toFixed(2)) + " pA" : eng(i, "A")) + "</b> (I<sub>S</sub> = 1 pA)"
      let title, text
      if (rev) { title = "Reverse bias: carriers pulled away, barrier taller"; text = "The &minus; terminal on the p side and the + terminal on the n side pull holes and electrons <b>out through the contacts</b>, away from the junction. The ions they leave become bare, so the depletion region widens and the step grows to V<sub>bi</sub> + V<sub>R</sub>. That flow is a brief one-off, like charging a capacitor; then it stops. Majority carriers can&rsquo;t climb the taller barrier. Only the occasional pair made by heat in the depletion region gets swept across (orange): the tiny, constant I<sub>S</sub>." }
      else if (fwd) { title = "Forward bias: carriers pushed in, barrier lower"; text = "Now + is on the p side. The battery pushes carriers toward the junction, re-covering ions, so the depletion region narrows and the step drops to V<sub>bi</sub> &minus; V<sub>D</sub>. Many holes and electrons get over, cross and recombine on the far side: a large current that grows exponentially with V<sub>D</sub>." }
      else { title = "No battery: equilibrium"; text = "The depletion region and V<sub>bi</sub> are set by the junction alone. Diffusion and drift balance, so no net current flows. Slide the bias negative for reverse bias, or positive for forward." }
      say(root, title, text, read)
    }

    const pair = (x, y, kind) => {
      const cls = kind === "leak" ? "sm-dot sm-leak" : "sm-dot "
      return { x, y, kind, ex: x, hx: x,
        e: mk("circle", { class: kind === "leak" ? cls : "sm-dot sm-elec", r: 4.5 }, movG),
        h: mk("circle", { class: kind === "leak" ? cls : "sm-dot sm-hole", r: 4.5 }, movG) }
    }
    animate(root, (dt) => {
      const w = width(), eP = J - w / 2, eN = J + w / 2, sp = 240 * dt
      ions.forEach((o) => {
        const dep = o.side < 0 ? o.x > eP : o.x < eN
        ionBare(o, dep)
        const contact = o.side < 0 ? PC : NCX
        if (dep && (o.st === "home" || o.st === "back")) o.st = "leave"
        if (!dep && (o.st === "gone" || o.st === "leave")) o.st = "back"
        if (o.st === "leave") {
          o.cx += o.side * sp
          if ((o.side < 0 && o.cx <= contact) || (o.side > 0 && o.cx >= contact)) { o.cx = contact; o.st = "gone" }
        } else if (o.st === "back") {
          const d = o.hx - o.cx
          if (Math.abs(d) < sp) { o.cx = o.hx; o.st = "home" } else o.cx += Math.sign(d) * sp
        }
        if (calm && o.st !== "home") { o.cx = o.st === "back" ? o.hx : contact; o.st = o.st === "back" ? "home" : "gone" }
        put(o.c, "cx", o.cx.toFixed(1)); put(o.c, "cy", o.cy)
        put(o.c, "style.opacity", o.st === "gone" ? 0 : 1)
      })
      if (calm) return
      if (st.v < -0.02 && Math.random() < 0.7 * dt) mov.push(pair(eP + Math.random() * w, 72 + Math.random() * 80, "leak"))
      if (st.v > 0.02 && Math.random() < Math.min(30, 30 * Math.exp((st.v - 0.6) / 0.06)) * dt) {
        const m = pair(0, 72 + Math.random() * 80, "fwd"); m.ex = eN + 40 + Math.random() * 60; m.hx = eP - 40 - Math.random() * 60; mov.push(m)
      }
      mov.forEach((m) => {
        if (m.kind === "leak") {
          m.ex += 180 * dt; m.hx -= 180 * dt
          if (m.ex > NCX && m.hx < PC) m.dead = true
          put(m.e, "style.opacity", m.ex > NCX ? 0 : 1); put(m.h, "style.opacity", m.hx < PC ? 0 : 1)
        } else {
          m.ex -= 180 * dt; m.hx += 180 * dt
          if (m.ex < eP - 30) put(m.e, "style.opacity", Math.max(0, (m.ex - (eP - 70)) / 40).toFixed(2))
          if (m.hx > eN + 30) put(m.h, "style.opacity", Math.max(0, (eN + 70 - m.hx) / 40).toFixed(2))
          if (m.ex < eP - 70 && m.hx > eN + 70) m.dead = true
        }
        put(m.e, "cx", m.ex.toFixed(1)); put(m.e, "cy", (m.y - 5).toFixed(1))
        put(m.h, "cx", m.hx.toFixed(1)); put(m.h, "cy", (m.y + 5).toFixed(1))
        if (m.dead) { m.e.remove(); m.h.remove() }
      })
      mov = mov.filter((m) => !m.dead)
    })
    vIn.addEventListener("input", () => { markPre(""); refresh() })
    markPre("rev")
    refresh()
  }

  // ----- The battery and the energy hill: uphill climbers vs the downhill leak -----
  function buildHill(root) {
    const J = 320, VBI = 0.7, KT = 0.2, PPE = 45, FL = 316, X0 = 80, X1 = 560
    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 340" role="img" aria-label="Top, a p-n junction with a battery. Bottom, the energy hill an electron must climb to go from n to p. A battery in reverse makes the hill taller so almost no electrons get over; forward makes it lower so many do. The small downhill leak from the p side stays the same.">' +
      '<rect class="sm-zn sm-zn-p" x="' + X0 + '" y="16" width="' + (J - X0) + '" height="40"/>' +
      '<rect class="sm-zn sm-zn-n" x="' + J + '" y="16" width="' + (X1 - J) + '" height="40"/>' +
      '<text class="oa-caption" x="200" y="41" text-anchor="middle">p side</text>' +
      '<text class="oa-caption" x="440" y="41" text-anchor="middle">n side</text>' +
      '<polyline class="sm-wire" points="80,36 56,36 56,96 300,96"/>' +
      '<polyline class="sm-wire" points="560,36 584,36 584,96 340,96"/>' +
      '<line class="sm-wire sm-wire-bold" data-val="pl" x1="312" x2="312"/>' +
      '<line class="sm-wire sm-wire-bold" data-val="pr" x1="328" x2="328"/>' +
      '<line class="sm-wire" data-val="sh" x1="300" y1="96" x2="340" y2="96"/>' +
      '<text class="oa-sign" data-val="sl" x="290" y="86" text-anchor="middle"></text>' +
      '<text class="oa-sign" data-val="sr" x="350" y="86" text-anchor="middle"></text>' +
      '<text class="oa-small" data-val="bl" x="' + J + '" y="124" text-anchor="middle"></text>' +
      '<text class="oa-small" x="' + X0 + '" y="140">electron energy</text>' +
      '<path class="sm-curve" data-val="hill" d=""/>' +
      '<line class="sm-guide" data-val="top" x1="' + X0 + '" x2="' + X1 + '"/>' +
      '<line class="sm-force sm-force-g" data-val="hv" x1="600" x2="600" y2="' + FL + '"/>' +
      '<text class="oa-small" data-val="hl" x="596" text-anchor="end"></text>' +
      '<g class="sm-carriers"></g>' +
      '<circle class="sm-dot sm-elec" cx="96" cy="333" r="4.5"/><text class="oa-small" x="106" y="337">n-side electron trying to climb</text>' +
      '<circle class="sm-dot sm-leak" cx="330" cy="333" r="4.5"/><text class="oa-small" x="340" y="337">p-side electron rolling down (leak)</text>' +
      "</svg>" +
      chipRow([["rev", "Reverse 2 V"], ["zero", "No battery"], ["fwd", "Forward 0.5 V"]], "Bias", "pre") +
      infoPanel +
      '<div class="oa-controls">' + slider("v", "bias V<sub>D</sub>", -3, 0.6, 0.05, 0) + "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const vIn = root.querySelector('input[data-k="v"]'), out = root.querySelector("output")
    const carG = root.querySelector(".sm-carriers")
    const st = { v: 0, H: VBI, a: J - 35, b: J + 35 }
    const U = (x) => (x <= st.a ? st.H : x >= st.b ? 0 : (st.H * (1 + Math.cos((Math.PI * (x - st.a)) / (st.b - st.a)))) / 2)
    const yOf = (e) => FL - PPE * e - 6
    const ups = [], leaks = []
    let tNow = 0, leakT = 0
    const els = Array.from({ length: 12 }, () => {
      const hx = 380 + Math.random() * 160
      return { hx, x: hx, E: 0, mode: "idle", t: Math.random() * 1.5, el: mk("circle", { class: "sm-dot sm-elec", r: 4.5 }, carG) }
    })
    let drops = []
    const markPre = chipGroup(root, "pre", (k, mark) => { vIn.value = k === "rev" ? -2 : k === "zero" ? 0 : 0.5; mark(k); refresh() })

    function refresh() {
      st.v = +vIn.value
      const v = st.v, rev = v < -0.02, fwd = v > 0.02, on = rev || fwd
      st.H = VBI - v
      const hw = 35 * Math.sqrt(st.H / VBI)
      st.a = J - hw; st.b = J + hw
      out.innerHTML = rev ? "reverse " + fx(-v, 2) + " V" : fwd ? "forward " + fx(v, 2) + " V" : "0 V"
      const pts = []
      for (let x = X0; x <= X1; x += 4) pts.push([x, FL - PPE * U(x)])
      put($("hill"), "d", "M" + pts.map((p) => p[0] + " " + p[1].toFixed(1)).join(" L"))
      const ty = FL - PPE * st.H
      put($("top"), "y1", ty.toFixed(1)); put($("top"), "y2", ty.toFixed(1))
      put($("hv"), "y1", ty.toFixed(1))
      put($("hl"), "y", (ty + (FL - ty) / 2 + 4).toFixed(1))
      put($("hl"), "html", fx(st.H, 2) + " eV")
      ;["pl", "pr", "sl", "sr"].forEach((k) => put($(k), "style.opacity", on ? 1 : 0))
      put($("sh"), "style.opacity", on ? 0 : 1)
      put($("pl"), "y1", rev ? 86 : 80); put($("pl"), "y2", rev ? 106 : 112)
      put($("pr"), "y1", rev ? 80 : 86); put($("pr"), "y2", rev ? 112 : 106)
      put($("sl"), "html", rev ? "&minus;" : "+"); put($("sr"), "html", rev ? "+" : "&minus;")
      put($("bl"), "html", rev ? "reverse: &minus; on p, + on n" : fwd ? "forward: + on p, &minus; on n" : "no battery")
      readout()
    }
    function readout() {
      const nu = ups.filter((t) => t > tNow - 5).length, nl = leaks.filter((t) => t > tNow - 5).length
      const read = "hill height e(V<sub>bi</sub> &minus; V<sub>D</sub>) = <b>" + fx(st.H, 2) + " eV</b> &nbsp;&middot;&nbsp; in the last 5 s: <b>" + nu + "</b> climbed over (n &rarr; p), <b>" + nl + "</b> rolled down (p &rarr; n)" +
        (calm ? "" : "<br><i>Thermal energies are exaggerated so you can see climbs happen.</i>")
      let title, text
      if (st.v < -0.02) { title = "Reverse: a taller hill"; text = "The battery adds V<sub>R</sub> to the step, so the hill is e(V<sub>bi</sub> + V<sub>R</sub>) tall. The chance that heat gives an n-side electron enough energy falls as e<sup>&minus;height/kT</sup>, so the climbers all but vanish. The downhill leak doesn&rsquo;t care how tall the hill is: a p-side electron that reaches the edge just rolls down. That small, constant leak is &minus;I<sub>S</sub>." }
      else if (st.v > 0.02) { title = "Forward: a lower hill"; text = "The battery takes V<sub>D</sub> off the step. Each 26 mV lower multiplies the climbers by e (about 2.7&times;), which is where e<sup>V/V<sub>t</sub></sup> in the diode equation comes from. The leak is unchanged, so climbing wins by far: I = I<sub>S</sub>(e<sup>V/V<sub>t</sub></sup> &minus; 1)." }
      else { title = "No battery: the two flows balance"; text = "A few energetic n-side electrons climb the V<sub>bi</sub> hill, and about as many p-side electrons roll down it. On average the two cancel, so no net current flows. That balance is why the diode equation has the &minus;1." }
      say(root, title, text, read)
    }
    animate(root, (dt) => {
      tNow += dt
      if (!calm) {
        els.forEach((o) => {
          if (o.mode === "idle") { o.t -= dt; if (o.t <= 0) { o.mode = "go"; o.E = -KT * Math.log(Math.random() + 1e-9); o.x = o.hx } }
          else if (o.mode === "go") { o.x -= 160 * dt; if (o.x < st.a) { o.mode = "over"; ups.push(tNow) } else if (U(o.x) >= o.E) o.mode = "ret" }
          else if (o.mode === "ret") { o.x += 160 * dt; if (o.x >= o.hx) { o.x = o.hx; o.mode = "idle"; o.E = 0; o.t = 0.4 + Math.random() } }
          else if (o.mode === "over") { o.x -= 160 * dt; if (o.x < X0 + 10) { o.mode = "idle"; o.hx = 380 + Math.random() * 160; o.x = o.hx; o.E = 0; o.t = 0.5 + Math.random() } }
          const e = o.mode === "idle" ? 0 : o.E
          put(o.el, "cx", o.x.toFixed(1)); put(o.el, "cy", yOf(Math.max(e, o.mode === "over" ? st.H : 0)).toFixed(1))
          put(o.el, "style.opacity", o.mode === "over" ? Math.max(0.15, (o.x - X0) / (st.a - X0)).toFixed(2) : 1)
        })
        leakT += dt
        if (leakT > 1 / 0.36) { leakT = 0; drops.push({ x: X0 + 20 + Math.random() * 60, counted: false, el: mk("circle", { class: "sm-dot sm-leak", r: 4.5 }, carG) }) }
        drops.forEach((d) => {
          d.x += 140 * dt
          if (!d.counted && d.x > st.b) { d.counted = true; leaks.push(tNow) }
          put(d.el, "cx", d.x.toFixed(1)); put(d.el, "cy", yOf(U(d.x)).toFixed(1))
          if (d.x > X1 - 10) { d.el.remove(); d.dead = true }
        })
        drops = drops.filter((d) => !d.dead)
      }
      while (ups.length && ups[0] < tNow - 6) ups.shift()
      while (leaks.length && leaks[0] < tNow - 6) leaks.shift()
      readout()
    })
    vIn.addEventListener("input", () => { markPre(""); refresh() })
    markPre("zero")
    refresh()
  }

  // ----- Doped silicon is still neutral: boron and phosphorus, step by step -----
  function buildDopant(root) {
    const XS = [100, 220, 340], YS = [80, 190, 300], CX = 220, CY = 190, FREE = [392, 132]
    let svg = '<svg class="oa-svg sm-svg" viewBox="0 0 640 380" role="img" aria-label="A silicon lattice with one dopant atom in the middle, shown step by step, with a running count of charge that always totals zero">' +
      '<g class="sm-bonds">'
    YS.forEach((y) => { svg += '<line class="sm-guide" x1="100" y1="' + y + '" x2="340" y2="' + y + '"/>' })
    XS.forEach((x) => { svg += '<line class="sm-guide" x1="' + x + '" y1="80" x2="' + x + '" y2="300"/>' })
    svg += '</g><g class="sm-atoms"></g><g class="sm-carriers"></g>' +
      '<text class="oa-label" data-val="tag" x="' + CX + '" y="' + (CY - 30) + '" text-anchor="middle"></text>' +
      '<rect class="sm-strip" x="420" y="40" width="210" height="270" rx="6"/>' +
      '<text class="oa-caption" x="525" y="64" text-anchor="middle">charge count (units of e)</text>' +
      '<g class="sm-count"></g>' +
      "</svg>"
    root.innerHTML = svg + chipRow([["B", "Boron (p-type)"], ["P", "Phosphorus (n-type)"]], "Dopant", "dop") + stepBar(3) + infoPanel + '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const atomG = root.querySelector(".sm-atoms"), carG = root.querySelector(".sm-carriers"), cntG = root.querySelector(".sm-count")
    let centre
    XS.forEach((x) => YS.forEach((y) => {
      mk("circle", { class: "sm-plate", cx: x, cy: y, r: 20, style: "opacity:.35" }, atomG)
      const t = mk("text", { class: "oa-small", x, y: y + 4, "text-anchor": "middle" }, atomG)
      t.textContent = "Si"
      if (x === CX && y === CY) centre = t
    }))
    // bond electrons: two per bond, offset across the bond
    const bonds = []
    YS.forEach((y) => [[100, 220], [220, 340]].forEach(([a, b]) => bonds.push({ x: (a + b) / 2, y, dx: 0, dy: 6 })))
    XS.forEach((x) => [[80, 190], [190, 300]].forEach(([a, b]) => bonds.push({ x, y: (a + b) / 2, dx: 6, dy: 0 })))
    const bondEls = []
    bonds.forEach((b) => [-1, 1].forEach((s) => bondEls.push({ b, s, el: mk("circle", { class: "sm-dot sm-elec", r: 4, cx: b.x + s * b.dx, cy: b.y + s * b.dy }, carG) })))
    // boron: the slot in the bond to the right of the centre; the donor is the top electron of the right column's upper bond
    const slotE = bondEls.find((e) => e.b.x === 280 && e.b.y === CY && e.s === 1)
    const donorE = bondEls.find((e) => e.b.x === 340 && e.b.y === 135 && e.s === -1)
    const slotRing = mk("circle", { class: "sm-dot", r: 4.5, cx: 280, cy: CY + 6, fill: "none", "stroke-dasharray": "2 2" }, carG)
    const hole = mk("circle", { class: "sm-dot sm-hole", r: 6, cx: donorE.b.x - 6, cy: 135 }, carG)
    const holeT = mk("text", { class: "sm-ion-sign is-on", x: donorE.b.x - 6, y: 139.5 }, carG); holeT.textContent = "+"
    const fifth = mk("circle", { class: "sm-dot sm-elec", r: 5 }, carG)

    const STEPS = {
      B: [["1. A boron atom in the lattice", "Boron has 3 valence electrons, one fewer than silicon, so one of its four bonds is short an electron (the dashed gap). The atom is still neutral: 5 protons, 5 electrons."],
        ["2. A neighbouring electron hops in", "A little heat is enough for an electron from a nearby Si&ndash;Si bond to jump into the gap. Boron&rsquo;s four bonds are now complete."],
        ["3. B&minus; and a hole: still neutral overall", "Boron now holds one extra electron, so it&rsquo;s a fixed B<sup>&minus;</sup> ion. The bond the electron left is missing one: that&rsquo;s the mobile hole, +1. &minus;1 + 1 = 0."]],
      P: [["1. A phosphorus atom in the lattice", "Phosphorus has 5 valence electrons. Four go into bonds; the fifth has no bond to join and is only loosely held, orbiting wide. The atom is neutral: 15 protons, 15 electrons."],
        ["2. The fifth electron breaks free", "Only about 0.045 eV frees it, and room-temperature heat supplies that easily. It drifts off into the crystal."],
        ["3. P+ and a free electron: still neutral overall", "Phosphorus now has one electron fewer than protons, so it&rsquo;s a fixed P<sup>+</sup> ion, with all four bonds still full. The freed electron (&minus;1) roams the crystal. +1 &minus; 1 = 0."]]
    }
    const COUNT = {
      B: [[["B nucleus", "+5"], ["B electrons", "&minus;5"], ["neighbour Si", "0"]], [["B nucleus", "+5"], ["B electrons", "&minus;5"], ["neighbour Si", "0"]],
        [["B nucleus", "+5"], ["B electrons", "&minus;6"], ["B<sup>&minus;</sup> ion (fixed)", "&minus;1"], ["hole (mobile)", "+1"]]],
      P: [[["P nucleus", "+15"], ["P electrons", "&minus;15"]], [["P nucleus", "+15"], ["P electrons", "&minus;15"]],
        [["P nucleus", "+15"], ["P electrons", "&minus;14"], ["P<sup>+</sup> ion (fixed)", "+1"], ["free electron", "&minus;1"]]]
    }
    const st = { d: "B", s: 0, u: 1, ang: 0, p0: [CX + 40, CY] }
    const markDop = chipGroup(root, "dop", (k, mark) => { st.d = k; mark(k); go(0) })
    const dots = Array.from(root.querySelectorAll(".sm-stepdots i"))
    const drawCount = () => {
      const rows = COUNT[st.d][st.s]
      let h = ""
      rows.forEach(([a, b], k) => {
        h += '<text class="oa-small" x="434" y="' + (96 + k * 30) + '">' + a + "</text>" + '<text class="oa-val" x="616" y="' + (96 + k * 30) + '" text-anchor="end">' + b + "</text>"
      })
      h += '<line class="sm-axis" x1="434" x2="616" y1="' + (84 + rows.length * 30) + '" y2="' + (84 + rows.length * 30) + '"/>' +
        '<text class="oa-label" x="434" y="' + (108 + rows.length * 30) + '">total</text><text class="oa-val" x="616" y="' + (108 + rows.length * 30) + '" text-anchor="end">0</text>'
      cntG.innerHTML = h
    }
    const orbitPt = () => [CX + 42 * Math.cos(st.ang), CY + 30 * Math.sin(st.ang)]
    const render = () => {
      const B = st.d === "B", s = st.s, e = easeIO(st.u)
      put(centre, "text", B ? "B" : "P")
      put($("tag"), "html", s === 2 ? (B ? "B&minus;" : "P+") : "")
      // boron pieces
      // the slot's own dot stays hidden for boron; the donor electron travels into it instead
      put(slotE.el, "style.opacity", B ? 0 : 1)
      put(slotRing, "style.opacity", B && s < 2 && !(s === 1 && st.u >= 1) ? 1 : 0)
      const dx0 = donorE.b.x - 6, dy0 = 135, dx1 = 280, dy1 = CY + 6
      const k = B ? (s === 0 ? 0 : s === 1 ? e : 1) : 0
      put(donorE.el, "cx", (dx0 + (dx1 - dx0) * k).toFixed(1)); put(donorE.el, "cy", (dy0 + (dy1 - dy0) * k).toFixed(1))
      const hv = B && s === 2 ? Math.min(1, st.u * 2) : 0
      put(hole, "style.opacity", hv.toFixed(2)); put(holeT, "style.opacity", hv.toFixed(2))
      // phosphorus fifth electron
      put(fifth, "style.opacity", B ? 0 : 1)
      if (!B) {
        let p
        if (s === 0) p = orbitPt()
        else if (s === 1) {
          const c = [(st.p0[0] + FREE[0]) / 2 + 20, Math.max(st.p0[1], FREE[1]) + 60]
          const t = e, a = 1 - t
          p = [a * a * st.p0[0] + 2 * a * t * c[0] + t * t * FREE[0], a * a * st.p0[1] + 2 * a * t * c[1] + t * t * FREE[1]]
        } else p = [FREE[0] + 3 * Math.sin(st.ang * 0.7), FREE[1] + 3 * Math.cos(st.ang)]
        put(fifth, "cx", p[0].toFixed(1)); put(fifth, "cy", p[1].toFixed(1))
      }
    }
    function go(s) {
      const prev = st.s
      st.s = clamp(s, 0, 2)
      if (st.d === "P" && st.s === 1) st.p0 = prev === 0 ? orbitPt() : [CX + 42, CY]
      st.u = calm ? 1 : 0
      dots.forEach((d, k) => d.classList.toggle("is-on", k === st.s))
      const [t, x] = STEPS[st.d][st.s]
      say(root, t, x, "Step " + (st.s + 1) + " of 3")
      drawCount(); render()
    }
    root.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => {
      const a = b.dataset.act
      go(a === "back" ? st.s - 1 : a === "next" ? st.s + 1 : st.s)
    }))
    markDop("B")
    go(0)
    animate(root, (dt) => {
      if (calm) return
      st.ang += dt * 2.2
      if (st.u < 1) st.u = Math.min(1, st.u + dt / 2.5)
      render()
    })
  }

  // ----- Junction capacitance in six steps (Ch 8) -----
  function buildCapSteps(root) {
    const id = "sm" + ++uid, J = 320
    const STEPS = [
      ["1. An ordinary capacitor", "Two plates a gap d apart. Put +Q on one and &minus;Q on the other and a field points across the gap, giving a voltage V. Capacitance is how much charge you store per volt."],
      ["2. A narrower gap stores more", "Halve the gap and the same voltage pulls twice the charge onto the plates. So C goes up as the plates get closer: C = &epsilon;A/d."],
      ["3. A junction is a capacitor", "The depletion region holds a slab of bare &minus; ions on the p side and a slab of bare + ions on the n side. Those two slabs are the plates, and the depletion width w is the gap."],
      ["4. Raising the voltage adds charge at the edges", "Going from 1 V to 2 V of reverse bias uncovers a few more ions at each outer edge (yellow). That new charge &Delta;Q for the step &Delta;V is what the junction capacitance measures."],
      ["5. Wider depletion, thinner slivers", "At 8 V the depletion region is already much wider. Another 1 V step adds only a thin sliver at each edge: less &Delta;Q for the same &Delta;V, so a smaller C. Like a capacitor with its plates further apart."],
      ["6. The formula", "Per unit area the junction acts like a parallel-plate capacitor with gap w. Since w grows as the square root of the total barrier, C&prime; falls as one over that square root."]]
    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 300" role="img" aria-label="Junction capacitance in six steps: an ordinary capacitor, a narrower gap storing more charge, the depletion region as two charged slabs, new charge at the edges when the voltage rises, thinner slivers at higher reverse bias, and the formula C prime equals epsilon over w">' +
      arrowDefs(id, ["e", "g"]) + '<g class="sm-scene"></g></svg>' +
      stepBar(STEPS.length) + infoPanel + '<p class="oa-readout"></p>'
    const scene = root.querySelector(".sm-scene")
    const T = (x, y, s, cls, anchor) => '<text class="' + (cls || "oa-label") + '" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "middle") + '">' + s + "</text>"
    const R = (cls, x, y, w, h, extra) => '<rect class="' + cls + '" x="' + x.toFixed(1) + '" y="' + y + '" width="' + Math.max(0, w).toFixed(1) + '" height="' + h + '"' + (extra || "") + "/>"
    const arrow = (x1, y1, x2, y2, k, op) => '<line class="sm-force sm-force-' + k + '" x1="' + x1.toFixed(1) + '" y1="' + y1 + '" x2="' + x2.toFixed(1) + '" y2="' + y2 + '" marker-end="url(#' + id + k + ')" style="opacity:' + op + '"/>'
    const ion = (x, y, side) =>
      '<rect class="sm-ion ' + (side < 0 ? "sm-ion-p" : "sm-ion-n") + ' is-on" x="' + (x - 6).toFixed(1) + '" y="' + (y - 6) + '" width="12" height="12" rx="2"/>' +
      '<text class="sm-ion-sign is-on" x="' + x.toFixed(1) + '" y="' + (y + 4.5) + '">' + (side < 0 ? "&minus;" : "+") + "</text>"
    const plates = (xl, xr, y0, y1, n, op) => {
      let h = R("sm-plate", xl - 4, y0, 8, y1 - y0) + R("sm-plate", xr - 4, y0, 8, y1 - y0)
      for (let k = 0; k < n; k++) {
        const y = y0 + ((k + 0.5) * (y1 - y0)) / n + 5
        h += '<text class="oa-sign" x="' + (xl - 14) + '" y="' + y.toFixed(1) + '" text-anchor="middle" style="opacity:' + op + '">+</text>'
        h += '<text class="oa-sign" x="' + (xr + 14) + '" y="' + y.toFixed(1) + '" text-anchor="middle" style="opacity:' + op + '">&minus;</text>'
      }
      return h
    }
    const gapLab = (xl, xr, y, s) => '<line class="sm-guide" x1="' + xl + '" y1="' + y + '" x2="' + xr + '" y2="' + y + '"/>' + T((xl + xr) / 2, y + 18, s, "oa-small")
    const wArrow = (hw, y, lab) => hw < 4 ? "" :
      arrow(J, y, J - hw, y, "g", 1) + arrow(J, y, J + hw, y, "g", 1) + T(J, y - 6, lab || "w", "oa-label")
    // a junction bar; hw = depletion half-width, sl = sliver thickness, ions drawn when big enough
    const bar = (x0, x1, y0, h, hw, sl, ions) => {
      let s = R("sm-zn sm-zn-p", x0, y0, J - x0, h) + R("sm-zn sm-zn-n", J, y0, x1 - J, h) + R("sm-strip", J - hw, y0, 2 * hw, h)
      if (ions) {
        const rows = [y0 + h * 0.25, y0 + h * 0.5, y0 + h * 0.75]
        for (let dx = 12; dx < hw; dx += 24) rows.forEach((y) => { s += ion(J - dx, y, -1) + ion(J + dx, y, 1) })
      }
      if (sl > 0.3) s += R("sm-sliver", J - hw - sl, y0, sl, h) + R("sm-sliver", J + hw, y0, sl, h)
      return s
    }
    const scenes = [
      (e) => plates(260, 380, 50, 200, 5, e) +
        [90, 125, 160].map((y) => arrow(278, y, 278 + 84 * e, y, "e", e)).join("") +
        gapLab(260, 380, 222, "gap d") + T(J, 280, "C = Q / V"),
      (e) => plates(150, 270, 50, 200, 4, e) + plates(440, 500, 50, 200, Math.max(1, Math.round(8 * e)), e) +
        gapLab(150, 270, 222, "gap d &rarr; Q") + gapLab(440, 500, 222, "gap d/2 &rarr; 2Q") + T(J, 280, "C = &epsilon;A / d"),
      (e) => bar(80, 560, 50, 130, 74 * e, 0, true) + wArrow(74 * e, 205) +
        '<g style="opacity:' + e + '">' + T(170, 240, "&minus; slab = one plate", "oa-small") + T(470, 240, "+ slab = other plate", "oa-small") + "</g>",
      (e) => bar(80, 560, 50, 130, 74, 16 * e, true) + wArrow(74, 205) +
        T(J, 248, "1 V &rarr; 2 V: the yellow slivers are the new charge &Delta;Q", "oa-small") + T(J, 280, "C = &Delta;Q / &Delta;V"),
      (e) => bar(110, 560, 20, 80, 50, 16 * e, false) + T(96, 64, "1 &rarr; 2 V", "oa-small", "end") +
        bar(110, 560, 140, 80, 112, 8 * e, false) + T(96, 184, "8 &rarr; 9 V", "oa-small", "end") +
        T(J, 112, "narrow w, thick sliver: large C", "oa-small") + T(J, 240, "w about 2.25&times; wider, sliver half as thick", "oa-small") +
        T(J, 280, "same &Delta;V, thinner sliver: smaller C"),
      (e) => bar(80, 560, 40, 120, 74, 0, true) + wArrow(74 * Math.max(0.05, e), 188) +
        '<g style="opacity:' + e + '">' + T(J, 236, "C&prime; = &epsilon;<tspan class='oa-sub' dy='4'>s</tspan><tspan dy='-4'> / w</tspan>") +
        T(J, 274, "w &prop; &radic;(V<tspan class='oa-sub' dy='4'>bi</tspan><tspan dy='-4'> + V</tspan><tspan class='oa-sub' dy='4'>R</tspan><tspan dy='-4'>)&nbsp;&nbsp;so&nbsp;&nbsp;C&prime; &prop; 1/&radic;(V</tspan><tspan class='oa-sub' dy='4'>bi</tspan><tspan dy='-4'> + V</tspan><tspan class='oa-sub' dy='4'>R</tspan><tspan dy='-4'>)</tspan>", "oa-small") + "</g>"]
    const st = { s: 0, u: 1 }
    const render = () => { scene.innerHTML = scenes[st.s](easeIO(st.u).toFixed(3) * 1) }
    const dots = Array.from(root.querySelectorAll(".sm-stepdots i"))
    const go = (s) => {
      st.s = clamp(s, 0, STEPS.length - 1); st.u = calm ? 1 : 0
      dots.forEach((d, k) => d.classList.toggle("is-on", k === st.s))
      say(root, STEPS[st.s][0], STEPS[st.s][1], "Step " + (st.s + 1) + " of " + STEPS.length)
      render()
    }
    root.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => {
      const a = b.dataset.act
      go(a === "back" ? st.s - 1 : a === "next" ? st.s + 1 : st.s)
    }))
    go(0)
    animate(root, (dt) => { if (st.u < 1) { st.u = Math.min(1, st.u + dt / 1.8); render() } })
  }

  // =====================================================================================
  // Chapter 9: an NMOS, its channel and its I_D-V_DS curve
  // =====================================================================================

  function buildMosfet(root) {
    const KN = 0.52, VT = 0.6 // mA/V^2 and V, from Example 9.8
    const SY = 150, GX0 = 100, GX1 = 250
    const PX0 = 395, PX1 = 615, PY0 = 50, PY1 = 268
    const X = lin(0, 5, PX0, PX1), Y = lin(0, 3.2, PY1, PY0)
    const ID = (vgs, vds) => {
      const ov = vgs - VT
      if (ov <= 0 || vds <= 0) return 0
      return vds < ov ? KN * (2 * ov * vds - vds * vds) : KN * ov * ov
    }
    const curve = (vgs) => { const a = []; for (let v = 0; v <= 5.0001; v += 0.05) a.push([X(v), Y(ID(vgs, v))]); return ptsOf(a) }
    const bound = []
    for (let v = 0; v <= 2.48; v += 0.04) bound.push([X(v), Y(KN * v * v)])
    const XC = (u) => GX0 + u * (GX1 - GX0)

    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 320" role="img" aria-label="An NMOS cross-section showing the channel, next to its drain current against drain voltage">' +
      '<text class="oa-caption" x="175" y="22" text-anchor="middle">the transistor</text>' +
      '<rect class="sm-strip" x="20" y="' + SY + '" width="310" height="140"/>' +
      '<text class="oa-caption" x="175" y="282" text-anchor="middle">p substrate (body), grounded</text>' +
      '<g class="sm-depl"><rect data-val="hs" rx="8"/><rect data-val="hd" rx="8"/><path data-val="dg"/></g>' +
      '<rect class="sm-nplus" x="20" y="' + SY + '" width="88" height="46" rx="6"/>' +
      '<rect class="sm-nplus" x="242" y="' + SY + '" width="88" height="46" rx="6"/>' +
      '<text class="oa-label" x="56" y="' + (SY + 29) + '" text-anchor="middle">n&#8314;</text>' +
      '<text class="oa-label" x="294" y="' + (SY + 29) + '" text-anchor="middle">n&#8314;</text>' +
      '<polygon class="sm-chan" data-val="chan" points=""/>' +
      '<g class="sm-carriers"></g>' +
      '<rect class="sm-oxide" x="' + GX0 + '" y="' + (SY - 9) + '" width="' + (GX1 - GX0) + '" height="9"/>' +
      '<rect class="sm-metal" x="' + GX0 + '" y="' + (SY - 31) + '" width="' + (GX1 - GX0) + '" height="22"/>' +
      '<text class="oa-small" x="' + (GX1 + 6) + '" y="' + (SY - 2) + '">oxide</text>' +
      '<line class="sm-wire" x1="56" y1="' + SY + '" x2="56" y2="76"/>' +
      '<line class="sm-wire" x1="175" y1="' + (SY - 31) + '" x2="175" y2="76"/>' +
      '<line class="sm-wire" x1="294" y1="' + SY + '" x2="294" y2="76"/>' +
      ["56", "175", "294"].map((x) => '<circle class="sm-probe" cx="' + x + '" cy="76" r="3.5"/>').join("") +
      '<text class="oa-label" x="56" y="66" text-anchor="middle">S</text>' +
      '<text class="oa-label" x="175" y="66" text-anchor="middle">G</text>' +
      '<text class="oa-label" x="294" y="66" text-anchor="middle">D</text>' +
      '<text class="oa-val" x="56" y="48" text-anchor="middle">0 V</text>' +
      '<text class="oa-val" data-val="vg" x="175" y="48" text-anchor="middle"></text>' +
      '<text class="oa-val" data-val="vd" x="294" y="48" text-anchor="middle"></text>' +
      '<text class="oa-small sm-accent" data-val="pinch" x="0" y="' + (SY + 70) + '" text-anchor="middle"></text>' +
      // the I_D-V_DS plot
      axesSvg(X, Y, PX0, PX1, PY0, PY1, ticks(0, 5, 1), ticks(0, 3, 1), sub("V", "DS") + " (V)") +
      '<text class="oa-small" x="' + PX0 + '" y="' + (PY0 - 12) + '">' + sub("I", "D") + " (mA)</text>" +
      [1, 1.5, 2, 2.5, 3].map((g) => '<polyline class="sm-faint" points="' + curve(g) + '"/>').join("") +
      '<polyline class="sm-guide sm-guide-strong" points="' + ptsOf(bound) + '"/>' +
      '<text class="oa-small sm-accent" x="' + (X(2.45) + 6) + '" y="' + (PY0 + 6) + '">' + sub("V", "DS") + " = " + sub("V", "GS") + " &minus; " + sub("V", "T") + "</text>" +
      '<text class="oa-small" x="' + X(0.25) + '" y="' + (PY0 + 30) + '">non-sat.</text>' +
      '<text class="oa-small" x="' + X(3.6) + '" y="' + (PY0 + 30) + '">saturation</text>' +
      '<polyline class="sm-curve" data-val="cur" points=""/>' +
      '<circle class="sm-mark sm-mark-hollow" data-val="satpt" r="4"/>' +
      '<circle class="sm-mark" data-val="op" r="6"/>' +
      "</svg>" +
      chipRow([["lin", "Example 9.8: V<sub>DS</sub> = 0.1 V"], ["sat", "Example 9.8: saturation"], ["off", "Below threshold"]], "Presets", "pre") +
      infoPanel +
      '<div class="oa-controls">' +
      slider("vgs", "V<sub>GS</sub>", 0, 3, 0.05, 2) +
      slider("vds", "V<sub>DS</sub>", 0, 5, 0.05, 1) +
      "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const gIn = root.querySelector('input[data-k="vgs"]'), dIn = root.querySelector('input[data-k="vds"]')
    const outs = root.querySelectorAll("output")
    const carG = root.querySelector(".sm-carriers")
    const N = 40
    const dots = []
    for (let k = 0; k < N; k++) dots.push({ el: mk("circle", { class: "sm-dot sm-elec", r: 2.6 }, carG), u: k / N, r: Math.random() })

    // The channel: q(u) is the charge (in volts of V_GS - V_T - V(x)) a fraction u of the way to the drain.
    // Past pinch-off the channel ends at lp < 1 and a short depleted gap carries the electrons to the drain.
    const shape = () => {
      const vgs = +gIn.value, vds = +dIn.value
      const ov = vgs - VT
      const ve = Math.min(vds, Math.max(ov, 0))
      const lp = ov > 0 && vds > ov ? 1 - Math.min(0.16, 0.06 * (vds - ov)) : 1
      const q = (u) => (ov <= 0 || u >= lp ? 0 : Math.sqrt(Math.max(0, ov * ov - (u / lp) * (2 * ov * ve - ve * ve))))
      return { vgs, vds, ov, lp, q }
    }
    const T = 6 // pixels of channel per volt

    const draw = () => {
      const { vgs, vds, ov, lp, q } = shape()
      const top = [], bot = []
      for (let i = 0; i <= 48; i++) { const u = i / 48; top.push([XC(u), SY]); bot.push([XC(u), SY + q(u) * T]) }
      put($("chan"), "points", ov > 0 ? ptsOf(top.concat(bot.reverse())) : "")
      // depletion: under the gate it deepens until threshold, then stops; around the drain it widens with V_DS
      const dg = vgs <= 0 ? 0 : 36 * Math.sqrt(Math.min(vgs, VT) / VT)
      const hd = 7 * Math.sqrt(1 + vds / 0.7)
      const gap = (1 - lp) * (GX1 - GX0)
      put($("hs"), "x", 20); put($("hs"), "y", SY); put($("hs"), "width", 95); put($("hs"), "height", 53)
      put($("hd"), "x", (242 - hd - gap).toFixed(1)); put($("hd"), "y", SY); put($("hd"), "width", (88 + hd + gap).toFixed(1)); put($("hd"), "height", (46 + hd).toFixed(1))
      put($("dg"), "d", dg > 0 ? "M" + GX0 + " " + SY + " H" + GX1 + " V" + (SY + dg).toFixed(1) + " H" + GX0 + " Z" : "")
      put($("pinch"), "x", XC(lp).toFixed(1))
      put($("pinch"), "text", ov > 0 && vds >= ov ? "pinch-off" : "")
    }

    const refresh = () => {
      const vgs = +gIn.value, vds = +dIn.value
      outs[0].textContent = vgs.toFixed(2) + " V"; outs[1].textContent = vds.toFixed(2) + " V"
      put($("vg"), "html", sub("V", "GS") + " = " + vgs.toFixed(2) + " V")
      put($("vd"), "html", sub("V", "DS") + " = " + vds.toFixed(2) + " V")
      const ov = vgs - VT, id = ID(vgs, vds)
      put($("cur"), "points", curve(vgs))
      put($("op"), "cx", X(vds).toFixed(1)); put($("op"), "cy", Y(id).toFixed(1))
      put($("satpt"), "style.opacity", ov > 0 ? 1 : 0)
      if (ov > 0) { put($("satpt"), "cx", X(ov).toFixed(1)); put($("satpt"), "cy", Y(KN * ov * ov).toFixed(1)) }
      draw()

      const base = "K<sub>n</sub> = 0.52 mA/V<sup>2</sup>, V<sub>T</sub> = 0.6 V (Example 9.8). "
      let read, title, text
      if (ov <= 0) {
        read = base + "V<sub>GS</sub> = " + vgs.toFixed(2) + " V &le; V<sub>T</sub>: " + flag("off") + " I<sub>D</sub> = 0."
        title = "Off: no channel"
        text = "V<sub>GS</sub> is below the threshold voltage, so the surface under the gate is at most depleted (the shaded band of exposed acceptor ions), not inverted. Source to drain is n&#8314;, p, n&#8314;: two back-to-back junctions, and the drain one is reverse biased. Only its tiny leakage flows."
      } else if (vds < ov) {
        read = base + "V<sub>DS</sub>(sat) = V<sub>GS</sub> &minus; V<sub>T</sub> = " + ov.toFixed(2) + " V &gt; V<sub>DS</sub>, so " + flag("non-saturation") + " I<sub>D</sub> = K<sub>n</sub>[2(" + ov.toFixed(2) + ")(" + vds.toFixed(2) + ") &minus; (" + vds.toFixed(2) + ")<sup>2</sup>] = <b>" + id.toFixed(3) + " mA</b>"
        if (vds < 0.2 * ov) {
          title = "Non-saturation: the channel is a resistor"
          text = "The gate has pulled a layer of electrons (the channel) up against the oxide, joining source to drain. With a small V<sub>DS</sub> the channel is about as thick at the drain as at the source, so it acts like a resistor: I<sub>D</sub> &prop; V<sub>DS</sub>. More V<sub>GS</sub> means more channel electrons and a steeper line."
        } else {
          title = "Non-saturation: the channel tapers"
          text = "The channel&rsquo;s potential rises from 0 at the source to V<sub>DS</sub> at the drain, so near the drain the oxide only sees V<sub>GD</sub> = " + (vgs - vds).toFixed(2) + " V instead of " + vgs.toFixed(2) + " V. Less oxide voltage, less channel charge: the channel thins toward the drain and the curve bends over."
        }
      } else {
        read = base + "V<sub>DS</sub> &ge; V<sub>DS</sub>(sat) = " + ov.toFixed(2) + " V, so " + flag("saturation") + " I<sub>D</sub> = K<sub>n</sub>(" + ov.toFixed(2) + ")<sup>2</sup> = <b>" + id.toFixed(3) + " mA</b>"
        title = "Saturation: pinched off at the drain"
        text = "At the drain end V<sub>GD</sub> has dropped to V<sub>T</sub> or below, so the channel charge there is zero: the channel is pinched off. Electrons still reach the pinch-off point, and the strong field in the depleted gap sweeps them into the drain (they speed up there). The channel still has " + ov.toFixed(2) + " V across it, so the current stays at K<sub>n</sub>(V<sub>GS</sub> &minus; V<sub>T</sub>)<sup>2</sup>; extra V<sub>DS</sub> just drops across the gap."
      }
      say(root, title, text, read)
    }

    const markPre = chipGroup(root, "pre", (k, mark) => {
      if (k === "lin") { gIn.value = 2; dIn.value = 0.1 }
      if (k === "sat") { gIn.value = 2; dIn.value = 2.5 }
      if (k === "off") { gIn.value = 0.4; dIn.value = 2 }
      mark(k); refresh()
    })
    ;[gIn, dIn].forEach((s) => s.addEventListener("input", () => { markPre(""); refresh() }))
    refresh()

    animate(root, (dt) => {
      const { vgs, vds, ov, lp, q } = shape()
      const id = ID(vgs, vds)
      const show = ov > 0 ? Math.max(8, Math.round(N * Math.min(1, ov / 2.4))) : 0
      dots.forEach((d, k) => {
        if (k >= show) { put(d.el, "opacity", 0); return }
        // continuity: the same current through a thinner channel means faster electrons
        if (!calm && id > 0) {
          const du = d.u < lp ? Math.min(1.2, (0.35 * id) / Math.max(0.08, q(d.u))) : 1.2
          d.u += du * dt
          if (d.u >= 1) { d.u -= 1; d.r = Math.random() }
        }
        let y
        if (d.u < lp) y = SY + 1.5 + d.r * Math.max(0, q(d.u) * T - 3)
        else y = SY + 2 + ((d.u - lp) / Math.max(1e-3, 1 - lp)) * 9
        put(d.el, "cx", XC(Math.min(d.u, 1)).toFixed(1)); put(d.el, "cy", y.toFixed(1)); put(d.el, "opacity", 1)
      })
    })
  }

  // =====================================================================================
  // Chapter 10: the CMOS inverter
  // =====================================================================================

  function buildCMOS(root) {
    const id = "sm" + ++uid
    const VDD = 5, VTN = 1, VTP = 1 // |V_TP|; matched K_n = K_p = K
    const f = (ov, v) => (ov <= 0 ? 0 : v < ov ? 2 * ov * v - v * v : ov * ov) // current / K
    const In = (vi, vo) => f(vi - VTN, vo)
    const Ip = (vi, vo) => f(VDD - vi - VTP, VDD - vo)
    const solve = (vi) => {
      if (Math.abs(vi - VDD / 2) < 0.004) return VDD / 2
      let a = 0, b = VDD
      for (let k = 0; k < 60; k++) { const m = (a + b) / 2; if (In(vi, m) - Ip(vi, m) < 0) a = m; else b = m }
      return (a + b) / 2
    }
    const region = (ov, v) => (ov <= 0 ? "off" : v < ov ? "non-saturation" : "saturation")
    const AX0 = 330, AX1 = 615, AY0 = 44, AY1 = 150
    const BX0 = 330, BX1 = 615, BY0 = 222, BY1 = 300
    const XA = lin(0, 5, AX0, AX1), YA = lin(0, 5, AY1, AY0)
    const XB = lin(0, 5, BX0, BX1)
    const vtc = []
    for (let k = 0; k <= 500; k++) { const vi = (5 * k) / 500; vtc.push([XA(vi), YA(solve(vi))]) }

    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 340" role="img" aria-label="A CMOS inverter, its transfer curve, and the two transistor currents against the output voltage">' +
      arrowDefs(id, ["g"]) +
      '<text class="oa-caption" x="130" y="22" text-anchor="middle">the inverter</text>' +
      '<line class="sm-wire sm-wire-bold" x1="80" y1="44" x2="200" y2="44"/><text class="oa-small" x="140" y="36" text-anchor="middle">' + sub("V", "DD") + " = 5 V</text>" +
      '<line class="sm-wire" x1="140" y1="44" x2="140" y2="74"/>' +
      '<rect class="sm-dev" data-val="pbox" x="84" y="74" width="112" height="58" rx="8"/>' +
      '<text class="oa-label" x="140" y="98" text-anchor="middle">PMOS</text>' +
      '<text class="oa-small" data-val="preg" x="140" y="118" text-anchor="middle"></text>' +
      '<line class="sm-wire" x1="140" y1="132" x2="140" y2="182"/>' +
      '<circle class="sm-probe" cx="140" cy="157" r="3.5"/>' +
      '<line class="sm-wire" x1="140" y1="157" x2="236" y2="157"/><circle class="sm-probe" cx="236" cy="157" r="3.5"/>' +
      '<text class="oa-label" x="244" y="153">' + sub("V", "O") + "</text>" +
      '<text class="oa-val" data-val="volab" x="244" y="172"></text>' +
      '<rect class="sm-dev" data-val="nbox" x="84" y="182" width="112" height="58" rx="8"/>' +
      '<text class="oa-label" x="140" y="206" text-anchor="middle">NMOS</text>' +
      '<text class="oa-small" data-val="nreg" x="140" y="226" text-anchor="middle"></text>' +
      '<line class="sm-wire" x1="140" y1="240" x2="140" y2="272"/>' +
      '<line class="sm-wire sm-wire-bold" x1="116" y1="272" x2="164" y2="272"/><line class="sm-wire" x1="124" y1="279" x2="156" y2="279"/><line class="sm-wire" x1="132" y1="286" x2="148" y2="286"/>' +
      // gates tied to the input
      '<polyline class="sm-wire" points="84,103 60,103 60,211 84,211"/>' +
      '<line class="sm-wire" x1="30" y1="157" x2="60" y2="157"/><circle class="sm-probe" cx="30" cy="157" r="3.5"/>' +
      '<text class="oa-label" x="22" y="146">' + sub("V", "I") + "</text>" +
      '<text class="oa-val" data-val="vilab" x="14" y="176"></text>' +
      '<line class="sm-force sm-force-g" data-val="iarr" x1="212" y1="88" x2="212" y2="226" marker-end="url(#' + id + 'g)"/>' +
      '<text class="oa-small" data-val="ilab" x="218" y="214"></text>' +
      // transfer characteristic
      '<rect class="sm-band" x="' + XA(1) + '" y="' + AY0 + '" width="' + (XA(4) - XA(1)) + '" height="' + (AY1 - AY0) + '"/>' +
      axesSvg(XA, YA, AX0, AX1, AY0, AY1, ticks(0, 5, 1), [[0, "0"], [2.5, "2.5"], [5, "5"]], sub("V", "I") + " (V)") +
      '<text class="oa-small" x="' + AX0 + '" y="' + (AY0 - 12) + '">' + sub("V", "O") + " (V): transfer characteristic</text>" +
      '<text class="oa-small" x="' + XA(1.75) + '" y="' + YA(2) + '" text-anchor="middle">both on</text>' +
      '<polyline class="sm-curve" points="' + ptsOf(vtc) + '"/>' +
      '<circle class="sm-mark" data-val="aop" r="6"/>' +
      // the two currents against V_O at this V_I
      axesSvg(XB, null, BX0, BX1, BY0, BY1, ticks(0, 5, 1), [], sub("V", "O") + " (V)") +
      '<text class="oa-small" x="' + BX0 + '" y="' + (BY0 - 12) + '">current, NMOS and PMOS, at this ' + sub("V", "I") + "</text>" +
      '<polyline class="sm-prof sm-prof-n" data-val="ncur" points=""/>' +
      '<polyline class="sm-prof sm-prof-p" data-val="pcur" points=""/>' +
      '<text class="oa-small sm-ncol" data-val="nl" x="0" y="0">NMOS</text>' +
      '<text class="oa-small sm-pcol" data-val="pl" x="0" y="0">PMOS</text>' +
      '<circle class="sm-mark" data-val="bop" r="5"/>' +
      "</svg>" +
      chipRow([["0.5", "V<sub>I</sub> = 0.5"], ["1.5", "1.5"], ["2.5", "2.5"], ["3.5", "3.5"], ["4.5", "4.5 V"]], "Examples 10.1 and 10.2", "pre") +
      infoPanel +
      '<div class="oa-controls">' + slider("vi", "V<sub>I</sub>", 0, 5, 0.01, 1.5) + "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const vIn = root.querySelector('input[data-k="vi"]')
    const out = root.querySelector("output")

    const refresh = () => {
      const vi = +vIn.value, vo = solve(vi)
      const ovn = vi - VTN, ovp = VDD - vi - VTP
      const i = In(vi, vo)
      out.textContent = vi.toFixed(2) + " V"
      const rn = region(ovn, vo), rp = region(ovp, VDD - vo)
      put($("vilab"), "text", vi.toFixed(2) + " V"); put($("volab"), "text", vo.toFixed(2) + " V")
      put($("nreg"), "text", rn); put($("preg"), "text", rp)
      put($("nbox"), "class", "sm-dev" + (rn === "off" ? "" : " is-on"))
      put($("pbox"), "class", "sm-dev" + (rp === "off" ? "" : " is-on"))
      put($("iarr"), "style.opacity", i > 0.01 ? 1 : 0)
      put($("iarr"), "style.strokeWidth", (1.5 + Math.min(4, i)).toFixed(1))
      put($("ilab"), "html", i > 0.01 ? "I = " + i.toFixed(2) + "K" : "")
      put($("aop"), "cx", XA(vi).toFixed(1)); put($("aop"), "cy", YA(vo).toFixed(1))
      // currents: scale the plot to the larger of the two curves
      const top = Math.max(0.25, f(ovn, VDD), f(ovp, VDD)) * 1.1
      const YB = lin(0, top, BY1, BY0)
      const np = [], pp = []
      for (let k = 0; k <= 100; k++) { const v = (5 * k) / 100; np.push([XB(v), YB(In(vi, v))]); pp.push([XB(v), YB(Ip(vi, v))]) }
      put($("ncur"), "points", ptsOf(np)); put($("pcur"), "points", ptsOf(pp))
      put($("nl"), "x", XB(3.2).toFixed(1)); put($("nl"), "y", (YB(In(vi, 3.2)) - 6).toFixed(1))
      put($("pl"), "x", XB(0.15).toFixed(1)); put($("pl"), "y", (YB(Ip(vi, 0.15)) - 6).toFixed(1))
      put($("bop"), "cx", XB(vo).toFixed(1)); put($("bop"), "cy", YB(i).toFixed(1))
      put($("bop"), "style.opacity", 1)

      const read = "NMOS: V<sub>GS</sub> = " + vi.toFixed(2) + " V, overdrive " + fx(ovn, 2) + " V, V<sub>DS</sub> = " + vo.toFixed(2) + " V &rarr; <b>" + rn + "</b> &nbsp;&middot;&nbsp; " +
        "PMOS: V<sub>SG</sub> = " + (VDD - vi).toFixed(2) + " V, overdrive " + fx(ovp, 2) + " V, V<sub>SD</sub> = " + (VDD - vo).toFixed(2) + " V &rarr; <b>" + rp + "</b><br>" +
        "V<sub>O</sub> = <b>" + vo.toFixed(2) + " V</b>, I<sub>Dn</sub> = I<sub>Dp</sub> = " + i.toFixed(3) + " K (K in A/V<sup>2</sup>; V<sub>DD</sub> = 5 V, V<sub>TN</sub> = 1 V, V<sub>TP</sub> = &minus;1 V, K<sub>n</sub> = K<sub>p</sub>)"
      let title, text
      if (rn === "off") { title = "Input low: NMOS off, output high"; text = "V<sub>I</sub> &lt; V<sub>TN</sub>, so the NMOS is off and blocks the path to ground. The PMOS is on but carries no current (the curves only meet at zero current), so it drops no voltage: V<sub>O</sub> = V<sub>DD</sub>. No current flows from V<sub>DD</sub> to ground." }
      else if (rp === "off") { title = "Input high: PMOS off, output low"; text = "V<sub>I</sub> &gt; V<sub>DD</sub> &minus; |V<sub>TP</sub>|, so the PMOS is off. The NMOS is on with no current through it, so V<sub>O</sub> = 0. Again no current flows from V<sub>DD</sub> to ground: that&rsquo;s why CMOS uses almost no power holding a value." }
      else if (Math.abs(vi - 2.5) < 0.004) { title = "The switching point: both saturated"; text = "Both transistors have 1.5 V of overdrive and the same K, so both are saturated with the same current for any V<sub>O</sub> from 1.5 to 3.5 V: the two flat lines in the lower plot lie on top of each other. That&rsquo;s why the ideal transfer curve drops vertically here." }
      else { title = "Both on: the output is where the currents match"; text = "The transistors are in series, so they carry the same current. The lower plot shows each one&rsquo;s current against V<sub>O</sub> at this input; the output sits where the curves cross. The more strongly-on transistor (" + (ovn > ovp ? "NMOS" : "PMOS") + ") has the smaller voltage across it and is in non-saturation; the weaker one takes most of V<sub>DD</sub> and saturates." }
      say(root, title, text, read)
    }

    const markPre = chipGroup(root, "pre", (k, mark) => { vIn.value = k; mark(k); refresh() })
    vIn.addEventListener("input", () => { markPre(""); refresh() })
    markPre("1.5")
    refresh()
  }

  // =====================================================================================
  // Chapter 11: the MOS capacitor, its bands, charges and C-V curve
  // =====================================================================================

  function buildMOSC(root) {
    // Example 11.4: p substrate, N_a = 3e16, 20 nm oxide, V_FB = -1.05 V
    const ES = 1.04e-12, QE = 1.602e-19, NA = 3e16, TOX = 20e-7, COX = (3.9 * 8.85e-14) / TOX
    const VFB = -1.05, VTH = 0.02586, PF = VTH * Math.log(NA / 1.5e10)
    const G = Math.sqrt(2 * ES * QE * NA) / COX
    const VT = VFB + 2 * PF + G * Math.sqrt(2 * PF)
    const XDB = Math.sqrt((VTH * ES) / (QE * NA)), XDT = Math.sqrt((4 * ES * PF) / (QE * NA)) // cm
    const cOf = (x) => TOX / (TOX + x / 3) // C'/C'ox for depletion depth x (cm); eps_ox/eps_s = 1/3
    const CMIN = cOf(Math.sqrt(XDT * XDT + XDB * XDB))
    // The surface for gate voltage v. The depletion part is exact (Eq. 11.11); accumulation and the
    // rise of the low-frequency curve in inversion are drawn with simple smooth shapes.
    const at = (v) => {
      if (v <= VFB) {
        const c = cOf(XDB * Math.exp((v - VFB) / 0.25))
        return { mode: v > VFB - 0.02 ? "fb" : "acc", phis: -2 * VTH * Math.log(1 + (VFB - v) / 0.3), xd: 0, hf: c, lf: c }
      }
      if (v <= VT) {
        const r = (-G + Math.sqrt(G * G + 4 * (v - VFB))) / 2
        const phis = r * r
        const xd = Math.sqrt((2 * ES * phis) / (QE * NA))
        const c = cOf(Math.sqrt(xd * xd + XDB * XDB))
        return { mode: v > VFB + 0.02 ? "dep" : "fb", phis, xd, hf: c, lf: c }
      }
      return { mode: "inv", phis: 2 * PF + 2 * VTH * Math.log(1 + (v - VT) / 0.1), xd: XDT, hf: CMIN, lf: CMIN + (1 - CMIN) * (1 - Math.exp(-(v - VT) / 0.3)) }
    }
    // left: bands (top) and charges (bottom); right: C-V
    const MX = 22, OX0 = 62, OX1 = 80, SX1 = 330 // metal, oxide, substrate
    const UM = 250 / 0.3e-4 // pixels per cm of depth (0.3 um across the substrate panel)
    const EY = 120, S = 55 // E_i in the bulk, and pixels per eV
    const CX0 = 395, CX1 = 615, CY0 = 46, CY1 = 268
    const XV = lin(-3, 2, CX0, CX1), YC = lin(0, 1.05, CY1, CY0)
    const hfPts = [], lfPts = []
    for (let v = -3; v <= 2.0001; v += 0.01) { const s = at(v); hfPts.push([XV(v), YC(s.hf)]); lfPts.push([XV(v), YC(s.lf)]) }

    root.innerHTML =
      '<svg class="oa-svg sm-svg" viewBox="0 0 640 330" role="img" aria-label="Band diagram and charges of an MOS capacitor, next to its capacitance against gate voltage">' +
      '<text class="oa-caption" x="175" y="22" text-anchor="middle">bands at the surface</text>' +
      '<rect class="sm-metal" x="' + MX + '" y="44" width="' + (OX0 - MX) + '" height="150"/>' +
      '<rect class="sm-oxide" x="' + OX0 + '" y="44" width="' + (OX1 - OX0) + '" height="150"/>' +
      '<text class="oa-small" x="' + ((MX + OX0) / 2) + '" y="208" text-anchor="middle">gate</text>' +
      '<text class="oa-small" x="' + ((OX0 + OX1) / 2) + '" y="208" text-anchor="middle">ox</text>' +
      '<text class="oa-small" x="' + ((OX1 + SX1) / 2) + '" y="208" text-anchor="middle">p substrate &rarr;</text>' +
      '<polyline class="sm-bandline" data-val="ec" points=""/>' +
      '<polyline class="sm-guide sm-guide-strong" data-val="ei" points=""/>' +
      '<polyline class="sm-bandline" data-val="ev" points=""/>' +
      '<line class="sm-ef-line" x1="' + OX1 + '" x2="' + SX1 + '" y1="' + (EY + PF * S).toFixed(1) + '" y2="' + (EY + PF * S).toFixed(1) + '"/>' +
      '<text class="oa-small" x="' + (SX1 + 4) + '" y="' + (EY - 0.56 * S + 4).toFixed(1) + '">' + sub("E", "c") + "</text>" +
      '<text class="oa-small" x="' + (SX1 + 4) + '" y="' + (EY - 2) + '">' + sub("E", "i") + "</text>" +
      '<text class="oa-small sm-ef" x="' + (SX1 + 4) + '" y="' + (EY + PF * S - 1).toFixed(1) + '">' + sub("E", "F") + "</text>" +
      '<text class="oa-small" x="' + (SX1 + 4) + '" y="' + (EY + 0.56 * S + 4).toFixed(1) + '">' + sub("E", "v") + "</text>" +
      // charges
      '<text class="oa-caption" x="175" y="232" text-anchor="middle">charges</text>' +
      '<rect class="sm-metal" x="' + MX + '" y="244" width="' + (OX0 - MX) + '" height="62"/>' +
      '<rect class="sm-oxide" x="' + OX0 + '" y="244" width="' + (OX1 - OX0) + '" height="62"/>' +
      '<rect class="sm-strip" x="' + OX1 + '" y="244" width="' + (SX1 - OX1) + '" height="62"/>' +
      '<rect class="sm-deplbox" data-val="dbox" x="' + OX1 + '" y="244" width="0" height="62"/>' +
      '<g class="sm-gate-q"></g><g class="sm-ions"></g><g class="sm-carriers"></g>' +
      '<line class="sm-guide sm-guide-strong" data-val="xdline" x1="0" y1="240" x2="0" y2="310"/>' +
      '<text class="oa-small sm-accent" data-val="xdlab" x="0" y="320" text-anchor="middle"></text>' +
      // C-V
      axesSvg(XV, YC, CX0, CX1, CY0, CY1, ticks(-3, 2, 1), [[0, "0"], [0.5, "0.5"], [1, "1"]], sub("V", "G") + " (V)") +
      '<text class="oa-small" x="' + CX0 + '" y="' + (CY0 - 12) + '">C&prime;/C&prime;<tspan class="oa-sub" dy="4">ox</tspan></text>' +
      '<line class="sm-guide" x1="' + XV(VFB) + '" y1="' + CY0 + '" x2="' + XV(VFB) + '" y2="' + CY1 + '"/>' +
      '<line class="sm-guide" x1="' + XV(VT) + '" y1="' + CY0 + '" x2="' + XV(VT) + '" y2="' + CY1 + '"/>' +
      '<text class="oa-small" x="' + XV(VFB) + '" y="' + (CY1 - 6) + '" text-anchor="middle">' + sub("V", "FB") + "</text>" +
      '<text class="oa-small" x="' + (XV(VT) + 4) + '" y="' + (CY1 - 6) + '">' + sub("V", "T") + "</text>" +
      '<polyline class="sm-curve" data-val="hfc" points="' + ptsOf(hfPts) + '"/>' +
      '<polyline class="sm-curve sm-curve-dash" data-val="lfc" points="' + ptsOf(lfPts) + '"/>' +
      '<text class="oa-small" data-val="hfl" x="' + (XV(2) - 2) + '" y="' + (YC(CMIN) - 6) + '" text-anchor="end">high f</text>' +
      '<text class="oa-small" data-val="lfl" x="' + (XV(2) - 2) + '" y="' + (YC(at(2).lf) + 14) + '" text-anchor="end">low f</text>' +
      '<circle class="sm-mark" data-val="op" r="6"/>' +
      "</svg>" +
      chipRow([["hf", "High frequency"], ["lf", "Low frequency"]], "Signal frequency", "freq") +
      chipRow([["acc", "Accumulation"], ["fb", "Flat band"], ["dep", "Depletion"], ["vt", "Threshold"], ["inv", "Inversion"]], "Jump to", "pre") +
      infoPanel +
      '<div class="oa-controls">' + slider("vg", "V<sub>G</sub>", -3, 2, 0.01, -0.5) + "</div>" +
      '<p class="oa-readout"></p>'

    const $ = (k) => root.querySelector('[data-val="' + k + '"]')
    const vIn = root.querySelector('input[data-k="vg"]')
    const out = root.querySelector("output")
    const st = { lf: false }
    const gateG = root.querySelector(".sm-gate-q"), ionG = root.querySelector(".sm-ions"), carG = root.querySelector(".sm-carriers")
    const gq = []
    for (let k = 0; k < 8; k++) gq.push(mk("text", { class: "sm-sym", x: OX0 - 9, y: 254 + k * 7.4, "text-anchor": "middle" }, gateG))
    const ions = []
    for (let c = 0; c < 10; c++) for (let r = 0; r < 4; r++) {
      const x = OX1 + 9 + c * 15.5 + (r % 2) * 7
      ions.push({ x, el: mk("text", { class: "sm-sym sm-ion-t", x, y: 258 + r * 14, "text-anchor": "middle" }, ionG) })
    }
    ions.forEach((i) => (i.el.textContent = "\\u2212"))
    const acc = [], inv = [], bulk = []
    for (let k = 0; k < 7; k++) acc.push(mk("circle", { class: "sm-dot sm-hole", cx: OX1 + 4, cy: 250 + k * 8.5, r: 3.5 }, carG))
    for (let k = 0; k < 7; k++) inv.push(mk("circle", { class: "sm-dot sm-elec", cx: OX1 + 4, cy: 250 + k * 8.5, r: 3.5 }, carG))
    for (let k = 0; k < 22; k++) {
      const x = OX1 + 14 + ((k * 37) % 236), y = 252 + ((k * 23) % 48)
      bulk.push({ x, el: mk("circle", { class: "sm-dot sm-hole", cx: x, cy: y, r: 3 }, carG) })
    }

    const refresh = () => {
      const v = +vIn.value, s = at(v)
      const c = st.lf ? s.lf : s.hf
      out.textContent = signed(v, 2) + " V"
      // bands: bent by phis near the surface (down for phis > 0), over the depletion depth or a Debye length
      const reach = s.mode === "acc" || s.xd < XDB ? XDB * 2 : s.xd
      const ec = [], ei = [], ev = []
      for (let k = 0; k <= 60; k++) {
        const x = (0.3e-4 * k) / 60
        const bend = s.mode === "acc" || s.xd < XDB ? s.phis * Math.exp(-x / XDB) : x < reach ? s.phis * Math.pow(1 - x / reach, 2) : 0
        const px = OX1 + x * UM, y = EY + bend * S
        ec.push([px, y - 0.56 * S]); ei.push([px, y]); ev.push([px, y + 0.56 * S])
      }
      put($("ec"), "points", ptsOf(ec)); put($("ei"), "points", ptsOf(ei)); put($("ev"), "points", ptsOf(ev))
      // charges: gate sheet, depletion ions, accumulated holes or inversion electrons, bulk holes
      const xdpx = s.xd * UM
      put($("dbox"), "width", xdpx.toFixed(1))
      ions.forEach((i) => put(i.el, "style.opacity", i.x - OX1 < xdpx ? 1 : 0))
      bulk.forEach((b) => put(b.el, "style.opacity", b.x - OX1 > xdpx + 4 ? 0.75 : 0))
      const nAcc = s.mode === "acc" ? Math.min(7, Math.ceil((VFB - v) * 4)) : 0
      const nInv = s.mode === "inv" ? Math.min(7, Math.ceil((v - VT) * 6)) : 0
      acc.forEach((d, k) => put(d, "style.opacity", k < nAcc ? 1 : 0))
      inv.forEach((d, k) => put(d, "style.opacity", k < nInv ? 1 : 0))
      const nG = Math.min(8, Math.round(Math.abs(v - VFB) * 2.5))
      gq.forEach((g, k) => { put(g, "text", v > VFB ? "+" : "\\u2212"); put(g, "style.opacity", k < nG ? 1 : 0); put(g, "style.fill", v > VFB ? "var(--sm-pos)" : "var(--sm-neg)") })
      const xdOn = s.xd > XDB
      put($("xdline"), "x1", (OX1 + xdpx).toFixed(1)); put($("xdline"), "x2", (OX1 + xdpx).toFixed(1)); put($("xdline"), "style.opacity", xdOn ? 1 : 0)
      put($("xdlab"), "x", (OX1 + xdpx).toFixed(1)); put($("xdlab"), "html", xdOn ? sub("x", "d") + " = " + (s.xd * 1e4).toFixed(3) + " &micro;m" : "")
      // C-V
      put($("op"), "cx", XV(v).toFixed(1)); put($("op"), "cy", YC(c).toFixed(1))
      put($("hfc"), "class", "sm-curve" + (st.lf ? " is-dim" : ""))
      put($("lfc"), "class", "sm-curve sm-curve-dash" + (st.lf ? "" : " is-dim"))

      const read = "V<sub>FB</sub> = &minus;1.05 V, V<sub>T</sub> = " + VT.toFixed(2) + " V, 2|&phi;<sub>Fp</sub>| = " + (2 * PF).toFixed(3) + " V (Example 11.4). " +
        "&phi;<sub>s</sub> = " + fx(s.phis, 3) + " V, x<sub>d</sub> = " + (s.xd * 1e4).toFixed(3) + " &micro;m<br>" +
        "C&prime;/C&prime;<sub>ox</sub> = <b>" + c.toFixed(3) + "</b> &rarr; C&prime; = " + sci(c * COX, 2) + " F/cm<sup>2</sup> (C&prime;<sub>ox</sub> = " + sci(COX, 2) + ", C&prime;<sub>min</sub> = " + CMIN.toFixed(2) + " C&prime;<sub>ox</sub>)"
      let title, text
      if (s.mode === "acc") { title = "Accumulation: C = C&prime;<sub>ox</sub>"; text = "The gate is below V<sub>FB</sub>, so it&rsquo;s negative and pulls extra holes up against the oxide; the bands bend <b>up</b> and E<sub>v</sub> nears E<sub>F</sub>. The charge that wiggles with the AC signal sits right at the oxide, so the capacitor is just the oxide: C&prime; = C&prime;<sub>ox</sub>." }
      else if (s.mode === "fb") { title = "Flat band"; text = "At V<sub>FB</sub> the bands are flat and there&rsquo;s no net charge. The capacitance is already a little below C&prime;<sub>ox</sub> (here " + c.toFixed(2) + "), because the AC field still reaches about a Debye length (" + (XDB * 1e4).toFixed(3) + " &micro;m) into the silicon." }
      else if (s.mode === "dep" && v > VT - 0.015) { title = "Threshold: x<sub>d</sub> at its maximum"; text = "The bands have bent down by 2|&phi;<sub>Fp</sub>| = " + (2 * PF).toFixed(2) + " V, so E<sub>i</sub> at the surface sits as far below E<sub>F</sub> as it sits above it in the bulk: the surface is exactly as n-type as the bulk is p-type. The depletion region has reached x<sub>dT</sub> = " + (XDT * 1e4).toFixed(3) + " &micro;m and the capacitance its minimum, C&prime;<sub>min</sub> = " + CMIN.toFixed(2) + " C&prime;<sub>ox</sub>." }
      else if (s.mode === "dep") { title = "Depletion: C falls as x<sub>d</sub> grows"; text = "The positive gate pushes holes away and exposes negative acceptor ions to a depth x<sub>d</sub>; the bands bend <b>down</b>. The AC charge now changes at the depletion edge, so C&prime;<sub>ox</sub> and the depletion layer&rsquo;s &epsilon;<sub>s</sub>/x<sub>d</sub> are in series. A higher V<sub>G</sub> widens x<sub>d</sub> and lowers C, down to C&prime;<sub>min</sub> at threshold." }
      else if (st.lf) { title = "Inversion, low frequency: back up to C&prime;<sub>ox</sub>"; text = "Past V<sub>T</sub>, E<sub>i</sub> at the surface has dropped below E<sub>F</sub>: the surface is n-type and an electron layer forms. x<sub>d</sub> is frozen at its maximum " + (XDT * 1e4).toFixed(3) + " &micro;m. With a slow signal, thermal generation and diffusion keep up, the inversion electrons follow the signal right at the oxide, and C climbs back toward C&prime;<sub>ox</sub>." }
      else { title = "Inversion, high frequency: stuck at C&prime;<sub>min</sub>"; text = "Past V<sub>T</sub> the surface is inverted (E<sub>i</sub> below E<sub>F</sub>) and x<sub>d</sub> is frozen at " + (XDT * 1e4).toFixed(3) + " &micro;m. The inversion electrons come from slow generation and diffusion, so they can&rsquo;t follow a fast signal. The AC charge still moves at the depletion edge, and C stays at C&prime;<sub>min</sub>. Switch to low frequency to compare." }
      say(root, title, text, read)
    }

    const markF = chipGroup(root, "freq", (k, mark) => { st.lf = k === "lf"; mark(k); refresh() })
    const markPre = chipGroup(root, "pre", (k, mark) => {
      vIn.value = k === "acc" ? -2.2 : k === "fb" ? VFB : k === "dep" ? -0.4 : k === "vt" ? VT : 1.3
      mark(k); refresh()
    })
    vIn.addEventListener("input", () => { markPre(""); refresh() })
    markF("hf")
    refresh()
  }

  document.addEventListener("nav", () => {
    document.querySelectorAll(".melon-semi:not([data-ready])").forEach((root) => {
      root.dataset.ready = "true"
      const v = root.dataset.view
      if (v === "carriers") buildCarriers(root)
      else if (v === "fermi") buildFermi(root)
      else if (v === "pn") buildPN(root)
      else if (v === "pnform") buildPNForm(root)
      else if (v === "plates") buildPlates(root)
      else if (v === "photo") buildPhoto(root)
      else if (v === "drift") buildDrift(root)
      else if (v === "solar") buildSolar(root)
      else if (v === "solaranim") buildSolarAnim(root)
      else if (v === "jcap") buildJCap(root)
      else if (v === "ek") buildEK(root)
      else if (v === "pin") buildPIN(root)
      else if (v === "neutral") buildNeutral(root)
      else if (v === "pnsteps") buildPNSteps(root)
      else if (v === "revbias") buildRevBias(root)
      else if (v === "hill") buildHill(root)
      else if (v === "dopant") buildDopant(root)
      else if (v === "capsteps") buildCapSteps(root)
      else if (v === "mosfet") buildMosfet(root)
      else if (v === "cmos") buildCMOS(root)
      else if (v === "mosc") buildMOSC(root)
      else if (v === "hall") buildHall(root)
      else root.textContent = "Unknown diagram: " + v
    })
  })
})()
`

export default (() => MelonSemi) satisfies QuartzComponentConstructor
