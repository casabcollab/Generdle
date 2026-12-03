// Generdle case 010: Lynch syndrome
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "lynch",
      chromosome: "3",
      yellow: ["m0008018", "m0031219"],
      notes: {
        fap: "Close: also hereditary colon cancer, but FAP brings hundreds to thousands of polyps, and her colon had none.",
        hboc: "Close: also a hereditary cancer syndrome, but this family's cancers are colon, uterine, and stomach.",
        m0008018: "Very close: Muir-Torre is a form of this condition with sebaceous skin tumors, which she doesn't have.",
        m0031219: "Very close: same genes, but two broken copies cause childhood cancers. She has one.",
        m0008280: "Close: also hereditary GI cancer risk, but think hamartomatous polyps and dark freckles on the lips.",
        m0017380: "Close: also hereditary colon cancer risk, but think many juvenile polyps."
      },
      hints: [
        { type: "referral",
          text: "A 42-year-old woman is referred to genetics after surgery for adenocarcinoma of the right (ascending) colon. Her colonoscopy found no other polyps." },
        { type: "family",
          text: "Her mother had endometrial cancer at 48, and a maternal uncle had colon cancer at 50. Her maternal grandmother died of “some kind of stomach cancer.”" },
        { type: "testing",
          text: "Immunohistochemistry on the tumor shows loss of MLH1 and PMS2 staining. Microsatellite instability testing shows the tumor is MSI-high." },
        { type: "history",
          text: "In 1895, a seamstress named Pauline Gross told pathologist Aldred Warthin that she expected to die young of cancer, like so many of her relatives. She later died of uterine cancer. Warthin published her family's pedigree in 1913 as “Family G.” Decades later, another physician updated the family's records and described the syndrome now named after him." },
        { type: "testing",
          text: "The tumor shows no MLH1 promoter hypermethylation and no BRAF V600E variant." },
        { type: "testing",
          text: "Germline sequencing identifies a heterozygous pathogenic variant in MLH1." }
      ],
      reveal: {
        name: "Lynch syndrome",
        alt: "Hereditary nonpolyposis colorectal cancer (HNPCC)",
        // "msi": DNA mismatch repair as a retro loading screen. The repair bar scans along the DNA fine until it reaches
        // a microsatellite (CACACA...), stutters while the repeat slips and grows, then throws an error.
        art: function (host, { tok }) {   // this case's animation

      host.innerHTML = `<div class="msr" role="img" aria-label="Animation: a loading screen for the game Super Strand Fixers 2, where a DNA repair bar scans a DNA sequence, stutters at a CA repeat microsatellite that keeps growing, and then shows an error message">
          <div class="msr-head"><b>LOADING GAME: SUPER STRAND FIXERS 2</b><span class="msr-status">scanning…</span></div>
          <div class="msr-seq"></div>
          <div class="msr-barrow"><div class="msr-bar"><i></i></div><span class="msr-pct">0%</span></div>
          <div class="msr-err" hidden>
            <div class="msr-err-title"><span>Error</span><span aria-hidden="true">✕</span></div>
            <div class="msr-err-body"><span class="msr-err-icon" aria-hidden="true">!</span><p>An unexpected error has occurred. Please inspect disk.<small>Error code: MSI-HIGH</small></p></div>
            <div class="msr-err-btn"><span>OK</span></div>
          </div>
        </div>`;
      const seqEl = host.querySelector(".msr-seq"), bar = host.querySelector(".msr-bar i"), pct = host.querySelector(".msr-pct");
      const status = host.querySelector(".msr-status"), err = host.querySelector(".msr-err");
      const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      const LEFT = "ATGGTCAGT", RIGHT = "GTTAGCTAG";
      let t = 0, last = 0, shown = "";
      function render(repeats, upto, slipping) {
        const seq = LEFT + "CA".repeat(repeats) + RIGHT, repStart = LEFT.length, repEnd = repStart + repeats * 2;
        const key = repeats + "|" + upto + "|" + slipping;
        if (key === shown) return;
        shown = key;
        seqEl.innerHTML = [...seq].map((b, i) => {
          const inRep = i >= repStart && i < repEnd;
          const cls = inRep && slipping ? "bad" : i < upto ? "ok" : inRep ? "rep" : "";
          return `<span class="${cls}">${b}</span>`;
        }).join("");
        return seq.length;
      }
      function frame(now) {
        if (!host.isConnected) return;
        if (now - last > 70 || still) {
          last = now; t += 1;
          const f = still ? 140 : t % 170;
          let repeats = 6, upto, slipping = false, p;
          const total = LEFT.length + 12 + RIGHT.length;
          if (f < 36) {                                         // scanning the left flank: all good
            upto = Math.floor(f / 36 * (LEFT.length + 1)); p = upto / total;
            status.textContent = "scanning…";
          } else if (f < 92) {                                  // stuck in the microsatellite: stutter and slip
            const k = f - 36;
            repeats = 6 + Math.floor(k / 9);                    // the repeat keeps getting longer
            slipping = k > 6;
            upto = LEFT.length + 2 + (Math.floor(k / 2) % 2 ? 2 : 0) + (k % 5 === 0 ? -2 : 0);
            p = upto / (LEFT.length + repeats * 2 + RIGHT.length);
            status.textContent = k < 20 ? "mismatch detected… repairing…" : k < 40 ? "repairing… repairing…" : "repair failed";
          } else {
            repeats = 12; upto = LEFT.length + 2; slipping = true; p = upto / (LEFT.length + 24 + RIGHT.length);
            status.textContent = "repair failed";
          }
          render(repeats, upto, slipping);
          bar.style.width = Math.round(p * 100) + "%";
          pct.textContent = Math.round(p * 100) + "%";
          bar.classList.toggle("stuck", slipping);
          err.hidden = f < 96;
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
        },
        summary: `"Listen to your patient; [they are] telling you the diagnosis." That advice, usually credited to William Osler, fits Pauline Gross perfectly. In 1895, she told pathologist Aldred Warthin that she expected to die young of cancer, just like so many of her relatives, and she was right: she later died of uterine cancer. Her death probably couldn't have been prevented at the time, but her story became one of the most remarkable in cancer genetics. Warthin traced her family's cancers for years and published their pedigree in 1913 as "Family G," one of the first descriptions of an inherited cancer family. Decades later, Henry Lynch picked the family back up, described what was first called "cancer family syndrome," and the condition now carries his name.

Lynch syndrome is the most common hereditary cause of colorectal cancer, and it's caused by a germline variant in one of the DNA mismatch repair genes: MLH1, MSH2, MSH6, PMS2, or a deletion in EPCAM that silences MSH2. These genes fix the small errors DNA polymerase makes during replication, especially in short repeated stretches called microsatellites. Like retinoblastoma, it follows the two-hit model: a person inherits one broken copy, and a tumor forms when a cell loses the second. Without mismatch repair, errors pile up in those repeats, which is what makes the tumor "MSI-high."

The family history in hint 2 is the classic pattern: three relatives with Lynch-associated cancers, across two generations, with one diagnosed before 50. Colon and endometrial cancers are the big ones, with stomach, ovarian, urinary tract, and other cancers less often. Lynch colon cancers tend to be right-sided, and they arise from just a few polyps rather than the carpet of polyps seen in FAP.

Hints 3 and 5 are the workflow every GC student should know. Colorectal and endometrial tumors are now routinely screened with immunohistochemistry for the four mismatch repair proteins, or with MSI testing. Loss of MLH1 and PMS2 together doesn't automatically mean Lynch, though: most of the time it comes from MLH1 promoter hypermethylation, an acquired change in the tumor that often travels with a BRAF V600E variant. Only when both are absent does germline testing become the next step, which is exactly what found her MLH1 variant.`,
        facts: [
          ["Gene", "MLH1 on chromosome 3 (3p22.2) in this family; other Lynch genes are MSH2, MSH6, PMS2, and EPCAM deletions"],
          ["Inheritance", "Autosomal dominant; cancer risks differ by gene, highest for MLH1 and MSH2"]
        ],
        counsel: [
          "Each of her children, siblings, and her mother's relatives has a 50% chance of carrying the variant. Cascade testing for the family's MLH1 variant lets those who test negative skip high-risk screening",
          "Carriers need colonoscopy every 1 to 2 years, starting around age 20 to 25 or earlier based on the family, which finds and removes polyps before they become cancer",
          "Women with Lynch syndrome can be offered hysterectomy and removal of the ovaries and tubes once childbearing is done, along with gynecologic surveillance until then",
          "Aspirin may lower colorectal cancer risk in Lynch syndrome, and the decision is made case by case with her care team",
          "Mismatch repair–deficient tumors respond unusually well to immune checkpoint inhibitors, so her tumor results also matter for treatment"
        ],
        sources: [
          ["GeneReviews: Lynch Syndrome (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1211/"],
          ["Hereditary colorectal cancer syndromes guideline summary (MDCalc)", "https://www.mdcalc.com/guidelines/10256/other/hereditary-colorectal-cancer-syndromes"],
          ["Lynch syndrome guidance (American Gastroenterological Association)", "https://gastro.org/?p=54998"],
          ["Review honoring Pauline Gross, Aldred Warthin, and Henry Lynch (ABCD, 2024)", "https://www.scielo.br/j/abcd/a/mCmg5Jc6SMRHskcgsKpcS9p/abstract/?lang=en"]
        ],
        pearl: "<b>MLH1 loss isn't Lynch until you rule out methylation:</b> loss of MLH1 and PMS2 on immunohistochemistry is usually sporadic MLH1 promoter hypermethylation, often with BRAF V600E. Only when both are absent does germline testing come next."
      }
    }
);
