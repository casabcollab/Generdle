// Generdle case 018: Familial hypercholesterolemia
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "m0005439",
      chromosome: "19",
      // FH subtypes that the answer list still keeps separate, plus the closest lipid mimics
      yellow: ["m0007750", "m0011369", "m0007751", "m0018328", "m0011374", "m0008863"],
      notes: {
        m0007750: "So close: this is the LDLR form of FH. We were looking for familial hypercholesterolemia itself, without naming the gene.",
        m0011369: "So close: this is the PCSK9 form of FH. We were looking for familial hypercholesterolemia itself, without naming the gene.",
        m0007751: "So close: this is the APOB form of FH. We were looking for familial hypercholesterolemia itself, without naming the gene.",
        m0018328: "Close: that's probably her mom! The patient herself is a heterozygote with the milder, intermediate form.",
        m0011374: "Close: autosomal recessive hypercholesterolemia (LDLRAP1) looks like severe FH, but it's recessive, and this family shows heterozygotes in every generation.",
        m0008863: "Close: sitosterolemia also causes xanthomas and early heart disease, but it's recessive and driven by plant sterols, not LDL.",
        m0008948: "Not quite: tendon xanthomas fit, but cerebrotendinous xanthomatosis is recessive and comes with cataracts, chronic diarrhea, and neurological problems.",
        m0008783: "Not quite: another inherited lipid disorder, but Tangier disease has almost no HDL and orange tonsils, not high LDL."
      },
      hints: [
        { type: "referral",
          text: "A 37-year-old female presents to the ER complaining of left shoulder and jaw pain, and a crushing substernal pain that \"feels like an elephant is sitting on her chest.\"" },
        { type: "family",
          text: "After recovering from a heart attack, she was referred to genetics and reveals in her appointment that she has a family history of heart attacks, including her older brother and her mom." },
        { type: "clinic",
          text: "Upon examination, the physician notices that she has mild xanthomas on her hands. The doctor asks her about them, and she says that her mom's are much worse." },
        { type: "history",
          text: "Arteries likely affected with the same symptom that characterizes this condition were first described in Leonardo da Vinci's drawings in 1508. He compared the arteries of an old man with those of a young child from their autopsies." },
        { type: "family",
          text: "While taking her pedigree, the patient reveals that her mom has early-onset coronary artery disease that began when she was 19. She and her brother do not have this." },
        { type: "inheritance",
          text: "This condition is the principal example of incomplete dominance in humans, with heterozygotes expressing an intermediate phenotype and homozygotes expressing a more severe phenotype." }
      ],
      reveal: {
        name: "Familial hypercholesterolemia",
        alt: "Heterozygous FH",
        // "flowers": the classic incomplete-dominance cross as a pixel garden. Two pink parents are crossed,
        // four seeds drop, and red, pink, pink and white flowers grow (1 : 2 : 1). Then each flower gets its FH
        // label: red = homozygous, pink = heterozygous, white = unaffected.
        art: function (host, { tok }) {   // this case's animation
          host.innerHTML = `<div class="fl" role="img" aria-label="Animation: two pink flowers are crossed. Four seeds drop and grow into one red, two pink and one white flower, a one to two to one ratio. Labels show red as homozygous FH with LDL above 500, pink as heterozygous FH with LDL above 190, and white as unaffected.">
              <div class="fl-title">PINK × PINK</div>
              <canvas width="100" height="72"></canvas>
              <div class="fl-ratio">1 : 2 : 1</div>
              <div class="fl-labels">
                <div><b style="color:#c0392b">HOMOZYGOUS</b><span>LDL &gt;500</span></div>
                <div><b style="color:#d4708f">HETEROZYGOUS</b><span>LDL &gt;190</span></div>
                <div><b style="color:#d4708f">HETEROZYGOUS</b><span>LDL &gt;190</span></div>
                <div><b>UNAFFECTED</b><span>LDL &lt;100</span></div>
              </div>
            </div>
            <style>
              .fl { max-width:340px; margin:0 auto; display:flex; flex-direction:column; align-items:center; gap:4px; font-family:var(--font-pixel-small); letter-spacing:.05em; color:var(--ink); }
              .fl-title { font-family:var(--font-pixel); font-size:12px; }
              .fl-ratio { font-size:12px; color:var(--muted); opacity:0; transition:opacity .5s; }
              .fl-labels { width:100%; display:grid; grid-template-columns:repeat(4,1fr); text-align:center; font-size:8px; line-height:1.5; opacity:0; transition:opacity .6s; }
              .fl-labels b { display:block; font-weight:400; }
              .fl-labels span { color:var(--muted); }
              .fl.show-ratio .fl-ratio, .fl.show-labels .fl-labels { opacity:1; }
            </style>`;
          const root = host.querySelector(".fl"), cv = host.querySelector("canvas"), g = cv.getContext("2d");
          const W = 100, H = 72;
          const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 320) / W)));
          cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px"; cv.style.imageRendering = "pixelated";
          const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
          const RED = "#c0392b", PINK = "#e89ab0", WHITE = "#f7f4ec", GOLD = "#e2b23a", STEM = "#4a8c3f";
          const px = (x, y, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), 1, 1); };
          // a 5-petal bloom; white petals get an ink outline so they show in light mode
          const PETALS = [[0, -3], [3, -1], [2, 2], [-2, 2], [-3, -1]];
          function flower(x, base, height, color, bloom, ink) {
            for (let y = 0; y < height; y++) px(x, base - y, STEM);
            if (height > 6) { px(x - 1, base - 4, STEM); px(x - 2, base - 5, STEM); px(x + 1, base - 6, STEM); px(x + 2, base - 7, STEM); }
            if (bloom <= 0) return;
            const cy = base - height - 3;
            if (bloom < 1) { g.fillStyle = STEM; g.fillRect(x - 1, cy, 3, 3); g.fillStyle = color; g.fillRect(x, cy, 1, 2); return; }   // bud
            if (color === WHITE) PETALS.forEach(([dx, dy]) => { g.fillStyle = ink; g.fillRect(x + dx - 2, cy + dy - 2, 5, 5); });
            PETALS.forEach(([dx, dy]) => { g.fillStyle = color; g.fillRect(x + dx - 1, cy + dy - 1, 3, 3); });
            g.fillStyle = GOLD; g.fillRect(x - 1, cy - 1, 3, 3);
          }
          const KIDS = [{ x: 14, c: RED }, { x: 38, c: PINK }, { x: 62, c: PINK }, { x: 86, c: WHITE }];
          const CYCLE = 130;   // ticks of 80 ms
          let t = 0, last = 0;
          function frame(now) {
            if (!host.isConnected) return;
            if (now - last > 80 || still) {
              last = now; t += 1;
              const f = still ? 110 : t % CYCLE;
              const C = { bg: tok("--surface"), ink: tok("--ink"), soil: tok("--line"), spark: GOLD };
              g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
              // soil strips
              g.fillStyle = C.soil; g.fillRect(24, 29, 52, 2); g.fillRect(4, 68, 92, 2);
              // parents
              flower(36, 28, 12, PINK, 1, C.ink); flower(64, 28, 12, PINK, 1, C.ink);
              // the cross: an X between them that flashes
              const flash = f >= 12 && f < 22 && f % 2 === 0;
              [[-2, -2], [-1, -1], [0, 0], [1, 1], [2, 2], [2, -2], [1, -1], [-1, 1], [-2, 2]].forEach(([dx, dy]) => px(50 + dx, 20 + dy, flash ? C.spark : C.ink));
              // seeds fall from the cross point to each spot
              if (f >= 22 && f < 36) {
                const p = (f - 22) / 14;
                KIDS.forEach(k => { const sx = 50 + (k.x - 50) * p, sy = 22 + (67 - 22) * p * p; px(sx, sy, C.ink); px(sx + 1, sy, C.ink); });
              }
              // kids grow, then bloom
              if (f >= 36) KIDS.forEach((k, i) => {
                const grow = Math.min(1, (f - 36 - i * 3) / 22);
                if (grow <= 0) return;
                const bloom = f >= 62 + i * 3 ? 1 : f >= 56 + i * 3 ? 0.5 : 0;
                flower(k.x, 67, Math.round(4 + 14 * grow), k.c, bloom, C.ink);
              });
              root.classList.toggle("show-ratio", f >= 74);
              root.classList.toggle("show-labels", f >= 86);
            }
            if (!still) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        },
        summary: `In high school, the classic example of incomplete dominance in my biology and genetics classes was always the flowers that can be red, white, or pink, with a phenotypic ratio of 1:2:1. When I learned about familial hypercholesterolemia, I thought that it was a way cooler example!

This condition is characterized by greatly increased LDL cholesterol, or low-density lipoprotein cholesterol. This causes buildup of atherosclerotic plaques in the arteries, and increases the risk for heart attack before the age of 50. If you're wondering what xanthomas are, so was I! These are cholesterol deposits that build up in places like the Achilles tendon or tendons of the hands, and look like fatty bumps.

As this condition follows a pattern of incomplete dominance, those who are homozygotes for the variant can have LDL cholesterol levels above 500 mg/dL, while heterozygotes tend to have levels above 190. Normal LDL is below 100 mg/dL.`,
        facts: [
          ["Gene", "APOB, LDLR, or PCSK9"],
          ["Inheritance", "Autosomal dominant with incomplete dominance"]
        ],
        counsel: [
          "A patient with biallelic variants in one of these three genes will have more severe symptoms with earlier onset than patients with one variant.",
          "Children of an affected heterozygote have a 50% chance of inheriting the affected allele, and all children of an affected homozygote will be at least heterozygous for this condition.",
          "Two heterozygous partners will have a 25% chance of having an unaffected child, a 50% chance of having a child with intermediate symptoms, and a 25% chance of having a more severely affected child."
        ],
        sources: [
          ["GeneReviews: Familial Hypercholesterolemia (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK174884/"],
          ["Case report (Acquire Publications)", "https://www.acquirepublications.org/Journal/CaseReports/Articles/JCRMH2300119"]
        ]
      }
    }
);
