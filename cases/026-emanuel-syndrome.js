// Generdle case 026: Emanuel syndrome
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "m0012176",
      chromosome: "22",
      yellow: ["m0022759", "m0007838"],
      notes: {
        m0022759: "Close: extra chromosome 22 material fits, but full trisomy 22 is almost always lethal, and here the extra chromosome is a der(22) carrying pieces of both 11 and 22.",
        m0007838: "Close: same 11q23 breakpoint region, but Jacobsen syndrome is a deletion of distal 11q (with low platelets), not extra material from a translocation.",
        digeorge: "Not quite: another chromosome 22 condition with heart defects and cleft palate, but 22q11.2 deletion is missing material, not a supernumerary chromosome, and usually de novo.",
        m0012740: "Not quite: a nearby 22q11.2 deletion, but deletions are missing material, while this patient has 47 chromosomes.",
        down: "Not quite: 47 chromosomes and a heart defect fit, but trisomy 21 is a whole extra chromosome 21, usually from maternal nondisjunction rather than a parental translocation."
      },
      hints: [
        { type: "referral",
          text: "A 3-month-old baby boy is brought to the hospital due to failure to thrive. When he was born, microcephaly was apparent." },
        { type: "clinic",
          text: "Upon physical examination, you notice that the patient has a preauricular tag." },
        { type: "clinic",
          text: "When asking the patient's mother about his medical history, she explains that he experiences gastroesophageal reflux, has cryptorchidism, and had a surgery shortly after his birth to fix a heart defect and a cleft palate." },
        { type: "family",
          text: "The patient's mother describes her pregnancy history to you, and she discloses that she gave birth to one healthy child followed by five miscarriages before she gave birth to your patient." },
        { type: "history",
          text: "This condition was officially named in 2004 after a geneticist working at the Children's Hospital of Philadelphia. She described how a carrier of a balanced translocation is able to conceive a child with an unbalanced translocation, causing this disorder." },
        { type: "testing",
          text: "The unbalanced translocation causing this condition can be described as: Supernumerary der(22)t(11;22)." }
      ],
      reveal: {
        name: "Emanuel syndrome",
        alt: "47,+der(22)t(11;22)(q23;q11)",
        // "supernumerary": her superhero idea. A lineup of 46 chromosomes (23 pairs) is on screen with a "46"
        // counter. A caped hero chromosome, the der(22) (part 22, part 11), swoops in and lands at the end,
        // and the counter jumps to 47. Original design (a "+" emblem and a teal cape), not any real superhero.
        art: function (host, { tok }) {   // this case's animation
          host.innerHTML = `<div role="img" aria-label="Animation: a lineup of 23 pairs of chromosomes with a counter reading 46. A caped hero chromosome made of part chromosome 22 and part chromosome 11 flies in and lands at the end, and the counter changes to 47." style="display:flex;flex-direction:column;align-items:center;gap:6px">
              <canvas width="136" height="84"></canvas>
              <div class="es-n" style="font-family:var(--font-pixel);font-size:18px;color:var(--ink);transition:color .3s">46</div>
              <div class="es-cap" style="font-family:var(--font-pixel-small);font-size:11px;letter-spacing:.05em;min-height:1.4em;text-align:center;color:var(--ink)"></div>
            </div>`;
          const cv = host.querySelector("canvas"), g = cv.getContext("2d"), cap = host.querySelector(".es-cap"), num = host.querySelector(".es-n");
          const W = 136, H = 84;
          const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 320) / W)));
          cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px"; cv.style.imageRendering = "pixelated";
          const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
          const C22 = "#4fa3e0", C11 = "#e67e22", CAPE = "#1f8a8a", CAPE2 = "#16706f", GOLD = "#f2c14e", WHITE = "#ffffff";
          const rect = (x, y, w, h, c, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); g.globalAlpha = 1; };
          // a tiny X-shaped chromosome: two chromatids pinched at the centromere
          function chrom(x, y, h, c, ink) {
            const top = Math.round(h * 0.4);
            rect(x, y, 2, top, c); rect(x + 3, y, 2, top, c);
            rect(x + 1, y + top, 3, 1, ink);
            rect(x, y + top + 1, 2, h - top - 1, c); rect(x + 3, y + top + 1, 2, h - top - 1, c);
          }
          // the lineup: 23 pairs in three rows, sizes shrinking like a karyotype
          const slots = [];
          for (let i = 0; i < 23; i++) {
            const row = i < 8 ? 0 : i < 16 ? 1 : 2, col = row === 0 ? i : row === 1 ? i - 8 : i - 16;
            slots.push({ x: 6 + col * 16, y: 6 + row * 22, h: Math.max(6, 16 - Math.floor(i / 2.5)) });
          }
          const LAND = { x: 6 + 7 * 16 + 3, y: 6 + 2 * 22 - 10 };   // the empty spot after pair 23
          function hero(x, y, t, landed) {
            g.save(); g.translate(Math.round(x), Math.round(y)); g.scale(2, 2); x = 0; y = 0;
            // cape flutters behind (to the left while flying right)
            const flap = landed ? 0 : Math.round(Math.sin(t * 0.8) * 1.5);
            if (landed) { g.fillStyle = CAPE; g.beginPath(); g.moveTo(x + 1, y + 2); g.lineTo(x - 2, y + 4); g.lineTo(x - 1, y + 13); g.lineTo(x + 1, y + 12); g.fill(); }
            else { g.fillStyle = CAPE; g.beginPath(); g.moveTo(x + 1, y + 2); g.lineTo(x - 7, y + 4 + flap); g.lineTo(x - 5, y + 12 + flap); g.lineTo(x + 1, y + 9); g.fill();
                   g.fillStyle = CAPE2; g.fillRect(Math.round(x - 6), Math.round(y + 10 + flap), 4, 2); }
            // der(22): top part chromosome 22 (blue), bottom part chromosome 11 (orange)
            rect(x, y, 2, 5, C22); rect(x + 3, y, 2, 5, C22); rect(x + 1, y + 5, 3, 1, tok("--ink"));
            rect(x, y + 6, 2, 7, C11); rect(x + 3, y + 6, 2, 7, C11);
            // chest emblem
            rect(x + 1, y + 8, 3, 1, GOLD); rect(x + 2, y + 7, 1, 3, GOLD);
            g.restore();
          }
          let t = 0, last = 0;
          const CYCLE = 120;   // ticks of 80 ms
          function frame(now) {
            if (!host.isConnected) return;
            if (now - last > 80 || still) {
              last = now; t += 1;
              const f = still ? 100 : t % CYCLE;
              const ink = tok("--ink"), bg = tok("--surface"), muted = tok("--muted");
              rect(0, 0, W, H, bg);
              slots.forEach((s, i) => { const c = i === 21 ? C22 : i === 10 ? C11 : muted; chrom(s.x, s.y + (16 - s.h), s.h, c, ink); chrom(s.x + 6, s.y + (16 - s.h), s.h, c, ink); });
              // hero flight: from top-left swooping down to the landing spot
              let hx, hy, landed = false;
              if (f < 30) { hx = -12; hy = 4; }
              else if (f < 60) { const p = (f - 30) / 30; hx = -12 + (LAND.x + 12) * p; hy = 4 + (LAND.y - 4) * p - Math.sin(p * Math.PI) * 8; }
              else { hx = LAND.x; hy = LAND.y; landed = true; }
              if (landed && f < 72) for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, r = (f - 60) * 1.2; rect(hx + 5 + Math.cos(a) * r, hy + 13 + Math.sin(a) * r, 1, 1, GOLD); }
              hero(hx, hy, t, landed);
              num.textContent = landed ? "47" : "46"; num.style.color = landed ? GOLD : "";
              cap.textContent = f < 30 ? "46 CHROMOSOMES..." : f < 60 ? "IS IT A BIRD? IS IT A PLANE?" : "IT'S SUPERNUMERARY! +der(22)";
            }
            if (!still) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        },
        summary: `Emanuel syndrome is a condition caused by an unbalanced chromosomal translocation, which results in a supernumerary derivative chromosome 22. On a genetic test, affected individuals will have 47 chromosomes with partial trisomy of chromosomes 22 and 11. The supernumerary chromosome will contain extra genetic information from both 22 and 11. Most individuals with Emanuel syndrome inherit the der(22) chromosome from a parent with a balanced translocation, and the condition is almost always inherited maternally.

Major symptoms of this condition include failure to thrive, microcephaly, intellectual disability and developmental delays, hypotonia, ear anomalies including preauricular pits and tags, a cleft palate, kidney abnormalities, congenital heart defects, and genital abnormalities in males, among other symptoms.

Chromosome 22 is also involved in other copy number disorders, like 22q11.2 deletion syndrome, Cat Eye syndrome, and 22q11.2 microduplication syndrome. This chromosome has an elevated likelihood of being involved in translocations because of sequences called palindromic AT-rich repeats on the q arm that are prone to breaking and rejoining with a matching repeat on chromosome 11.`,
        facts: [
          ["Gene", "Supernumerary der(22)t(11;22)"],
          ["Inheritance", "Chromosomal: usually inherited from a parent who carries the balanced t(11;22) translocation"]
        ],
        counsel: [
          "Emanuel syndrome is almost always inherited from an unaffected carrier parent, who is most often the proband's mother.",
          "A parent with a balanced translocation can have a child that is unaffected and is not a carrier, a child with Emanuel syndrome, a child that is a balanced carrier, or can have a miscarriage due to the supernumerary der(22) or other meiotic segregation abnormalities.",
          "The risk of passing on an unbalanced translocation depends on the sex of the parent who has the balanced translocation; a carrier mother is much more likely to pass on an unbalanced translocation."
        ],
        sources: [
          ["MedlinePlus Genetics: Emanuel syndrome", "https://medlineplus.gov/genetics/condition/emanuel-syndrome/"],
          ["Emanuel Syndrome & C22C: History of Emanuel Syndrome", "https://emanuelsyndrome.org/emanuel-syndrome/history-of-emanuel-syndrome-and-c22c/"],
          ["GeneReviews: Emanuel Syndrome (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1263/"]
        ]
      }
    }
);
