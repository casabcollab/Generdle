// Generdle case 012: Myotonic dystrophy type 1
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "dm1",
      chromosome: "19",
      yellow: ["m0011266"],
      notes: {
        m0011266: "Very close: also myotonia and cataracts, but DM2 is a CCTG repeat in CNBP and has no congenital form.",
        pws: "Not quite: also severe neonatal hypotonia and feeding trouble, but look at the mother's hands and eyes.",
        sma: "Not quite: also a floppy, weak newborn, but SMA spares the face and doesn't show anticipation.",
        pompe: "Not quite: also a hypotonic infant, but infantile Pompe brings a big heart and is autosomal recessive.",
        m0010683: "Not quite: also a floppy newborn boy with breathing trouble, but this one runs through the mother's side with cataracts and balding.",
        m0018947: "Not quite: a congenital myopathy fits the baby, but not the mother's grip or the family's cataracts.",
        m0018958: "Not quite: a congenital myopathy fits the baby, but not the mother's grip or the family's cataracts."
      },
      hints: [
        { type: "referral",
          text: "An 11-day-old baby was admitted to the hospital after presenting with severe hypotonia and weakness at birth and high levels of carbon dioxide in his blood." },
        { type: "clinic",
          text: "On a physical exam, you notice the baby has clubfoot and weakness in his facial muscles." },
        { type: "family",
          text: "You take a family history, and you find that the baby's mother had surgery to correct cataracts when she was in her 30s." },
        { type: "family",
          text: "The baby's maternal uncle comes to the hospital to visit, and you notice that he is balding, particularly around the front and sides of his head, and that he wears glasses." },
        { type: "family",
          text: "When speaking with the baby's mother, you notice that when she grips the side of his hospital bed, her hand takes several seconds to unclench afterward." },
        { type: "testing",
          text: "Genetic testing of the baby and his mother reveals an expanded repeat region in the 3' untranslated region of the DMPK gene. The mother has **550 repeats** in this region, and the baby has **1375 repeats**." }
      ],
      reveal: {
        name: "Myotonic dystrophy type 1",
        alt: "Congenital DM1",
        // "tower": a stick builder stacks CTG blocks under himself. He places the 48th and 49th,
        // then tries the 50th (the DM1 cutoff) and gets "Building height limit reached (50 blocks)".
        art: function (host, { tok }) {   // this case's animation
      host.innerHTML = `<div role="img" aria-label="Animation: a stick figure builds a tower of CTG repeat blocks by jumping and placing a block under himself. He places the 48th and 49th blocks, then the 50th fails with the message building height limit reached" style="display:flex;justify-content:center">
          <canvas width="276" height="276"></canvas>
        </div>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const W = 276, H = 276, B = 26, CX = 138;                // block size, tower centre
      const cssW = Math.min(W, (host.clientWidth || W));
      cv.style.width = cssW + "px"; cv.style.height = cssW * H / W + "px";
      const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      const topOf = k => H - 8 - (k - 44) * B;                 // screen y of the top edge of block k (block 45 sits at the bottom)
      const PLACE = 34;                                         // ticks per jump
      let t = still ? 999 : 0, last = 0;
      function block(k, C, ghost) {
        const x = CX - B / 2, y = topOf(k);
        if (ghost) {
          g.strokeStyle = C.red; g.lineWidth = 2; g.setLineDash([4, 3]); g.strokeRect(x + 1, y + 1, B - 2, B - 2); g.setLineDash([]);
          g.beginPath(); g.moveTo(x + 7, y + 7); g.lineTo(x + B - 7, y + B - 7); g.moveTo(x + B - 7, y + 7); g.lineTo(x + 7, y + B - 7); g.stroke();
          return;
        }
        g.fillStyle = C.block; g.fillRect(x, y, B, B);
        g.fillStyle = C.blockDark; g.fillRect(x, y + B - 4, B, 4); g.fillRect(x + B - 3, y, 3, B);
        g.strokeStyle = C.edge; g.lineWidth = 1; g.strokeRect(x + .5, y + .5, B - 1, B - 1);
        g.fillStyle = C.onBlock; g.font = "bold 9px ui-monospace, Menlo, monospace"; g.textAlign = "center"; g.textBaseline = "middle";
        g.fillText("CTG", CX - 1, y + B / 2 - 1);
      }
      function guy(feetY, crouch, armUp, C) {
        const leg = 11 - crouch * 4, body = 12, x = CX;
        const hip = feetY - leg, neck = hip - body;
        g.strokeStyle = C.ink; g.lineWidth = 2; g.lineCap = "round";
        g.beginPath();
        g.moveTo(x - 5, feetY); g.lineTo(x, hip); g.lineTo(x + 5, feetY);       // legs
        g.moveTo(x, hip); g.lineTo(x, neck);                                      // body
        g.moveTo(x, neck + 3); g.lineTo(x - 7, neck + 8 - armUp * 4);             // back arm
        g.moveTo(x, neck + 3); g.lineTo(x + 8, neck + 8 - armUp * 10);            // building arm
        g.stroke();
        g.beginPath(); g.arc(x, neck - 6, 5.5, 0, Math.PI * 2); g.stroke();
        // the next block, held in hand
        g.fillStyle = C.block; g.fillRect(x + 7, neck + 4 - armUp * 10, 6, 6);
      }
      function draw() {
        const C = { bg: tok("--surface"), ink: tok("--ink"), muted: tok("--muted"), block: tok("--t-testing"), blockDark: tok("--t-inheritance"),
                    edge: tok("--line"), onBlock: tok("--surface"), red: tok("--t-clue") };
        g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
        // which jump are we on: 0 places #48, 1 places #49, 2 is the failed #50
        const j = Math.min(2, Math.floor(t / PLACE)), p = still ? 1 : Math.min(1, (t - j * PLACE) / (PLACE - 6));
        const placed = 47 + Math.min(2, j + (j < 2 && p >= 0.5 ? 1 : 0));
        // height limit line where block 50 would go
        const lim = topOf(49);
        g.strokeStyle = C.red; g.lineWidth = 1; g.setLineDash([5, 4]);
        g.beginPath(); g.moveTo(14, lim + .5); g.lineTo(W - 14, lim + .5); g.stroke(); g.setLineDash([]);
        g.fillStyle = C.red; g.font = "bold 9px ui-monospace, Menlo, monospace"; g.textAlign = "left"; g.textBaseline = "alphabetic";
        g.textAlign = "right"; g.fillText("HEIGHT LIMIT", W - 14, lim - 4); g.textAlign = "left";
        for (let k = 44; k <= placed; k++) block(k, C);
        // the jump: up, block appears underneath at the peak, land on top
        const hop = still ? 0 : Math.sin(Math.PI * p) * (j < 2 ? B + 4 : B * 0.55);
        const standOn = j < 2 && p >= 0.5 ? placed : (j < 2 ? placed : 49);
        const failed = j === 2 && (still || p >= 0.45);
        if (failed && (still || Math.floor(t / 3) % 2 === 0 || p >= 1)) block(50, C, true);
        const crouch = still ? 0 : (p < 0.12 || p > 0.88 ? 1 : 0);
        guy(topOf(standOn) - hop, crouch, p > 0.3 && p < 0.7 ? 1 : 0, C);
        // counter
        g.textAlign = "left"; g.textBaseline = "alphabetic";
        g.fillStyle = C.muted; g.font = "bold 10px ui-monospace, Menlo, monospace"; g.fillText("CTG REPEATS", 14, 22);
        g.fillStyle = C.ink; g.font = "bold 18px ui-monospace, Menlo, monospace"; g.fillText(String(placed), 14, 42);
        // the message, like a game's chat line
        if (failed) {
          g.fillStyle = C.ink; g.globalAlpha = 0.85; g.fillRect(6, H - 40, W - 12, 26); g.globalAlpha = 1;
          g.fillStyle = C.bg; g.font = "bold 10px ui-monospace, Menlo, monospace"; g.textAlign = "center";
          g.fillText("Building height limit reached (50 blocks)", W / 2, H - 23);
        }
      }
      function frame(now) {
        if (!host.isConnected) return;
        if (still) { draw(); return; }
        if (now - last > 50) { last = now; t = (t + 1) % (PLACE * 3 + 60); draw(); }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
        },
        summary: `Like many other repeat expansion disorders, myotonic dystrophy type 1 (DM1) is caused by the expansion of an unstable region of repeated nucleotide triplets within a gene, which tend to increase in size in successive generations. This mechanism, called genetic anticipation, can explain why the severity and age of onset of symptoms can depend on where an individual falls in the family lineage.

In genetic anticipation, the DNA replication machinery struggles to copy the unstable region of a gene during gametogenesis and creates additional trinucleotide repeats that are passed to the next generation. In this case, the patient's mother and uncle were affected more mildly with the classic DM1 phenotype, typically characterized by cataracts, myotonia, male pattern baldness, general weakness, and cardiac impairments. In the patient himself, an expansion of the CTG repeats in the 3' untranslated region of the DMPK gene above a threshold of 1000 repeats resulted in the congenital phenotype, with hypotonia at birth and respiratory defects. The congenital form of DM1 is almost always passed to a child from a mother affected by a less severe form, possibly due to a higher tolerance of DNA instability in oogenesis than in spermatogenesis.

The expanded trinucleotide repeats cause DM1 through the formation of RNA hairpins, which form when the repeat region of the transcribed gene self-pairs. These hairpins bind and sequester a protein called MBNL1, which is necessary for pre-mRNA processes like splicing and polyadenylation. Sequestering this protein also leads to upregulation of another protein called CELF1, and this alteration of gene expression causes alternative splicing patterns similar to the fetal pattern rather than the adult pattern.`,
        facts: [
          ["Gene", "DMPK gene on chromosome 19 (19q13.32)"],
          ["Inheritance", "Autosomal dominant with genetic anticipation in successive generations"]
        ],
        counsel: [
          "DM1 is inherited in an autosomal dominant pattern, so an affected parent has a 50% chance of passing the affected allele to their children with each pregnancy.",
          "Disease-causing alleles can expand during the formation of gametes, often leading to children who are more severely affected than the parent they inherited the condition from. This may result in a parent learning of their diagnosis for the first time when their child is diagnosed.",
          "A child with congenital DM1 almost always inherits the condition from a mother affected by classic DM1.",
          "An allele with 50 or more repeats has full penetrance for this condition, and larger repeats are associated with more severe symptoms and earlier onset.",
          "Several treatment options are currently being tested using RNA and gene therapy techniques."
        ],
        sources: [
          ["GeneReviews: Myotonic Dystrophy Type 1 (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1165/"],
          ["OMIM: Myotonic Dystrophy 1 (#160900)", "https://www.omim.org/entry/160900"]
        ]
      }
    }
);
