// Generdle case 002: Kartagener syndrome
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "pcd",            // "Kartagener syndrome" is a synonym, so either guess is correct
      chromosome: "5",          // DNAH5, the gene in this case
      notes: {
        cf: "Close clinically: CF also causes chronic lung infections and male infertility, but it doesn't flip the heart.",
        m0015661: "Right finding, but dextrocardia is a clue, not the diagnosis. Why is the heart on the right?",
        m0018677: "Close: this case does involve left-right patterning, but what's going on in the airways?",
        m0010220: "Close: also sinopulmonary infections and male infertility, but the sperm are blocked, not immotile, and the organs aren't reversed.",
        bbs: "Close: also a ciliopathy, but Bardet-Biedl affects sensing (primary) cilia. Which cilia actually beat?",
        adpkd: "Close: also a ciliopathy, but ADPKD affects sensing (primary) cilia in the kidney. Which cilia actually beat?",
        m0018772: "Close: also a ciliopathy, but Joubert affects sensing (primary) cilia in the brain. Which cilia actually beat?",
        m0019005: "Close: also a ciliopathy, but nephronophthisis affects sensing (primary) cilia in the kidney. Which cilia actually beat?"
      },
      hints: [
        { type: "clinic",
          text: "A third-year medical student asks a resident for help after failing to hear any heart sounds on the left side of a 12-year-old boy's chest." },
        { type: "family",
          text: "The boy's mother reports that he has had a wet cough every day since he was a baby, even though he was born full-term and needed oxygen in the NICU for his first few days. He has also had chronic sinus infections and ear tubes placed twice." },
        { type: "inheritance",
          text: "The genetic counselor draws the family pedigree, going back to the grandparents.",
          pedigree: {
            alt: "Three-generation pedigree. Generation I: two unaffected grandparent couples. Generation II: the father and his unaffected sister, the mother and her unaffected brother; the father and mother are joined by a double (consanguineous) line. Generation III: an affected daughter with situs solitus, an affected son (proband) with situs inversus, and an unaffected son.",
            people: [
              { id: "pgf", sex: "M", gen: 0, x: 0 },
              { id: "pgm", sex: "F", gen: 0, x: 1 },
              { id: "mgf", sex: "M", gen: 0, x: 3 },
              { id: "mgm", sex: "F", gen: 0, x: 4 },
              { id: "aunt", sex: "F", gen: 1, x: 0 },
              { id: "dad", sex: "M", gen: 1, x: 1.25 },
              { id: "mom", sex: "F", gen: 1, x: 2.75 },
              { id: "uncle", sex: "M", gen: 1, x: 4 },
              { id: "sis", sex: "F", gen: 2, x: 0.75, aff: true, label: "situs solitus" },
              { id: "pro", sex: "M", gen: 2, x: 2, aff: true, proband: true, label: "situs inversus" },
              { id: "bro", sex: "M", gen: 2, x: 3.25 }
            ],
            couples: [
              { a: "pgf", b: "pgm", kids: ["aunt", "dad"] },
              { a: "mgf", b: "mgm", kids: ["mom", "uncle"] },
              { a: "dad", b: "mom", consang: true, kids: ["sis", "pro", "bro"] }
            ]
          } },
        { type: "testing",
          text: "His chest X-ray shows the heart sitting on the right side of his chest, with the stomach bubble on the right too. A CT scan shows widened, scarred airways (bronchiectasis) in the lower lobes, along with chronic sinus disease." },
        { type: "history",
          text: "A doctor in Kyiv described a patient with this combination in 1904, but the condition is named for a Zurich physician who described a series of patients in 1933. Its cause wasn't found until 1976, when a Swedish scientist studying sperm from infertile men looked at them under an electron microscope." },
        { type: "testing",
          text: "Nasal nitric oxide is markedly low. Transmission electron microscopy of a nasal brushing shows absent outer dynein arms. Genetic testing identifies biallelic pathogenic variants in DNAH5." }
      ],
      reveal: {
        name: "Kartagener syndrome",
        alt: "Primary ciliary dyskinesia with situs inversus",
        art: function (host, { tok }) {   // this case's animation

      const W = 128, H = 46, half = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation: healthy cilia beating in a wave and moving mucus, next to PCD cilia that barely move while mucus stays stuck"></canvas>
        <div class="art-labels"><span><b>Healthy cilia</b>beat in waves</span><span><b>PCD cilia</b>can't beat</span></div>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(3, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      const px = (x, y, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), 1, 1); };
      const blobs = [0, 22, 44].map(x => ({ x }));
      let t = 0, last = 0;
      function frame(now) {
        if (!cv.isConnected) return;                       // card was replaced: stop animating
        if (now - last > 60 || still) {
          last = now; t += 1;
          const C = { cilia: tok("--brand"), cell: tok("--band-light"), edge: tok("--band-dark"), nuc: tok("--stain"), mucus: tok("--t-clinic"), line: tok("--line") };
          g.clearRect(0, 0, W, H);
          for (let y = 4; y < H - 2; y++) px(half, y, C.line);   // divider
          for (const [x0, healthy] of [[2, true], [half + 2, false]]) {
            // epithelial cells along the bottom
            for (let x = x0; x < x0 + 60; x++) for (let y = 36; y < 44; y++) px(x, y, (x - x0) % 12 === 0 ? C.edge : C.cell);
            for (let k = 0; k < 5; k++) { px(x0 + 5 + k * 12, 39, C.nuc); px(x0 + 6 + k * 12, 39, C.nuc); px(x0 + 5 + k * 12, 40, C.nuc); px(x0 + 6 + k * 12, 40, C.nuc); }
            // cilia: each one a column of pixels whose tip swings; neighbors lag behind (metachronal wave)
            for (let i = 0; i < 10; i++) {
              const bx = x0 + 3 + i * 6;
              const phase = t * 0.35 - i * 0.7;
              const swing = healthy ? Math.sin(phase) * 5 + (Math.sin(phase) > 0 ? 1.5 : 0) : Math.sin(t * 0.9 + i * 2.1) * 0.6;
              for (let k = 0; k < 13; k++) { const f = k / 12; px(bx + swing * f * f, 35 - k, C.cilia); }
            }
            // mucus: swept to the right on the healthy side, stuck on the PCD side
            blobs.forEach((b, j) => {
              const mx = healthy ? x0 + ((b.x + t * 0.6) % 60) : x0 + 8 + j * 20 + Math.sin(t * 0.2 + j) * 0.5;
              const my = 18 + (j % 2) * 2;                    // resting on the cilia tips
              for (const [dx, dy] of [[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[-1,2],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[0,3],[1,3],[2,3],[3,3],[4,3]]) {
                const xx = mx + dx; if (xx >= x0 && xx < x0 + 60) px(xx, my + dy, C.mucus);
              }
            });
          }
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
        },
        summary: `Our second Generdle case is one I wish I had known before I took my cardio exam: Kartagener syndrome, a form of primary ciliary dyskinesia (PCD). It's caused by variants in the genes that build motile cilia, the tiny hair-like structures that beat in waves along the airways. In this boy, both copies of DNAH5 don't work, so his cilia are missing their outer dynein arms and can't beat.

Those broken cilia cause a whole list of problems, going all the way back to embryology. In the airways, mucus never gets cleared, which explains the daily wet cough since infancy, the chronic sinus and ear infections, and eventually bronchiectasis. In the embryo, beating cilia are what tell the body which side is left and which is right. Without them, organ placement is basically a coin flip.

Interestingly, because of that, not everyone with PCD has situs inversus. Only about half do, and those are the patients we call Kartagener syndrome. It's also why his sister has the exact same disease with her heart in the normal spot. And because sperm tails are built like cilia, most men with PCD are infertile.`,
        facts: [
          ["Gene", "Many genes can cause PCD. In this family it's DNAH5 on chromosome 5, which builds the outer dynein arm; DNAH5 and DNAI1 are among the most common"],
          ["Inheritance", "Usually autosomal recessive (rare X-linked and autosomal dominant forms exist)"]
        ],
        counsel: [
          "For these parents, each future pregnancy has a 1 in 4 chance of PCD. A sibling's heart position doesn't tell you whether they're affected, so siblings with symptoms should be evaluated",
          "Because the parents are related, they're more likely to share the same rare variant. Now that the family's DNAH5 variants are known, carrier testing can be offered to relatives and their partners",
          "Most men with PCD are infertile because sperm can't swim, but IVF can still allow biological children. Women may have reduced fertility too",
          "Day-to-day care focuses on daily airway clearance, treating infections early, and ENT and hearing follow-up"
        ],
        sources: [
          ["GeneReviews: Primary Ciliary Dyskinesia (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1122/"],
          ["Kartagener syndrome history (LITFL)", "https://litfl.com/kartagener-syndrome/"],
          ["Primary ciliary dyskinesia overview (Wikipedia)", "https://en.wikipedia.org/wiki/Primary_ciliary_dyskinesia"]
        ],
        pearl: "<b>PCD vs CF:</b> both cause bronchiectasis and male infertility. CF brings a high sweat chloride, pancreatic insufficiency, and absent vas deferens. PCD brings low nasal nitric oxide, respiratory distress in term newborns, and situs inversus in about half."
      }
    }
);
