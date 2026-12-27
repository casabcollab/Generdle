// Generdle case 024: Aicardi-Goutières syndrome
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "m0018866",
      chromosome: "3",
      // other interferonopathies and the closest "pseudo-infection" mimic
      yellow: ["m0009626", "m0011939", "m0024535"],
      notes: {
        m0009626: "Very close: pseudo-TORCH syndrome also mimics a congenital infection with microcephaly and brain calcifications, but it's caused by OCLN and doesn't come with chilblains or high interferon.",
        m0011939: "Close: another type I interferonopathy (ACP5) with immune problems, but spondyloenchondrodysplasia is a skeletal dysplasia with short stature, not an infantile encephalopathy.",
        m0024535: "Close: Singleton-Merten syndrome can be caused by IFIH1 too, but it's dental, aortic, and skeletal problems, not encephalopathy in infancy.",
        cockayne: "Not quite: microcephaly, brain calcifications, and regression fit, but Cockayne is a DNA repair disorder with photosensitivity and growth failure, not chilblains.",
        krabbe: "Not quite: an infantile leukodystrophy with irritability and regression, but Krabbe is a lysosomal enzyme deficiency (GALC) without calcifications or chilblains."
      },
      hints: [
        { type: "referral",
          text: "Your patient is a 5-month-old girl presenting to genetics due to acquired microcephaly that became apparent around 3 months of age." },
        { type: "clinic",
          text: "When she was 4 weeks old, she was taken to the hospital for acute onset of low muscle tone in the neck, back, and abdomen, and several epileptic episodes." },
        { type: "clinic",
          text: "It is about 30 degrees F outside, and you notice that the patient has red, swollen lesions on her feet." },
        { type: "history",
          text: "This condition was first described in 1984 by two French physicians who noticed symptoms in 8 children from 5 families that mimicked a congenital viral infection." },
        { type: "clinic",
          text: "You and the pediatrician examine the patient and notice symptoms of encephalopathy. The patient's parents mentioned that they've noticed regression of their daughter's skills, like her ability to roll over and hold her head up." },
        { type: "inheritance",
          text: "This condition is most often inherited in an autosomal recessive pattern with biallelic variants. Some cases have arisen due to de novo or inherited autosomal dominant mutations." }
      ],
      reveal: {
        name: "Aicardi-Goutières syndrome",
        alt: "Type I interferonopathy",
        // "baguettes": her idea, since it was first described by two French physicians. Each chromosome is two
        // crossed baguettes (an X). Maman's and Papa's chromosomes slide in, then each one gets a burnt spot at the
        // same place (one variant on each copy), because AGS is usually autosomal recessive.
        art: function (host, { tok }) {   // this case's animation
          host.innerHTML = `<div role="img" aria-label="Animation: two chromosomes made of crossed baguettes slide in, one labeled Maman and one labeled Papa. A burnt spot appears at the same place on each one, showing a variant on both copies, which makes the condition autosomal recessive." style="display:flex;flex-direction:column;align-items:center;gap:4px">
              <canvas width="120" height="64"></canvas>
              <div style="display:flex;justify-content:space-around;width:${120 * 2.6}px;max-width:100%;font-family:var(--font-pixel-small);font-size:10px;letter-spacing:.06em;color:var(--muted)"><span class="ags-l" style="opacity:0;transition:opacity .4s">MAMAN</span><span class="ags-r" style="opacity:0;transition:opacity .4s">PAPA</span></div>
              <div class="ags-cap" style="font-family:var(--font-pixel-small);font-size:11px;letter-spacing:.05em;min-height:1.4em;text-align:center;color:var(--ink)"></div>
            </div>`;
          const cv = host.querySelector("canvas"), g = cv.getContext("2d"), cap = host.querySelector(".ags-cap");
          const labL = host.querySelector(".ags-l"), labR = host.querySelector(".ags-r");
          const W = 120, H = 64, CY = 30;
          const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 320) / W)));
          cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px"; cv.style.imageRendering = "pixelated";
          const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
          const CRUST = "#d9a35b", CRUST_HI = "#f0c987", SCORE = "#a8722f", BURNT = "#3b2416", SMOKE = "#9aa3ad", RED = "#c0392b";
          // one baguette, centered at the origin, lying along x
          function baguette(len) {
            const r = 3;
            g.fillStyle = SCORE; g.beginPath(); g.ellipse(0, 0.6, len / 2, r + 0.4, 0, 0, Math.PI * 2); g.fill();
            g.fillStyle = CRUST; g.beginPath(); g.ellipse(0, 0, len / 2, r, 0, 0, Math.PI * 2); g.fill();
            g.fillStyle = CRUST_HI; g.fillRect(-len / 2 + 4, -2, len - 8, 1);
            g.strokeStyle = SCORE; g.lineWidth = 1;
            for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(k * 6 - 2, -2); g.lineTo(k * 6 + 2, 1); g.stroke(); }
          }
          // a chromosome: two baguettes crossed in an X; `burn` (0-1) chars a spot near the end of one arm
          function chromosome(cx, burn, t) {
            [-0.5, 0.5].forEach(a => { g.save(); g.translate(cx, CY); g.rotate(a); baguette(40); g.restore(); });
            if (burn > 0) {
              const ang = -0.5, d = 13, bx = cx + Math.cos(ang) * d, by = CY + Math.sin(ang) * d;
              g.globalAlpha = burn; g.fillStyle = BURNT;
              g.beginPath(); g.ellipse(bx, by, 4, 2.6, ang, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
              if (!still) for (let k = 0; k < 3; k++) {   // smoke curling up
                const yy = by - 4 - ((t * 0.6 + k * 4) % 12), xx = bx + Math.sin((t + k * 9) * 0.3) * 2;
                g.globalAlpha = burn * (1 - ((t * 0.6 + k * 4) % 12) / 12) * 0.8; g.fillStyle = SMOKE; g.fillRect(Math.round(xx), Math.round(yy), 2, 2);
              }
              g.globalAlpha = 1;
            }
          }
          const ease = x => x < 0 ? 0 : x > 1 ? 1 : 1 - (1 - x) ** 3;
          const CYCLE = 140;   // ticks of 80 ms
          let t = 0, last = 0;
          function frame(now) {
            if (!host.isConnected) return;
            if (now - last > 80 || still) {
              last = now; t += 1;
              const f = still ? 120 : t % CYCLE;
              g.fillStyle = tok("--surface"); g.fillRect(0, 0, W, H);
              const slide = ease(f / 20);
              const xl = -30 + (34 + 30) * slide, xr = W + 30 - (W + 30 - 86) * slide;
              const burnL = Math.min(1, Math.max(0, (f - 30) / 10)), burnR = Math.min(1, Math.max(0, (f - 55) / 10));
              chromosome(xl, burnL, t); chromosome(xr, burnR, t);
              // little red markers under each variant once both are there
              if (f >= 80) [xl, xr].forEach(x => { g.fillStyle = RED; g.fillRect(Math.round(x + 10), CY - 16, 3, 1); g.fillRect(Math.round(x + 11), CY - 17, 1, 3); });
              labL.style.opacity = f >= 20 ? 1 : 0; labR.style.opacity = f >= 20 ? 1 : 0;
              cap.textContent = f < 30 ? "" : f < 55 ? "VARIANT #1 (FROM MAMAN)" : f < 80 ? "VARIANT #2 (FROM PAPA)" : "DEUX COPIES = AUTOSOMAL RECESSIVE";
            }
            if (!still) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        },
        summary: `Today's condition is Aicardi-Goutières syndrome, which is typically an autosomal recessive condition resulting in infantile encephalopathy with an onset several weeks after birth. The symptoms of encephalopathy include acquired microcephaly, skill regression, elevated body temperature/fever without associated infection, feeding difficulties, and irritability. Infants sometimes present at birth with high liver enzymes and hepatosplenomegaly. The result of this condition is often intellectual and physical disability, which usually follows a period of typical development.

When this condition was discovered, the affected children had symptoms very similar to a congenital viral infection due to elevated cytokines. However, the appearance of red, swollen skin on the extremities after exposure to cold, otherwise referred to as chilblains, was suggestive of an autoimmune reaction. What is now known is that variants in several genes result in elevated interferon levels in the body, which is a cytokine that causes the immune system to target white matter in the brain. The loss of myelin that coats neural fibers leads to the symptoms of encephalopathy and intellectual disability.

Calcification of the basal ganglia and thalamus can be seen on a CT scan and can be part of the diagnostic process for this condition. Treatment of symptoms includes treating respiratory complications, using medication to manage seizures, and specialized feeding therapy. The lifespan for this condition depends on the type and the severity; those with the most severe form can live to be ten years old, while those with milder forms can live into adulthood.`,
        facts: [
          ["Genes", "ADAR, RNASEH2A, RNASEH2B, RNASEH2C, SAMHD1, TREX1, or IFIH1"],
          ["Inheritance", "Autosomal recessive in genes ADAR, RNASEH2A, RNASEH2B, RNASEH2C, SAMHD1, TREX1; autosomal dominant in genes TREX1, ADAR, and IFIH1"]
        ],
        counsel: [
          "Because this condition can be inherited in either an autosomal recessive or autosomal dominant pattern, the recurrence risk partially depends on which gene the familial or de novo variant affects.",
          "Affected individuals generally do not reproduce, so autosomal recessive or de novo dominant variants are most common.",
          "For autosomal recessive Aicardi-Goutières syndrome, parents with an affected child have a 25% chance of having another affected child, a 50% chance of having a child that is an unaffected carrier, and a 25% chance of having an unaffected child that is not a carrier."
        ],
        sources: [
          ["Alex - The Leukodystrophy Charity: Aicardi-Goutières syndrome", "https://alextlc.org/condition/aicardi-goutieres-syndrome-ags/"],
          ["NINDS: Aicardi-Goutières Syndrome", "https://www.ninds.nih.gov/health-information/disorders/aicardi-goutieres-syndrome"],
          ["European Journal of Paediatric Neurology: article abstract", "https://www.ejpn-journal.com/article/S1090-3798(07)00202-4/abstract"],
          ["Mayo Clinic: Chilblains", "https://www.mayoclinic.org/diseases-conditions/chilblains/symptoms-causes/syc-20351097"],
          ["GeneReviews: Aicardi-Goutières Syndrome (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1475/"]
        ]
      }
    }
);
