// Generdle case 015: Friedreich ataxia
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "friedreich",
      chromosome: "9",
      // the closest mimics: other inherited ataxias
      yellow: ["sca", "m0010188"],
      notes: {
        sca: "Close: another repeat-expansion ataxia, but the SCAs are autosomal dominant CAG disorders. Two unaffected parents, absent reflexes, and a thick heart point elsewhere.",
        m0010188: "Very close: AVED is the classic Friedreich mimic, with the same ataxia, areflexia, and Babinski signs. But it's a TTPA problem with low vitamin E, and the heart is usually spared.",
        at: "Not quite: another childhood-onset recessive ataxia, but you'd expect telangiectasias, infections, and a high AFP, not a thick heart.",
        m0015626: "Not quite: the high arches, hammer toes, and lost reflexes fit, but CMT doesn't cause ataxia from the cerebellar pathways, extensor plantars, or cardiomyopathy.",
        m0007309: "Not quite: the high arches, hammer toes, and lost reflexes fit, but CMT doesn't cause ataxia from the cerebellar pathways, extensor plantars, or cardiomyopathy.",
        huntington: "Not quite: another repeat expansion that runs in families, but HD is dominant, starts in adulthood, and causes chorea rather than this ataxia."
      },
      hints: [
        { type: "referral",
          text: "A mother brings her 12-year-old son to a genetic counselor after his pediatrician noticed a wide-based, unsteady gait. He has been stumbling more in gym class over the past year. His paternal grandfather is deceased." },
        { type: "clinic",
          text: "On exam, his ankle reflexes are absent, but both plantar responses are extensor. Vibration and position sense are reduced in his feet. His speech is mildly slurred, and his eyes make small, jerky movements when he tries to hold his gaze." },
        { type: "clinic",
          text: "He has high arches and hammer toes in both feet, and a mild scoliosis. An echocardiogram shows concentric left ventricular hypertrophy." },
        { type: "history",
          text: "In 1863, a German physician described several young patients from a few families whose walking slowly worsened, starting around adolescence. At autopsy, he found that the back columns of their spinal cords had wasted away." },
        { type: "family",
          text: "His paternal grandfather began using a wheelchair in his early 20s and died of heart failure at 37. The boy's parents and his older sister have no symptoms.",
          pedigree: {
            alt: "Three-generation pedigree. Generation I: paternal grandfather, affected and deceased (wheelchair in his 20s, died at 37 of heart failure); paternal grandmother and maternal grandparents, unaffected. Generation II: father and mother, unaffected. Generation III: an unaffected older sister and the affected proband.",
            people: [
              { id: "pgf", sex: "M", gen: 0, x: 0, aff: true, dec: true, label: "wheelchair 20s, d. 37" },
              { id: "pgm", sex: "F", gen: 0, x: 1 },
              { id: "mgf", sex: "M", gen: 0, x: 2.5 },
              { id: "mgm", sex: "F", gen: 0, x: 3.5 },
              { id: "dad", sex: "M", gen: 1, x: 0.5 },
              { id: "mom", sex: "F", gen: 1, x: 3 },
              { id: "sis", sex: "F", gen: 2, x: 1.25 },
              { id: "pro", sex: "M", gen: 2, x: 2.25, aff: true, proband: true }
            ],
            couples: [
              { a: "pgf", b: "pgm", kids: ["dad"] },
              { a: "mgf", b: "mgm", kids: ["mom"] },
              { a: "dad", b: "mom", kids: ["sis", "pro"] }
            ]
          } },
        { type: "testing",
          text: "Repeat expansion testing of FXN shows **750** and **950** GAA repeats in intron 1 (normal ≤33)." }
      
],
      reveal: {
        name: "Friedreich ataxia",
        alt: "FXN GAA repeat expansion",
        // "hammer toe": a pixel foot (with a nice high arch) whose big toe is a literal hammer, tapping a nail
        // into the floor. Four taps, then a new nail.
        art: function (host, { tok }) {   // this case's animation
          host.innerHTML = `<div role="img" aria-label="Animation: a pixel foot with a high arch whose big toe is a hammer. The toe-hammer swings up and taps a nail into the floor, with a little spark on each hit." style="display:flex;justify-content:center">
              <canvas width="84" height="48"></canvas>
            </div>`;
          const cv = host.querySelector("canvas"), g = cv.getContext("2d");
          const W = 84, H = 48;
          const scale = Math.max(1, Math.min(5, Math.floor((host.clientWidth || 320) / W)));
          cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px"; cv.style.imageRendering = "pixelated";
          g.imageSmoothingEnabled = false;
          const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
          const FLOOR = 41, PIVOT = [53, 32], NAIL_X = 67;
          const FOOT = [[20, 0], [31, 0], [31, 21], [38, 25], [46, 28], [53, 30], [55, 33], [55, 38], [46, 38], [41, 35], [34, 34], [27, 35], [22, 38], [15, 38], [12, 35], [13, 29], [17, 24], [20, 20]];
          let t = 0, last = 0, nail = 0;
          // swing angle over one tap (16 ticks): wind up, then snap down
          const angle = (k, end) => k < 10 ? -0.9 * Math.sin((k / 10) * Math.PI / 2) : -0.9 + (end + 0.9) * Math.min(1, (k - 10) / 5);
          function frame(now) {
            if (!host.isConnected) return;
            if (now - last > 55 || still) {
              last = now; t += 1;
              const C = { bg: tok("--surface"), ink: tok("--ink"), skin: tok("--stain-soft"), metal: tok("--muted"),
                          wood: tok("--near"), floor: tok("--line"), spark: tok("--t-clue") };
              const k = still ? 15 : t % 16;
              if (!still && k === 15) nail = (nail + 1) % 5;
              g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
              g.fillStyle = C.floor; g.fillRect(0, FLOOR, W, 2);
              // nail sinks a pixel per tap (the hammer face lands on its head)
              const nailTop = FLOOR - 5 + Math.min(nail, 4);
              g.fillStyle = C.metal; g.fillRect(NAIL_X - 2, nailTop, 5, 1); g.fillRect(NAIL_X, nailTop + 1, 1, FLOOR - nailTop - 1);
              // foot
              g.beginPath(); FOOT.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath();
              g.fillStyle = C.skin; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1; g.stroke();
              // little toes
              g.fillStyle = C.ink; [[47, 31], [50, 31]].forEach(([x, y]) => g.fillRect(x, y, 1, 3));
              // the big toe is a hammer
              const a = angle(k, Math.min(nail, 4) * 0.07);
              g.save(); g.translate(PIVOT[0], PIVOT[1]); g.rotate(a);
              g.fillStyle = C.wood; g.fillRect(0, -1, 12, 2);           // handle
              g.fillStyle = C.ink; g.fillRect(11, -5, 6, 9);            // head outline
              g.fillStyle = C.metal; g.fillRect(12, -4, 4, 7);          // head
              g.restore();
              // spark on impact
              if (k >= 15 || still) {
                g.fillStyle = C.spark;
                [[-6, -1], [-7, -3], [-5, 1], [6, -1], [7, -3], [5, 1]].forEach(([dx, dy]) => g.fillRect(NAIL_X + dx, nailTop + dy, 1, 1));
              }
            }
            if (!still) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        },
        summary: `We're running out of ideas for how to animate trinucleotide repeat expansions, so please enjoy this well-thought-out animation instead!

Friedreich ataxia (FA) is the most common inherited ataxia, and it's autosomal recessive. Almost everyone with FA has an expanded GAA repeat in intron 1 of FXN on both copies of the gene. Unlike Huntington or fragile X, the repeat doesn't change the protein at all. It sits in an intron and silences the gene, so cells make too little frataxin, a mitochondrial protein needed to build iron-sulfur clusters. Without it, iron builds up in mitochondria and the cells that depend most on them start to fail: the dorsal root ganglia, the spinocerebellar and corticospinal tracts, the heart, and the pancreas.

That pattern explains the exam. Losing the sensory neurons takes out reflexes and position sense, while damage to the corticospinal tracts gives up-going toes. Absent ankle reflexes with a Babinski sign is the classic FA combination. Symptoms usually start between ages 10 and 15 with a clumsy, wide-based gait, followed by slurred speech, high arches, and scoliosis. Most people need a wheelchair 10 to 15 years after onset, and hypertrophic cardiomyopathy is the most common cause of death.

In this case, the paternal grandfather looked like he might point to a dominant condition. But healthy parents and an affected grandchild fit recessive inheritance just fine: the grandfather passed one expanded allele to the boy's father, who is a carrier, and the boy's mother turned out to be a carrier too. The Origins hint is Nikolaus Friedreich, who described the disease in Heidelberg in 1863 and found the wasted dorsal columns at autopsy. The gene wasn't found until 1996.`,
        facts: [
          ["Gene", "FXN (frataxin) on chromosome 9 (9q21.11)"],
          ["Inheritance", "Autosomal recessive. About 96% of people have biallelic GAA expansions; the rest have one expansion plus a point variant or deletion on the other allele."]
        ],
        counsel: [
          "Normal alleles have up to 33 GAA repeats. Disease alleles usually have 66 or more, most often 600–1,200. The shorter of the two expanded alleles correlates best with earlier onset and faster progression.",
          "Both of this boy's parents are obligate carriers, so each pregnancy has a 25% chance of FA. His unaffected older sister has a 2/3 chance of being a carrier. Carrier testing for minors is usually deferred until they can decide for themselves.",
          "His father's relatives can be offered cascade carrier testing. FA is on many expanded carrier screening panels, which matters for future partners.",
          "Lifelong cardiac follow-up (ECG and echo) and diabetes screening are part of care, since the heart is what usually limits life expectancy.",
          "Omaveloxolone (approved in 2023 for ages 16 and up) is the first FDA-approved treatment for FA. Physical therapy, orthopedic care for scoliosis and foot deformities, and speech therapy are the rest of the plan."
        ],
        pearl: "Absent ankle reflexes plus up-going toes narrows the differential fast: think Friedreich ataxia, vitamin E deficiency, B12 deficiency, and a few others where both the sensory nerves and the corticospinal tracts are hit.",
        sources: [
          ["GeneReviews: Friedreich Ataxia (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1281/"],
          ["OMIM: Friedreich Ataxia 1 (#229300)", "https://www.omim.org/entry/229300"],
          ["Friedreich's Ataxia Research Alliance (FARA)", "https://www.curefa.org/"]
        ]
      }
    }
);
