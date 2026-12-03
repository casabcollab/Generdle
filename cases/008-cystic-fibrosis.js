// Generdle case 008: Cystic fibrosis
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "cf",
      chromosome: "7",
      yellow: ["pcd", "m0010220", "m0009833"],
      notes: {
        pcd: "Close: also chronic lung infections and male infertility, but the sweat is normal and the problem is the cilia.",
        m0010220: "Close: also sinus and lung infections with blocked sperm, but no salty sweat and no pancreas problems.",
        m0009833: "Close: also pancreatic insufficiency in childhood, but think bone marrow failure, not salty sweat."
      },
      hints: [
        { type: "history",
          text: "In 1938, Dorothy Andersen, a pathologist at a children's hospital in New York City (the best city in the world), published a 55-page autopsy study of malnourished infants, describing this condition as its own disease for the first time. She called it “______ ______ of the pancreas,” which is where the condition gets its name today." },
        { type: "history",
          text: "In 1948, New York pediatrician Paul di Sant'Agnese noticed that children with this condition were being treated for heatstroke and dehydration far more often than other children." },
        { type: "history",
          text: "In 1989, Lap-Chee Tsui, John Riordan, and Francis Collins (former director of the NIH!) identified the gene on chromosome 7 and found its most common variant: a three-base deletion that removes a single phenylalanine from the protein. More than 2,000 variants are now known." },
        { type: "history",
          text: "By the early 1990s, median survival had reached about 29 years. New inhaled treatments included an enzyme that breaks down DNA in thick airway mucus and, by 1999, an inhaled antibiotic for Pseudomonas." },
        { type: "history",
          text: "In 2012, the first drug to target the defective chloride channel itself was approved. A triple combination followed in 2019 that works for about 90% of patients, and babies born today have a median predicted survival of 66 years. Gene editing and gene transfer are being studied as a cure for the rest." },
        { type: "history",
          text: "“Woe to the child who tastes salty from a kiss on the brow, for he is cursed and soon must die.” — an old European folk saying" }
      ],
      reveal: {
        name: "Cystic fibrosis",
        alt: "CFTR-related cystic fibrosis",
        // "airway": healthy vs CF airway lining. Healthy: CFTR lets chloride (and water) out, cilia beat in a watery layer,
        // thin mucus slides away. CF: the channel is blocked, the watery layer dries up, cilia stall, and thick mucus piles up.
        art: function (host, { tok }) {   // this case's animation

      const W = 128, H = 50, half = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation: a healthy airway where chloride flows out of the cells, cilia beat, and thin mucus is cleared, next to a cystic fibrosis airway where the blocked channel lets thick mucus pile up"></canvas>
        <div class="art-labels"><span><b>Healthy airway</b>chloride out, mucus clears</span><span><b>CF airway</b>channel blocked, mucus piles up</span></div>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(3, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      const px = (x, y, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), 1, 1); };
      const TOP = 38;                     // top of the epithelial cells
      let t = 0, last = 0;
      const CYCLE = 150;
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 60 || still) {
          last = now; t += 1;
          const C = { cell: tok("--band-light"), edge: tok("--band-dark"), nuc: tok("--stain"), cilia: tok("--brand"), water: tok("--stain-soft"),
                      chan: tok("--t-history"), cl: tok("--t-referral"), mucus: tok("--t-clinic"), mucusDark: "#2E6B3F", block: tok("--t-clue"), line: tok("--line") };
          const f = still ? CYCLE - 1 : t % CYCLE;
          g.clearRect(0, 0, W, H);
          for (let y = 3; y < H - 2; y++) px(half, y, C.line);
          for (const [x0, healthy] of [[2, true], [half + 2, false]]) {
            // watery layer the cilia beat in: deep when healthy, nearly gone in CF
            const wTop = healthy ? 26 : 34;
            for (let x = x0; x < x0 + 60; x++) for (let y = wTop; y < TOP; y++) px(x, y, C.water);
            // epithelial cells with nuclei and a CFTR channel on top of each
            for (let x = x0; x < x0 + 60; x++) for (let y = TOP; y < TOP + 8; y++) px(x, y, (x - x0) % 12 === 0 ? C.edge : C.cell);
            for (let k = 0; k < 5; k++) {
              const cx = x0 + 6 + k * 12;
              for (const [dx, dy] of [[-1, 3], [0, 3], [-1, 4], [0, 4]]) px(cx + dx - 2, TOP + dy, C.nuc);
              px(cx + 1, TOP, C.chan); px(cx + 2, TOP, C.chan);                       // the channel
              if (healthy) {
                // chloride ions drifting up out of the channel
                for (let j = 0; j < 2; j++) { const rise = (t * 0.5 + j * 6 + k * 3) % 12; px(cx + 1 + (j ? 1 : 0), TOP - 1 - rise, C.cl); }
              } else {
                px(cx + 1, TOP - 1, C.block); px(cx + 2, TOP - 2, C.block); px(cx + 2, TOP - 1, C.block); px(cx + 1, TOP - 2, C.block);   // blocked
              }
            }
            // cilia: beating in the healthy airway, flattened and stuck in CF
            for (let i = 0; i < 10; i++) {
              const bx = x0 + 3 + i * 6;
              if (healthy) {
                const ph = t * 0.35 - i * 0.7, swing = Math.sin(ph) * 4 + (Math.sin(ph) > 0 ? 1 : 0);
                for (let k = 0; k < 10; k++) { const q = k / 9; px(bx + swing * q * q, TOP - 1 - k, C.cilia); }
              } else {
                for (let k = 0; k < 4; k++) px(bx + k * 0.6, TOP - 1 - k * 0.5, C.cilia);
              }
            }
            if (healthy) {
              // a thin sheet of mucus riding on the cilia tips, carried away to the right
              for (let b = 0; b < 3; b++) {
                const mx = x0 + ((b * 22 + t * 0.7) % 60);
                for (let dx = 0; dx < 9; dx++) { const xx = mx + dx; if (xx < x0 + 60) { px(xx, 24, C.mucus); px(xx, 25, C.mucus); } }
              }
            } else {
              // thick mucus that keeps building up and never moves
              const grow = Math.min(1, f / 90), hgt = Math.round(3 + 15 * grow);
              for (let x = x0; x < x0 + 60; x++) {
                const bump = Math.round(Math.sin((x - x0) * 0.35) * 2 + Math.sin((x - x0) * 0.13 + 1) * 2);
                const top = 34 - hgt - bump;
                for (let y = top; y < 34; y++) px(x, y, (x * 7 + y * 3) % 11 === 0 ? C.mucusDark : C.mucus);
              }
            }
          }
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
        },
        summary: `Man, I just love medical history. Not only because of how interesting it is, but also because it has always helped me remember important details about certain diseases. And indeed, few diseases have seen as many changes in treatment throughout the decades as cystic fibrosis.

It starts with folklore. That old European saying about the salty kiss is, of course, an outdated myth, born from a time when a child who wasted away young was seen as cursed. But it was describing something real: children with CF have very salty sweat. CF is caused by biallelic pathogenic variants in CFTR on chromosome 7, which encodes a chloride channel on epithelial cells. When the channel doesn't work, chloride stays trapped in sweat, and secretions in the lungs, pancreas, intestines, and reproductive tract turn thick and sticky.

The disease got its formal discovery in 1938, when Dorothy Andersen, a pathologist in New York City, described "cystic fibrosis of the pancreas" from autopsies of malnourished infants. In 1946, she showed it was inherited in an autosomal recessive pattern. In 1948, Paul di Sant'Agnese noticed children with CF being treated for heatstroke and dehydration during a heat wave, which led to the discovery of their salty sweat, and the sweat chloride test followed in 1959. It's still used today.

Treatment changed decade by decade. In the first half of the 20th century, median survival was about 5 years, and care meant nutrition and fighting infections. The Cystic Fibrosis Foundation was founded in 1955, and specialized care centers spread through the 1960s and 1970s. The gene was found in 1989, and by the early 1990s median survival had reached about 29 years, helped by inhaled dornase alfa to break down thick mucus and inhaled tobramycin for Pseudomonas. Then came the biggest leap: CFTR modulators, drugs that fix the faulty channel itself. Ivacaftor arrived in 2012, and the 2019 triple combination (elexacaftor-tezacaftor-ivacaftor) works for anyone with at least one copy of F508del, about 90% of patients. Babies born today have a median predicted survival of 66 years, and gene editing and gene transfer research aims to reach the remaining 10%.

Fun fact: Francis Collins, one of the scientists who found the CF gene in 1989, went on to lead the Human Genome Project and later served as director of the NIH. I saw him in person once but was too scared to go up and say hello!`,
        facts: [
          ["Gene", "CFTR on chromosome 7 (7q31.2), a chloride channel; F508del is the most common variant"],
          ["Inheritance", "Autosomal recessive"]
        ],
        counsel: [
          "For carrier parents, each pregnancy has a 1 in 4 chance of CF. Prenatal and preimplantation testing are available once both variants are known",
          "Carrier screening is offered to couples before or during pregnancy, and most US states screen newborns for CF, followed by a sweat test to confirm",
          "A person's specific CFTR variants decide which modulator they can take, so knowing the exact genotype matters for treatment, not just diagnosis",
          "Most men with CF are infertile because the vas deferens is absent (CBAVD), but sperm can usually be retrieved for IVF. Some men with milder CFTR variants have CBAVD as their only sign"
        ],
        sources: [
          ["Cystic fibrosis history milestones (Archives of Disease in Childhood)", "https://adc.bmj.com/content/111/4/309.full.pdf"],
          ["It Happened Here: Dr. Dorothy H. Andersen (NewYork-Presbyterian)", "https://www.nyp.org/healthmatters/it-happened-here-dr-dorothy-h-andersen"],
          ["The evolving treatment of cystic fibrosis (MDedge)", "https://mdedge.com/content/evolving-treatment-cystic-fibrosis-path-toward-normal-lifespan"],
          ["Understanding changes in life expectancy (Cystic Fibrosis Foundation)", "https://www.cff.org/managing-cf/understanding-changes-life-expectancy"]
        ],
        pearl: "<b>Genotype now guides treatment:</b> CFTR modulators are variant-specific. One copy of F508del qualifies most people for the 2019 triple combination, so the exact variants matter as much for therapy as for diagnosis."
      }
    }
);
