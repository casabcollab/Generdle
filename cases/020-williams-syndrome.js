// Generdle case 020: Williams syndrome
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "williams",
      chromosome: "7",
      yellow: ["m0008504", "m0013393"],
      notes: {
        m0008504: "Very close: isolated supravalvular aortic stenosis is caused by ELN alone, so it explains the heart, but not the facial features, learning profile, early puberty, or hypersocial personality.",
        m0013393: "Very close: same neighborhood on 7q11.23, but the distal deletion sits next to the Williams region and usually spares ELN, so no supravalvular aortic stenosis.",
        digeorge: "Not quite: another recurrent microdeletion with heart defects and calcium problems, but 22q11.2 deletion causes low calcium and conotruncal defects, not hypercalcemia and SVAS.",
        smithmagenis: "Not quite: another recurrent microdeletion from NAHR, but Smith-Magenis brings sleep disturbance and self-injury, not a hypersocial personality and SVAS.",
        noonan: "Not quite: a heart defect and learning differences fit, but Noonan's classic lesion is pulmonic stenosis, and it's a single-gene RASopathy, not a deletion.",
        fragilex: "Not quite: learning difficulties fit, but fragile X doesn't cause SVAS or hypercalcemia, and kids are more often socially anxious than overly friendly."
      },
      hints: [
        { type: "referral",
          text: "Your patient for the day was referred by endocrinology due to early puberty that she went through at age eight. Upon your evaluation, you notice that she has epicanthal folds and stellate irises." },
        { type: "family",
          text: "Her parents tell you that she attends some mainstream classes and some special education classes, and that she struggles with math particularly." },
        { type: "history",
          text: "This condition was first described in Great Britain after an epidemic of infants with hypercalcemia. When vitamin D supplementation was reduced, a subset of infants remained who had persistent hypercalcemia, failure to thrive, and developmental delay." },
        { type: "clinic",
          text: "While taking her medical history, her parents reveal that she had heart surgery when she was one due to supravalvular aortic stenosis." },
        { type: "clinic",
          text: "Throughout the appointment, the patient is very friendly, and comes up to you to chat numerous times." },
        { type: "testing",
          text: "This condition is caused by a recurrent deletion on chromosome 7 that deletes several genes, one of which is ELN, or elastin, which is responsible for the heart problems seen in most patients." }
      ],
      reveal: {
        name: "Williams syndrome",
        alt: "7q11.23 deletion",
        // "falling blocks": an original falling-block puzzle (plain squares, not any game's pieces). Two
        // homologous chromosome 7s line up, the low-copy repeats (gold) mispair, they cross over, and the
        // Williams region (red) drops out of the top chromosome, fills the gap in the floor row, and the line clears.
        art: function (host, { tok }) {   // this case's animation
          host.innerHTML = `<div role="img" aria-label="Animation: two chromosomes made of blocks line up, but their gold repeat blocks pair up in the wrong place. They cross over, and a run of red blocks drops out of the top chromosome, falls to the floor and clears like a completed line, labeled 7q11.23 deleted." style="display:flex;flex-direction:column;align-items:center;gap:6px">
              <canvas width="140" height="84"></canvas>
              <div class="ws-cap" style="font-family:var(--font-pixel-small);font-size:11px;letter-spacing:.05em;min-height:1.4em;text-align:center;color:var(--ink)"></div>
            </div>`;
          const cv = host.querySelector("canvas"), g = cv.getContext("2d"), cap = host.querySelector(".ws-cap");
          const W = 140, H = 84, B = 6, STEP = 7, X0 = 40;
          const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 320) / W)));
          cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px"; cv.style.imageRendering = "pixelated";
          const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
          const GOLD = "#e2b23a", RED = "#c0392b", WHITE = "#ffffff";
          // n = normal block, L = low-copy repeat, w = Williams region
          const CHROM = ["n", "n", "n", "L", "w", "w", "w", "w", "L", "n", "n", "n", "n"];
          const SHIFT = 5;                                   // bottom slides left so its right LCR meets the top's left LCR
          const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
          function block(x, y, kind, C, a = 1) {
            g.globalAlpha = a;
            g.fillStyle = C.ink; g.fillRect(Math.round(x) - 1, Math.round(y) - 1, B + 2, B + 2);
            g.fillStyle = kind === "L" ? GOLD : kind === "w" ? RED : kind === "b" ? C.bot : C.top;
            g.fillRect(Math.round(x), Math.round(y), B, B);
            g.fillStyle = WHITE; g.globalAlpha = a * 0.35; g.fillRect(Math.round(x), Math.round(y), B, 1); g.fillRect(Math.round(x), Math.round(y), 1, B);
            g.globalAlpha = 1;
          }
          const CYCLE = 150;   // ticks of 80 ms
          let t = 0, last = 0;
          function frame(now) {
            if (!host.isConnected) return;
            if (now - last > 80 || still) {
              last = now; t += 1;
              const f = still ? 120 : t % CYCLE;
              const C = { bg: tok("--surface"), ink: tok("--ink"), top: tok("--t-testing"), bot: tok("--muted"), floor: tok("--line") };
              g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
              const yTop = 14, yBot = 32, yFloor = 74;
              g.fillStyle = C.floor; g.fillRect(0, yFloor + B + 2, W, 2);
              // 1. the bottom homolog slides left and mispairs (0-16)
              const slide = ease(f / 16) * SHIFT * STEP;
              // 3. the red region drops out of the top chromosome (34-58) and the right end closes the gap (40-56)
              const drop = ease((f - 34) / 24);
              const close = ease((f - 44) / 14);
              const cleared = f >= 76;
              const flashing = f >= 60 && f < 76;
              // the floor row: a line with a 4-block gap right where the red region will land
              if (!cleared) for (let i = -5; i <= 12; i++) {
                if (i >= 4 && i <= 7) continue;
                if (!flashing || f % 2 === 0) block(X0 + i * STEP, yFloor, flashing ? "L" : "b", C, flashing ? 1 : 0.55);
              }
              // bottom chromosome
              CHROM.forEach((k, i) => block(X0 + i * STEP - slide, yBot, k === "n" ? "b" : k, C));
              // top chromosome
              CHROM.forEach((k, i) => {
                if (k === "w") {
                  if (cleared) return;
                  const y = yTop + (yFloor - yTop) * drop;
                  const show = !flashing || f % 2 === 0;
                  if (show) block(X0 + i * STEP, y, flashing ? "L" : "w", C);
                  return;
                }
                const gap = i > 7 ? close * 5 * STEP : 0;     // right LCR and beyond slide left into the gap
                if (i === 8 && close > 0.95) return;          // the two LCRs merge into one
                block(X0 + i * STEP - gap, yTop, k, C);
              });
              // 2. crossover flash between the mispaired repeats (16-34)
              if (f >= 16 && f < 34) {
                const cx = X0 + 3 * STEP + B / 2, cy = (yTop + yBot) / 2 + B / 2;
                g.fillStyle = f % 4 < 2 ? GOLD : C.ink;
                for (let d = -4; d <= 4; d++) { g.fillRect(cx + d, cy + d, 1, 1); g.fillRect(cx + d, cy - d, 1, 1); }
              }
              cap.textContent = f < 16 ? "REPEATS MISPAIR..." : f < 34 ? "CROSSING OVER!" : f < 60 ? "7q11.23 DROPS OUT" : f < 76 ? "LINE CLEAR!" : "7q11.23 DELETED: ELN + ~25 GENES";
            }
            if (!still) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        },
        summary: `This case is very special to me because I spent my first rotation in my program working with children with Williams syndrome. This condition is characterized by developmental delay, mild cognitive impairment, failure to thrive, congenital heart defects, a friendly and hypersocial personality, and many other symptoms affecting most organ systems. The recurrent deletion that causes this condition occurs due to non-allelic homologous recombination, where two regions very similar in genetic sequence mis-pair during meiosis and cross over, resulting in the loss of the Williams syndrome critical region on one parental chromosome.

Williams syndrome is due to a sporadic deletion, so recurrence in families is very rare. In my rotation, one symptom that was most difficult for new parents was the severe feeding difficulties resulting in failure to thrive. What was very helpful to the parents was providing resources about the Williams syndrome-specific growth curve and connecting them with other families going through the same struggles.`,
        facts: [
          ["Gene", "7q11.23"],
          ["Inheritance", "Autosomal dominant"]
        ],
        counsel: [
          "This condition is caused by a sporadic recurrent deletion, which makes the recurrence risk very low. There are a significant number of parents with a child with Williams syndrome who actually have an inversion in the critical region, which increases their chances of having an affected child. However, their chances are still very low.",
          "Most children with Williams syndrome are affected by congenital heart defects, many of which will require corrective surgery.",
          "Other supportive care includes physical and occupational therapy, counseling for anxiety, and regular follow-up with specialists like cardiology and endocrinology."
        ],
        sources: [
          ["GeneReviews: Williams Syndrome (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1249/"],
          ["PubMed Central: PMC2946897", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2946897/"]
        ]
      }
    }
);
