// Generdle case 005: Pseudopseudohypoparathyroidism
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "m0012912",
      chromosome: "20",
      yellow: ["m0019992", "m0008153", "m0019677", "turner", "m0010886"],
      notes: {
        m0019992: "So close: same gene, same look. But in PHP1a the labs are abnormal. Check hint 2 again.",
        m0008153: "Close: also a paternal GNAS condition, but POH brings severe, spreading bone formation in the skin and muscle.",
        m0019677: "Close: right hands, but brachydactyly type E alone doesn't explain the rest of the picture.",
        turner: "Close: short 4th metacarpals happen in Turner too (the Archibald sign), but this patient is a boy.",
        m0010886: "Close: 2q37 deletion can mimic this look (it was once called AHO-like syndrome), but it's a deletion, not a single gene.",
        m0019797: "Close: acrodysostosis also brings short hands and sometimes hormone resistance, but it's a different gene.",
        m0007044: "Close: acrodysostosis also brings short hands and sometimes hormone resistance, but it's a different gene.",
        m0013822: "Close: acrodysostosis also brings short hands and sometimes hormone resistance, but it's a different gene."
      },
      hints: [
        { type: "clinic",
          text: "On rounds, the attending asks a third-year medical student what the 12-year-old patient's hands show when he makes a fist. “Knuckle, knuckle, dimple, dimple!” the student answers, correctly." },
        { type: "testing",
          text: "Serum calcium **9.5 mg/dL**, phosphate **4.5 mg/dL**, PTH **35 pg/mL**, TSH **2.1 mIU/L**. All are within normal limits." },
        { type: "inheritance",
          text: "The pathogenic variant was inherited from his father. Had the same variant been inherited from his mother, he would be expected to have the same physical features plus resistance to PTH, TSH, and other hormones." },
        { type: "history",
          text: "In 1942, a Boston endocrinologist described patients whose low calcium didn't respond to injected parathyroid hormone, the first hormone resistance syndrome ever described. He named it after the Sebright bantam, a chicken breed whose roosters grow hen-like feathers because their tissues don't respond normally to male hormones. Ten years later, he described patients with the same appearance but normal calcium." },
        { type: "clinic",
          text: "Exam shows short stature, a round face, truncal obesity, short 4th and 5th metatarsals, and firm, painless nodules of subcutaneous ossification on his arms." },
        { type: "testing",
          text: "Sequencing identifies a heterozygous inactivating variant in GNAS. At 30 letters, the condition's name is one of the longest words in major English dictionaries. It's also the first Generdle answer too long to fit on one line (unless you're playing on a computer)." }
      ],
      reveal: {
        name: "Pseudopseudohypoparathyroidism",
        alt: "PPHP, paternally inherited GNAS inactivation",
        // "knuckles": a fist seen from the back. An (original) power-down mushroom hops in, bonks the 4th and 5th knuckles,
        // and they flicker and shrink into dimples: knuckle, knuckle, dimple, dimple.
        art: function (host, { tok }) {   // this case's animation

      const W = 128, H = 50;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation: a pixel mushroom hops onto a closed fist and bonks the 4th and 5th knuckles, which flicker and shrink into dimples"></canvas>
        <div class="art-labels" style="grid-template-columns: 1fr"><span><b class="kn-k">Make a fist</b><span class="kn-s">four knuckles</span></span></div>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const kEl = host.querySelector(".kn-k"), sEl = host.querySelector(".kn-s");
      const scale = Math.max(1, Math.min(3, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      const px = (x, y, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), 1, 1); };
      // an original mushroom: rounded cap with amber spots, plain stem, no face
      const SHROOM = [".....#####.....", "...#########...", "..##ss###ss##..", ".###ss###ss###.", ".#############.", "###############",
                      "....=======....", "....=======....", "....=======....", ".....=====....."];
      const FIST = { x0: 34, x1: 86, top: 24, bot: 44 };
      const KN = [[36, 47], [49, 60], [62, 73], [75, 86]];   // index, middle, ring, little
      let t = 0, last = 0;
      const CYCLE = 140, BONK = 34;
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 60 || still) {
          last = now; t += 1;
          const C = { skin: tok("--band-light"), line: tok("--stain"), dim: tok("--band-dark"), cap: tok("--t-testing"), spot: tok("--t-history"),
                      stem: tok("--surface"), stemLine: tok("--muted"), bonk: tok("--t-family") };
          const f = still ? 100 : t % CYCLE;
          g.clearRect(0, 0, W, H);
          // power-down flicker: alternate big and small, ending small
          const flick = f >= BONK && f < BONK + 14;
          const small = f >= BONK + 14 || (flick && Math.floor((f - BONK) / 2) % 2 === 0);
          // thumb wrapped across the front
          for (let x = 26; x <= 40; x++) for (let y = 31; y <= 40; y++) px(x, y, (x === 26 || y === 31 || y === 40) ? C.line : C.skin);
          // fist body
          for (let x = FIST.x0; x <= FIST.x1; x++) for (let y = FIST.top; y <= FIST.bot; y++) {
            const edge = x === FIST.x0 || x === FIST.x1 || y === FIST.bot;
            px(x, y, edge ? C.line : C.skin);
          }
          // knuckles: rounded bumps on top; the 4th and 5th shrink to dimples
          KN.forEach(([a, b], i) => {
            const shrunk = i >= 2 && small, hgt = shrunk ? 0 : 5;
            for (let x = a; x <= b; x++) {
              const u = (x - a) / (b - a), bump = Math.round(hgt * Math.sin(u * Math.PI));
              for (let y = FIST.top - bump; y < FIST.top; y++) px(x, y, C.skin);
              px(x, FIST.top - bump - 1, C.line);
            }
            if (shrunk) { const m = Math.round((a + b) / 2); px(m - 1, FIST.top + 2, C.dim); px(m, FIST.top + 2, C.dim); px(m, FIST.top + 3, C.dim); px(m - 1, FIST.top + 3, C.dim); }
            if (i < 3) for (let y = FIST.top + 1; y < FIST.top + 12; y++) px(b + 1, y, C.line);   // gaps between fingers
          });
          // the mushroom hops in from the right and lands on the 4th/5th knuckles
          if (!still && f < BONK + 4) {
            const p = Math.min(1, f / BONK);
            const mx = 112 - p * 45, base = FIST.top - 16, start = 36;
            const hop = p < 1 ? Math.abs(Math.sin(p * Math.PI * 3)) * 9 : 0;
            const my = start + (base - start) * p - hop;
            SHROOM.forEach((row, ry) => [...row].forEach((v, rx) => {
              if (v === "#") px(mx + rx, my + ry, C.cap); else if (v === "s") px(mx + rx, my + ry, C.spot);
              else if (v === "=") px(mx + rx, my + ry, (rx === 4 || rx === 10 || ry === 9) ? C.stemLine : C.stem);
            }));
          }
          // bonk stars + a poof where the mushroom was
          if (!still && f >= BONK && f < BONK + 10) {
            const k = f - BONK;
            for (const [dx, dy] of [[-6, -4], [6, -4], [-3, -8], [3, -8], [0, -10]]) px(79 + dx * (1 + k * 0.15), FIST.top - 8 + dy * (1 + k * 0.1), k % 2 ? C.bonk : C.spot);
          }
          const label = small ? ["Knuckle, knuckle, dimple, dimple", "short 4th and 5th metacarpals"] : ["Make a fist", "four knuckles"];
          if (kEl.textContent !== label[0]) { kEl.textContent = label[0]; sEl.textContent = label[1]; }
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
        },
        summary: `Fun fact: when I first heard the name of this disease in a lecture, I laughed out loud, which startled the classmate next to me so much that they spilled their drink. While it may never come up on an exam, with a name like pseudopseudohypoparathyroidism, I couldn't pass up using it in Generdle. Also, it's an example of imprinting, which is cool!

PPHP is caused by an inactivating variant in GNAS on chromosome 20, which encodes Gsα, the protein that relays the signal inside the cell when hormones like PTH and TSH bind their receptors. In most tissues, both copies of GNAS are used, so losing one copy causes the physical features known as Albright hereditary osteodystrophy: short stature, a round face, obesity, subcutaneous ossifications, and short 4th and 5th metacarpals. That last one gives you the "knuckle, knuckle, dimple, dimple" sign, where the 4th and 5th knuckles disappear when you make a fist. But in a few tissues, including the kidney, thyroid, and pituitary, only the mother's copy is used. So when the variant comes from dad, those tissues still have a working copy, hormone levels stay normal, and you get PPHP. When the same variant comes from mom, those tissues are left with nothing, and you get pseudohypoparathyroidism type 1a: the same look, plus resistance to PTH, TSH, and other hormones.

That's why the normal labs were the key clue in this case, and why the same family can have both conditions depending on which parent passed it down. Fuller Albright described pseudohypoparathyroidism in 1942, which was the first hormone resistance syndrome ever described. He came back in 1952 with patients who looked the same but had normal calcium, and named it, appropriately, pseudo-pseudo.`,
        facts: [
          ["Gene", "GNAS on chromosome 20 (20q13.32), encoding Gsα; an imprinted locus"],
          ["Inheritance", "Autosomal dominant with parent-of-origin effect: an inactivating variant passed down by the father causes PPHP, and the same variant passed down by the mother causes PHP1a"]
        ],
        counsel: [
          "Each of his children has a 50% chance of inheriting the variant. Because it would come from him, a child who inherits it would have PPHP, not PHP1a",
          "His sister, and his father's sisters, can have targeted testing. A woman who carries the variant has a 50% chance with each pregnancy of a child with PHP1a, who would need monitoring for hormone resistance",
          "His labs are normal, but GNAS conditions overlap, so guidelines suggest periodically rechecking calcium, PTH, and TSH",
          "Short stature, weight, and the subcutaneous ossifications are followed over time; the nodules can be removed but may come back"
        ],
        sources: [
          ["Pseudohypoparathyroidism (Nature Reviews Endocrinology, 2016)", "https://www.nature.com/articles/nrendo.2016.52"],
          ["OMIM #612463: Pseudopseudohypoparathyroidism", "https://www.omim.org/entry/612463"]
        ],
        pearl: "<b>PPHP vs PHP1a:</b> same GNAS variant, same Albright hereditary osteodystrophy look. Inherited from dad, the labs are normal (PPHP). Inherited from mom, there's resistance to PTH and TSH: low calcium, high phosphate, high PTH (PHP1a). Mom gives the hormone problems."
      }
    }
);
