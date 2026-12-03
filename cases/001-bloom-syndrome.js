// Generdle case 001: Bloom syndrome
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
    answer: "bloom",
      // notes shown when a player guesses one of these on this case
      notes: {
        fanconi: "Close: same family, but Fanconi anemia brings bone marrow failure and thumb or radial ray anomalies.",
        werner: "Close: same family, but Werner syndrome starts in adulthood with premature aging.",
        rts: "Close: same family and also has a sun-sensitive rash, but think poikiloderma and thumb or radial ray defects.",
        m0020629: "Very close: nearly the same lab picture, but a different gene causes it."
      },
    chromosome: "15",   // shown on the meter once the case is over
    hints: [
      { type: "referral",
        text: "The patient is a seven-year-old girl referred to the genetics clinic by her pediatrician after an immunology workup for a long history of recurrent respiratory infections and ear infections. Bloodwork shows low IgA and IgM levels, though her T and B cell counts are normal." },
      { type: "family",
        text: "Her mother reports that she was born a few weeks early but was very small even for her gestational age. She has stayed well below the growth curves for height, weight, and head size ever since, though her body is proportionate. Feeding has always been a struggle, and she's a slow, picky eater." },
      { type: "family", quote: true,
        text: "“Every summer, after she's been playing outside, she gets this red, blotchy rash across her nose and cheeks. And she's got a few light-brown birthmarks, plus some patches that are lighter than the rest of her skin.”" },
      { type: "history",
        text: "First described in 1954 by a New York City (the best city in the world) dermatologist, who noticed a lupus-like facial rash in a few unusually small patients. The condition is so rare that most doctors will never see more than one case, so a single registry, also based in New York, has tracked patients from around the world for decades." },
      { type: "inheritance",
        text: "Both parents are healthy and of Ashkenazi Jewish ancestry. There is no family history of similar problems." },
      { type: "testing",
        text: "Sister chromatid exchange analysis shows a markedly increased SCE rate, **about ten times normal**, with quadriradial configurations. Sequencing identifies biallelic pathogenic variants in a RecQ helicase gene." }
    ],
    reveal: {
      name: "Bloom syndrome",
      alt: "BLM-related chromosome instability disorder",
        // "sce": harlequin-stained metaphase chromosomes. Each chromosome is two sister chromatids, one dark and one light;
        // wherever the colors swap sides, an exchange happened. A stain sweep reveals the pattern, then the exchange points blink.
        art: function (host, { tok }) {   // this case's animation

      const W = 128, H = 50, half = 64;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation of a sister chromatid exchange assay: normal chromosomes with almost no color switches between sister chromatids, next to Bloom syndrome chromosomes with many switches and a four-armed quadriradial"></canvas>
        <div class="art-labels"><span><b>Normal</b>under 10 SCEs per cell</span><span><b>Bloom syndrome</b>40 to 100 per cell</span></div>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const scale = Math.max(1, Math.min(3, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      const px = (x, y, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), 1, 1); };
      // [x, top y, height, centromere row, exchange rows...]
      const normal = [[6, 6, 20, 8], [16, 10, 16, 5], [26, 4, 22, 11, 15], [36, 12, 14, 4], [46, 8, 18, 9], [12, 30, 14, 6], [24, 32, 12, 3], [36, 30, 15, 7], [48, 31, 13, 5]];
      const bloom = [[70, 6, 20, 8, 3, 12, 16], [80, 10, 16, 5, 2, 9, 13], [90, 4, 22, 11, 4, 8, 15, 19], [100, 12, 14, 4, 6, 10], [110, 8, 18, 9, 3, 13, 15], [76, 31, 13, 5, 2, 7, 10], [88, 32, 12, 3, 5, 9], [114, 30, 15, 7, 3, 10, 12]];
      let t = 0, last = 0;
      function chromo(x, y, h, cen, swaps, C, reveal, blink) {
        let leftDark = true;
        for (let r = 0; r < h; r++) {
          const swap = swaps.includes(r);
          if (swap) leftDark = !leftDark;
          const pinch = r === cen, end = r === 0 || r === h - 1;
          const shown = x + 4 <= reveal;
          const L = shown ? (leftDark ? C.dark : C.light) : C.empty, R = shown ? (leftDark ? C.light : C.dark) : C.empty;
          if (!end && !pinch) px(x, y + r, L);
          px(x + 1, y + r, L); px(x + 2, y + r, R);
          if (!end && !pinch) px(x + 3, y + r, R);
          if (swap && shown && blink) { px(x - 1, y + r, C.mark); px(x + 4, y + r, C.mark); }
        }
      }
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 70 || still) {
          last = now; t += 1;
          const C = { dark: tok("--stain"), light: tok("--band-light"), empty: tok("--line"), mark: tok("--t-history"), line: tok("--line") };   // strong contrast between sisters in both themes
          g.clearRect(0, 0, W, H);
          for (let y = 3; y < H - 3; y++) px(half, y, C.line);
          const cycle = t % 110, reveal = still ? W : Math.min(W, cycle * 3);   // stain sweep, then hold
          const blink = still || (cycle > 45 && Math.floor(t / 4) % 2 === 0);
          normal.forEach(([x, y, h, c, ...sw]) => chromo(x, y, h, c, sw, C, reveal, blink));
          bloom.forEach(([x, y, h, c, ...sw]) => chromo(x, y, h, c, sw, C, reveal, blink));
          // a quadriradial: two homologs locked in a four-armed cross after an exchange between them
          const qx = 99, qy = 37, shownQ = qx <= reveal;
          for (let k = -6; k <= 6; k++) {
            if (Math.abs(k) < 1) continue;
            const c1 = shownQ ? (k < 0 ? C.dark : C.light) : C.empty, c2 = shownQ ? (k < 0 ? C.light : C.dark) : C.empty;
            px(qx + k, qy, c1); px(qx + k, qy + 1, c2);          // horizontal arms
            px(qx, qy + k, c2); px(qx + 1, qy + k, c1);          // vertical arms
          }
          if (shownQ) { px(qx, qy, C.mark); px(qx + 1, qy + 1, C.mark); px(qx + 1, qy, C.mark); px(qx, qy + 1, C.mark); }
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
        },
      summary: `Our first Generdle case is Bloom syndrome, a classic chromosome instability (chromosome breakage) disorder that shows up on genetics exams far more often than most of us will ever see it in clinic. It's caused by biallelic pathogenic variants in BLM (15q26.1), which encodes a RecQ DNA helicase that helps resolve recombination intermediates during replication and repair. Without it, recombination between sister chromatids runs unchecked.

The diagnostic clue is the sister chromatid exchange (SCE) assay. Cells, usually lymphocytes, are cultured through two rounds of replication in bromodeoxyuridine (BrdU), so the two sister chromatids incorporate different amounts of it, and are then differentially stained (fluorescence plus Giemsa). One chromatid stains dark and the other light, giving "harlequin" chromosomes, and every point where the staining switches sides marks an exchange. Normal cells show fewer than 10 SCEs per metaphase; Bloom cells average 40 to 100, along with quadriradial configurations and chromatid gaps and breaks. Elevated SCEs aren't completely specific (RMI1, RMI2, and TOP3A deficiency can do the same), so the diagnosis is confirmed by finding biallelic BLM variants.

That genomic instability explains the phenotype: proportionate prenatal and postnatal growth deficiency, hypogammaglobulinemia (most often low IgM and IgA) with recurrent respiratory and ear infections, and a photosensitive erythematous rash in a malar distribution that reminded the dermatologist who first described it of lupus. Café-au-lait macules and hypopigmented patches are common too.

The biggest concern is cancer. People with Bloom syndrome develop a wide range of cancers far earlier than the general population, often more than one primary. It's also a classic Ashkenazi Jewish founder condition (the blmAsh variant), which is why it's included on expanded carrier screening panels.`,
      facts: [
        ["Gene", "BLM on chromosome 15 (15q26.1), a RecQ DNA helicase"],
        ["Inheritance", "Autosomal recessive; the Ashkenazi founder variant (blmAsh) is carried by about 1 in 100 Ashkenazi Jewish people"]
      ],
      counsel: [
        "For these parents, each future pregnancy has a 1 in 4 chance of Bloom syndrome. Prenatal or preimplantation testing is available now that both variants are known",
        "Relatives can have carrier testing, and Ashkenazi Jewish couples are often offered it through expanded carrier screening before pregnancy",
        "Cancer risk is very high and starts in childhood, so she'll need lifelong screening, starting with regular abdominal ultrasounds for Wilms tumor. X-rays and CT scans should be kept to a minimum, and if she ever needs chemotherapy, doses are usually reduced",
        "Daily sun protection helps prevent the facial rash",
        "Men with Bloom syndrome are usually infertile; women are often fertile but may reach menopause early. A type 2–like diabetes can appear in young adulthood, so yearly screening starts around age 10"
      ],
      sources: [
        ["GeneReviews: Bloom Syndrome (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1398/"],
        ["Bloom Syndrome Registry, Weill Cornell Medicine", "https://pediatrics.weill.cornell.edu/node/178"],
        ["Altmeyer's Encyclopedia: David Bloom", "https://www.altmeyers.org/en/dermatology/bloom-david-128304"]
      ],
      pearl: "<b>Bloom vs Fanconi:</b> both are chromosome instability disorders with Ashkenazi founder variants and café-au-lait spots. Fanconi brings bone marrow failure, thumb and radial ray anomalies, and breakage on DEB or MMC testing. Bloom brings elevated sister chromatid exchanges, a photosensitive facial rash, and proportionate small size."
    }
    }
);
