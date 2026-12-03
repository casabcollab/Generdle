// Generdle case 014: Huntington disease
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "huntington",
      chromosome: "4",
      yellow: [],
      notes: {},
      hints: [
        { type: "referral",
          text: "A 36-year-old patient trips and falls, injuring his knee on his way into his genetic counseling appointment with you." },
        { type: "clinic",
          text: "You ask him about his knee, and he complains that the curb outside the hospital was uneven. His wife glances at you, then says that her husband has been saying things like this for several months now." },
        { type: "clinic",
          text: "You ask more about this, and he admits that he has been tripping more than usual lately and has been accidentally walking into furniture and bruising his legs." },
        { type: "family",
          text: "The patient's wife tells you that she's more worried about his outbursts, and that he gets angry more easily than he used to." },
        { type: "family",
          text: "Upon taking a family history, you find out that the patient's father passed away at age 44 after falling from a ladder while at work on a construction site." },
        { type: "testing",
          text: "You send repeat-primed PCR genetic testing, which reveals that the patient has a trinucleotide expansion in the HTT gene on chromosome 4 with **43 repeats**." }
      ],
      reveal: {
        name: "Huntington disease",
        alt: "Adult-onset HD",
        // "build": a build-your-own-protein game with two buttons, "+ ANY OTHER AMINO ACID" and "+ GLUTAMINE".
        // The chain starts with huntingtin's real first 17 residues, then the cursor keeps picking glutamine
        // (once it hovers over the other button for a few seconds, then goes back). Stops at 43 Q, pauses, restarts.
        art: function (host, { tok }) {   // this case's animation
          host.innerHTML = `<div class="bp" role="img" aria-label="Animation: a build-your-own-protein game with two buttons, add any other amino acid or add a glutamine. The player keeps picking glutamine, and the protein chain fills with a long run of Q.">
              <div class="bp-title">BUILD YOUR OWN PROTEIN</div>
              <div class="bp-chain"></div>
              <div class="bp-count">Q × <span>0</span></div>
              <div class="bp-btns">
                <div class="bp-btn" data-k="other"><i>▶</i>+ ANY OTHER AMINO ACID</div>
                <div class="bp-btn" data-k="q"><i>▶</i>+ GLUTAMINE (Q)</div>
              </div>
            </div>
            <style>
              .bp { display:flex; flex-direction:column; gap:10px; max-width:340px; margin:0 auto; font-family:var(--font-pixel-small); letter-spacing:.05em; }
              .bp-title { text-align:center; font-family:var(--font-pixel); font-size:12px; color:var(--ink); }
              .bp-chain { display:flex; flex-wrap:wrap; gap:2px; min-height:90px; align-content:flex-start; justify-content:center; }
              .bp-chain b { width:15px; height:15px; display:grid; place-items:center; font-size:10px; font-weight:400;
                            background:var(--stain-soft); color:var(--ink); border-radius:3px; }
              .bp-chain b.q { background:var(--t-clue-soft); color:var(--t-clue); }
              .bp-chain b.new { outline:2px solid var(--t-clue); }
              .bp-count { text-align:right; font-size:11px; color:var(--muted); }
              .bp-btns { display:flex; flex-direction:column; gap:6px; }
              .bp-btn { position:relative; padding:8px 10px 8px 26px; border:2px solid var(--line); border-radius:6px; font-size:11px; color:var(--ink); background:var(--surface); }
              .bp-btn i { position:absolute; left:8px; font-style:normal; color:var(--t-clue); visibility:hidden; }
              .bp-btn.hover i { visibility:visible; }
              .bp-btn.press { background:var(--t-clue-soft); border-color:var(--t-clue); transform:translateY(1px); }
            </style>`;
          const chain = host.querySelector(".bp-chain"), count = host.querySelector(".bp-count span");
          const btn = { other: host.querySelector('[data-k="other"]'), q: host.querySelector('[data-k="q"]') };
          const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
          const START = "MATLEKLMKAFESLKSF", GOAL = 43;   // huntingtin's first 17 residues, then the polyQ tract
          let q = 0, t = 0, last = 0;
          const reset = () => { q = 0; chain.innerHTML = [...START].map(a => `<b>${a}</b>`).join(""); count.textContent = "0"; };
          const add = () => {
            chain.querySelectorAll(".new").forEach(e => e.classList.remove("new"));
            const b = document.createElement("b"); b.className = "q new"; b.textContent = "Q"; chain.appendChild(b);
            q += 1; count.textContent = String(q);
          };
          const hover = k => { btn.other.classList.toggle("hover", k === "other"); btn.q.classList.toggle("hover", k === "q"); };
          const press = on => btn.q.classList.toggle("press", on);
          reset();
          if (still) { for (let i = 0; i < GOAL; i++) add(); chain.querySelector(".new")?.classList.remove("new"); hover("q"); return; }
          // timeline in ticks of 110 ms: each Q = hover glutamine, press, release. Around Q 20 the cursor
          // drifts to the other button for a moment, then goes right back.
          let phase = 0;
          function frame(now) {
            if (!host.isConnected) return;
            if (now - last > 110) {
              last = now; t += 1;
              if (q >= GOAL) {
                hover("q"); press(false);
                if (++phase > 30) { phase = 0; reset(); }
              } else if (q === 20 && phase < 30) {
                phase += 1; hover(phase < 26 ? "other" : "q"); press(false);
              } else {
                if (q !== 20) phase = 0;
                const step = t % 3;
                hover("q");
                if (step === 0) press(true);
                else if (step === 1) { press(false); add(); if (q === 20) phase = 0; }
              }
            }
            requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        },
        summary: `As a genetic counseling student, I've learned a lot about Huntington's disease from my classes and from memoirs of people who have lived with the condition. I think HD is one of the most tragic conditions that I've learned about so far, but it's inspiring to read about people affected by HD who have found ways to relate positively to their lives and find meaning in their experiences.

HD is a repeat expansion disorder in which CAG trinucleotide repeats on the HTT gene on chromosome 4 expand in successive generations, with an expansion most often passed from father to offspring. After meeting the threshold of 40 or more repeats, the gene causes fully penetrant HD. The CAG triplet encodes glutamine, and the increase in these repeats results in polyglutamine tracts that form protein aggregates that are toxic to neurons. Research has also shown that these aggregate proteins may be resistant to ubiquitin-facilitated proteolysis.

The typical age of onset for HD symptoms is between 35 and 44 years old, with some relationship between number of repeats and age of onset. Early signs include mild cognitive and motor impairments like balance and coordination issues, and a more irritable or depressed mood. Intermediate stages of the condition are characterized by chorea, which describes frequent involuntary movements, as well as abnormal gait and a loss of abilities like driving. Later stages of this condition include rigidity and the need for full assistance.`,
        facts: [
          ["Gene", "HTT, 4p16"],
          ["Inheritance", "Autosomal dominant with genetic anticipation in successive generations, typically with expansion inherited paternally"]
        ],
        counsel: [
          "HD is inherited in an autosomal dominant manner, so each child of an affected parent has a 50% chance of inheriting an affected allele.",
          "Non-disease-causing alleles have 26 or fewer repeats. Alleles with 27-35 repeats (intermediate alleles) do not cause HD but can expand into the disease range when passed on. Individuals with a repeat number of 36-39 have a reduced penetrance allele and may develop HD. 40 or more repeats is fully penetrant for HD.",
          "Because this condition has a late onset, many people affected by HD have already had children by the time they receive their diagnosis. A parent's diagnosis can be very difficult for the entire family to navigate, and children may struggle with the decision of whether or not to have their own genetic testing done.",
          "There is currently no cure, but in a 2025 gene therapy clinical trial, a treatment that delivers a gene encoding a microRNA that interferes with HTT mRNA showed slowing of disease progression by 75% over three years post procedure. These results come from a small early-phase trial compared with an external control group, and the therapy (AMT-130) was submitted to the FDA in 2026 but is not yet approved."
        ],
        sources: [
          ["GeneReviews: Huntington Disease (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1305/"],
          ["OMIM: Huntington Disease (#143100)", "https://www.omim.org/entry/143100"],
          ["PreventionGenetics: Huntington Disease via the HTT CAG Repeat Expansion", "https://www.preventiongenetics.com/tests/huntington-disease-via-the-htt-cag-repeat-expansion"],
          ["BBC News: Huntington's disease gene therapy", "https://www.bbc.com/news/articles/cevz13xkxpro"]
        ]
      }
    }
);
