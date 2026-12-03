// Generdle case 004: Duchenne muscular dystrophy
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "dmd",
      chromosome: "X",
      yellow: ["sma", "m0009673", "m0009672", "pompe"],
      notes: {
        bmd: "Very close: same gene, but Becker deletions keep the reading frame, so symptoms start later and are milder.",
        lgmd: "Close: also proximal weakness and a high CK, but it's a different set of genes, usually autosomal recessive.",
        dm1: "Close: also a muscular dystrophy, but think myotonia, facial weakness, and anticipation.",
        m0016097: "Close: right gene, but this case is a boy, not a carrier female.",
        sma: "Close: also proximal weakness and late walking, but SMA comes from motor neurons, the CK is only mildly up, and the calves aren't big.",
        m0009673: "Close: also proximal weakness, but SMA comes from motor neurons, the CK is only mildly up, and the calves aren't big.",
        m0009672: "Close: also proximal weakness, but SMA comes from motor neurons, the CK is only mildly up, and the calves aren't big.",
        pompe: "Close: Pompe also raises AST, ALT, and CK with proximal weakness, but it's autosomal recessive. Check the pedigree.",
        wilson: "Hepatology already ruled this out. Where else do AST and ALT come from?"
      },
      hints: [
        { type: "referral",
          text: "A 3-year-old boy is referred to genetics by hepatology. Preoperative labs before tympanostomy tubes showed AST and ALT **about 10 times the upper limit of normal**, and they stayed elevated on repeat testing. Abdominal ultrasound, hepatitis serologies, and a workup for Wilson disease and alpha-1 antitrypsin deficiency were all normal. Hepatology suspects an inherited metabolic liver disease." },
        { type: "clinic",
          text: "Exam shows bilateral calf enlargement that feels firm and rubbery. When asked to stand up from the floor, he rolls prone, widens his stance, and pushes his hands up his thighs to rise. Gait is waddling with some toe walking." },
        { type: "family", quote: true,
          text: "“He didn't walk until 18 months, and he falls way more than his friends. He can't jump with both feet or keep up when they run. He was a late talker too.”" },
        { type: "inheritance",
          text: "The genetic counselor draws the family pedigree.",
          pedigree: {
            alt: "Three-generation pedigree. Generation I: maternal grandparents, unaffected. Generation II: the mother, her unaffected sister, and her brother, who is affected and deceased (wheelchair at 12, died at 19); the father marries in. Generation III: an unaffected older sister and the affected proband.",
            people: [
              { id: "gf", sex: "M", gen: 0, x: 1.5 },
              { id: "gm", sex: "F", gen: 0, x: 2.5 },
              { id: "dad", sex: "M", gen: 1, x: 0 },
              { id: "mom", sex: "F", gen: 1, x: 1 },
              { id: "aunt", sex: "F", gen: 1, x: 2.25 },
              { id: "uncle", sex: "M", gen: 1, x: 3.5, aff: true, dec: true, label: "d. 19y" },
              { id: "sis", sex: "F", gen: 2, x: 0 },
              { id: "pro", sex: "M", gen: 2, x: 1, aff: true, proband: true }
            ],
            couples: [
              { a: "gf", b: "gm", kids: ["mom", "aunt", "uncle"] },
              { a: "dad", b: "mom", kids: ["sis", "pro"] }
            ]
          } },
        { type: "history",
          text: "In 1851, a London physician described eight boys from three families with progressive weakness, years before the French neurologist whose name the condition now carries. The gene responsible is the largest in the human genome, at about 2.2 megabases, and transcribing it takes about 16 hours." },
        { type: "testing",
          text: "Serum CK is **18,000 U/L**. Deletion/duplication analysis (MLPA) identifies a hemizygous deletion of exons 45–50." }
      ],
      reveal: {
        name: "Duchenne muscular dystrophy",
        alt: "DMD-related dystrophinopathy",
        // "exonskip": an 8-bit runner on a row of exons. Without treatment he jumps the deleted exons 45-50, lands on
        // exon 51 and hits a STOP (frameshift). Then an antisense oligo covers exon 51, he jumps over it too, and makes it to the end.
        art: function (host, { tok }) {   // this case's animation

      const W = 128, H = 50;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation of exon skipping: a pixel runner jumps the deleted exons 45 to 50, lands on exon 51 and hits a stop sign; then a drug covers exon 51, he jumps over it as well, lands on exon 52, and runs to the end"></canvas>
        <div class="art-labels" style="grid-template-columns: 1fr"><span><b class="ex-k">Deletion of exons 45–50</b><span class="ex-s">reading frame breaks, premature stop</span></span></div>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const kEl = host.querySelector(".ex-k"), sEl = host.querySelector(".ex-s");
      const scale = Math.max(1, Math.min(3, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      const px = (x, y, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), 1, 1); };
      const FONT = { "0": ["###","#.#","#.#","#.#","###"], "1": [".#.","##.",".#.",".#.","###"], "2": ["###","..#","###","#..","###"],
        "3": ["###","..#","###","..#","###"], "4": ["#.#","#.#","###","..#","..#"], "5": ["###","#..","###","..#","###"],
        "S": ["###","#..","###","..#","###"], "T": ["###",".#.",".#.",".#.",".#."], "O": ["###","#.#","#.#","#.#","###"],
        "P": ["###","#.#","###","#..","#.."], "-": ["...","...","###","...","..."] };
      const text = (str, x, y, c) => [...str].forEach((ch, i) => (FONT[ch] || []).forEach((row, ry) => [...row].forEach((v, rx) => { if (v === "#") px(x + i * 4 + rx, y + ry, c); })));
      const RUN = [["..##..", "..##..", ".####.", "#.##.#", "..##..", "..##..", ".#..#.", "#....#"],
                   ["..##..", "..##..", ".####.", "#.##.#", "..##..", "..##..", "..##..", ".#.#.."]];
      const JUMP = ["..##..", "#.##.#", ".####.", "..##..", "..##..", ".#..#.", "#....#", "......"];
      const OUCH = ["#.##..", ".###..", "..###.", "..##.#", "..##..", "..##..", ".#..#.", "#....#"];   // knocked back
      const SIGN = ["..###..", ".#####.", "#######", "#.....#", "#######", ".#####.", "..###.."], SIGN_X = 71;
      const TOP = 30;   // exon platforms start here
      const EX = { e44: [4, 22], e51: [62, 80], e52: [84, 102], e53: [106, 124] }, PIT = [24, 60];
      let t = 0, last = 0;
      const CYCLE = 170;
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 55 || still) {
          last = now; t += 1;
          const C = { exon: tok("--stain"), on: tok("--surface"), intron: tok("--muted"), pit: tok("--line"), ink: tok("--ink"),
                      stop: tok("--t-family"), aso: tok("--t-history"), dim: tok("--band-empty"), good: tok("--hit") };
          const f = still ? 160 : t % CYCLE;
          const treated = f >= 62;
          g.clearRect(0, 0, W, H);
          // intron line + exon platforms
          for (let x = 2; x <= 126; x++) if (x < PIT[0] || x > PIT[1]) px(x, TOP + 4, C.intron);
          for (const [k, [a, b]] of Object.entries(EX)) {
            const skipped = k === "e51" && treated && f >= 72;
            for (let x = a; x <= b; x++) for (let y = TOP; y < TOP + 9; y++) px(x, y, skipped ? C.dim : C.exon);
            text(k.slice(1), (a + b) / 2 - 3, TOP + 2, skipped ? C.intron : C.on);
          }
          // the deleted exons: a dotted pit
          for (let x = PIT[0] + 1; x < PIT[1]; x += 2) { px(x, TOP, C.pit); px(x, TOP + 8, C.pit); }
          for (let y = TOP; y <= TOP + 8; y += 2) { px(PIT[0] + 1, y, C.pit); px(PIT[1] - 1, y, C.pit); }
          text("45-50", 33, TOP + 2, C.pit);
          // antisense oligo drops onto exon 51
          if (treated) { const ay = Math.min(TOP - 3, 2 + (f - 62) * 3); for (let x = 64; x <= 78; x++) { px(x, ay, C.aso); px(x, ay + 1, C.aso); } }
          // the runner: [x, feet y, sprite]
          let rx, ry, spr = RUN[Math.floor(t / 2) % 2], hit = false, done = false;
          const ground = TOP - 1;
          const arc = (p, x0, x1, h) => [x0 + (x1 - x0) * p, ground - Math.sin(p * Math.PI) * h];
          if (!treated) {
            if (f < 16) { rx = 4 + f; ry = ground; }
            else if (f < 32) { [rx, ry] = arc((f - 16) / 16, 20, 62, 14); spr = JUMP; }
            else if (f < 36) { rx = 62 + (f - 32); ry = ground; }                       // runs right into the sign
            else { rx = 64; ry = ground; spr = OUCH; hit = true; }
          } else {
            const s = f - 80;
            if (s < 0) { rx = 4; ry = ground; spr = RUN[0]; }
            else if (s < 16) { rx = 4 + s; ry = ground; }
            else if (s < 40) { [rx, ry] = arc((s - 16) / 24, 20, 88, 22); spr = JUMP; }
            else if (s < 66) { rx = Math.min(118, 88 + (s - 40) * 1.2); ry = ground; if (rx >= 118) { spr = RUN[0]; done = true; } }
            else { rx = 118; ry = ground; spr = RUN[0]; done = true; }
          }
          if (still) { rx = 118; ry = ground; spr = RUN[0]; done = true; }
          const flash = hit && Math.floor(t / 3) % 2;
          spr.forEach((row, yy) => [...row].forEach((v, xx) => { if (v === "#") px(rx + xx, ry - 7 + yy, flash ? C.stop : C.ink); }));
          // the stop sign on exon 51; in part 2 the falling ASO squashes it flat, then it's gone
          const asoY = treated ? Math.min(TOP - 3, 2 + (f - 62) * 3) : -99;
          const signTop = Math.max(ground - 13, asoY + 2);
          const squash = treated && f >= 71;
          if (!squash) {
            const hgt = ground - signTop + 1;                   // squeezes as the ASO pushes down
            const rows = [...SIGN.map(r => r), "...#...", "...#...", "...#...", "...#...", "...#...", "...#..."];
            rows.forEach((row, sy) => {
              const y = signTop + Math.floor(sy * hgt / rows.length);
              [...row].forEach((v, sx) => { if (v === "#") px(SIGN_X + sx, y, sy < 7 ? C.stop : C.intron); else if (sy === 3 && sx > 0 && sx < 6) px(SIGN_X + sx, y, C.on); });
            });
          } else if (f < 78 && !still) {
            for (const [dx, dy] of [[-3, -2], [9, -2], [-1, -5], [7, -5], [3, -7]]) px(SIGN_X + dx + (dx < 3 ? -1 : 1) * (f - 71) * 0.4, ground + dy - (f - 71) * 0.3, (f + dx) % 2 ? C.stop : C.aso);   // poof
          }
          if (hit) for (const [dx, dy] of [[-2, -12], [0, -14], [2, -12]]) px(SIGN_X - 2 + dx, ground + dy, C.stop);   // bonk
          if (done) { for (let i = 0; i < 6; i++) px(110 + i * 3, 8 + ((t + i) % 2), C.good); }  // little sparkle row
          const label = !treated ? ["Deletion of exons 45–50", "reading frame breaks, premature stop"]
                      : ["Exon 51 skipping", "frame restored, shorter dystrophin"];
          if (kEl.textContent !== label[0]) { kEl.textContent = label[0]; sEl.textContent = label[1]; }
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
        },
        summary: `Our fourth Generdle case is Duchenne muscular dystrophy, the most common inherited muscle disease in boys and our first X-linked case. It's caused by pathogenic variants in DMD, which encodes dystrophin, the protein that anchors the inside of each muscle fiber to the membrane around it. Without dystrophin, muscle fibers tear and break down every time they contract and are slowly replaced by fat and scar tissue.

Hint 1 was the trap. AST and ALT aren't liver-specific (silly hepatologists!); they leak out of damaged muscle too, so boys with Duchenne often get a full liver workup before anyone thinks to check a CK, which in Duchenne is usually 10 to 100 times normal. The rest of the case is the classic picture: late walking, frequent falls, and trouble running and jumping between ages 2 and 5. The calves look big and feel rubbery, which is pseudohypertrophy from fat and connective tissue rather than muscle. And there's the Gowers sign, where he "climbs" up his own legs to stand because his hip and thigh muscles are weak. Speech and learning delays are common too, because dystrophin is also made in the brain.

The pedigree shows X-linked recessive inheritance: an affected maternal uncle, with healthy women in between who may be carriers. Not every case is inherited, though. About a third of boys have a new variant, so a negative family history doesn't rule it out. Most variants are large deletions or duplications, which is why testing starts with deletion/duplication analysis before sequencing. His deletion of exons 45 to 50 disrupts the reading frame, which is what makes it Duchenne rather than the milder Becker. It also makes him a candidate for exon 51 skipping therapy.`,
        facts: [
          ["Gene", "DMD on Xp21.2, encoding dystrophin. At about 2.2 Mb and 79 exons, it's the largest gene in the human genome"],
          ["Inheritance", "X-linked recessive; about one third of cases are de novo"]
        ],
        counsel: [
          "His mother should be offered carrier testing for the exon 45–50 deletion. If she's a carrier, each son has a 50% chance of Duchenne and each daughter a 50% chance of being a carrier. Even if she tests negative, a small recurrence risk remains from germline mosaicism, so prenatal testing is still offered",
          "His sister and maternal aunt can have carrier testing too. Carrier women have about a 7 to 17% lifetime risk of cardiomyopathy, so carriers need periodic cardiac screening",
          "Tell the anesthesiologist before his ear tubes: succinylcholine and inhaled anesthetics can trigger life-threatening rhabdomyolysis and hyperkalemia in Duchenne",
          "Treatment starts with corticosteroids. His deletion makes him eligible for exon 51 skipping, and he may qualify for gene therapy depending on age and other factors",
          "He'll need regular cardiology and pulmonology follow-up, since cardiomyopathy and respiratory weakness develop over time, plus early developmental and learning support"
        ],
        sources: [
          ["GeneReviews: Dystrophinopathies (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1119/"],
          ["The human dystrophin gene requires 16 hours to be transcribed (Tennyson et al., 1995)", "https://pubmed.ncbi.nlm.nih.gov/7719347/"],
          ["Edward Meryon and muscular dystrophy (Journal of Medical Genetics)", "https://jmg.bmj.com/content/30/6/506"]
        ],
        pearl: "<b>Duchenne vs Becker:</b> same gene, different reading frame. Out-of-frame deletions make no working dystrophin, so Duchenne starts in early childhood and walking is usually lost in the early teens. In-frame deletions make a shorter, partly working dystrophin, so Becker starts later and most keep walking well past 16."
      }
    }
);
