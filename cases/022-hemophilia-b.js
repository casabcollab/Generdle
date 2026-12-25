// Generdle case 022: Hemophilia B (Christmas case)
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "m0010604",
      chromosome: "X",
      yellow: ["m0010602", "m0012897"],
      notes: {
        m0010602: "Very close: hemophilia A looks just the same clinically and is also X-linked recessive, but it's factor VIII (F8), not factor IX.",
        m0012897: "Close: factor XI deficiency (hemophilia C) also prolongs the aPTT, but it's autosomal recessive, usually milder, and doesn't come from F9.",
        "s-von-willebrand-disease": "Not quite: von Willebrand disease is the most common inherited bleeding disorder, but it's usually autosomal dominant with mucosal bleeding, and platelet function testing is abnormal.",
        m0009212: "Not quite: factor X deficiency is the next step after factor IX in the cascade, but it's autosomal recessive and prolongs the PT too.",
        m0002244: "Not quite: factor VII deficiency is a recessive bleeding disorder, but it prolongs the PT, which is normal here."
      },
      hints: [
        { type: "history",
          text: "This condition was first described in 1952 and was named after Stephen Christmas, a 5-year-old boy with symptoms that distinguished his condition from another one of similar nature. Funnily enough, the paper describing this disease was published on December 27th, but was named Christmas Disease for the patient's last name and not the date. The disease is now commonly referred to by a different name." },
        { type: "inheritance",
          text: "This X-linked condition affects males who have a hemizygous variant in the F9 gene. Female heterozygotes often show much milder symptoms." },
        { type: "history",
          text: "Before this condition was named in 1952, Alfredo Pavlovsky differentiated two subtypes by mixing the blood of two separate patients. He found that when one patient's blood was mixed with the other's, the defect was corrected, indicating that the two patients had different protein deficiencies." },
        { type: "testing",
          text: "A patient with this condition would likely show normal prothrombin time and normal platelet function and counts, but would be deficient in one particular enzyme." },
        { type: "clue",
          text: "The enzyme impacted by F9 variants is factor IX, which plays a role in clotting." },
        { type: "clinic",
          text: "Symptoms include prolonged bleeding after surgeries and injuries. Patients with a more severe form of this condition can experience spontaneous bleeding and bleeding of the joints and muscles." }
      ],
      reveal: {
        name: "Hemophilia B",
        alt: "Christmas disease (factor IX deficiency)",
        // "tree": an original cozy Christmas scene. A pixel pine stands outside on a snowy night, snow falls and
        // settles, its lights twinkle and slowly come on, and at the end a star drops from the sky onto the top.
        art: function (host, { tok }) {   // this case's animation
          host.innerHTML = `<div role="img" aria-label="Animation: a snowy night with a Christmas tree outside. Snow falls on the tree while its colored lights twinkle, and at the end a gold star falls from the sky and lands on top of the tree." style="display:flex;flex-direction:column;align-items:center;gap:6px">
              <canvas width="96" height="80"></canvas>
              <div class="xm-cap" style="font-family:var(--font-pixel-small);font-size:11px;letter-spacing:.06em;min-height:1.4em;color:var(--ink);opacity:0;transition:opacity .6s">MERRY CHRISTMAS!</div>
            </div>`;
          const cv = host.querySelector("canvas"), g = cv.getContext("2d"), cap = host.querySelector(".xm-cap");
          const W = 96, H = 80, GY = 70, CX = 48, TOP = 16;
          const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 320) / W)));
          cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px"; cv.style.imageRendering = "pixelated";
          const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
          const C = { sky: "#1f2a44", sky2: "#26345a", snow: "#ffffff", ground: "#e9eef5", groundShade: "#cfd8e6", tree: "#2f6b3a", treeDark: "#24532d",
                      trunk: "#6b4428", gold: "#f2c14e", goldHi: "#fff2b3", moon: "#f4efd8" };
          const LIGHTS = ["#e74c3c", "#f2c14e", "#4fa3e0", "#f07fb0", "#7ad36b"];
          const px = (x, y, c, a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), 1, 1); g.globalAlpha = 1; };
          const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
          // tree: three stacked tiers; halfWidth at row y
          const half = y => { const d = y - TOP; if (d < 0) return -1; if (d < 16) return 1 + d * 0.6; if (d < 32) return 5 + (d - 16) * 0.7; return 9 + (d - 32) * 0.75; };
          const TREE_BOTTOM = TOP + 48;
          // fixed spots for lights along garland lines, and where snow sits on branches
          const lights = [];
          for (let row = 0; row < 6; row++) {
            const y = TOP + 6 + row * 7, w = half(y) - 1;
            for (let k = 0; k < 3 + row; k++) lights.push({ x: CX - w + (2 * w) * (k + 0.5) / (3 + row), y: y + Math.round(Math.sin(k) * 1), c: LIGHTS[(row + k) % LIGHTS.length], p: (row * 7 + k * 3) % 11 });
          }
          const flakes = Array.from({ length: 46 }, (_, i) => ({ x: (i * 29) % W, y: (i * 17) % H, v: 0.2 + (i % 5) * 0.08, d: (i % 7) * 0.9 }));
          const CYCLE = 170;   // ticks of 80 ms
          let t = 0, last = 0;
          function frame(now) {
            if (!host.isConnected) return;
            if (now - last > 80 || still) {
              last = now; t += 1;
              const f = still ? 160 : t % CYCLE;
              // sky with a soft gradient and a moon
              for (let y = 0; y < GY; y++) rect(0, y, W, 1, y < GY / 2 ? C.sky : C.sky2);
              rect(12, 8, 6, 6, C.moon); rect(11, 9, 1, 4, C.moon); rect(18, 9, 1, 4, C.moon); rect(13, 7, 4, 1, C.moon); rect(13, 14, 4, 1, C.moon);
              // ground with drifts
              rect(0, GY, W, H - GY, C.ground);
              for (let x = 0; x < W; x++) { const h = Math.round(1.5 + Math.sin(x * 0.18) * 1.5); rect(x, GY - h, 1, h, C.ground); if (x % 9 === 0) px(x, GY + 3, C.groundShade); }
              // trunk + tree with a darker edge on each tier
              rect(CX - 2, TREE_BOTTOM, 5, 6, C.trunk);
              for (let y = TOP; y < TREE_BOTTOM; y++) {
                const w = Math.round(half(y));
                rect(CX - w, y, 2 * w + 1, 1, C.tree);
                px(CX - w, y, C.treeDark); px(CX + w, y, C.treeDark);
              }
              // snow resting on each tier's lower edge (builds up over time)
              const settle = Math.min(1, f / 90);
              [TOP + 15, TOP + 31, TOP + 47].forEach(y => { const w = Math.round(half(y)); for (let x = -w; x <= w; x++) if ((x * 7 + y) % 3 !== 0 || settle > 0.6) px(CX + x, y, C.snow, 0.35 + 0.6 * settle); });
              // lights: each one twinkles, and more of them come on as the scene goes
              lights.forEach((l, i) => {
                const on = i / lights.length < 0.25 + 0.75 * Math.min(1, f / 70);
                const tw = still ? 1 : (Math.floor(t / 3) + l.p) % 6;
                if (on && tw !== 0) { px(l.x, l.y, l.c); if (tw === 3) { px(l.x - 1, l.y, l.c, 0.4); px(l.x + 1, l.y, l.c, 0.4); } }
                else px(l.x, l.y, C.treeDark);
              });
              // the star: falls from the sky at the end and lands on top with a sparkle
              const starY = f < 110 ? -10 : f < 128 ? -10 + (TOP - 3 + 10) * ((f - 110) / 18) ** 2 : TOP - 3;
              if (f >= 110) {
                const sx = CX, sy = Math.round(starY);
                rect(sx - 1, sy - 1, 3, 3, C.gold); px(sx, sy - 3, C.gold); px(sx, sy - 2, C.gold); px(sx, sy + 2, C.gold); px(sx, sy + 3, C.gold);
                px(sx - 3, sy, C.gold); px(sx - 2, sy, C.gold); px(sx + 2, sy, C.gold); px(sx + 3, sy, C.gold); px(sx, sy, C.goldHi);
                if (f < 128) for (let k = 1; k < 6; k++) px(sx, sy - 3 - k * 2, C.goldHi, 0.6 - k * 0.1);   // a little falling trail
                if (f >= 128 && f < 146) { const r = 4 + (f - 128) * 0.4; [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]].forEach(([dx, dy]) => px(sx + dx * r, sy + dy * r, C.goldHi)); }
              }
              cap.style.opacity = f >= 132 ? 1 : 0;
              // falling snow in front
              flakes.forEach(fl => {
                if (!still) { fl.y += fl.v; fl.x += Math.sin((t + fl.d * 10) * 0.06) * 0.25; if (fl.y > GY) { fl.y = -2; fl.x = (fl.x + 37) % W; } }
                px(fl.x, fl.y, C.snow, 0.9);
              });
            }
            if (!still) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        },
        summary: `Merry Christmas from Generdle to all who celebrate! As mentioned in the first hint, this condition is called Christmas Disease, and is most commonly referred to today as Hemophilia B. This is differentiated from Hemophilia A by the clotting factor that is deficient; in Hemophilia A, clotting factor VIII is impaired, while clotting factor IX is impaired in Hemophilia B. The symptoms between the two conditions are very similar, which both include prolonged bleeding after injuries, spontaneous bleeding in the joints and muscles, and pain and swelling associated with minor injuries.

In hemophilia B, factor IX is dysfunctional, which normally plays a role in the clotting process by activating factor X. The main treatment option for this condition is an intravenous infusion of concentrated factor IX, which can be human plasma-derived or recombinant, although most patients now receive a recombinant enzyme. Patients with a severe form of hemophilia B may also receive regular prophylactic treatments to prevent spontaneous bleeding.`,
        facts: [
          ["Gene", "F9, chromosome Xq27.1"],
          ["Inheritance", "X-linked recessive"]
        ],
        counsel: [
          "A heterozygous female may be affected by bleeding and excessive bruising, and has a 50% chance of passing on her affected allele to each child.",
          "Hemizygous males will be affected, and will pass on their affected allele to all of their daughters and none of their sons.",
          "The risk to siblings of an affected child depends on the variant status of the parents, as the variant may have arisen de novo."
        ],
        sources: [
          ["PubMed Central: PMC3408704", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3408704/"],
          ["GeneReviews: Hemophilia B (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1404/"],
          ["MyHemophiliaTeam: The History of Hemophilia", "https://www.myhemophiliateam.com/resources/the-history-of-hemophilia-when-the-cause-was-discovered-and-more"],
          ["National Bleeding Disorders Foundation: Our Story (1950s)", "https://www.bleeding.org/who-we-are/our-story/the-red-thread-75th-anniversary-celebration#1950s"],
          ["OMIM: Hemophilia B (#306900)", "https://omim.org/entry/306900"],
          ["NCBI Bookshelf: NBK1495", "https://www.ncbi.nlm.nih.gov/books/NBK1495/"],
          ["National Bleeding Disorders Foundation: Hemophilia B", "https://www.bleeding.org/bleeding-disorders-a-z/types/hemophilia-b"]
        ]
      }
    }
);
