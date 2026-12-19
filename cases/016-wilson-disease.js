// Generdle case 016: Wilson disease
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "wilson",
      chromosome: "13",
      // other copper-handling disorders
      yellow: ["m0010651", "m0011426"],
      notes: {
        m0010651: "Close: Menkes is the other copper ATPase disease (ATP7A), but it's X-linked, starts in infancy, and causes copper deficiency, not overload.",
        m0011426: "Close: another metal disorder with neurological symptoms, but aceruloplasminemia overloads iron, not copper, and causes diabetes and retinal degeneration rather than jaundice and corneal rings.",
        hemochromatosis: "Not quite: another inherited metal overload that damages the liver, but it's iron, not copper, and it doesn't cause a tremor, psychiatric symptoms, or rings around the iris.",
        huntington: "Not quite: tremor plus psychiatric symptoms in a young adult fits, but HD doesn't cause jaundice or liver disease."
      },
      hints: [
        { type: "referral",
          text: "Your patient is a 27-year-old man who has come in to genetics after a referral from his PCP. Upon meeting him, you notice that his skin and the whites of his eyes have a yellow tint to them." },
        { type: "clinic",
          text: "He reports that he sought medical care after several months of frequent nausea and vomiting, and says that he hasn't been eating much lately." },
        { type: "clinic",
          text: "When he reaches for his bag during the visit, you notice a tremor in his arm and hand. He also mentions that he hasn't felt like himself lately, as if he's in a dream and can't tell what's real." },
        { type: "history",
          text: "When this condition was first described in 1912, it was referred to as a familial nervous disease associated with cirrhosis of the liver." },
        { type: "clinic",
          text: "The physician suspects a particular condition and performs an eye examination with a slit lamp. She looks at the patient's eyes, and she notices brown rings surrounding the blue irises." },
        { type: "testing",
          text: "Upon genetic testing, you find two mutations in the ATP7B gene, resulting in a recessive condition that causes a build-up of copper in the system." }
      ],
      reveal: {
        name: "Wilson disease",
        alt: "ATP7B copper overload",
        // "copper eye": an original anime-style eye close-up. Speed lines, the eye snaps open (yellow sclera
        // from the jaundice), and a copper Kayser-Fleischer ring powers up around the blue iris: top and bottom
        // first, then all the way around, the way real rings form. Not any show's eye design.
        art: function (host, { tok }) {   // this case's animation
          host.innerHTML = `<div role="img" aria-label="Animation: a dramatic close-up of an eye with speed lines. The eye opens to show yellow-tinged whites and a blue iris, then a glowing copper ring forms around the edge of the iris, starting at the top and bottom and closing around the sides." style="display:flex;flex-direction:column;align-items:center;gap:6px">
              <canvas width="120" height="70"></canvas>
              <div class="kf-label" style="font-family:var(--font-pixel-small);font-size:11px;letter-spacing:.06em;color:#b87333;opacity:0;transition:opacity .6s;min-height:1.4em">KAYSER-FLEISCHER RING</div>
            </div>`;
          const cv = host.querySelector("canvas"), g = cv.getContext("2d"), label = host.querySelector(".kf-label");
          const W = 120, H = 70, CX = 60, CY = 35, HALF = 40, IRIS = 15, PUPIL = 6;
          const scale = Math.max(1, Math.min(4, Math.floor((host.clientWidth || 320) / W)));
          cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px"; cv.style.imageRendering = "pixelated";
          const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
          const COPPER = "#b87333", COPPER_HI = "#e0a060";
          const CYCLE = 110;                                   // ticks of 55 ms, about 6 s
          const ease = x => x < 0 ? 0 : x > 1 ? 1 : 1 - Math.pow(1 - x, 3);
          function lids(open) {                                 // almond-shaped eye opening
            g.beginPath();
            for (let x = -HALF; x <= HALF; x++) g.lineTo(CX + x, CY - 19 * open * (1 - (x / HALF) ** 2));
            for (let x = HALF; x >= -HALF; x--) g.lineTo(CX + x, CY + 15 * open * (1 - (x / HALF) ** 2));
            g.closePath();
          }
          let t = 0, last = 0;
          function frame(now) {
            if (!host.isConnected) return;
            if (now - last > 55 || still) {
              last = now; t += 1;
              const f = still ? 80 : t % CYCLE;
              const C = { bg: tok("--surface"), ink: tok("--ink"), iris: tok("--t-testing"), sclera: "#fbf3d0" };
              g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
              // anime speed lines, flickering in from the edges
              g.strokeStyle = C.ink; g.lineWidth = 1;
              for (let i = 0; i < 36; i++) {
                const a = (i / 36) * Math.PI * 2 + ((i * 7) % 5) * 0.03;
                if (!still && (i + Math.floor(t / 2)) % 4 === 0) continue;
                const r0 = 44 + ((i * 13) % 9), r1 = 80;
                g.globalAlpha = 0.25 + ((i * 5) % 3) * 0.1;
                g.beginPath(); g.moveTo(CX + Math.cos(a) * r0 * 1.25, CY + Math.sin(a) * r0 * 0.8);
                g.lineTo(CX + Math.cos(a) * r1 * 1.25, CY + Math.sin(a) * r1 * 0.8); g.stroke();
              }
              g.globalAlpha = 1;
              // eye opens fast, holds, then blinks shut at the end of the loop
              const open = f < 6 ? 0.06 : f < 14 ? ease((f - 6) / 8) : f > 104 ? Math.max(0.06, 1 - (f - 104) / 4) : 1;
              g.save(); lids(open); g.fillStyle = C.sclera; g.fill(); g.clip();
              // iris and pupil
              g.fillStyle = C.iris; g.beginPath(); g.arc(CX, CY, IRIS, 0, Math.PI * 2); g.fill();
              g.strokeStyle = C.ink; g.globalAlpha = 0.25;
              for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; g.beginPath(); g.moveTo(CX + Math.cos(a) * 7, CY + Math.sin(a) * 7); g.lineTo(CX + Math.cos(a) * 13, CY + Math.sin(a) * 13); g.stroke(); }
              g.globalAlpha = 1;
              g.fillStyle = C.ink; g.beginPath(); g.arc(CX, CY, PUPIL, 0, Math.PI * 2); g.fill();
              // Kayser-Fleischer ring: grows from the top and bottom poles toward the sides
              const grow = ease((f - 20) / 30);                 // 0 -> 1
              if (grow > 0) {
                const span = grow * Math.PI / 2;                // each arc reaches out this far on both sides
                const pulse = f >= 50 && f < 56 ? 1 : 0;        // a flash when it closes
                g.lineWidth = 3 + pulse; g.strokeStyle = COPPER; g.lineCap = "butt";
                [-Math.PI / 2, Math.PI / 2].forEach(pole => { g.beginPath(); g.arc(CX, CY, IRIS + 0.5, pole - span, pole + span); g.stroke(); });
                // a glint that runs around the finished ring
                if (grow >= 1) {
                  const ga = (f - 50) * 0.16 - Math.PI / 2;
                  g.strokeStyle = COPPER_HI; g.lineWidth = 3;
                  g.beginPath(); g.arc(CX, CY, IRIS + 0.5, ga, ga + 0.5); g.stroke();
                }
              }
              // anime catchlights
              g.fillStyle = "#ffffff"; g.fillRect(CX - 7, CY - 8, 4, 4); g.fillRect(CX + 5, CY + 4, 2, 2);
              g.restore();
              // eyelid outline and lashes
              g.strokeStyle = C.ink; g.lineWidth = 2; lids(open); g.stroke();
              if (open > 0.5) for (let i = 0; i < 5; i++) {
                const x = -30 + i * 15, y = CY - 19 * open * (1 - (x / HALF) ** 2);
                g.lineWidth = 1; g.beginPath(); g.moveTo(CX + x, y); g.lineTo(CX + x * 1.15, y - 4); g.stroke();
              }
              label.style.opacity = f >= 54 && f <= 104 ? 1 : 0;
            }
            if (!still) requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        },
        summary: `When I first learned about Wilson disease in my classes, the feature that stood out in my memory the most was the Kayser-Fleischer ring, or the solid rings around the iris of the eyes. Interestingly, these rings are usually detected using a special eye examination called a slit lamp exam, which uses a microscope and bright light to look through the layers of the eye.

As described in 1912 by Samuel Alexander Kinnier Wilson, Wilson disease is a disorder of copper metabolism resulting in liver disease and neurological features, as well as psychiatric presentations and symptoms involving other systems like the kidneys and heart. In this condition, copper is transferred from the liver to bile less efficiently, making it more difficult to excrete copper through the digestive tract. The build-up of copper in the liver causes symptoms like nausea, vomiting, reduced appetite, and jaundice. Damage to the central nervous system from the excess copper storage can result in neurological symptoms like tremor, seizures, and difficulty pronouncing words. It can also cause psychiatric symptoms, like anxiety, depression, and psychosis, and can result in a misdiagnosis as a mental health disorder.

Treatment for this condition involves treating and preventing the accumulation of copper in the body. To treat excess copper build-up, patients typically receive copper chelating agents, which increase the excretion of copper in the urine. Preventative measures include a low-copper diet, which includes avoiding foods like mushrooms, nuts, dark chocolate, and animal liver.`,
        facts: [
          ["Gene", "ATP7B, chromosome 13q14"],
          ["Inheritance", "Autosomal recessive"]
        ],
        counsel: [
          "Onset of symptoms can be between ages 3 and 70+.",
          "The prevalence of this condition is 1:30,000, with a panethnic carrier frequency of 1:90.",
          "There is variable expressivity between and within families.",
          "Kids under 18 typically have liver disease only, while presenting adults can have liver disease as well as neurological and psychiatric features.",
          "GeneReviews mentions that patients presenting with acute liver failure with nonimmune hemolytic anemia or autoimmune hepatitis should be examined for Wilson disease."
        ],
        sources: [
          ["GeneReviews: Wilson Disease (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1512/"],
          ["OMIM: Wilson Disease (#277900)", "https://omim.org/entry/277900"],
          ["Cleveland Clinic: Wilson Disease", "https://my.clevelandclinic.org/health/diseases/5957-wilson-disease"],
          ["PubMed Central article on Wilson disease", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11227348/"],
          ["Cleveland Clinic: Slit Lamp Exam", "https://my.clevelandclinic.org/health/diagnostics/24422-slit-lamp-exam"]
        ]
      }
    }
);
