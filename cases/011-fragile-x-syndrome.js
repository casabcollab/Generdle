// Generdle case 011: Fragile X syndrome
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "fragilex",
      chromosome: "X",
      yellow: ["m0010659"],
      notes: {
        m0010382: "Very close: right gene, but that's Grandpa's diagnosis. What does the 4-year-old have?",
        m0018670: "Very close: right gene, but the patient here is a boy.",
        m0010659: "Close: a different fragile site on the X (FRAXE), with milder intellectual disability.",
        rett: "Not quite: also autism-like features, but Rett affects girls and causes regression after normal early development.",
        angelman: "Not quite: also hand-flapping and speech delay, but think happy demeanor, seizures, and an imprinted region on chromosome 15.",
        dm1: "Close: also a repeat expansion that grows across generations, but think myotonia and a CTG repeat."
      },
      hints: [
        { type: "history",
          text: "This disease was once known as Martin-Bell syndrome." },
        { type: "testing",
          text: "The gene responsible for this condition normally encodes an RNA-binding protein that acts as a brake on protein synthesis at synapses, controlling which messenger RNAs get translated in dendrites. Without it, synaptic protein production runs unchecked and dendritic spines stay long, thin, and immature." },
        { type: "clinic",
          text: "The patient is a 4-year-old boy with speech delay, frequent hand-flapping, poor eye contact, and hypermobile finger joints. He has a long face and prominent ears." },
        { type: "family",
          text: "The boy's mother says, “I went through menopause at 38. My doctor said it was early, but no one ever figured out why.”" },
        { type: "family",
          text: "His maternal grandfather, 66, recently developed a tremor when reaching for things, has started falling, and is having trouble with his memory." },
        { type: "testing",
          text: "Exome sequencing was negative. Repeat analysis of the FMR1 gene shows **more than 200 CGG repeats** with promoter methylation." }
      ],
      reveal: {
        name: "Fragile X syndrome",
        alt: "FMR1 full mutation",
        // "ship": a pixel spaceship whose CGG repeat gauge climbs from normal through premutation into a full mutation,
        // then red alert and an escape pod.
        art: function (host, { tok }) {   // this case's animation

      host.innerHTML = `<div class="shp" role="img" aria-label="Animation: a spaceship's CGG repeat gauge climbs past 200, a red alert warns that repeat levels are critical, and an escape pod launches">
          <canvas width="88" height="40"></canvas>
          <div class="shp-gauge"><span class="shp-lbl">CGG REPEATS</span><span class="shp-bar"><i></i><b style="left:22%"></b><b style="left:27.5%"></b><b style="left:100%"></b></span><span class="shp-num">30</span></div>
          <div class="shp-zone">NORMAL</div>
          <div class="shp-alert" hidden><b>⚠ WARNING</b>CGG repeat levels critical (&gt;200). Escape pod recommended.</div>
        </div>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const W = 88, H = 40;
      const scale = Math.max(1, Math.min(3, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const bar = host.querySelector(".shp-bar i"), num = host.querySelector(".shp-num"), zone = host.querySelector(".shp-zone"), alertEl = host.querySelector(".shp-alert");
      const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      let ox = 0, oy = 0;
      const px = (x, y, c) => { g.fillStyle = c; g.fillRect(Math.round(x + ox), Math.round(y + oy), 1, 1); };
      // an original little ship pointing right: h = hull, d = dark trim, w = window, f = fin
      const SHIP = ["......dd..............", ".....dhhd.............", "....dhhhhdddddd.......", "...dhhhhhhhhhhhddd....", "ddhhhhhhwwhhhhhhhhhdd.",
                    "dhhhhhhhwwwhhhhhhhhhhd", "ddhhhhhhwwhhhhhhhhhdd.", "...dhhhhhhhhhhhddd....", "....dhhhhdddddd.......", ".....dhhd.............", "......dd.............."];
      const stars = Array.from({ length: 22 }, (_, i) => ({ x: (i * 37) % W, y: (i * 23) % H, s: 0.4 + (i % 3) * 0.35 }));
      // repeat count over the loop: normal, then premutation, then a full mutation
      const repeatsAt = f => f < 30 ? 30 + f * 0.5 : f < 70 ? 45 + (f - 30) * 3 : Math.min(240, 165 + (f - 70) * 2.6);
      let t = 0, last = 0;
      const CYCLE = 210;
      function frame(now) {
        if (!host.isConnected) return;
        if (now - last > 60 || still) {
          last = now; t += 1;
          const f = still ? 180 : t % CYCLE;
          const r = Math.round(repeatsAt(f)), critical = r > 200;
          const flash = critical && Math.floor(t / 4) % 2 === 0;
          ox = critical && !still ? (t % 3) - 1 : 0; oy = critical && !still && t % 4 === 0 ? 1 : 0;
          const C = { space: tok("--surface"), star: tok("--muted"), hull: tok("--band-light"), dark: tok("--stain"), win: tok("--brand"),
                      flame: tok("--t-history"), red: tok("--t-clue"), pod: tok("--near") };
          g.fillStyle = flash ? C.red : C.space; g.globalAlpha = flash ? 0.25 : 1; g.fillRect(0, 0, W, H); g.globalAlpha = 1;
          if (flash) { g.fillStyle = C.space; g.globalAlpha = 0.75; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
          stars.forEach(st => { st.x -= still ? 0 : st.s * (critical ? 2 : 1); if (st.x < 0) st.x += W; px(st.x, st.y, C.star); });
          const sx = 33, sy = 14;
          SHIP.forEach((row, y) => [...row].forEach((ch, x) => {
            if (ch === "h") px(sx + x, sy + y, critical && flash ? C.red : C.hull);
            else if (ch === "d") px(sx + x, sy + y, C.dark);
            else if (ch === "w") px(sx + x, sy + y, C.win);
          }));
          // engine flame flickers out the back
          for (let k = 0; k < 3 + (t % 3); k++) { px(sx - 1 - k, sy + 5, C.flame); if (k < 2) { px(sx - 1 - k, sy + 4, C.flame); px(sx - 1 - k, sy + 6, C.flame); } }
          // warning lights on the hull
          if (critical) { px(sx + 12, sy + 2, flash ? C.red : C.dark); px(sx + 13, sy + 2, flash ? C.red : C.dark); }
          // escape pod launches up and away
          if (f >= 140 && !still) {
            const k = f - 140, podx = sx + 10 - k * 0.9, pody = sy - 2 - k * 0.7;
            if (pody > -4) { for (const [dx, dy] of [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [1, -1]]) px(podx + dx, pody + dy, C.pod); px(podx + 3, pody + 2, C.flame); }
          }
          bar.style.width = Math.min(100, r / 240 * 100) + "%";
          bar.className = r > 200 ? "full" : r >= 55 ? "pre" : "";
          num.textContent = r;
          zone.textContent = r > 200 ? "FULL MUTATION" : r >= 55 ? "PREMUTATION" : r >= 45 ? "INTERMEDIATE" : "NORMAL";
          zone.className = "shp-zone " + (r > 200 ? "full" : r >= 55 ? "pre" : "");
          alertEl.hidden = !(f >= 104 && (Math.floor(t / 6) % 4 !== 3 || f >= 140));
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
        },
        summary: `Fragile X syndrome is the most common inherited cause of intellectual disability and the most common single-gene cause of autism. It's caused by an expansion of a CGG repeat in the FMR1 gene on the X chromosome. Once the repeat passes about 200 copies, the gene's promoter gets methylated and switched off, and the cell stops making FMRP, a protein that helps regulate synapses in the brain.

The history behind it is a story in itself. Martin and Bell's 1943 family was later recognized as fragile X, which is why it was once called Martin-Bell syndrome. In 1969, Herbert Lubs spotted an unusual "marker X" chromosome in affected men, a constriction near the tip of the X that looked like it might break off, which is where the name "fragile X" comes from. Stephanie Sherman's paradox, that risk depended on where you sat in the family tree, wasn't explained until the gene was found in 1991: the repeat is unstable and grows as it's passed down, mostly through mothers.

We intentionally started with two somewhat niche hints so people wouldn't get this one right away, and we tried to make the family hints as vague as we could. Hints 4 and 5 hide two more conditions caused by the same gene. A premutation, somewhere between about 55 and 200 repeats, doesn't cause fragile X syndrome, but it can cause fragile X–associated primary ovarian insufficiency in women (early menopause, like his mom) and fragile X–associated tremor/ataxia syndrome in older men (like his grandfather). Grandpa likely passed his premutation to his daughter, and it expanded into a full mutation when she passed it to her son.

And hint 6 is a classic testing pearl: exome sequencing can't measure a long CGG repeat, so a negative exome doesn't rule out fragile X. It needs dedicated repeat analysis.`,
        facts: [
          ["Gene", "FMR1 on the X chromosome (Xq27.3); a CGG repeat expansion"],
          ["Inheritance", "X-linked. Normal is up to about 44 repeats, intermediate about 45–54, premutation about 55–200, and full mutation over 200 with methylation"]
        ],
        counsel: [
          "His mother carries an expanded allele, so each of her children has a 50% chance of inheriting it, and a premutation can expand to a full mutation in her children. The larger her repeat, the higher that risk",
          "A man with a premutation passes it to all of his daughters and none of his sons, and it usually doesn't expand through him. So all of Grandpa's daughters carry it, and his other daughters should be offered testing",
          "Female relatives with a premutation should know about the risk of early menopause, which matters for family planning, and older male carriers about tremor and balance problems",
          "Girls with a full mutation can be affected too, usually more mildly, because their other X can partly compensate",
          "Early speech, occupational, and behavioral therapy and school support make a real difference for boys with fragile X"
        ],
        sources: [
          ["Fragile X syndrome: an update and review for the primary pediatrician", "https://www.researchgate.net/profile/Stephen-Warren-8/publication/7776935_Fragile_X_Syndrome_An_Update_and_Review_for_the_Primary_Pediatrician/links/00463516c3f76a8ed1000000/Fragile-X-Syndrome-An-Update-and-Review-for-the-Primary-Pediatrician.pdf"],
          ["GeneReviews: FMR1 Disorders (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1384/"]
        ],
        pearl: "<b>One gene, three conditions:</b> a full mutation (over 200 repeats) causes fragile X syndrome. A premutation (about 55–200) causes FXPOI in women and FXTAS in older men. The repeat expands mainly through mothers."
      }
    }
);
