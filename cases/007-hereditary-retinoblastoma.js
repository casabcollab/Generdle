// Generdle case 007: Hereditary retinoblastoma
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "m0018160",
      chromosome: "13",
      yellow: ["m0013481", "lifraumeni", "m0018961"],
      notes: {
        m0013481: "Very close: these deletions include the right gene, but they also bring developmental differences.",
        lifraumeni: "Close: also a strong childhood cancer predisposition with osteosarcoma and sarcomas, but think about the cell-cycle protein in hint 1.",
        m0018961: "Close: melanoma is on the list, but it's only one of many cancers here.",
        m0800290: "Close: also a strong childhood cancer predisposition, but think about the cell-cycle protein in hint 1."
      },
      hints: [
        { type: "clue",
          text: "The protein encoded by the gene that is dysfunctional in this disease binds and inhibits E2F transcription factors, holding cells in G1. Phosphorylation by cyclin D–CDK4/6, then cyclin E–CDK2, releases E2F and allows entry into S phase." },
        { type: "clue",
          text: "People with this condition who survived a cancer in early childhood have an increased risk of leiomyosarcoma, especially in tissue that received radiation, and later in adulthood, of lung and bladder cancer." },
        { type: "clue",
          text: "They have a markedly increased risk of cutaneous melanoma, often starting in young adulthood." },
        { type: "clue",
          text: "They have an increased risk of osteosarcoma in adolescence, including in the bones of the skull and orbit. Up to 40–50% of those treated with radiation develop a second cancer." },
        { type: "clue",
          text: "This condition is sometimes first noticed because of an abnormal finding in a family photo." },
        { type: "clue",
          text: "In early childhood, they have an increased risk of pineoblastoma and retinoblastoma, often in both eyes and usually before age 5." }
      ],
      reveal: {
        name: "Hereditary retinoblastoma",
        alt: "RB1-related retinoblastoma predisposition",
        // "twohit": Knudson's two hits as a sword fight. Hit 1 knocks out one RB1 copy and the eye is fine;
        // hit 2 knocks out the other and the pupil turns white (retinoblastoma).
        art: function (host, { tok }) {   // this case's animation

      const W = 128, H = 50;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation of the two-hit hypothesis: a pixel sword hits an eye once and it stays normal with one gene copy lost; the second hit knocks out the other copy and the pupil turns white"></canvas>
        <div class="art-labels" style="grid-template-columns: 1fr"><span><b class="th-k">Two working copies of RB1</b><span class="th-s">normal eye</span></span></div>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const kEl = host.querySelector(".th-k"), sEl = host.querySelector(".th-s");
      const scale = Math.max(1, Math.min(3, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      let ox = 0;
      const px = (x, y, c) => { g.fillStyle = c; g.fillRect(Math.round(x + ox), Math.round(y), 1, 1); };
      const EX = 54, EY = 21;
      let t = 0, last = 0;
      const CYCLE = 160, HIT1 = 22, HIT2 = 82;
      const DIGIT = { "1": [".#.", "##.", ".#.", ".#.", "###"], "2": ["###", "..#", "###", "#..", "###"] };
      // a chunky original pixel sword: steel blade with a highlight, gold crossguard, leather grip, teal pommel
      const SWORD = [];
      for (let k = 3; k < 9; k++) { SWORD.push([1 + k, 12 - k, "s"], [2 + k, 12 - k, "w"], [1 + k, 11 - k, "s"]); }
      SWORD.push([3, 10, "s"]);
      [[7, 2], [8, 3], [9, 4], [10, 5], [11, 6], [7, 3], [11, 5]].forEach(([x, y]) => SWORD.push([x, y, "g"]));
      [[11, 3], [12, 2], [11, 2], [12, 3]].forEach(([x, y]) => SWORD.push([x, y, "b"]));
      [[13, 0], [14, 0], [13, 1], [14, 1]].forEach(([x, y]) => SWORD.push([x, y, "p"]));
      function sword(p) {
        // slides in from the top right, tip landing on the edge of the eye
        const tx = EX + 17, ty = EY - 1;                       // impact point (where the blade tip lands)
        const sx = tx - 6 + 40 * (1 - p), sy = ty - 20 - 6 * (1 - p);
        const C = { s: tok("--muted"), w: "#F4F4F4", g: tok("--t-history"), b: "#6B4A2B", p: tok("--stain") };
        // each sprite pixel is drawn 2x2 so the sword reads as chunky and blocky
        SWORD.forEach(([x, y, c]) => { for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) px(sx + x * 2 + dx, sy + y * 2 + dy, C[c]); });
      }
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 60 || still) {
          last = now; t += 1;
          const C = { white: "#F7F5EF", ink: tok("--ink"), iris: tok("--t-referral"), irisDark: "#1E3F6E", pupil: "#0B0B0B",
                      tumor: "#ECE7D6", tumorDot: "#C9C0A6", ok: tok("--hit"), bad: tok("--t-clue"), flash: tok("--t-history") };
          const f = still ? CYCLE - 1 : t % CYCLE;
          const hits = f >= HIT2 ? 2 : f >= HIT1 ? 1 : 0;
          const impact = (f >= HIT1 && f < HIT1 + 5) || (f >= HIT2 && f < HIT2 + 5);
          ox = impact && !still ? (f % 2 ? 1 : -1) : 0;
          g.clearRect(0, 0, W, H);
          // eye: almond outline, white, iris, pupil
          for (let x = -20; x <= 20; x++) {
            const hh = Math.round(10 * Math.pow(1 - (x / 20) ** 2, 0.75));
            for (let y = -hh; y <= hh; y++) px(EX + x, EY + y, (y === -hh || y === hh) ? C.ink : C.white);
          }
          const tumorGrow = hits === 2 ? Math.min(1, (f - HIT2) / 14) : 0;
          for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) {
            const d = Math.hypot(x, y);
            if (d > 8) continue;
            let c = d > 6.5 ? C.irisDark : C.iris;
            if (d <= 3.6) c = C.pupil;
            if (tumorGrow > 0 && d <= 3.6 + tumorGrow * 3.2) c = (x * 3 + y * 5) % 7 === 0 ? C.tumorDot : C.tumor;   // white pupil spreading
            px(EX + x, EY + y, c);
          }
          if (hits < 2) { px(EX + 2, EY - 3, C.white); px(EX + 3, EY - 3, C.white); px(EX + 2, EY - 2, C.white); }   // catchlight
          // the sword swings in for each hit
          const swing = (start) => { const p = (f - (start - 8)) / 8; if (p >= 0 && p <= 1.4) sword(Math.min(1, p)); };
          if (!still) { swing(HIT1); swing(HIT2); }
          if (impact) for (const [dx, dy] of [[-3, -3], [3, -3], [-4, 1], [4, 1], [0, -5]]) px(EX + 18 + dx, EY - 6 + dy, C.flash);
          // "1" / "2" pops up after each hit
          const pop = hits ? f - (hits === 2 ? HIT2 : HIT1) : 99;
          if (pop < 20 && !still) DIGIT[String(hits)].forEach((row, ry) => [...row].forEach((v, rx) => { if (v === "#") px(EX + 24 + rx, EY - 12 - Math.floor(pop / 4) + ry, C.bad); }));
          // the two RB1 copies under the eye
          [0, 1].forEach(i => {
            const lost = hits > i, x0 = EX - 9 + i * 12;
            for (let x = 0; x < 7; x++) for (let y = 0; y < 4; y++) px(x0 + x, 40 + y, lost ? C.bad : C.ok);
            if (lost) for (let k = 0; k < 4; k++) { px(x0 + 1 + k, 40 + k, C.white); px(x0 + 5 - k, 40 + k, C.white); }
          });
          const label = hits === 0 ? ["Two working copies of RB1", "normal eye"]
                      : hits === 1 ? ["First hit: one copy lost", "the other copy still works, so the eye is fine"]
                      : ["Second hit: both copies lost", "retinoblastoma, seen as a white pupil"];
          if (kEl.textContent !== label[0]) { kEl.textContent = label[0]; sEl.textContent = label[1]; }
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
        },
        summary: `Don't you just love it when scientists name proteins after the disease they were discovered in? Not so fast! The name rarely tells the whole story. The retinoblastoma protein, Rb, was named for the eye tumor that led to its discovery, but it isn't an eye protein at all. It's one of the main brakes on the cell cycle in almost every cell in the body: it holds E2F in check so cells can't move from G1 into S phase until they're ready. That's why losing it shows up in so many tumors besides retinoblastoma, including osteosarcoma, soft tissue sarcomas, melanoma, and small cell lung and bladder cancers, and why every hint in this case was a different cancer.

The big idea here is Knudson's two-hit hypothesis. A cell needs to lose both copies of RB1 to become a tumor. In the heritable form, every cell already starts with one hit from a germline variant, so it only takes one more random hit in a retinal cell. That happens often, which is why heritable retinoblastoma shows up earlier, is often bilateral or multifocal, and comes with lifelong risks in other tissues. In the non-heritable form, both hits have to happen by chance in the same retinal cell, so it's usually later, unilateral, and only one tumor. This is how a condition can be inherited in an autosomal dominant pattern while being recessive at the level of the cell.

About 30 to 40% of retinoblastoma is heritable, and roughly three quarters of germline variants are new in the child, so most children with heritable retinoblastoma have no family history. Every child with bilateral disease is assumed to have the heritable form, and about 15% of children with a single tumor do too, which is why germline testing is offered to everyone with retinoblastoma.

That was the family photo in hint 5: retinoblastoma is sometimes first noticed in a picture. Instead of the usual red-eye from the camera flash, the affected eye shows a white pupil (leukocoria), because the flash is reflecting off the tumor instead of the retina.`,
        facts: [
          ["Gene", "RB1 on chromosome 13 (13q14.2), encoding the retinoblastoma protein (Rb), a cell cycle regulator"],
          ["Inheritance", "Autosomal dominant, with penetrance over 90% for most variants; about 75% of germline variants are de novo"]
        ],
        counsel: [
          "Each child of a person with heritable retinoblastoma has a 50% chance of inheriting the variant. Prenatal and preimplantation testing are available, and newborns at risk should start eye exams right away",
          "Siblings and other relatives can have targeted testing. Those who test negative can skip the frequent eye exams under anesthesia",
          "Radiation sharply increases the risk of second cancers, so treatment avoids it when possible, and CT scans and other unnecessary radiation should be limited for life",
          "Survivors need lifelong awareness of second cancers: new bone pain or lumps, skin checks for melanoma, and avoiding smoking, which adds to the lung and bladder cancer risk",
          "A small number of families have low-penetrance variants, where some carriers never develop tumors, so a negative family history doesn't rule out heritable disease"
        ],
        sources: [
          ["GeneReviews: Retinoblastoma (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1452/"],
          ["Genetics of retinoblastoma: an overview (PMC review, 2025)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC12469762"],
          ["Second malignancies in retinoblastoma survivors (PMC review)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7266051"]
        ],
        pearl: "<b>Dominant in families, recessive in cells:</b> a person inherits one broken RB1 copy (autosomal dominant), but a tumor only forms when a cell loses the second copy too. Heritable: early, bilateral, multifocal. Non-heritable: later, unilateral, single tumor."
      }
    }
);
