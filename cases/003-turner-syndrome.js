// Generdle case 003: Turner syndrome
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "turner",
      chromosome: "X",
      yellow: ["noonan", "m0007345", "m0007194", "m0018800", "m0010367", "m0007481"],
      notes: {
        noonan: "Close: Noonan also brings short stature, a broad chest, and a low hairline, but it affects boys and girls, the classic heart lesion is pulmonary valve stenosis, and puberty is late rather than absent.",
        m0007345: "Right finding, but coarctation is a clue, not the diagnosis. Why does this patient have it?",
        m0007194: "Right finding, but the valve is a clue, not the diagnosis. What else is going on?",
        m0018800: "Close: also no puberty, but in Kallmann the brain doesn't signal the ovaries (low FSH and LH), and there's no heart or skeletal picture like this.",
        m0010367: "Very close: losing one copy of SHOX explains much of the short stature here, but not the heart or the ovaries.",
        m0007481: "Very close: SHOX again, which explains the short stature, but not the heart or the ovaries.",
        klinefelter: "Close: same family, but 47,XXY affects males, who tend to be tall.",
        m0018066: "Close: same family, but girls with 47,XXX tend to be tall and usually go through puberty normally.",
        williams: "Not quite: Williams narrows the aorta too, but just above the valve (supravalvular aortic stenosis), and the rest of the picture doesn't fit.",
        digeorge: "Not quite: 22q11.2 deletion favors conotruncal defects like tetralogy of Fallot and interrupted aortic arch."
      },
      hints: [
        { type: "referral",
          text: "A 15-year-old is referred by cardiology after being found to have isolated upper extremity hypertension and diminished femoral pulses. Imaging confirms coarctation of the aorta and a bicuspid aortic valve." },
        { type: "clinic",
          text: "Height is below the 3rd percentile. She has fallen progressively further below the growth curves since early childhood and has had no pubertal growth spurt. Exam shows a broad chest, a low posterior hairline, and cubitus valgus." },
        { type: "family", quote: true,
          text: "“She's always been the shortest in her class. All her friends have started their periods, and she hasn't had any breast development yet. When she was born her hands and feet were really puffy, and she's had ear tubes twice. She does great in reading, but math has always been hard for her.”" },
        { type: "history",
          text: "In 1938, an Oklahoma endocrinologist described seven young women with short stature, sexual infantilism, webbed neck, and cubitus valgus. A German pediatrician had reported a similar girl eight years earlier, which is why the condition is often called by both their names in Europe." },
        { type: "inheritance",
          text: "Both parents are healthy, with no family history of short stature, heart defects, or infertility." },
        { type: "history",
          text: "Chromosome analysis didn't exist yet in 1938. If the seven women from that report had been karyotyped, the most likely result would have been 45,X." }
      ],
      reveal: {
        name: "Turner syndrome",
        alt: "45,X (monosomy X)",
        // "xhealth": the sex chromosomes as a video-game health bar. Two X's, then one takes a hit and shatters (46,XX -> 45,X).
        art: function (host, { tok }) {   // this case's animation

      const W = 128, H = 44;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation: two X chromosomes shown as a video game health bar; one X takes a hit and shatters, leaving a single X (45,X)"></canvas>
        <div class="art-labels" style="grid-template-columns: 1fr"><span><b class="xh-k">46,XX</b><span class="xh-s">two X chromosomes</span></span></div>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const kEl = host.querySelector(".xh-k"), sEl = host.querySelector(".xh-s");
      const scale = Math.max(1, Math.min(3, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      let ox = 0, oy = 0;   // screen shake offset
      const px = (x, y, c) => { g.fillStyle = c; g.fillRect(Math.round(x + ox), Math.round(y + oy), 1, 1); };
      // pixel sprite of one X chromosome: list of [dx, dy, role]
      const sprite = [];
      for (let y = 0; y <= 20; y++) {
        const a = Math.abs((y - 10) / 10);
        let w = a < 0.1 ? 1 : 2;
        if (y < 2) w -= 2 - y; if (y > 18) w -= y - 18;
        if (w < 0) continue;
        const splay = Math.round(3 * a * a), cen = a < 0.1, band = [4, 5, 15, 16].includes(y) || y === 8 || y === 12;
        const centers = [-1 - w - splay, 1 + w + splay];
        centers.forEach(cx => { for (let x = cx - w; x <= cx + w; x++) sprite.push([x, y, cen ? "cen" : band ? "band" : x === cx - w ? "edge" : "body"]); });
        if (cen) for (let x = centers[0]; x <= centers[1]; x++) sprite.push([x, y, "cen"]);
      }
      const HEART = [".##.##.", "#######", "#######", ".#####.", "..###..", "...#..."];
      const MINUS1 = ["......#.", ".....##.", "###...#.", "......#.", ".....###"];
      const SLOTS = [[50, 12], [94, 12]];
      let t = 0, last = 0, bits = null;
      const CYCLE = 130, HIT = 34;
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 60 || still) {
          last = now; t += 1;
          const C = { body: tok("--brand"), band: tok("--band-dark"), edge: tok("--band-light"), cen: tok("--t-history"),
                      frame: tok("--stain"), slot: tok("--line"), heart: tok("--t-family"), flash: tok("--surface"), ink: tok("--ink") };
          const f = still ? 100 : t % CYCLE;
          const hit = f >= HIT, flashing = f >= HIT && f < HIT + 6;
          ox = flashing && !still ? (f % 2 ? 1 : -1) : 0; oy = flashing && !still && f % 3 === 0 ? 1 : 0;
          g.clearRect(0, 0, W, H);
          // heart icon (blinks when hit)
          if (!(flashing && f % 2)) HEART.forEach((row, ry) => [...row].forEach((c, rx) => { if (c === "#") px(6 + rx, 17 + ry, C.heart); }));
          // health bar frame
          for (let x = 18; x <= 124; x++) { px(x, 4, C.frame); px(x, 38, C.frame); }
          for (let y = 4; y <= 38; y++) { px(18, y, C.frame); px(124, y, C.frame); }
          for (let x = 20; x <= 122; x++) px(x, 39, C.frame);   // chunky bottom shadow
          // slot outlines
          SLOTS.forEach(([sx]) => { for (let x = sx - 18; x <= sx + 18; x += 2) { px(x, 8, C.slot); px(x, 34, C.slot); } for (let y = 8; y <= 34; y += 2) { px(sx - 18, y, C.slot); px(sx + 18, y, C.slot); } });
          const bob = !still && Math.floor(t / 8) % 2 ? -1 : 0;
          const drawX = (sx, sy, tint) => sprite.forEach(([dx, dy, role]) => px(sx + dx, sy + dy + bob, tint || C[role]));
          drawX(SLOTS[0][0], SLOTS[0][1]);
          if (!hit) { drawX(SLOTS[1][0], SLOTS[1][1]); bits = null; }
          else if (flashing) drawX(SLOTS[1][0], SLOTS[1][1], f % 2 ? C.flash : C.heart);
          else if (!still) {
            // shatter: the pixels fly apart and fall away
            if (!bits) bits = sprite.map(([dx, dy, role]) => ({ x: SLOTS[1][0] + dx, y: SLOTS[1][1] + dy, vx: dx * 0.12 + (Math.random() - 0.5) * 0.9, vy: -0.6 - Math.random() * 1.2, c: role }));
            bits.forEach(b => { b.x += b.vx; b.y += b.vy; b.vy += 0.18; if (b.y < H && b.x > 19 && b.x < 123) px(b.x, b.y, C[b.c]); });
          }
          // "-1" floats up after the hit
          if (hit && !flashing && f < HIT + 30 && !still) { const rise = Math.floor((f - HIT) / 3); MINUS1.forEach((row, ry) => [...row].forEach((c, rx) => { if (c === "#") px(SLOTS[1][0] - 4 + rx, 14 - rise + ry, C.heart); })); }
          const k = hit ? "45,X" : "46,XX";
          if (kEl.textContent !== k) { kEl.textContent = k; sEl.textContent = hit ? "one X lost" : "two X chromosomes"; }
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
        },
        chart: {
          title: "How often each feature is missing",
          unit: "of people with Turner syndrome don't have it",
          rows: [
            ["Short stature", 1],
            ["Ovarian failure", 4],
            ["Low posterior hairline", 20],
            ["Puffy hands and feet (lymphedema)", 20],
            ["Cubitus valgus", 30],
            ["Bicuspid aortic valve", 73],
            ["Webbed neck", 75],
            ["Coarctation of the aorta", 87]
          ],
          caption: "Percent of people with Turner syndrome who don't have each feature. Estimates are approximate and vary by study, age, and karyotype. Physical features from Ibarra-Ramírez and Martínez-de-Villarreal (2016); heart findings from an MRI study cited in the Pediatric Medicine cardiovascular review."
        },
        summary: `Our third Generdle case is Turner syndrome, one of the most common chromosome conditions in girls (about 1 in 2,000 to 2,500 live-born females), caused by the loss of all or part of one X chromosome. Even so, it's often missed for years. About one in five girls aren't diagnosed until after age 12, and like our patient, many are only caught when puberty never starts.

Hint 1 was made hard on purpose, to see if you knew that coarctation of the aorta is a classic Turner finding. Coarctation narrows the aorta just past the arteries to the arms, so blood pressure is high in the arms while the femoral pulses are weak. A mild coarctation can stay silent until adolescence, when it's picked up as unexplained hypertension. It shows up in roughly 1 in 10 girls with Turner, and bicuspid aortic valve is the most common heart defect of all (about 15 to 30%). That's why a karyotype is recommended for any girl with coarctation or another left-sided heart lesion without an explanation.

Hint 2 is the growth and exam. Girls with Turner fall further below the curves through childhood and miss the pubertal growth spurt. Much of that comes from losing one copy of SHOX, a gene in the pseudoautosomal region that is normally active on both X chromosomes. The broad chest with widely spaced nipples, low posterior hairline, and cubitus valgus are classic. The low hairline (and a webbed neck, when present) is left over from fetal lymphedema, the same process behind cystic hygroma on prenatal ultrasound.

Notice what's missing, though: no webbed neck. It's the feature most of us picture first, but about three out of four girls with Turner don't have one. That's one of the biggest lessons of this case: don't get fixated on a missing key finding. Classic features are classic because they're memorable, not because everyone has them, and girls with mosaicism often have even fewer. Short stature and ovarian failure are the two you can almost always count on.

[[chart]]

Hint 3 packed in the rest. No breast development or period by 15 means primary ovarian insufficiency: the ovaries lose their eggs early and become streak gonads. The puffy hands and feet were congenital lymphedema, the ear tubes reflect common middle ear disease, and the reading versus math split is the typical profile of normal intelligence with weaker visuospatial and math skills.

Hint 5 is there because Turner is almost always sporadic and isn't linked to the mother's age. The diagnosis is made with a karyotype, counting at least 30 cells to look for mosaicism.`,
        facts: [
          ["Gene", "No single gene: all or part of one X chromosome is missing. About half have 45,X; the rest are mosaic (such as 45,X/46,XX) or have a structural X change. Losing one copy of SHOX explains much of the short stature"],
          ["Inheritance", "Almost always sporadic, from loss of a sex chromosome in egg or sperm formation or in early cell divisions; not linked to maternal age"]
        ],
        counsel: [
          "For these parents, the chance of another child with Turner syndrome is low, about the same as the general population",
          "If any Y chromosome material is found, removing the gonads is recommended because the risk of gonadoblastoma is about 10%",
          "Her heart needs lifelong care: coarctation repair, yearly blood pressure checks, and regular aortic imaging, since women with Turner have a higher risk of aortic dissection, especially in pregnancy",
          "Estrogen therapy will start puberty and protect her bones. Growth hormone works best when started early, so whether it still helps her depends on her bone age",
          "Spontaneous pregnancy happens in only about 2 to 5%. Pregnancy with donor eggs is possible but carries high cardiovascular risk, so it needs cardiology review first",
          "She'll also need regular hearing, kidney, thyroid, celiac, and liver screening, and a neuropsychological evaluation to get support in math and school"
        ],
        sources: [
          ["Clinical practice guidelines for the care of girls and women with Turner syndrome (Gravholt et al.)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5761955"],
          ["Turner syndrome: narrative review of genetics and clinical management (Pediatric Medicine)", "https://pm.amegroups.org/article/view/7267/html"],
          ["Cardiovascular aspects of Turner syndrome in children (Pediatric Medicine)", "https://pm.amegroups.org/article/view/7311/html"],
          ["Clinical and genetic aspects of Turner's syndrome (Medicina Universitaria, 2016)", "https://www.elsevier.es/en-revista-medicina-universitaria-304-articulo-clinical-genetic-aspects-turner39s-syndrome-S1665579616300503"],
          ["Coarctation of the aorta diagnosed in adolescence (Frontiers in Pediatrics)", "https://frontiersin.org/articles/10.3389/fped.2023.1101607/full"],
          ["Turner's 1938 paper (Embryo Project Encyclopedia)", "https://embryo.asu.edu/pages/syndrome-infantilism-congenital-webbed-neck-and-cubitus-valgus-1938-henry-hubert-turner"],
          ["Otto Ullrich and Ullrich-Turner syndrome (LITFL)", "https://litfl.com/otto-ullrich/"]
        ],
        pearl: "<b>Turner vs Noonan:</b> both bring short stature, a broad chest, a low hairline, and a webbed neck. Turner affects only girls, shows up on the karyotype (45,X), and brings left-sided heart lesions (bicuspid valve, coarctation) and ovarian failure. Noonan affects both sexes with a normal karyotype, right-sided lesions (pulmonary valve stenosis), and usually normal fertility in women."
      }
    }
);
