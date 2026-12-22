// Generdle case 019: X-linked hypophosphatemia (holiday case)
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "m0020720",
      chromosome: "X",
      // other names for XLH that the answer list keeps separate, plus the other inherited rickets
      yellow: ["m0010619", "m0000044", "m0008660", "m0009430", "m0013219", "m0009431", "m0010358", "m0010810"],
      notes: {
        m0010619: "So close: that's another name for XLH. We were looking for X-linked hypophosphatemic rickets.",
        m0000044: "So close: that's the umbrella group. We were looking for the X-linked, PHEX form.",
        m0008660: "Close: the same rickets from too much FGF23, but autosomal dominant hypophosphatemic rickets is caused by FGF23 itself, not PHEX.",
        m0009430: "Close: the same FGF23-driven rickets, but autosomal recessive and caused by DMP1, not PHEX.",
        m0013219: "Close: the same FGF23-driven rickets, but autosomal recessive and caused by ENPP1, not PHEX.",
        m0009431: "Close: another phosphate-wasting rickets, but HHRH is recessive (SLC34A3), and calcitriol is high, so kids have too much calcium in the urine.",
        m0010358: "Close: Dent disease can cause rickets, but it's an X-linked recessive kidney tubule disorder with protein and calcium in the urine, not PHEX.",
        m0010810: "Close: an inherited rickets that looks like the vitamin D-deficiency kind, but it's a recessive problem activating vitamin D, not a PHEX variant.",
        m0018570: "Not quite: hypophosphatasia also causes rickets and bowed legs, but it's low alkaline phosphatase (ALPL), not phosphate wasting."
      },
      hints: [
        { type: "referral",
          text: "Mr. Cratchit, who is a wealthy man's clerk, and his 7-year-old son come in to the genetics clinic after a referral from the son's pediatrician." },
        { type: "clue",
          text: "You suspect that Mr. Cratchit's son has a condition that can be caused by an X-linked variant in the PHEX gene, or can be caused by a deficiency in diet." },
        { type: "family",
          text: "You ask Mr. Cratchit to tell you more about his son, and he replies, \"Somehow he gets thoughtful, sitting by himself so much, and thinks the strangest things you ever heard. He told me, coming home, that he hoped the people saw him in the church, because he was [disabled], and it might be pleasant to them to remember upon Christmas Day, who made lame beggars walk, and blind men see.\"" },
        { type: "clinic",
          text: "You and the physician examine the patient, and you notice that he walks with a crutch, and that he uses an iron mobility aid to support his limbs due to leg bowing." },
        { type: "history",
          text: "Although this condition can be caused by a variant in the PHEX gene, it was common historically due to inadequate consumption of a vitamin necessary for calcium absorption. This deficiency during active bone growth in children results in poor bone mineralization and osteomalacia." },
        { type: "clue",
          text: "Things turn out well for your patient when his father's wealthy boss is visited by a ghost at night and decides to pay his father a good enough wage to properly treat the patient's ailment. The patient says, \"God bless us, every one!\"" }
      ],
      reveal: {
        name: "X-linked hypophosphatemia",
        alt: "X-linked hypophosphatemic rickets (PHEX)",
        // "Tim": an original pixel boy (not any film's version) in a snowy night street. He limps in on a crutch
        // with bowed legs and leg irons, picks up a glowing phosphate (P) item, his legs straighten, the crutch
        // falls, and he hops while the caption reads "God bless us, every one!"
        art: function (host, { tok }) {   // this case's animation
          host.innerHTML = `<div role="img" aria-label="Animation: a snowy night street. A small boy with bowed legs, leg braces and a crutch limps along, picks up a glowing phosphate item, and his legs straighten. He drops the crutch and hops happily while the caption reads God bless us, every one." style="display:flex;flex-direction:column;align-items:center;gap:6px">
              <canvas width="120" height="70"></canvas>
              <div class="tt-cap" style="font-family:var(--font-pixel-small);font-size:11px;letter-spacing:.05em;min-height:1.4em;text-align:center;color:var(--ink)"></div>
            </div>`;
          const cv = host.querySelector("canvas"), g = cv.getContext("2d"), cap = host.querySelector(".tt-cap");
          const W = 120, H = 70, GY = 62;
          const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 320) / W)));
          cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px"; cv.style.imageRendering = "pixelated";
          const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
          const C = { sky: "#1f2a44", house: "#2c3a5a", roof: "#24304b", win: "#f2c14e", snow: "#ffffff", ground: "#e9eef5",
                      skin: "#f1c9a5", coat: "#4a6b3a", cap: "#b5332e", scarf2: "#e8e1cf", pants: "#5a4636", boot: "#2b2420",
                      crutch: "#a0703f", iron: "#9aa3ad", gold: "#f2c14e", goldDark: "#9a7420", eye: "#2b2420" };
          const rect = (x, y, w, h, c, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); g.globalAlpha = 1; };
          const flakes = Array.from({ length: 40 }, (_, i) => ({ x: (i * 37) % W, y: (i * 23) % H, v: 0.25 + (i % 4) * 0.12 }));
          function scenery() {
            rect(0, 0, W, H, C.sky);
            [[2, 30, 22, 32], [28, 22, 26, 40], [58, 34, 18, 28], [80, 26, 24, 36], [106, 32, 14, 30]].forEach(([x, y, w, h], i) => {
              rect(x, y, w, h, C.house); rect(x - 1, y - 3, w + 2, 3, C.roof);
              for (let wy = y + 4; wy < y + h - 10; wy += 8) for (let wx = x + 3; wx < x + w - 4; wx += 7) rect(wx, wy, 3, 4, C.win, (i + wx + wy) % 3 ? 0.9 : 0.35);
            });
            rect(0, GY, W, H - GY, C.ground);
          }
          const P = ["XX.", "X.X", "XX.", "X..", "X.."];
          function boy(cx, bob, bow, braces, crutch) {
            const gy = GY + bob;
            // legs: bowed outward by `bow` (0 = straight)
            for (let k = 0; k < 10; k++) {
              const off = Math.round(bow * 2.5 * Math.sin(Math.PI * k / 9));
              rect(cx - 3 - off, gy - 11 + k, 2, 1, C.pants); rect(cx + 2 + off, gy - 11 + k, 2, 1, C.pants);
              if (braces > 0 && k > 1 && k < 9) { rect(cx - 4 - off, gy - 11 + k, 1, 1, C.iron, braces); rect(cx + 4 + off, gy - 11 + k, 1, 1, C.iron, braces); }
            }
            rect(cx - 4, gy - 1, 3, 1, C.boot); rect(cx + 2, gy - 1, 3, 1, C.boot);
            rect(cx - 4, gy - 20, 9, 9, C.coat);                       // coat
            rect(cx - 4, gy - 21, 9, 2, C.cap); rect(cx - 2, gy - 21, 2, 2, C.scarf2); rect(cx + 2, gy - 21, 1, 2, C.scarf2);   // scarf
            rect(cx - 3, gy - 28, 7, 7, C.skin);                       // head
            rect(cx - 4, gy - 30, 9, 3, C.cap); rect(cx + 4, gy - 32, 2, 2, C.scarf2);   // cap + pom
            rect(cx + 1, gy - 26, 1, 1, C.eye); rect(cx + 3, gy - 26, 1, 1, C.eye);
            if (crutch) { rect(cx + 6, gy - 20, 1, 19, C.crutch); rect(cx + 5, gy - 21, 3, 1, C.crutch); rect(cx + 5, gy - 18, 1, 3, C.coat); }
            else { rect(cx - 6, gy - 19, 2, 5, C.coat); rect(cx + 5, gy - 19, 2, 5, C.coat); }   // arms up
          }
          let t = 0, last = 0, dropX = 0;
          const CYCLE = 150;   // ticks of 70 ms
          function frame(now) {
            if (!host.isConnected) return;
            if (now - last > 70 || still) {
              last = now; t += 1;
              const f = still ? 120 : t % CYCLE;
              scenery();
              // walk in with a limp, then the phosphate pickup, then legs straighten and he hops
              const cx = f < 50 ? 12 + f * 0.9 : 57;
              const bow = f < 56 ? 1 : f < 86 ? 1 - (f - 56) / 30 : 0;
              const braces = bow;
              const hasCrutch = f < 72;
              let bob = f < 50 ? ((f % 6) < 3 ? 0 : 1) : 0;
              if (f >= 96 && f < 140) bob = -Math.round(Math.abs(Math.sin((f - 96) * 0.35)) * 4);
              // phosphate item, bobbing, until he grabs it
              if (f < 52) {
                const iy = GY - 16 + Math.round(Math.sin(f * 0.3));
                rect(65, iy - 1, 7, 7, C.goldDark); rect(66, iy, 5, 5, C.gold);
                P.forEach((row, ry) => [...row].forEach((ch, rx) => { if (ch === "X") rect(67 + rx, iy + ry, 1, 1, C.goldDark); }));
                if (f % 8 < 4) { rect(63, iy - 3, 1, 1, C.snow); rect(74, iy + 6, 1, 1, C.snow); }
              } else if (f < 62) {
                for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2, r = (f - 52) * 1.2; rect(cx + 1 + Math.cos(a) * r, GY - 16 + Math.sin(a) * r, 1, 1, C.gold); }
              }
              // the crutch topples once he lets go
              if (!hasCrutch) {
                if (f === 72 || !dropX) dropX = cx + 6;
                const fall = Math.min(1, (f - 72) / 6), ang = fall * Math.PI / 2;
                g.save(); g.translate(dropX, GY - 1); g.rotate(ang); rect(0, -19, 1, 19, C.crutch); rect(-1, -20, 3, 1, C.crutch); g.restore();
              }
              boy(cx, bob, bow, braces, hasCrutch);
              // snow on top of everything
              flakes.forEach(fl => { if (!still) { fl.y += fl.v; fl.x += Math.sin((t + fl.y) * 0.05) * 0.2; if (fl.y > GY) { fl.y = -1; } } rect(fl.x, fl.y, 1, 1, C.snow, 0.85); });
              cap.textContent = f >= 52 && f < 72 ? "+ PHOSPHATE" : f >= 90 ? "\u201CGOD BLESS US, EVERY ONE!\u201D" : "";
            }
            if (!still) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        },
        summary: `Happy holidays everyone! One of my professors this past semester was teaching us about the skeletal system and mentioned rickets, which is thought to be the condition that Tiny Tim had in the story, A Christmas Carol. This is one of my favorite Christmas movies, but I apologize to anyone who hasn't seen it and was very confused by these hints!

While children historically suffered from rickets mainly due to vitamin D deficiency, similar symptoms can be seen in a condition called X-linked hypophosphatemia, or vitamin D-resistant rickets. This is characterized by bowing of the lower limbs, craniosynostosis with scaphocephaly, short stature, joint pain, fatigue, fractures, and limited mobility. Sensorineural hearing loss is also a reported symptom. While this condition does not improve from vitamin D supplements, vitamin D analogues like alfacalcidol or calcitriol, given together with oral phosphate, can improve healing of fractures, relieve pain, and promote growth in children.

Although this condition is inherited on the X chromosome, it is dominant, meaning that hemizygous males and heterozygous females are similarly affected. There is variable expressivity even within families, and the expression does not seem to depend on the sex of the individual.

Happy holidays again! And thank you for spending some time this year playing Generdle :) 🧬🧪👩‍🔬👨‍🔬❄️☃️⛸️`,
        facts: [
          ["Gene", "PHEX, X chromosome"],
          ["Inheritance", "X-linked dominant"]
        ],
        counsel: [
          "An affected male will transmit his affected allele to all daughters, who will be affected heterozygotes, and none of his sons.",
          "An affected female has a 50% chance of passing on her affected allele to any sons or daughters.",
          "A monoclonal antibody against FGF23, or fibroblast growth factor-23, which is in excess in this condition, has been shown to improve phosphate homeostasis and rickets symptoms in children. The antibody is called burosumab."
        ],
        sources: [
          ["PubMed: 34636899", "https://pubmed.ncbi.nlm.nih.gov/34636899/"],
          ["PubMed Central: PMC6867964", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6867964/"],
          ["Wikipedia: Tiny Tim (A Christmas Carol)", "https://en.wikipedia.org/wiki/Tiny_Tim_(A_Christmas_Carol)"],
          ["GeneReviews: X-Linked Hypophosphatemia (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK83985/"]
        ]
      }
    }
);
