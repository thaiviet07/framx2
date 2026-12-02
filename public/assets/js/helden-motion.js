/*
 * Helden — motion (GSAP). Site settings → Custom code → Footer code, inside a <script> tag.
 * Uses GSAP's ScrollTrigger, ScrollToPlugin and Observer: Site settings → GSAP, keep the three on.
 *
 * Every line is GSAP. What is shown — which menu, tab, panel, chip or answer — is Webflow Interactions (the
 * Interactions panel), and so are the arrivals (words rising into place, photographs unveiling). This adds the
 * movement Interactions can't: the header stepping out of the way as
 * you read down and back when you scroll up (and leaving the photograph's colours once it has passed Home
 * Monument's hero), the mouse wheel gliding the page, Company's years crossing a pinned screen, the phases and the
 * week drawn by the scroll, the statement filling word by word, the photographs drifting, the figures counting up,
 * the living map (land breathing, ports glowing, lanes running, hubs sending out a ring) and the belt of names.
 * Delete it and every page still reads and works, only stiller: each element rests, on the canvas and here,
 * at its finished state.
 *
 * How to edit — the Instructions page, "How to Edit GSAP Animations":
 *   - Timing: the numbers in TIMING (seconds, pixels, shares of a loop).
 *   - Each motion finds its elements by a data attribute in the Designer (Element settings → Custom attributes):
 *     data-js="site-header" + data-sticky (the header), data-scrub-stage + data-scrub-length (a pinned screen,
 *     its length in screen heights) with data-scrub-screen and data-scrub-track, data-progress (+ data-start,
 *     data-end: a section the scroll draws), data-parallax, data-count-to (marks a figure that counts up to its own text),
 *     data-motion (a loop: animate-cell-breathe, animate-cell-glow, animate-lane-run, animate-hub-ping,
 *     animate-marquee, animate-settle), data-phase (where in its loop a map cell starts), data-pause (a loop
 *     that holds still off screen), data-collapse (a panel that eases open and shut).
 *   - Nothing moves for a visitor who asks for reduced motion: no glide, every figure and
 *     drawing at its finished state (the header still steps away, at once).
 */
(() => {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.ScrollToPlugin) gsap.registerPlugin(ScrollToPlugin);
  if (window.Observer) gsap.registerPlugin(Observer);
  gsap.config({ nullTargetWarn: false });

  const TIMING = {
    enter: 0.48, // seconds, something arriving (React's --duration-enter)
    quiet: 0.12, // seconds, a state under the pointer, the header leaving (--duration-quiet)
    loop: 30, // seconds, one turn of a loop: the map breathes once, a lane runs three times, a hub rings four (--duration-loop)
    reveal: 20, // px scrolled back up that bring the header back
    wheel: 0.9, // seconds the page glides after the mouse wheel (0 turns smooth scrolling off)
    drift: 8, // % a drifting photograph travels each way (--parallax-shift)
    settle: 1.08, // how close a hero photograph starts as the page opens (--scale-settle)
    dim: 0.18, // how faint a word not yet read is, in a statement that fills as you scroll (--scrub-dim)
    rise: 16, // px an event in the week steps up as it arrives (--rise-md)
    rest: 0.22, // how faint a shipping lane is between the pulses that run along it (--lane-rest)
    ring: 3.2, // how far a hub's ring grows before it fades
  };
  const EASE = { enter: "expo.out", quiet: "sine.inOut", exit: "power3.in", glide: "power3.out" };

  const $ = (selector, scope) => gsap.utils.toArray(selector, scope);
  const clamp = gsap.utils.clamp(0, 1);
  const MOVING = "(prefers-reduced-motion: no-preference)";
  const STILL = "(prefers-reduced-motion: reduce)";
  const still = () => window.matchMedia(STILL).matches;
  const mm = gsap.matchMedia();
  /* a class turned on or off, as GSAP writes it (the looks are the classes' combos: is-photo, is-on) */
  const flag = (el, name, on) => {
    const list = (el.getAttribute("class") || "").split(/\s+/).filter((c) => c && c !== name);
    gsap.set(el, { attr: { class: (on ? [...list, name] : list).join(" ") } });
  };
  /* a colour variable as the browser paints it where `scope` is (the dark mode and the Photo mode included) */
  const paint = (scope, variable) => {
    const probe = document.createElement("span");
    probe.style.cssText = `position:absolute;visibility:hidden;color:var(${variable})`;
    (scope || document.body).appendChild(probe);
    const colour = getComputedStyle(probe).color;
    probe.remove();
    return colour;
  };

  /* the hero photograph's settle and the counts play as the page shows */
  const whenGone = (f) => f();

  /* ── The header: it steps up out of the way while the page scrolls down and comes back once you scroll up by
     TIMING.reveal pixels, never while one of its menus, the phone menu or the search is open, and always for a
     keyboard focus landing in it. Over Home Monument's photograph its holder (site-header_wrap) wears the combo
     is-photo — the Colour collection's Photo mode, clear ground and white words — until the photograph has passed
     under it, and whenever a menu is open it wears the page's colours. ─────────────────────────────────────────── */
  const header = document.querySelector('[data-js="site-header"]');
  if (header) {
    const holder = header.closest(".site-header_wrap") || header.parentElement;
    const photo = holder && holder.classList.contains("is-photo");
    const shown = (el) => el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
    /* a menu is open: a mega panel shown (Interactions take is-hidden off it), the phone menu's Modal open, the search shown */
    const open = () =>
      $('[id^="mega-"]:not(.is-hidden)', header).some(shown) ||
      $("dialog[data-sheet][open]").length > 0 ||
      $(".dialog_overlay, [data-dialog]").some(shown);
    let away = false, last = window.scrollY, upBy = 0, over = photo;
    const go = (to) => {
      if (to === away) return;
      away = to;
      gsap.to(header, { yPercent: to ? -100 : 0, duration: still() ? 0 : TIMING.quiet * 2, ease: to ? EASE.exit : EASE.enter, overwrite: "auto" });
    };
    const tone = () => { if (photo) flag(holder, "is-photo", over && !open()); };
    if (header.getAttribute("data-sticky") !== "false") {
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: () => {
          const y = window.scrollY, dy = y - last;
          last = y;
          tone();
          if (open()) { upBy = 0; go(false); }
          else if (y <= header.offsetHeight) { upBy = 0; go(false); }
          else if (dy > 0) { upBy = 0; go(true); }
          else if (dy < 0) { upBy -= dy; if (upBy >= TIMING.reveal) go(false); }
        },
      });
    }
    if (photo) {
      const ground = document.querySelector("main")?.firstElementChild;
      if (ground) ScrollTrigger.create({ trigger: ground, start: "top bottom", end: () => `bottom top+=${header.offsetHeight}`, onToggle: (self) => { over = self.isActive; tone(); } });
      /* a menu opening or closing (Interactions) changes what the header stands over */
      const later = () => gsap.delayedCall(TIMING.quiet, tone);
      if (window.Observer) {
        Observer.create({ target: window, type: "pointer,touch", onRelease: later });
        Observer.create({ target: header, type: "pointer", onHover: later, onHoverEnd: later });
      }
    }
  }

  /* ── Smooth scrolling: the mouse wheel and the trackpad glide the page instead of stepping it. The keyboard, the
     scrollbar and touch scroll natively; the menus, and anything that scrolls on its own, keep their own wheel. ── */
  mm.add(MOVING, () => {
    if (!(TIMING.wheel > 0) || !window.ScrollToPlugin) return;
    const scrolls = (el) => {
      for (let e = el; e && e !== document.body; e = e.parentElement) {
        const o = getComputedStyle(e).overflowY;
        if ((o === "auto" || o === "scroll") && e.scrollHeight > e.clientHeight) return true;
      }
      return false;
    };
    let glide, to = 0;
    const watch = ScrollTrigger.observe({
      target: window,
      type: "wheel",
      preventDefault: true,
      ignore: "[data-sheet], [data-dialog], dialog",
      ignoreCheck: (e) => e.ctrlKey || e.metaKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || scrolls(e.target) || document.documentElement.style.overflow === "hidden",
      onChangeY: (self) => {
        if (!glide || !glide.isActive()) to = window.scrollY;
        to = gsap.utils.clamp(0, ScrollTrigger.maxScroll(window), to + self.deltaY);
        glide = gsap.to(window, { scrollTo: { y: to, autoKill: true }, duration: TIMING.wheel, ease: EASE.glide, overwrite: true });
      },
    });
    return () => watch.kill();
  });

  /* ── A pinned screen (data-scrub-stage: Company's years): on the canvas, and for reduced motion, the stage is
     an ordinary block and its row of years scrolls sideways. With motion the stage grows to data-scrub-length
     screen heights, its screen (data-scrub-screen) is held at the top while it scrolls, and the row
     (data-scrub-track) crosses the screen, year by year. ──────────────────────────────────────────────────────── */
  mm.add(MOVING, () => {
    $("[data-scrub-stage]").forEach((stage) => {
      const screen = stage.querySelector("[data-scrub-screen]");
      if (!screen) return;
      const track = screen.querySelector("[data-scrub-track]");
      const length = Number(stage.getAttribute("data-scrub-length")) || 300;
      gsap.set(stage, { height: `${length}svh` });
      gsap.set(screen, { position: "sticky", top: 0, height: "100svh", overflow: "hidden" });
      if (!track) return;
      gsap.set(track, { overflowX: "visible" });
      gsap.to(track, {
        x: () => -Math.max(0, track.scrollWidth - track.clientWidth),
        ease: "none",
        scrollTrigger: { trigger: stage, start: "top top", end: "bottom bottom", scrub: window.innerWidth > 768 ? 0.6 : true, invalidateOnRefresh: true },
      });
    });
  });

  /* ── Sections the scroll draws (data-progress, from data-start to data-end): each rests finished on the canvas.
     - A statement (Home Monument): its words fill from faint to full as you read down.
     - Phases on a line (Platform, the products, Careers): a Cobalt line draws along the hairline and each phase's
       square fills as the line reaches it.
     - A week in columns (Home): a "now" line crosses the days, the closure uncovers day by day and each event
       steps in as the line reaches its column. ─────────────────────────────────────────────────────────────── */
  mm.add(MOVING, () => {
    const remeasure = new Map();
    $("[data-progress]").forEach((box) => {
      const start = box.getAttribute("data-start") || "top 80%";
      const end = box.getAttribute("data-end") || "bottom 45%";
      let draw = null;
      const words = $("span > span", box).filter((w) => !w.children.length && w.textContent.trim() && !w.className);
      const line = box.querySelector(":scope > [class*='phase-line_layer-on-accent']");
      const days = box.querySelector(":scope > [class*='day-grid_grid']");
      if (line) {
        const fills = $("li > :first-child > *", box);
        const n = fills.length || 1;
        gsap.set(line, { transformOrigin: "0% 50%" });
        draw = (p) => {
          gsap.set(line, { scaleX: p });
          fills.forEach((f, i) => gsap.set(f, { opacity: clamp((p - i / n) * 12) }));
        };
      } else if (days) {
        const all = Array.from(days.children);
        const cols = all.filter((c) => getComputedStyle(c).position !== "absolute").length || 1;
        const closure = all.find((c) => getComputedStyle(c).position === "absolute" && c.querySelector("img"));
        const now = all.find((c) => c.tagName === "SPAN" && getComputedStyle(c).position === "absolute");
        const events = all.filter((c) => c !== closure && c !== now && getComputedStyle(c).position === "absolute");
        /* where each piece stands in the week, measured again whenever the page is laid out (a phone shows a list) */
        let at = [], from = 0, span = 1, laid = false;
        const measure = () => {
          const g = days.getBoundingClientRect();
          laid = g.width > 0;
          if (!laid) return;
          const place = (el) => (el.getBoundingClientRect().left - g.left) / g.width;
          at = events.map((e) => Math.min(cols - 1, Math.floor(place(e) * cols + 0.01)) / cols);
          from = closure ? place(closure) : 0;
          span = closure ? closure.getBoundingClientRect().width / g.width || 1 : 1;
        };
        measure();
        remeasure.set(box, measure);
        draw = (p) => {
          if (!laid) return;
          if (closure) gsap.set(closure, { clipPath: `inset(0% ${(1 - clamp((p - from) / span)) * 100}% 0% 0%)` });
          if (now) gsap.set(now, { left: `${p * 100}%`, opacity: clamp((1 - p) * 40) });
          events.forEach((e, i) => gsap.set(e, { opacity: clamp((p - at[i]) * 14 + 0.15), y: clamp(1 - (p - at[i]) * 14) * TIMING.rise }));
        };
      } else if (words.length > 2) {
        const n = words.length;
        draw = (p) => words.forEach((w, i) => gsap.set(w, { opacity: Math.max(TIMING.dim, clamp(p * n - i)) }));
      }
      if (!draw) return;
      draw(0);
      ScrollTrigger.create({ trigger: box, start, end, onUpdate: (self) => draw(self.progress), onRefresh: (self) => { if (remeasure.has(box)) remeasure.get(box)(); draw(self.progress); } });
    });
  });

  /* ── Photographs that drift (data-parallax): the photograph moves against the scroll by TIMING.drift each way,
     a little larger than its frame so its edges never show. A hero photograph (data-motion="animate-settle")
     settles from a little closer as the page opens. ─────────────────────────────────────────────────────────── */
  mm.add(MOVING, () => {
    const grown = new Map();
    $("[data-parallax]").forEach((frame) => {
      const img = frame.querySelector("img");
      if (!img) return;
      const scale = 1 + (2 * TIMING.drift) / 100;
      grown.set(img, scale);
      gsap.set(img, { scale, transition: "none" });
      gsap.fromTo(img, { yPercent: -TIMING.drift }, { yPercent: TIMING.drift, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true } });
    });
    $('[data-motion="animate-settle"]').forEach((img) => {
      const base = grown.get(img) || 1;
      const settle = gsap.fromTo(img, { scale: base * TIMING.settle }, { scale: base, duration: TIMING.enter * 4, ease: EASE.enter, paused: true });
      whenGone(() => settle.play());
    });
  });

  /* ── Figures that count (marked data-count-to: "2,400", "€2.9B", "−31%"): the page shows the figure as written in
     the element; with motion it rolls up from zero to that figure as it reaches the screen, keeping its prefix,
     separators, decimals and unit. ─────────────────────────────────────────────────────────────────────────────── */
  mm.add(MOVING, () => {
    const figures = [];
    $("[data-count-to]").forEach((el) => {
      /* the figure is the element's own text (edit it there); data-count-to only marks it */
      const value = (el.textContent || "").trim() || el.getAttribute("data-count-to") || "";
      const m = value.match(/^([^\d]*)([\d,]*\.?\d+)(.*)$/);
      if (!m || value.includes("/")) return;
      const [, prefix, num, suffix] = m;
      const decimals = num.includes(".") ? num.split(".")[1].length : 0;
      const grouped = num.includes(",");
      const target = parseFloat(num.replace(/,/g, ""));
      const write = (v) => {
        const s = grouped ? v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : v.toFixed(decimals);
        el.textContent = `${prefix}${s}${suffix}`;
      };
      const at = { v: 0 };
      const shown = value;
      figures.push([el, shown]);
      write(0);
      const roll = gsap.to(at, { v: target, duration: TIMING.enter * 2, ease: "power3.out", paused: true, onUpdate: () => write(Number(at.v.toFixed(decimals))), onComplete: () => { el.textContent = shown; } });
      ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => whenGone(() => roll.play()) });
    });
    /* back to the figure as written when the visitor's setting changes */
    return () => figures.forEach(([el, shown]) => { el.textContent = shown; });
  });

  /* ── Photographs to slide through (data-js="photo-slider"): the row scrolls by hand and snaps photograph by
     photograph; its arrows (data-step="-1" and "1") glide it one photograph and its gap, and rest, faint, when there is
     nothing further that way. Reduced motion: the arrows jump. ───────────────────────────────────────────────── */
  $('[data-js="photo-slider"]').forEach((slider) => {
    const track = slider.querySelector('[role="region"]');
    const arrows = $("[data-step]", slider);
    if (!track || !arrows.length || !window.ScrollToPlugin) return;
    const read = () => arrows.forEach((arrow) => {
      const back = Number(arrow.getAttribute("data-step")) < 0;
      const end = back ? track.scrollLeft < 2 : track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      arrow.disabled = end;
      gsap.set(arrow, end ? { color: "var(--_colour---text-faint)", borderColor: "var(--_colour---border)", cursor: "default" } : { clearProps: "color,borderColor", cursor: "pointer" });
    });
    ScrollTrigger.create({ scroller: track, horizontal: true, start: 0, end: "max", onUpdate: read, onRefresh: read });
    arrows.forEach((arrow) => {
      const dir = Number(arrow.getAttribute("data-step")) < 0 ? -1 : 1;
      if (window.Observer) Observer.create({ target: arrow, type: "pointer,touch", onClick: () => {
        const first = track.querySelector("li");
        if (!first || arrow.disabled) return;
        const gap = parseFloat(getComputedStyle(first.parentElement).columnGap) || 0;
        const to = gsap.utils.clamp(0, track.scrollWidth - track.clientWidth, track.scrollLeft + dir * (first.getBoundingClientRect().width + gap));
        gsap.to(track, { scrollTo: { x: to, autoKill: true }, duration: still() ? 0 : TIMING.enter, ease: EASE.quiet, overwrite: true, onComplete: read });
      } });
    });
    read();
  });

  /* ── Rows with a photograph that follows the pointer (data-js="follow-rows", Platform's capabilities): over a row
     with a photograph, its frame (data-follower) trails the pointer a beat behind and goes to the pointer's other side
     past the middle of the window. A mouse only, from 992px; which photograph shows is Interactions'. ─────────── */
  mm.add("(hover: hover) and (pointer: fine) and (min-width: 992px)", () => {
    $('[data-js="follow-rows"]').forEach((rows) => {
      const follower = rows.querySelector("[data-follower]");
      const frame = follower && follower.firstElementChild;
      if (!follower || !frame || !window.Observer) return;
      const lag = still() ? 0 : TIMING.enter;
      const toX = gsap.quickTo(follower, "x", { duration: lag, ease: EASE.enter });
      const toY = gsap.quickTo(follower, "y", { duration: lag, ease: EASE.enter });
      let placed = false;
      const watch = Observer.create({
        target: rows,
        type: "pointer",
        onMove: (self) => {
          /* the frame stands 32px right of the pointer; past the middle, its whole width and 32px left of it */
          const x = self.x > window.innerWidth / 2 ? self.x - frame.offsetWidth - 64 : self.x;
          if (!placed) { placed = true; toX(x, x); toY(self.y, self.y); return; }
          toX(x);
          toY(self.y);
        },
        onHoverEnd: () => { placed = false; },
      });
      return () => watch.kill();
    });
  });

  /* ── A photograph arriving (data-image-reveal, unless data-settle="false"): as its frame unveils (Interactions),
     the photograph settles from a little closer. ──────────────────────────────────────────────────────────────── */
  mm.add(MOVING, () => {
    $("[data-image-reveal]").forEach((frame) => {
      if (frame.getAttribute("data-settle") === "false" || frame.closest("[data-parallax]")) return;
      const img = frame.querySelector("img");
      if (!img) return;
      gsap.from(img, { scale: TIMING.settle, duration: TIMING.enter * 4, ease: EASE.enter, immediateRender: false, scrollTrigger: { trigger: frame, start: "top 92%", once: true } });
    });
  });

  /* ── Switchers (data-switcher: a tab's panels, a chooser's answers): on the canvas the resting panels are display none
     (the Navigator's eye shows any one) and Interactions swap which shows; this holds each switcher at its tallest
     panel, as the stacked panels of the React edition do, so the page below never jumps when a tab turns. ─────── */
  $("[data-switcher]").forEach((switcher) => {
    const panels = Array.from(switcher.children);
    if (panels.length < 2) return;
    const hold = () => {
      gsap.set(switcher, { clearProps: "minHeight" });
      let tallest = 0;
      panels.forEach((panel) => {
        const resting = getComputedStyle(panel).display === "none";
        if (resting) gsap.set(panel, { display: "block", visibility: "hidden" });
        tallest = Math.max(tallest, panel.offsetHeight);
        if (resting) gsap.set(panel, { clearProps: "display,visibility" });
      });
      gsap.set(switcher, { minHeight: tallest });
    };
    hold();
    ScrollTrigger.create({ trigger: switcher, onRefresh: hold });
  });

  /* ── Panels that open and close (data-collapse: an accordion's rows, a disclosure, a biography): Interactions switch
     which is open (is-on, height auto) at once; this eases each panel from the height it had to the height it takes,
     on the enter timing, then lets the class hold it again. Reduced motion: they open at once. ──────────────── */
  mm.add(MOVING, () => {
    const panels = $("[data-collapse]");
    if (!panels.length || !window.Observer) return;
    let before = null;
    const ease = () => {
      if (!before) return;
      panels.forEach((panel, i) => {
        const from = before[i], to = panel.offsetHeight;
        if (Math.abs(to - from) < 2) return;
        gsap.fromTo(panel, { height: from }, { height: to, duration: TIMING.enter, ease: EASE.enter, overwrite: true, onComplete: () => gsap.set(panel, { clearProps: "height" }) });
      });
      before = null;
    };
    const watch = Observer.create({
      target: window,
      type: "pointer,touch",
      onPress: () => { before = panels.map((panel) => panel.offsetHeight); },
      onRelease: () => gsap.delayedCall(0.05, ease),
    });
    return () => watch.kill();
  });

  /* ── The living map and the belt: loops, each holding still while its block is off screen (data-pause).
     - A land cell (animate-cell-breathe) dims and returns once per loop, at its own phase (data-phase, 0–1).
     - A port (animate-cell-glow) lights Cobalt once per loop.
     - A shipping lane (animate-lane-run): each step lights as the pulse reaches it and settles to the lane's faint
       trace, port to port, three times per loop.
     - A hub (animate-hub-ping) sends out a square ring four times per loop.
     - The belt of names (animate-marquee) slides its one list along once per loop, each name going round to the end
       as it leaves; the pointer resting on it holds it. ────────────────────────────────────────────────────────────────────────────────────────────── */
  mm.add(MOVING, () => {
    const loops = new Map();
    const keep = (el, tween) => {
      const scope = el.closest("[data-pause]") || el.closest("section") || document.body;
      if (!loops.has(scope)) loops.set(scope, []);
      loops.get(scope).push(tween);
    };
    $('[data-motion="animate-cell-breathe"]').forEach((g) => {
      const t = gsap.to(g, { keyframes: { "0%": { opacity: 1 }, "88%": { opacity: 1 }, "93%": { opacity: 0.18 }, "100%": { opacity: 1 }, easeEach: EASE.quiet }, duration: TIMING.loop, repeat: -1, ease: "none" });
      t.progress(Number(g.getAttribute("data-phase")) || 0);
      keep(g, t);
    });
    $('[data-motion="animate-cell-glow"]').forEach((g) => {
      const rest = getComputedStyle(g).fill, lit = paint(g.closest("[data-pause]") || g.parentElement?.parentElement, "--_colour---accent");
      const t = gsap.to(g, { keyframes: { "0%": { fill: rest }, "90%": { fill: rest }, "94%": { fill: lit }, "100%": { fill: rest }, easeEach: EASE.quiet }, duration: TIMING.loop, repeat: -1, ease: "none" });
      t.progress(Number(g.getAttribute("data-phase")) || 0);
      keep(g, t);
    });
    const lanes = $('[data-motion="animate-lane-run"]');
    lanes.forEach((g, i) => {
      const run = TIMING.loop / 3;
      const t = gsap.timeline({ repeat: -1, delay: (i / Math.max(lanes.length, 32)) * run })
        .set(g, { opacity: 1 })
        .to(g, { opacity: TIMING.rest, duration: run * 0.34, ease: "none" }, run * 0.06)
        .to({}, { duration: run * 0.6 });
      keep(g, t);
    });
    const hubs = $('[data-motion="animate-hub-ping"]');
    hubs.forEach((ring, i) => {
      const each = TIMING.loop / 4;
      const t = gsap.timeline({ repeat: -1 })
        .fromTo(ring, { scale: 1, opacity: 0.7 }, { scale: TIMING.ring, opacity: 0, duration: each * 0.08, ease: EASE.enter })
        .to({}, { duration: each * 0.92 });
      t.progress(i / Math.max(hubs.length, 1));
      keep(ring, t);
    });
    /* the belt holds one list, written once: each name goes round to the end as it leaves, so the loop has no seam */
    $('[data-motion="animate-marquee"]').forEach((belt) => {
      const list = belt.firstElementChild;
      const words = list ? Array.from(list.children) : [];
      if (!words.length) return;
      let span = 0, spots = [];
      const run = { d: 0 };
      const measure = () => {
        gsap.set(words, { x: 0 });
        span = list.offsetWidth;
        spots = words.map((w) => ({ from: w.offsetLeft - words[0].offsetLeft, size: w.offsetWidth }));
      };
      const lay = () => words.forEach((w, i) => gsap.set(w, { x: gsap.utils.wrap(-spots[i].from - spots[i].size, span - spots[i].from - spots[i].size, -run.d) }));
      measure();
      const t = gsap.fromTo(run, { d: 0 }, { d: () => span, duration: TIMING.loop, ease: "none", repeat: -1, onUpdate: lay });
      ScrollTrigger.create({ trigger: belt, onRefresh: () => { measure(); lay(); } });
      if (window.Observer) Observer.create({ target: belt, type: "pointer", onHover: () => t.pause(), onHoverEnd: () => t.play() });
      keep(belt, t);
    });
    loops.forEach((tweens, scope) => {
      if (scope === document.body) return;
      ScrollTrigger.create({ trigger: scope, start: "top bottom+=50%", end: "bottom top-=50%", onToggle: (self) => tweens.forEach((t) => (self.isActive ? t.resume() : t.pause())) });
    });
    return () => loops.forEach((tweens) => tweens.forEach((t) => t.progress(0).kill()));
  });

  ScrollTrigger.refresh();
})();
