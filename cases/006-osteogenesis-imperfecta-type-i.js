// Generdle case 006: Osteogenesis imperfecta type I
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "oi1",
      chromosome: "17",
      yellow: ["m0018570", "m0016605", "m0018849"],
      notes: {
        oi24: "So close: right condition, wrong type. Look at his height, his bones, and his teeth.",
        eds: "Close: also a collagen disorder with joint laxity, but fractures like these point elsewhere.",
        m0007522: "Close: also a collagen disorder with joint laxity, but fractures like these point elsewhere.",
        m0018570: "Close: also fragile bones in childhood, but hypophosphatasia brings early tooth loss and a low alkaline phosphatase.",
        m0016605: "Close: also fragile bones, but this form is lethal around birth.",
        m0018849: "Close: teeth like this can come with the right answer, but his teeth are normal. What about his bones?",
        m0010651: "Not quite: Menkes can mimic abuse too, but think kinky hair, low copper, and neurodegeneration."
      },
      hints: [
        { type: "referral",
          text: "A 2-year-old boy is brought to the ED after falling from a standing height while playing, and an X-ray shows a femur fracture. A skeletal survey also finds a healing fracture of the left radius. The child protection team is consulted." },
        { type: "family",
          text: "The boy's mother says, “I broke my arm three or four times when I was a kid, and I've worn hearing aids since my late twenties.”" },
        { type: "clinic",
          text: "Exam shows blue-gray sclerae and hypermobile joints. A skull X-ray shows wormian bones along the lambdoid suture." },
        { type: "history",
          text: "One of the earliest suspected cases is the mummy of a young Egyptian child in the British Museum, whose skull and skeleton show signs of the condition. In 1788, a medical student at Uppsala described the condition in three generations of one family for his doctoral thesis." },
        { type: "clinic",
          text: "Despite his fractures, his height is at the 25th percentile and his long bones are straight, without bowing. His teeth are normal in color and translucency." },
        { type: "testing",
          text: "Sequencing identifies a heterozygous nonsense variant in COL1A1, predicted to undergo nonsense-mediated decay." }
      ],
      reveal: {
        name: "Osteogenesis imperfecta type I",
        alt: "Classic non-deforming OI with blue sclerae",
        // "bones": a pixel femur that cracks. Type I: a few hairline cracks and the bone keeps its shape (less collagen).
        // Types II-IV: cracks everywhere and the shaft bows (bad collagen).
        art: function (host, { tok }) {   // this case's animation

      const W = 128, H = 48;
      host.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="Animation: a pixel bone gets a few cracks but stays straight (OI type I), then a second bone cracks all over and bends (OI types II to IV)"></canvas>
        <div class="art-labels" style="grid-template-columns: 1fr"><span><b class="bn-k">Type I</b><span class="bn-s">less collagen: a few fractures, straight bones</span></span></div>`;
      const cv = host.querySelector("canvas"), g = cv.getContext("2d");
      const kEl = host.querySelector(".bn-k"), sEl = host.querySelector(".bn-s");
      const scale = Math.max(1, Math.min(3, Math.floor((host.clientWidth || 384) / W)));
      cv.style.width = W * scale + "px"; cv.style.height = H * scale + "px";
      const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      let ox = 0;
      const px = (x, y, c) => { g.fillStyle = c; g.fillRect(Math.round(x + ox), Math.round(y), 1, 1); };
      const X0 = 22, X1 = 106, MID = 24;
      // cracks: [x position, frame it appears]
      const CR1 = [[52, 14], [76, 34], [64, 54]];
      const CR2 = [[36, 8], [88, 14], [60, 20], [46, 26], [72, 32], [96, 38], [30, 44], [56, 50], [82, 56], [66, 62], [40, 68], [92, 74]];
      let t = 0, last = 0;
      const PHASE = 100;
      function frame(now) {
        if (!cv.isConnected) return;
        if (now - last > 60 || still) {
          last = now; t += 1;
          const C = { bone: "#EFE7D2", shade: "#D6CBAE", line: tok("--ink"), crack: "#5A3A22" };
          const f = still ? 2 * PHASE - 1 : t % (2 * PHASE);
          const severe = f >= PHASE, p = severe ? f - PHASE : f;
          const cracks = (severe ? CR2 : CR1).filter(([, at]) => p >= at);
          const fresh = (severe ? CR2 : CR1).some(([, at]) => p >= at && p < at + 3);
          ox = fresh && !still ? (p % 2 ? 1 : -1) : 0;
          const bow = severe ? Math.min(5, cracks.length * 0.5) : 0;
          const yOff = x => bow * Math.sin(Math.PI * (x - X0) / (X1 - X0));
          g.clearRect(0, 0, W, H);
          // shaft
          for (let x = X0; x <= X1; x++) {
            const yo = yOff(x);
            for (let y = MID - 4; y <= MID + 4; y++) px(x, y + yo, y === MID - 4 || y === MID + 4 ? C.line : y >= MID + 2 ? C.shade : C.bone);
          }
          // knobby ends: two round condyles each side
          const knob = (cx, cy) => { for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = x * x + y * y; if (d <= 26) px(cx + x, cy + y, d > 18 ? C.line : y > 2 ? C.shade : C.bone); } };
          knob(X0 - 3, MID - 5); knob(X0 - 3, MID + 5); knob(X1 + 3, MID - 5); knob(X1 + 3, MID + 5);
          for (let y = MID - 3; y <= MID + 3; y++) { px(X0 - 1, y, C.bone); px(X0, y, C.bone); px(X1, y, C.bone); px(X1 + 1, y, C.bone); }
          // cracks: little zigzags across the shaft
          cracks.forEach(([cx, at], i) => {
            const grow = Math.min(9, (p - at) * 3), yo = yOff(cx);
            for (let k = 0; k < grow; k++) px(cx + ((k + i) % 3 === 0 ? 1 : (k + i) % 3 === 1 ? 0 : -1), MID - 4 + k + yo, C.crack);
          });
          const label = severe ? ["Types II–IV", "bad collagen: many fractures, bones bow"] : ["Type I", "less collagen: a few fractures, straight bones"];
          if (kEl.textContent !== label[0]) { kEl.textContent = label[0]; sEl.textContent = label[1]; }
        }
        if (!still) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
        },
        table: {
          title: "Telling the types apart",
          head: ["", "Type I", "Type II", "Type III", "Type IV"],
          rows: [
            ["Severity", "Mildest", "Perinatal lethal", "Progressively deforming", "Moderate"],
            ["Stature", "Normal or near normal", "Severely short", "Very short", "Variably short"],
            ["Sclerae", "Blue", "Dark blue", "Blue, lightening with age", "Normal to gray"],
            ["Teeth (DI)", "Rarely affected", "Affected", "Affected", "Variable"],
            ["Usual variant", "Null allele (less collagen)", "Glycine substitution (bad collagen)", "Glycine substitution", "Glycine substitution"]
          ],
          caption: "Based on the GeneReviews summary of COL1A1/COL1A2-related OI."
        },
        summary: `In my favorite TV show, there's a conversation where a resident gives another resident a tip about a disease by pointing out that its name sounds like a Harry Potter spell. That stuck with me, because it's true of about 50% of all medical disease names. However, osteogenesis imperfecta is the most "Harry Potter spell" name I think exists in medical conditions.

OI is a disorder of type I collagen, the main structural protein of bone. Each collagen molecule is a triple helix of two α1 chains (from COL1A1) and one α2 chain (from COL1A2), and every third position along each chain has to be glycine, the only amino acid small enough to fit in the middle of the helix. How badly a variant breaks that system decides the type.

In type I, our answer, the variant is usually a null allele: a nonsense or frameshift change that triggers nonsense-mediated decay, so the cell makes half the normal amount of perfectly normal collagen. That's a quantitative defect, and it's the mildest form. Types II to IV usually come from glycine substitutions, which make abnormal chains that still get built into the helix and spoil it. Because each molecule has two α1 chains, a glycine change in COL1A1 damages about three out of four molecules. That's a qualitative, dominant-negative defect, and it's much more severe. The short version: less collagen is better than bad collagen.

[[table]]

That's what hints 5 and 6 were for: normal height, straight bones, normal teeth, and a variant that leads to decay all point to type I. The earlier hints are the classic picture: fractures from minimal trauma, blue sclerae, joint laxity, wormian bones, and a parent with childhood fractures and hearing loss starting in early adulthood. A femur fracture from a fall from standing height is also a pathologic fracture: the femur is the strongest bone in the body, so breaking it with that little force means either the bone itself is weak or the story doesn't match the injury. Hint 1 is also a real GC situation. Abuse is far more common than OI, but OI is the main medical condition to rule out, and genetic testing can matter a great deal for a family under investigation. Blue sclerae aren't reliable before about 18 months, which is why our patient is 2.`,
        facts: [
          ["Gene", "COL1A1 on chromosome 17 (17q21.33), or less often COL1A2 on 7q21.3; type I is usually a COL1A1 null allele"],
          ["Inheritance", "Autosomal dominant; about 60% of mild cases are de novo, and parental mosaicism is found in up to 16% of families"]
        ],
        counsel: [
          "His mother is affected, so each of her future children has a 50% chance of OI. Expression varies even within a family, so a sibling could be milder or more severe than he is",
          "Each of his own children will have a 50% chance of inheriting the variant",
          "A confirmed molecular diagnosis can be shared with the child protection team, and fractures that continue in a safe setting also support OI",
          "Hearing loss usually starts in early adulthood, so he'll need regular hearing checks, especially from his teens on",
          "Care focuses on preventing fractures and keeping him active: physical therapy, safe activity, and bisphosphonates if fractures are frequent"
        ],
        sources: [
          ["GeneReviews: COL1A1/2-Related Osteogenesis Imperfecta (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1295/"],
          ["Ekman's 1788 Uppsala dissertation (HistoryofMedicine.com)", "https://www.historyofmedicine.com/id/5474"],
          ["Mummy of a child with osteogenesis imperfecta, EA41603 (British Museum)", "https://www.britishmuseum.org/collection/object/Y_EA41603"]
        ],
        pearl: "<b>Less collagen beats bad collagen:</b> a COL1A1 null allele makes half the normal amount of normal collagen (type I, mildest). A glycine substitution makes abnormal chains that poison about three quarters of the molecules (types II–IV, more severe)."
      }
    }
);
