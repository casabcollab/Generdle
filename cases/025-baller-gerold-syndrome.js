// Generdle case 025: Baller-Gerold syndrome
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "m0009039",
      chromosome: "8",
      // the other RECQL4 disorders, plus the closest radial-ray and craniosynostosis mimics
      yellow: ["rts", "m0009955"],
      notes: {
        rts: "Very close: Rothmund-Thomson syndrome type 2 is the same gene (RECQL4) with poikiloderma, radial defects, and osteosarcoma risk, but craniosynostosis is the feature that points to Baller-Gerold.",
        m0009955: "Very close: RAPADILINO is another RECQL4 disorder with radial defects and short stature, but without poikiloderma or craniosynostosis.",
        fanconi: "Not quite: radial ray defects, short stature, and cancer risk fit, but Fanconi anemia brings bone marrow failure and chromosome breakage, not craniosynostosis or poikiloderma.",
        m0007042: "Not quite: Saethre-Chotzen also causes coronal craniosynostosis, but it's autosomal dominant (TWIST1), with no radial defects, rash, or cancer risk.",
        m0007732: "Not quite: radial ray defects fit, but Holt-Oram is autosomal dominant (TBX5) with heart defects, not craniosynostosis or skin changes.",
        m0010121: "Not quite: absent radii fit, but TAR syndrome keeps the thumbs and causes low platelets, without craniosynostosis or poikiloderma."
      },
      hints: [
        { type: "referral",
          text: "Your patient for today is a 2-year-old male accompanied by his mother. He is presenting to genetics due to slow growth since infancy and red splotches on his face." },
        { type: "history",
          text: "This condition was first described in an adult woman in 1950 who notably had a hypoplastic left radius and aplastic right radius. Her parents were consanguineous." },
        { type: "clinic",
          text: "Upon examination, you notice that the patient's head shape looks wide in the front with a flattened appearance in the back." },
        { type: "clue",
          text: "Like the first patient seen in 1950, upper limb abnormalities are common in this syndrome." },
        { type: "clue",
          text: "If the patient is confirmed to have this condition by a genetic test, you would recommend frequent and early screening for cancers like osteosarcoma, lymphoma, and skin cancer." },
        { type: "testing",
          text: "This condition is caused by biallelic pathogenic variants in the RECQL4 gene, which encodes a helicase protein." }
      ],
      reveal: {
        name: "Baller-Gerold syndrome",
        alt: "RECQL4",
        // "baller": her idea. An original pixel basketball player, seen from behind, with GEROLD on his jersey.
        // He dribbles, rises up, and drains the shot. Because he's a baller.
        art: function (host, { tok }) {   // this case's animation
          host.innerHTML = `<div role="img" aria-label="Animation: a basketball player seen from behind, with GEROLD and the number 25 on his jersey, dribbles, jumps, and shoots. The ball swishes through the net." style="display:flex;flex-direction:column;align-items:center;gap:6px">
              <canvas width="240" height="150" style="width:100%;max-width:360px;height:auto;image-rendering:pixelated"></canvas>
              <div class="bg-cap" style="font-family:var(--font-pixel-small);font-size:11px;letter-spacing:.05em;min-height:1.4em;text-align:center;color:var(--ink)"></div>
            </div>`;
          const cv = host.querySelector("canvas"), g = cv.getContext("2d"), cap = host.querySelector(".bg-cap");
          const W = 240, H = 150, FLOOR = 132;
          const font = (getComputedStyle(host).getPropertyValue("--font-pixel") || "").trim() || "monospace";
          const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
          const C = { wall: "#2c3a5a", wall2: "#33446a", floor: "#c98d4e", floorLine: "#a8733a", court: "#f4efe4", jersey: "#1f8a8a", trim: "#f39c4a",
                      skin: "#a86f48", hair: "#2b2420", shorts: "#1f8a8a", shoe: "#ffffff", ball: "#e67e22", ballLine: "#7a3c0d",
                      board: "#ffffff", boardEdge: "#c0392b", rim: "#e74c3c", net: "#ffffff", pole: "#9aa3ad" };
          const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
          const RIM = { x: 186, y: 64 };
          function court() {
            rect(0, 0, W, FLOOR, C.wall);
            for (let y = 0; y < FLOOR; y += 12) rect(0, y, W, 6, C.wall2);
            rect(0, FLOOR, W, H - FLOOR, C.floor);
            for (let x = 0; x < W; x += 30) rect(x, FLOOR, 1, H - FLOOR, C.floorLine);
            rect(0, FLOOR + 6, W, 2, C.court);
            // pole, backboard, rim
            rect(222, 48, 6, FLOOR - 48, C.pole);
            rect(204, 34, 18, 4, C.pole);
            rect(200, 30, 4, 46, C.board); rect(200, 30, 4, 2, C.boardEdge); rect(200, 74, 4, 2, C.boardEdge);
          }
          function rimAndNet(sway) {
            rect(RIM.x - 12, RIM.y, 26, 3, C.rim);
            g.strokeStyle = C.net; g.lineWidth = 1;
            for (let k = 0; k <= 4; k++) {
              const x0 = RIM.x - 11 + k * 6, x1 = RIM.x - 6 + k * 3 + sway;
              g.beginPath(); g.moveTo(x0, RIM.y + 3); g.lineTo(x1, RIM.y + 18); g.stroke();
            }
            g.beginPath(); g.moveTo(RIM.x - 9, RIM.y + 9); g.lineTo(RIM.x + 11, RIM.y + 9 + sway * 0.3); g.stroke();
          }
          function player(x, lift, pose) {
            const y = FLOOR - lift;
            // legs and shoes
            rect(x - 10, y - 26, 8, 22, C.skin); rect(x + 2, y - 26, 8, 22, C.skin);
            rect(x - 12, y - 5, 11, 5, C.shoe); rect(x + 1, y - 5, 11, 5, C.shoe);
            // shorts
            rect(x - 13, y - 40, 26, 16, C.shorts); rect(x - 13, y - 26, 26, 2, C.trim);
            // jersey (back view) with name and number
            rect(x - 19, y - 76, 38, 38, C.jersey); rect(x - 19, y - 76, 38, 2, C.trim);
            rect(x - 19, y - 76, 3, 38, C.trim); rect(x + 16, y - 76, 3, 38, C.trim);
            g.fillStyle = "#ffffff"; g.textAlign = "center"; g.textBaseline = "alphabetic";
            g.font = "bold 8px " + font; g.fillText("GEROLD", x, y - 65, 30);
            g.font = "bold 16px " + font; g.fillText("25", x, y - 47);
            // head (back of head, short hair)
            rect(x - 8, y - 92, 16, 16, C.skin); rect(x - 8, y - 92, 16, 9, C.hair); rect(x - 9, y - 84, 2, 4, C.skin); rect(x + 7, y - 84, 2, 4, C.skin);
            // arms
            if (pose === "shoot") {
              rect(x - 20, y - 106, 6, 32, C.skin); rect(x + 14, y - 106, 6, 32, C.skin);
            } else if (pose === "dribble") {
              rect(x - 24, y - 74, 6, 28, C.skin); rect(x + 18, y - 74, 6, 24, C.skin); rect(x + 20, y - 52, 8, 5, C.skin);
            } else { rect(x - 24, y - 74, 6, 28, C.skin); rect(x + 18, y - 74, 6, 28, C.skin); }
          }
          function ball(x, y) {
            g.fillStyle = C.ball; g.beginPath(); g.arc(x, y, 7, 0, Math.PI * 2); g.fill();
            g.strokeStyle = C.ballLine; g.lineWidth = 1;
            g.beginPath(); g.moveTo(x - 7, y); g.lineTo(x + 7, y); g.stroke();
            g.beginPath(); g.moveTo(x, y - 7); g.lineTo(x, y + 7); g.stroke();
            g.beginPath(); g.arc(x - 9, y, 7, -0.7, 0.7); g.stroke(); g.beginPath(); g.arc(x + 9, y, 7, Math.PI - 0.7, Math.PI + 0.7); g.stroke();
          }
          const PX = 78, CYCLE = 130;   // ticks of 50 ms
          let t = 0, last = 0;
          function frame(now) {
            if (!host.isConnected) return;
            if (now - last > 50 || still) {
              last = now; t += 1;
              const f = still ? 100 : t % CYCLE;
              court();
              let lift = 0, pose = "idle", bx, by, sway = 0, msg = "";
              if (f < 44) {                                    // dribble
                pose = "dribble"; bx = PX + 26; by = FLOOR - 8 - Math.abs(Math.sin(f * 0.32)) * 34; msg = "GEROLD BRINGS IT UP...";
              } else if (f < 54) {                             // gather and rise
                pose = "shoot"; lift = (f - 44) * 1.4; bx = PX; by = FLOOR - 112 + lift * 0.4; msg = "FOR THREE...";
              } else if (f < 82) {                             // the shot
                const p = (f - 54) / 28;
                lift = Math.max(0, 14 - (f - 54) * 1.2); pose = f < 60 ? "shoot" : "idle";
                bx = PX + (RIM.x + 1 - PX) * p;
                by = (FLOOR - 104) + (RIM.y - 4 - (FLOOR - 104)) * p - Math.sin(p * Math.PI) * 24;
                msg = "FOR THREE...";
              } else if (f < 94) {                             // through the net
                const p = (f - 82) / 12; bx = RIM.x + 1; by = RIM.y - 4 + p * 30; sway = Math.sin(p * Math.PI) * 3; msg = "SWISH!";
              } else { bx = RIM.x + 4 + (f - 94) * 0.5; by = FLOOR - 7 - Math.abs(Math.sin((f - 94) * 0.25)) * 18 * Math.max(0, 1 - (f - 94) / 36); msg = "BALLER!"; }
              player(PX, lift, pose);
              // ball behind the rim front while dropping through it
              if (f >= 82 && f < 94) { ball(bx, by); rimAndNet(sway); } else { rimAndNet(sway); ball(bx, by); }
              cap.textContent = msg;
            }
            if (!still) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        },
        summary: `Baller-Gerold syndrome is a recessive condition caused by the loss of function of the RecQ4 protein. This protein is an ATP-dependent 3'-5' helicase that is primarily expressed in the thymus and the testis, and plays a role in DNA replication, repair, and potentially chromosome segregation. The exact mechanism for how the loss of this protein affects particular areas of the body is currently unknown.

Symptoms of this condition are craniosynostosis primarily of the coronal suture resulting in brachycephaly, as well as upper limb abnormalities including the thumb and the radius, red skin lesions, and slow growth that results in short stature. A new term I learned while researching this case is poikiloderma, which is the term for mottled brownish skin markings on the chest, neck, and face. These are common in Baller-Gerold syndrome, and typically progress from the reddish skin lesions seen in earlier life.

Treatments for this condition include surgeries to correct skeletal abnormalities and protection against sun exposure to prevent skin cancer. Because BGS involves a DNA helicase, there are increased risks for certain cancers associated with this condition, like skin cancer, osteosarcoma, and lymphoma, likely due to a defect in DNA repair mechanisms.`,
        facts: [
          ["Gene", "RECQL4, chromosome 8q24.3"],
          ["Inheritance", "Autosomal recessive"]
        ],
        counsel: [
          "This condition is inherited in an autosomal recessive pattern, meaning that parents with an affected child have a 25% chance of having another affected child, a 50% chance of having an unaffected child who is a carrier, and a 25% chance of having an unaffected child who is not a carrier.",
          "Heterozygous carriers are not affected by this condition.",
          "This condition is very rare, with about 40 documented cases in the literature.",
          "An affected individual will pass on one affected copy of this gene to all children, who will be at least heterozygous carriers."
        ],
        sources: [
          ["MedlinePlus Genetics: Baller-Gerold syndrome", "https://medlineplus.gov/genetics/condition/baller-gerold-syndrome/"],
          ["Cleveland Clinic: Poikiloderma of Civatte", "https://my.clevelandclinic.org/health/diseases/23090-poikiloderma-of-civatte"],
          ["OMIM: RECQL4 (*603780)", "https://omim.org/entry/603780"],
          ["GeneCards: RECQL4", "https://www.genecards.org/card/RECQL4"],
          ["GeneReviews: Baller-Gerold Syndrome (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1204/"]
        ]
      }
    }
);
