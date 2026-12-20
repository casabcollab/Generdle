// Generdle case 017: Hereditary hemochromatosis
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "hemochromatosis",
      chromosome: "6",
      // other inherited iron-overload conditions
      yellow: ["m0011426", "m0011012", "m0008296"],
      notes: {
        m0011426: "Close: another inherited iron overload, but aceruloplasminemia loads the brain and retina and the ferritin is high while transferrin saturation is low.",
        m0011012: "Close: iron overload in the liver, but African iron overload is tied to iron-rich home-brewed beer and isn't caused by HFE.",
        m0008296: "Close: porphyria cutanea tarda often travels with HFE variants and iron overload, but it shows up as blistering skin on sun-exposed areas, not bronze diabetes.",
        betathal: "Not quite: thalassemia can cause iron overload, but from transfusions and anemia, not from absorbing too much iron.",
        wilson: "Not quite: another inherited metal overload that hits the liver, but Wilson disease is copper, starts younger, and causes neuropsychiatric symptoms.",
        cf: "Not quite: the Celtic ancestry and diabetes fit, but CF doesn't cause bronze skin or iron overload."
      },
      hints: [
        { type: "clue",
          text: "This condition is sometimes nicknamed \"the Celtic curse.\"" },
        { type: "referral",
          text: "A 52-year-old man is referred to genetics by his PCP. Over the past two years he has had worsening fatigue, aching in the knuckles of both hands, and a lower sex drive." },
        { type: "clinic",
          text: "He has a deep tan even though it is December, his liver edge is palpable below the ribs, and he was diagnosed with diabetes last spring (HbA1c **7.6%**). His ALT is **68 U/L**." },
        { type: "family",
          text: "Both of his parents were born in County Donegal, Ireland. His older brother has cirrhosis and was diagnosed with liver cancer at 61. His sister, who is 49, has no symptoms." },
        { type: "history",
          text: "In 1865, a French physician described a man with diabetes, a pigmented, scarred liver, and bronze-colored skin. In 1889, a German pathologist found iron in the liver and named the condition after blood, wrongly assuming bleeding had caused it." },
        { type: "testing",
          text: "Fasting transferrin saturation is **71%** (normal <45%) and ferritin is **2,140 ng/mL**. HFE genotyping shows homozygosity for p.Cys282Tyr (C282Y)." }
      ],
      reveal: {
        name: "Hereditary hemochromatosis",
        alt: "HFE C282Y homozygosity",
        // "iron inventory": an original RPG inventory screen. Fe items keep dropping into the inventory, which
        // has no way to drop them, so they spill into organ slots (liver, pancreas, heart, joints, skin; the skin
        // slot turns bronze). Then the player uses PHLEBOTOMY and the slots drain. Loops.
        art: function (host, { tok }) {   // this case's animation
          host.innerHTML = `<div class="hh" role="img" aria-label="Animation: a video game inventory screen. Iron items keep getting picked up and can't be dropped, so they fill organ slots for the liver, pancreas, heart, joints and skin, and the skin slot turns bronze. Then the player uses a phlebotomy item and the iron bars drain back down.">
              <div class="hh-top"><span>INVENTORY</span><span class="hh-fe">Fe × <b>0</b></span></div>
              <div class="hh-slots"></div>
              <div class="hh-msg"></div>
              <div class="hh-btn">USE ITEM: PHLEBOTOMY <i></i></div>
            </div>
            <style>
              .hh { max-width:330px; margin:0 auto; padding:10px 12px; border:2px solid var(--line); border-radius:8px;
                    display:flex; flex-direction:column; gap:7px; font-family:var(--font-pixel-small); letter-spacing:.05em; color:var(--ink); }
              .hh-top { display:flex; justify-content:space-between; font-family:var(--font-pixel); font-size:12px; }
              .hh-fe { color:#9a4f2c; }
              .hh-slots { display:flex; flex-direction:column; gap:5px; }
              .hh-row { display:grid; grid-template-columns:74px 1fr 34px; align-items:center; gap:6px; font-size:10px; }
              .hh-bar { height:10px; border:2px solid var(--ink); border-radius:2px; position:relative; overflow:hidden; background:var(--surface); }
              .hh-bar span { position:absolute; inset:0 auto 0 0; width:0; background:repeating-linear-gradient(90deg,#9a4f2c 0 6px,#7c3d22 6px 8px); }
              .hh-row.skin .hh-bar span { background:repeating-linear-gradient(90deg,#b8894f 0 6px,#9c7140 6px 8px); }
              .hh-row.full .hh-pct { color:#9a4f2c; }
              .hh-msg { min-height:1.4em; font-size:10px; text-align:center; color:var(--muted); }
              .hh-btn { align-self:center; padding:6px 10px; border:2px solid var(--line); border-radius:6px; font-size:10px; color:var(--muted); display:flex; gap:6px; align-items:center; }
              .hh-btn i { width:8px; height:10px; background:#c0392b; border-radius:50% 50% 50% 50% / 60% 60% 40% 40%; display:inline-block; }
              .hh-btn.on { border-color:#c0392b; color:var(--ink); }
              .hh-btn.press { background:#f6dcd8; transform:translateY(1px); }
              .hh-pop { position:absolute; font-size:10px; color:#9a4f2c; pointer-events:none; }
            </style>`;
          const ORGANS = [["LIVER", ""], ["PANCREAS", ""], ["HEART", ""], ["JOINTS", ""], ["SKIN", "skin"]];
          const MSGS = ["NO WAY TO DROP IRON", "STORING IN LIVER...", "STORING IN PANCREAS...", "STORING IN HEART...", "STORING IN JOINTS...", "STORING IN SKIN...", "SKIN TURNED BRONZE"];
          const slots = host.querySelector(".hh-slots"), fe = host.querySelector(".hh-fe b"), msg = host.querySelector(".hh-msg"), btn = host.querySelector(".hh-btn");
          slots.innerHTML = ORGANS.map(([n, c]) => `<div class="hh-row ${c}"><span>${n}</span><div class="hh-bar"><span></span></div><span class="hh-pct">0%</span></div>`).join("");
          const rows = [...slots.children], bars = rows.map(r => r.querySelector(".hh-bar span")), pcts = rows.map(r => r.querySelector(".hh-pct"));
          const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
          const level = [0, 0, 0, 0, 0];
          const draw = () => level.forEach((v, i) => {
            const p = Math.round(Math.max(0, Math.min(100, v)));
            bars[i].style.width = p + "%"; pcts[i].textContent = p + "%"; rows[i].classList.toggle("full", p >= 100);
          });
          let feCount = 0;
          if (still) { level.fill(100); level[4] = 100; fe.textContent = "999"; msg.textContent = MSGS[6]; btn.classList.add("on"); draw(); return; }
          // timeline in 90 ms ticks: 0-14 pick up iron (inventory "full"), 15-114 fill the five organs in turn,
          // 115-124 pause, 125-128 press phlebotomy, 129-170 drain, 171-190 hold, then loop
          let t = 0, last = 0;
          function frame(now) {
            if (!host.isConnected) return;
            if (now - last > 90) {
              last = now; t = (t + 1) % 191;
              if (t === 0) { level.fill(0); feCount = 0; btn.classList.remove("on", "press"); }
              if (t < 115 && t % 2 === 0) { feCount = Math.min(999, feCount + 9); fe.textContent = String(feCount); }
              if (t < 15) msg.textContent = MSGS[0];
              else if (t < 115) {
                const i = Math.min(4, Math.floor((t - 15) / 20));
                level[i] = Math.min(100, level[i] + 5);
                msg.textContent = i === 4 && level[4] >= 60 ? MSGS[6] : MSGS[i + 1];
              } else if (t < 125) { msg.textContent = "WARNING: IRON OVERLOAD"; btn.classList.add("on"); }
              else if (t < 129) { btn.classList.add("press"); msg.textContent = "USED PHLEBOTOMY: −500 mL"; }
              else if (t < 171) {
                btn.classList.remove("press");
                for (let i = 0; i < 5; i++) level[i] = Math.max(i === 3 ? 35 : 8, level[i] - 2.5);   // joints lag behind
                feCount = Math.max(80, feCount - 22); fe.textContent = String(feCount);
                msg.textContent = "FERRITIN GOING DOWN...";
              } else msg.textContent = "KEEP IT UP: MAINTENANCE MODE";
              draw();
            }
            requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        },
        summary: `This one's for everyone whose family tree runs through Ireland. Hereditary hemochromatosis is the most common autosomal recessive condition in people of Northern European ancestry, and it's highest of all in the old Celtic-speaking parts of Ireland and Scotland, which is where the "Celtic curse" nickname comes from.

The problem isn't eating too much iron. It's that the body has no real way to get rid of iron, so it controls how much it absorbs instead. HFE helps the liver sense iron and make hepcidin, the hormone that shuts the gut's iron door (ferroportin). With two C282Y copies, hepcidin stays inappropriately low, the gut keeps absorbing iron it doesn't need, and the extra gets stored in the liver, pancreas, heart, joints, skin, and pituitary. That gives you the classic picture: fatigue, arthropathy of the second and third MCP joints, low libido, diabetes, a bronze or gray tan, hepatomegaly, and eventually cirrhosis and liver cancer.

In this case, the "Celtic curse" in hint 1 and the Donegal grandparents point to the founder variant, and the "bronze diabetes" in hint 3 is the textbook triad with the liver. The Origins hint is Armand Trousseau's 1865 case and Friedrich von Recklinghausen, who in 1889 named it "hemochromatosis" because he thought the iron came from bleeding. His sister, at 49 with no symptoms, is the counseling cliffhanger: she has a 25% chance of the same genotype, and women are often protected for years by menstruation and pregnancy.

The good news is that the treatment is a very old one. Regular phlebotomy pulls iron out with every unit of blood, and if it's started before cirrhosis, life expectancy is normal.`,
        facts: [
          ["Gene", "HFE on chromosome 6 (6p22.2)"],
          ["Inheritance", "Autosomal recessive with low and sex-dependent penetrance. Most cases are C282Y homozygotes; C282Y/H63D compound heterozygotes usually have milder iron loading."]
        ],
        counsel: [
          "Genotype is not diagnosis. In a large cohort, documented iron-overload disease developed in about 28% of male C282Y homozygotes but only about 1% of females (Allen et al., NEJM 2008).",
          "About 1 in 8 to 1 in 10 people of Northern European ancestry carry C282Y, and about 1 in 200 to 1 in 400 are homozygous. In Ireland, homozygosity is closer to 1 in 83.",
          "Siblings have a 25% chance of the same genotype and should be offered HFE testing plus transferrin saturation and ferritin. His sister's normal health so far doesn't rule it out.",
          "Any children he has are obligate carriers. Testing their mother for C282Y clarifies their risk; with carrier frequencies this high, a child being homozygous isn't rare.",
          "Treatment is therapeutic phlebotomy, usually weekly at first, until ferritin is about 50–100 ng/mL, then lifelong maintenance. Ferritin over 1,000 ng/mL raises concern for cirrhosis and needs liver evaluation; cirrhosis means ongoing liver cancer screening.",
          "Avoid iron and vitamin C supplements, limit alcohol, and avoid raw shellfish."
        ],
        pearl: "Iron-loaded patients are unusually vulnerable to iron-loving bacteria like Vibrio vulnificus (raw oysters) and Yersinia. That's why \"no raw shellfish\" is a real counseling point.",
        sources: [
          ["GeneReviews: HFE Hemochromatosis (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1440/"],
          ["OMIM: Hemochromatosis, Type 1 (#235200)", "https://www.omim.org/entry/235200"],
          ["Allen et al. Iron-overload-related disease in HFE hereditary hemochromatosis. NEJM 2008", "https://pubmed.ncbi.nlm.nih.gov/18199861/"],
          ["Ryan et al. Penetrance of C282Y homozygosity in Ireland (Gut 2002)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC1773286"],
          ["Hereditary haemochromatosis through 150 years (Tidsskriftet, 2016)", "https://tidsskriftet.no/en/2016/12/medical-history/hereditary-haemochromatosis-through-150-years"]
        ]
      }
    }
);
