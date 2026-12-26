// Generdle case 023: Sickle cell disease (winter case)
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "sickle",
      chromosome: "11",
      // other sickling genotypes and hemoglobinopathies
      yellow: ["m0016669", "m0979286", "m0979287", "m0016242", "betathal"],
      notes: {
        m0016669: "Very close: HbSC disease also sickles, but electrophoresis would show about half HbS and half HbC, not almost all HbS.",
        m0979286: "Very close: HbS/β0-thalassemia can look identical, but this boy has two copies of the HbS variant and no thalassemia variant.",
        m0979287: "Very close: HbS/β+-thalassemia is usually milder, and there'd be some HbA on electrophoresis. Here HbA is 0%.",
        m0016242: "Close: another HBB variant, but HbC disease causes mild anemia and an enlarged spleen, not pain crises.",
        betathal: "Close: same gene (HBB), but beta thalassemia is too little normal beta globin, not a sickling variant.",
        m0019350: "Not quite: another inherited hemolytic anemia with jaundice, but hereditary spherocytosis doesn't cause pain crises, and electrophoresis is normal.",
        m0005775: "Not quite: G6PD deficiency causes episodes of hemolysis after triggers, but it's X-linked, without vaso-occlusive pain or abnormal hemoglobin."
      },
      hints: [
        { type: "referral",
          text: "A 7-year-old boy is referred to genetics after an ER visit. He spent the afternoon sledding in the snow, and that night woke up with severe pain in his legs and lower back that needed IV morphine." },
        { type: "clinic",
          text: "As a baby, he had painful, swollen hands and feet. He takes an antibiotic twice a day, and the whites of his eyes look slightly yellow. He gets winded easily in gym class." },
        { type: "family",
          text: "His parents emigrated from Nigeria and are both healthy. Years ago, a blood test told each of them that they \"carry something.\" His older sister is healthy too." },
        { type: "history",
          text: "In 1910, a Chicago physician described a dental student from Grenada with anemia whose blood smear showed strangely elongated red cells. In 1949, this condition became the first disease to be called a \"molecular disease\" when it was traced to an abnormal protein." },
        { type: "testing",
          text: "His hemoglobin is **7.8 g/dL** and reticulocytes are **12%**. His newborn screening result, from years ago, read \"FS.\"" },
        { type: "testing",
          text: "Hemoglobin electrophoresis shows HbS **91%**, HbF **7%**, and HbA **0%**. HBB testing finds him homozygous for c.20A>T." }
      ],
      reveal: {
        name: "Sickle cell disease",
        alt: "HbSS (sickle cell anemia)",
        // "cold snap": an original pixel scene. Round red cells sled through a blood vessel past a snowy hillside.
        // The thermometer drops, cells bend into sickles and jam at a narrow spot (a pain crisis). Then
        // "WARM UP + FLUIDS": the thermometer rises, the cells round out, and the jam clears. Loops.
        art: function (host, { tok }) {   // this case's animation
          host.innerHTML = `<div role="img" aria-label="Animation: round red blood cells flow through a blood vessel on a snowy day. As a thermometer drops, the cells bend into sickle shapes and jam up at a narrow spot. Then with warmth and fluids the cells round out again and the jam clears." style="display:flex;flex-direction:column;align-items:center;gap:6px">
              <canvas width="120" height="64"></canvas>
              <div class="sc-cap" style="font-family:var(--font-pixel-small);font-size:11px;letter-spacing:.05em;min-height:1.4em;text-align:center;color:var(--ink)"></div>
            </div>`;
          const cv = host.querySelector("canvas"), g = cv.getContext("2d"), cap = host.querySelector(".sc-cap");
          const W = 120, H = 64, VY = 40, NARROW = 78;
          const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 320) / W)));
          cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px"; cv.style.imageRendering = "pixelated";
          const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
          const C = { sky: "#bcd7ee", snow: "#ffffff", hill: "#eef3f8", wall: "#d98c8c", wallDark: "#b35f5f", plasma: "#f6dcd0",
                      cell: "#c0392b", cellHi: "#e8735f", ink: "#2b2420", cold: "#4fa3e0", warm: "#e74c3c", glass: "#ffffff" };
          const rect = (x, y, w, h, c, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); g.globalAlpha = 1; };
          const half = x => { const d = Math.abs(x - NARROW); return d < 10 ? 4 + d * 0.25 : 7; };   // vessel half-height
          const cells = Array.from({ length: 11 }, (_, i) => ({ x: i * 11 - 10, sickle: i % 3 !== 1, jammed: false }));
          const flakes = Array.from({ length: 20 }, (_, i) => ({ x: (i * 31) % W, y: (i * 13) % 28, v: 0.25 + (i % 3) * 0.1 }));
          const CYCLE = 160;   // ticks of 80 ms: 0-30 warm flow, 30-60 cooling, 60-100 crisis, 100-130 warming, 130-160 flow
          let t = 0, last = 0;
          function cell(x, y, sickled) {
            if (!sickled) { rect(x - 2, y - 2, 5, 5, C.cell); rect(x - 3, y - 1, 7, 3, C.cell); rect(x - 1, y - 1, 3, 3, C.cellHi); }
            else { rect(x - 3, y + 1, 2, 2, C.cell); rect(x - 2, y - 1, 2, 2, C.cell); rect(x, y - 2, 2, 2, C.cell); rect(x + 2, y - 1, 2, 2, C.cell); rect(x + 3, y + 1, 1, 2, C.cell); }
          }
          function frame(now) {
            if (!host.isConnected) return;
            if (now - last > 80 || still) {
              last = now; t += 1;
              const f = still ? 85 : t % CYCLE;
              if (f === 0) cells.forEach((c, i) => { c.x = i * 11 - 10; c.jammed = false; });
              const temp = f < 30 ? 1 : f < 60 ? 1 - (f - 30) / 30 : f < 100 ? 0 : f < 130 ? (f - 100) / 30 : 1;   // 1 warm, 0 cold
              const sickling = temp < 0.4;
              // background: sky, snowy hill, falling snow (more when cold)
              rect(0, 0, W, H, C.sky);
              for (let x = 0; x < W; x++) rect(x, 24 - Math.round(Math.sin(x * 0.06) * 3), 1, H, C.hill);
              flakes.forEach((fl, i) => { if (!still) { fl.y += fl.v; if (fl.y > 30) fl.y = 0; } if (i < 6 + 14 * (1 - temp)) rect(fl.x, fl.y, 1, 1, C.snow); });
              // the vessel
              for (let x = 0; x < W; x++) { const h = half(x); rect(x, VY - h - 2, 1, 2, C.wall); rect(x, VY - h, 1, 2 * h, C.plasma); rect(x, VY + h, 1, 2, C.wall); rect(x, VY + h + 2, 1, 1, C.wallDark); }
              // cells: flow right; when sickled they jam up behind the narrow spot
              // cells left of the narrow spot queue up behind it while sickled; cells past it leave and wait offscreen
              let limit = NARROW - 4;
              cells.slice().sort((a, b) => b.x - a.x).forEach(c => {
                if (!still) {
                  const speed = sickling ? 0.6 : 1.4;
                  if (sickling && c.x <= NARROW) { c.x = Math.min(c.x + speed, limit); limit = c.x - 7; }
                  else { c.x += speed; if (c.x > W + 6) c.x = sickling ? W + 10 : -8; }
                }
                if (c.x < W + 6) cell(c.x, VY + (c.sickle ? 0 : 1), sickling && c.sickle);
              });
              // thermometer
              rect(6, 4, 5, 22, C.glass); rect(5, 4, 1, 22, C.ink); rect(11, 4, 1, 22, C.ink); rect(6, 3, 5, 1, C.ink);
              const lvl = Math.round(4 + temp * 14);
              rect(7, 24 - lvl, 3, lvl, temp > 0.5 ? C.warm : C.cold);
              rect(5, 25, 7, 5, temp > 0.5 ? C.warm : C.cold);
              cap.textContent = f < 30 ? "FLOWING FINE" : f < 60 ? "COLD SNAP..." : f < 100 ? "SICKLING! VASO-OCCLUSION" : f < 130 ? "WARM UP + FLUIDS" : "FLOWING AGAIN";
            }
            if (!still) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        },
        summary: `Stay warm out there! Sickle cell disease is one of the first conditions every genetic counseling student learns, and it's also one where the weather really matters: cold, dehydration, and infection are classic triggers for a pain crisis.

Sickle cell anemia (HbSS) is autosomal recessive and caused by a single base change in HBB, c.20A>T, which swaps glutamic acid for valine in beta globin (p.Glu7Val, still often called Glu6Val). The resulting hemoglobin S polymerizes when it gives up oxygen, bending red cells into stiff sickles that break apart early (hemolytic anemia) and get stuck in small vessels (vaso-occlusion). That explains every hint: the pain crisis after a cold day of sledding, dactylitis as a baby, jaundice, anemia with a high reticulocyte count, and daily penicillin because the spleen stops working early in childhood.

The newborn screen reading "FS" (fetal hemoglobin and HbS, with no HbA) and an electrophoresis that's almost all HbS make it HbSS. The Origins hint is James Herrick's 1910 report of Walter Clement Noel, a dental student from Grenada, and Linus Pauling's 1949 paper that called sickle cell anemia a "molecular disease."`,
        facts: [
          ["Gene", "HBB on chromosome 11 (11p15.4)"],
          ["Inheritance", "Autosomal recessive. HbSS is homozygosity for the HbS variant; HbS can also combine with other HBB variants (HbSC, HbS/β-thalassemia) to cause sickle cell disease."]
        ],
        counsel: [
          "Both parents are carriers (sickle cell trait), so each pregnancy has a 25% chance of sickle cell disease. His healthy older sister has a 2/3 chance of having sickle cell trait.",
          "Sickle cell trait is common, about 1 in 13 Black Americans, because carriers are partly protected from severe malaria. Partners of carriers can be offered hemoglobin testing, and prenatal or preimplantation testing is available.",
          "Care that prevents complications: penicillin prophylaxis and vaccines in early childhood, yearly transcranial Doppler screening for stroke risk, staying warm and well hydrated, and quick evaluation for fever.",
          "Hydroxyurea reduces pain crises and is offered starting in infancy. Stem cell transplant can be curative, and gene therapies approved in 2023 are an option for some people 12 and older."
        ],
        pearl: "A newborn screen is reported in the order of hemoglobin amount: \"FA\" is a normal baby, \"FAS\" is sickle cell trait, and \"FS\" means sickle cell disease until proven otherwise.",
        sources: [
          ["GeneReviews: Sickle Cell Disease (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1377/"],
          ["OMIM: Sickle Cell Anemia (#603903)", "https://www.omim.org/entry/603903"],
          ["CDC: Data and Statistics on Sickle Cell Disease", "https://www.cdc.gov/sickle-cell/data/index.html"]
        ]
      }
    }
);
