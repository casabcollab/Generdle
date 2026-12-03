// Generdle case 009: Malignant hyperthermia
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "m0018493",
      chromosome: "19",
      yellow: ["m0007294", "m0100150", "m0020485", "m0018948", "m0009722", "m0008223"],
      notes: {
        m0007294: "Very close: same gene, and many people with central core disease share this risk, but this student had no weakness.",
        m0100150: "Very close: right gene, but think about what happens in the operating room.",
        m0020485: "Close: carries the same risk, but this student had none of its facial or skeletal features.",
        m0018948: "Close: an RYR1-related myopathy that can carry the same risk, but no weakness here.",
        m0009722: "Close: STAC3 myopathy carries the same risk, but this family wasn't weak or Native American.",
        m0008223: "Close: one of its genes (CACNA1S) can cause this condition too, but these episodes aren't paralysis."
      },
      hints: [
        { type: "history",
          text: "In 1960, a 21-year-old engineering student in Melbourne expresses his fears about an upcoming surgery on a broken leg. It isn't the procedure itself he fears; 10 of his relatives had died shortly after surgery." },
        { type: "inheritance",
          text: "Genetic counselors didn't exist as a profession yet; the first training program wouldn't open until 1969. But had the student been referred to one, his pedigree might have looked something like this.",
          pedigree: {
            note: "Illustrative only, not the actual family's pedigree",
            alt: "Illustrative three-generation pedigree. Generation I: a grandfather who died after surgery and an unaffected grandmother. Generation II: the father, who never had surgery and is an obligate carrier; his sister and brother, both of whom died after surgery; and the unaffected mother. Generation III: the student (proband), a brother who died after surgery, and an unaffected sister.",
            people: [
              { id: "gf", sex: "M", gen: 0, x: 1.25, aff: true, dec: true, label: "d. surgery" },
              { id: "gm", sex: "F", gen: 0, x: 2.25 },
              { id: "aunt", sex: "F", gen: 1, x: 0, aff: true, dec: true, label: "d. surgery" },
              { id: "dad", sex: "M", gen: 1, x: 1.25, carrier: true, label: "no surgery" },
              { id: "uncle", sex: "M", gen: 1, x: 3.5, aff: true, dec: true, label: "d. surgery" },
              { id: "mom", sex: "F", gen: 1, x: 2.4 },
              { id: "bro", sex: "M", gen: 2, x: 0.6, aff: true, dec: true, label: "d. surgery" },
              { id: "pro", sex: "M", gen: 2, x: 1.8, proband: true },
              { id: "sis", sex: "F", gen: 2, x: 3 }
            ],
            couples: [
              { a: "gf", b: "gm", kids: ["aunt", "dad", "uncle"] },
              { a: "dad", b: "mom", kids: ["bro", "pro", "sis"] }
            ]
          } },
        { type: "clinic",
          text: "Routine screening for this condition now includes asking every surgical patient about personal or family problems with anesthesia, continuous end-tidal CO₂ monitoring during every general anesthetic, and reporting variants in the genes behind it as secondary findings on exome and genome sequencing." },
        { type: "testing",
          text: "This condition is usually caused by variants in RYR1, which encodes the ryanodine receptor, the channel that releases calcium from the sarcoplasmic reticulum of skeletal muscle. About 1 in 2,000 to 3,000 people carry a susceptibility variant, but most never know." },
        { type: "history",
          text: "His doctors assured the student he would be safe and used a brand-new anesthetic, halothane. About 10 minutes in, his heart began racing, his blood pressure and oxygen levels fell, and his temperature soared." },
        { type: "clinic",
          text: "Under anesthesia, he would have shown a rising end-tidal CO₂, tachycardia, and muscle rigidity, with a high temperature coming later. Labs would have shown respiratory and metabolic acidosis, hyperkalemia, a markedly elevated CK, and myoglobin in the urine. In 1960, his anesthetist stopped the halothane and packed him in ice. Today, the triggering anesthetic is stopped, he would be hyperventilated with 100% oxygen, actively cooled, and given IV dantrolene, which blocks calcium release from the ryanodine receptor." }
      ],
      reveal: {
        name: "Malignant hyperthermia",
        alt: "Malignant hyperthermia susceptibility (RYR1-related)",
        // "rpg": a retro RPG battle menu. The student (with his leg in a cast) picks USE POTION (halothane)
        // and takes 10 points of fire damage.
        art: function (host, { tok }) {   // this case's animation

      host.innerHTML = `<div class="rpg" role="img" aria-label="Animation: a retro RPG battle menu where the student selects Use potion (halothane) and takes 20 points of fire damage">
          <div class="rpg-field">
            <div class="rpg-stat"><b>STUDENT</b><span class="rpg-hpbar"><i></i></span><span class="rpg-hp">HP 30/30</span></div>
            <canvas class="rpg-sprite" width="14" height="18"></canvas>
          </div>
          <div class="rpg-box">
            <ul class="rpg-menu"><li><span class="rpg-cur">▶</span>USE POTION <small>(halothane)</small></li><li><span class="rpg-cur"></span>ITEM</li><li><span class="rpg-cur"></span>LEAVE AMA</li></ul>
            <p class="rpg-text" hidden></p>
          </div>
        </div>`;
      const cv = host.querySelector(".rpg-sprite"), g = cv.getContext("2d");
      const hpBar = host.querySelector(".rpg-hpbar i"), hpTxt = host.querySelector(".rpg-hp");
      const menu = host.querySelector(".rpg-menu"), cur = host.querySelector(".rpg-cur"), txt = host.querySelector(".rpg-text");
      const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      // the student: hair, face, shirt, and a white cast on his broken leg
      const SPR = ["....hhhhh.....", "...hhhhhhh....", "...hffffhh....", "...ffeffef....", "...ffffff.....", "....ffff......",
                   "...ssssss.....", "..ssssssss....", "..fsssssssf...", "..fsssssssf...", "...ssssss.....", "...pppppp.....",
                   "...pp..cc.....", "...pp..cc.....", "...pp..cc.....", "...pp..cc.....", "..bbb..ccc....", ".............."];
      function drawSprite(hurt) {
        const C = { h: "#5A3A22", f: "#E5AA7A", e: "#10262B", s: tok("--t-referral"), p: "#2A3442", c: "#F4F4F4", b: "#10262B" };
        g.clearRect(0, 0, 14, 18);
        SPR.forEach((row, y) => [...row].forEach((ch, x) => { if (C[ch]) { g.fillStyle = hurt ? tok("--t-clue") : C[ch]; g.fillRect(x, y, 1, 1); } }));
      }
      const say = (s, n) => { txt.hidden = false; menu.hidden = true; txt.textContent = s.slice(0, n); };
      let t = 0, last = 0;
      const L1 = "STUDENT used POTION (halothane)!", L2 = "STUDENT took 20 points of FIRE damage!";
      function frame(now) {
        if (!host.isConnected) return;
        if (now - last > 60 || still) {
          last = now; t += 1;
          const f = still ? 150 : t % 190;
          const hit = f >= 70 && f < 84;
          host.querySelector(".rpg-sprite").style.transform = hit && f % 2 ? "translateX(2px)" : "";
          drawSprite(hit && f % 3 !== 0);
          const hp = f >= 74 ? 10 : 30;
          hpBar.style.width = (hp / 30 * 100) + "%"; hpBar.classList.toggle("low", hp < 30);
          hpTxt.textContent = `HP ${hp}/30`;
          if (f < 22) { menu.hidden = false; txt.hidden = true; cur.style.visibility = Math.floor(f / 4) % 2 || f > 14 ? "visible" : "hidden"; menu.firstElementChild.classList.toggle("sel", f > 14); }
          else if (f < 70) say(L1, Math.floor((f - 22) * 1.1));
          else if (f < 84) say(L1, L1.length);
          else say(L2, Math.floor((f - 84) * 1.1));
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
        },
        summary: `There are genetic conditions that are present from birth and others that reveal themselves later in life, but perhaps the scariest are the ones that only make their presence known at very specific moments. Malignant hyperthermia is one of them. It's a pharmacogenetic disorder of skeletal muscle: people who carry it are completely healthy until they're exposed to a trigger, volatile anesthetics like halothane or the muscle relaxant succinylcholine. In susceptible muscle, those drugs make a faulty ryanodine receptor (RYR1) dump calcium out of the sarcoplasmic reticulum nonstop. The muscle contracts and burns energy uncontrollably, producing carbon dioxide, heat, rigidity, and eventually muscle breakdown, which is where the high CK, potassium, and myoglobin come from.

The Melbourne student is how the condition was first recognized. In 1960, Michael Denborough and Richard Lovell studied his family, found 10 of 24 relatives had died around the time of anesthesia, and saw an autosomal dominant pattern. Their letter in The Lancet was the first description of an inherited syndrome that could make anesthesia fatal. Denborough later helped show that pigs with "porcine stress syndrome" had the same condition, and in 1975 studies in those pigs showed that dantrolene could prevent and stop crises. It's been the standard treatment ever since. Before dantrolene, roughly 70 to 80% of malignant hyperthermia crises were fatal; with dantrolene and modern monitoring, fewer than 5% are.

Most carriers never find out. The susceptibility is fairly common, but it only shows itself when someone meets a trigger, and many carriers have had uneventful anesthetics before a reaction. That's why the family history question before surgery matters so much, and why RYR1 and CACNA1S are reported as secondary findings on exome and genome sequencing.`,
        facts: [
          ["Gene", "RYR1 on chromosome 19 (19q13.2) in most families; CACNA1S rarely; STAC3 in Native American myopathy"],
          ["Inheritance", "Autosomal dominant, with incomplete penetrance; about 1 in 2,000 to 3,000 people carry a susceptibility variant"]
        ],
        counsel: [
          "Each of his children has a 50% chance of inheriting susceptibility. Relatives can have targeted testing for the family's variant, and anyone who carries it should be treated as susceptible",
          "A negative test for the family variant doesn't fully rule it out, because not every family's cause is known. Muscle biopsy contracture testing can clarify",
          "Carriers can still have surgery safely: non-triggering anesthesia such as propofol, nitrous oxide, opioids, and local or regional techniques avoids the problem",
          "Every future anesthesia team needs to know, so a medical alert ID is recommended. Some carriers are also at higher risk of exertional heat illness and rhabdomyolysis"
        ],
        sources: [
          ["GeneReviews: Nonsyndromic Malignant Hyperthermia Susceptibility (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1146/"],
          ["Michael Denborough (LITFL)", "https://litfl.com/michael-denborough/"],
          ["Dantrolene risk management plan, with MH mortality figures (Danish Medicines Agency)", "https://laegemiddelstyrelsen.dk/upload/rmp/28101047680%2010-12-2018.pdf"],
          ["Remembering MH pioneer Michael Denborough (MHAUS)", "https://www.mhaus.org/about/press-releases/remembering-malignant-hyperthermia-pioneer-michael-denborough-md/"],
          ["Malignant hyperthermia review, Riazi et al. 2017 (White Rose eprints)", "https://eprints.whiterose.ac.uk/id/eprint/121269/3/Riazi-MHreview-2017-final%20submitted%20version.pdf"]
        ],
        pearl: "<b>Fever comes last:</b> the earliest sign of malignant hyperthermia is a rising end-tidal CO₂ despite more ventilation, along with tachycardia and rigidity. By the time the temperature climbs, the crisis is well underway."
      }
    }
);
