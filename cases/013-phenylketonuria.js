// Generdle case 013: Phenylketonuria
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "pku",
      chromosome: "12",
      // BH4 cofactor defects and milder PAH deficiency: same high Phe, different cause or severity
      yellow: ["m0016543", "m0850519", "m0009863", "m0009862", "m0100186", "m0009908", "m0019335"],
      notes: {
        m0016543: "Very close: BH4 defects also raise phenylalanine, but this boy's pterins and DHPR activity are normal.",
        m0850519: "Very close: BH4 defects also raise phenylalanine, but this boy's pterins and DHPR activity are normal.",
        m0009863: "Very close: PTPS deficiency also raises phenylalanine, but this boy's pterins are normal.",
        m0009862: "Very close: DHPR deficiency also raises phenylalanine, but this boy's DHPR activity is normal.",
        m0100186: "Very close: GTPCH deficiency also raises phenylalanine, but this boy's pterins are normal.",
        m0009908: "Very close: PCBD deficiency also raises phenylalanine, but this boy's pterins are normal.",
        m0019335: "Close: same enzyme, but mild HPA doesn't push phenylalanine anywhere near this high or cause this much damage.",
        msud: "Not quite: another amino acid disorder with a telltale smell, but it's sweet like syrup, not musty.",
        tyrosinemia: "Not quite: another amino acid disorder, but it hits the liver and kidneys first, and tyrosine would be high, not low-normal.",
        m0018910: "Not quite: the light skin and hair fit, but albinism doesn't cause developmental delay or a musty smell.",
        m0043209: "Not quite: the light skin and hair fit, but albinism doesn't cause developmental delay or a musty smell.",
        angelman: "Not quite: delay and fair coloring can fit Angelman, but not the eczema, the smell, or the family history."
      },
      hints: [
        { type: "referral",
          text: "A 10-month-old boy is referred to genetics for global developmental delay. He is not yet sitting without support and has had a persistent eczematous rash since 3 months of age." },
        { type: "family",
          text: "He was born at home at 39 weeks after an uncomplicated pregnancy, attended by a family friend. He did not receive vitamin K, a newborn hearing screen, pulse oximetry screening, or a heel-stick blood test. He was first seen by a pediatrician at 6 months. He has one healthy older sister." },
        { type: "inheritance",
          text: "The genetic counselor draws the family pedigree.",
          pedigree: {
            alt: "Four-generation pedigree. Generation I: paternal great-grandparents. Generation II: the paternal grandfather; his brother, who is affected and deceased (born 1948, lived in a care facility); the paternal grandmother; and the maternal grandparents, all unaffected. Generation III: the father and mother, unaffected. Generation IV: an unaffected older sister and the affected proband.",
            people: [
              { id: "ggf", sex: "M", gen: 0, x: 0.5 },
              { id: "ggm", sex: "F", gen: 0, x: 1.5 },
              { id: "gunc", sex: "M", gen: 1, x: 0, aff: true, dec: true, label: "b. 1948, care facility" },
              { id: "pgf", sex: "M", gen: 1, x: 1 },
              { id: "pgm", sex: "F", gen: 1, x: 2 },
              { id: "mgf", sex: "M", gen: 1, x: 3.5 },
              { id: "mgm", sex: "F", gen: 1, x: 4.5 },
              { id: "dad", sex: "M", gen: 2, x: 1.5 },
              { id: "mom", sex: "F", gen: 2, x: 4 },
              { id: "sis", sex: "F", gen: 3, x: 2.25 },
              { id: "pro", sex: "M", gen: 3, x: 3.25, aff: true, proband: true }
            ],
            couples: [
              { a: "ggf", b: "ggm", kids: ["gunc", "pgf"] },
              { a: "pgf", b: "pgm", kids: ["dad"] },
              { a: "mgf", b: "mgm", kids: ["mom"] },
              { a: "dad", b: "mom", kids: ["sis", "pro"] }
            ]
          } },
        { type: "history",
          text: "In 1934, a Norwegian mother brought her two children with intellectual disability to a physician-chemist in Oslo. When he added ferric chloride to their urine, it turned green. Nearly 30 years later, an American microbiologist whose own son had intellectual disability and whose niece had this condition developed a test using a few drops of blood dried on filter paper." },
        { type: "clinic",
          text: "On exam, he has fair skin, very light blond hair, and blue eyes, unlike both of his parents, who have dark hair. His mother says his diapers and skin have a musty, \"mousy\" smell." },
        { type: "testing",
          text: "Plasma phenylalanine is **1,450 µmol/L** (normal <120). Tyrosine is low-normal. Pterin analysis and DHPR activity are normal. Sequencing identifies biallelic pathogenic variants in PAH." }
      ],
      reveal: {
        name: "Phenylketonuria",
        alt: "Classic PKU (PAH deficiency)",
        // "mouse": a little pixel mouse sits still while green smell lines wiggle up off of it.
        art: function (host, { tok }) {   // this case's animation
          host.innerHTML = `<div role="img" aria-label="Animation: a small pixel mouse sits with its tail swishing and whiskers twitching while wavy green smell lines rise up off of it" style="display:flex;justify-content:center">
              <canvas width="64" height="44"></canvas>
            </div>`;
          const cv = host.querySelector("canvas"), g = cv.getContext("2d");
          const W = 64, H = 44;
          const scale = Math.max(1, Math.min(5, Math.floor((host.clientWidth || 320) / W)));
          cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px"; cv.style.imageRendering = "pixelated";
          const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
          const px = (x, y, c, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), 1, 1); g.globalAlpha = 1; };
          // an original side-view mouse facing right: d = outline, b = fur, p = pink ear/nose, e = eye
          const MOUSE = [
            "............dd......",
            "...........dppd.....",
            "......ddddddppdd....",
            "....ddbbbbbbddbbd...",
            "...dbbbbbbbbbbbebd..",
            "..dbbbbbbbbbbbbbbbd.",
            "..dbbbbbbbbbbbbbbbbp",
            "..dbbbbbbbbbbbbbbbd.",
            "...dbbbbbbbbbbbddd..",
            "....dddddddddddd....",
            ".....dd......dd....."
          ];
          const sx = 24, sy = 29;                      // mouse position (top-left of sprite)
          const VENTS = [sx + 6, sx + 11, sx + 16];     // where the smell lines start
          let t = 0, last = 0;
          function frame(now) {
            if (!host.isConnected) return;
            if (now - last > 70 || still) {
              last = now; t += 1;
              const C = { bg: tok("--surface"), ink: tok("--ink"), fur: tok("--muted"), pink: tok("--t-clue"), stink: tok("--hit"), ground: tok("--line") };
              g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
              // ground
              for (let x = 4; x < W - 4; x++) px(x, sy + MOUSE.length, C.ground);
              // smell lines: wavy columns that drift upward and fade out
              VENTS.forEach((vx, i) => {
                for (let k = 0; k < 22; k++) {
                  const y = sy - 2 - k;
                  const phase = (still ? 0 : t * 0.35) + k * 0.55 + i * 2;
                  const x = vx + Math.round(Math.sin(phase) * 1.6) + (i - 1) * k * 0.15;
                  const fade = 1 - k / 22;
                  if ((k + (still ? 0 : Math.floor(t / 2)) + i) % 7 < 5) px(x, y, C.stink, Math.max(0.15, fade));
                }
              });
              // tail swishes behind the mouse
              for (let k = 0; k < 9; k++) {
                const tx = sx + 2 - k, ty = sy + 8 - Math.round(Math.sin((still ? 0 : t * 0.25) + k * 0.6) * 1.5 + k * 0.3);
                px(tx, ty, C.pink);
              }
              // body
              MOUSE.forEach((row, y) => [...row].forEach((ch, x) => {
                if (ch === "d") px(sx + x, sy + y, C.ink);
                else if (ch === "b") px(sx + x, sy + y, C.fur);
                else if (ch === "p") px(sx + x, sy + y, C.pink);
                else if (ch === "e") px(sx + x, sy + y, C.ink);
              }));
              // whiskers twitch
              const w = still ? 0 : (Math.floor(t / 5) % 3 === 0 ? -1 : 0);
              [[1, -1], [1, 0], [1, 1]].forEach(([dx, dy], j) => {
                for (let k = 1; k <= 3; k++) px(sx + MOUSE[0].length - 1 + k * dx, sy + 6 + dy * k * 0.7 + (j === 1 ? 0 : w), C.ink, 0.7);
              });
            }
            if (!still) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        },
        summary: `As far as we have come in medicine, we still struggle tremendously with describing different symptoms. What is a boggy prostate? What exactly is a 6/10 pain? What the heck does mousy actually smell like?

Phenylketonuria (PKU) is an autosomal recessive deficiency of phenylalanine hydroxylase (PAH), the liver enzyme that converts phenylalanine (Phe) to tyrosine. Without it, Phe from dietary protein builds up in the blood and brain and is neurotoxic, while tyrosine becomes an essential amino acid. Untreated classic PKU (Phe usually >1,200 µmol/L) leads to profound, irreversible intellectual disability, seizures, behavioral problems, eczema, and a musty odor from phenylacetate in the urine and sweat. Less tyrosine and Phe's interference with melanin synthesis leave kids fairer than their families. Caught on newborn screening and treated from the first weeks of life, the same child can have normal cognition.

That's why this case hinges on hint 2. Nothing in the delay or the eczema points anywhere specific, but the missing heel stick means he never got the screen that would have caught this in his first days. The pedigree adds a paternal great-uncle born in 1948, before newborn screening existed, who lived in a care facility: a skip pattern with unaffected parents that fits autosomal recessive inheritance. The Origins hint is Asbjørn Følling, who found phenylpyruvic acid in the urine of the Egeland children, and Robert Guthrie, whose dried blood spot test launched newborn screening in the early 1960s. Hint 5 is the famous smell and the fair coloring, and hint 6 seals it: a very high Phe, normal pterins and DHPR to rule out a BH4 cofactor defect, and biallelic PAH variants.`,
        facts: [
          ["Gene", "PAH on chromosome 12 (12q23.2), encoding phenylalanine hydroxylase"],
          ["Inheritance", "Autosomal recessive"]
        ],
        counsel: [
          "PKU is preventable: a Phe-restricted, low-protein diet with Phe-free medical formula, started as early as possible, prevents the intellectual disability. Treatment is lifelong, with a target blood Phe of 120–360 µmol/L at all ages.",
          "Newborn screening is the reason PKU outcomes changed. Families who decline screening, or babies born outside a hospital, can miss it, so ask about it and offer testing whenever a child's screening history is unclear.",
          "Damage that has already happened is not reversible, but starting the diet now still helps behavior, seizures, and the skin, and prevents further harm.",
          "Both parents are carriers, so each pregnancy has a 25% chance of PKU. His unaffected older sister has a 2/3 chance of being a carrier. Prenatal or preimplantation testing is possible once both PAH variants are known.",
          "Maternal PKU: a woman with PKU whose Phe is high in pregnancy risks microcephaly, intellectual disability, and heart defects in her baby, even if the baby doesn't have PKU. Girls with PKU need counseling to get Phe into range before conception.",
          "Some people respond to sapropterin (a synthetic form of the BH4 cofactor), and pegvaliase is an option for adults. Avoid aspartame, which contains Phe."
        ],
        pearl: "Next time you pick up a can of diet soda, look for the warning \"Phenylketonurics: contains phenylalanine.\" That's the aspartame.",
        sources: [
          ["GeneReviews: Phenylalanine Hydroxylase Deficiency (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1504/"],
          ["ACMG practice guideline: PAH deficiency diagnosis and management (Vockley et al., 2014)", "https://www.nature.com/articles/gim2013157"],
          ["OMIM: Phenylketonuria (#261600)", "https://www.omim.org/entry/261600"]
        ]
      }
    }
);
