// Generdle case 021: Marfan syndrome
// To edit this case, change the text below. Hints appear in order; **double asterisks** bold a lab value.
GENERDLE_CASES.push(
    {
      answer: "marfan",
      chromosome: "15",
      yellow: ["loeys", "m0008426", "m0007363", "homocystinuria"],
      notes: {
        loeys: "Very close: Loeys-Dietz also causes aortic aneurysm and a Marfan-like body, but it brings arterial tortuosity, hypertelorism, a bifid uvula, and no lens dislocation (TGFBR1/2, SMAD3, TGFB2/3).",
        m0008426: "Close: Shprintzen-Goldberg looks Marfanoid, but it comes with craniosynostosis and intellectual disability, and lens dislocation isn't part of it.",
        m0007363: "Close: congenital contractural arachnodactyly (FBN2) gives long, slender fingers, but with joint contractures and crumpled ears, and no lens or aortic problems.",
        homocystinuria: "Close: the classic Marfan mimic, with tall stature and lens dislocation, but it's autosomal recessive, the lens usually slips down instead of up, and it brings blood clots and intellectual disability.",
        eds: "Not quite: the hypermobility fits, but EDS doesn't cause lens dislocation or this kind of tall, long-limbed build.",
        klinefelter: "Not quite: tall stature with long limbs fits, but Klinefelter is a 47,XXY chromosome difference in males, without lens dislocation or the aortic risk.",
        m0019354: "Not quite: Stickler causes myopia and joint hypermobility, but it's a collagen disorder with retinal detachment, cleft palate, and hearing loss, not aortic disease."
      },
      hints: [
        { type: "referral",
          text: "Your patient is a 10-year-old girl who was referred for a genetics evaluation from her pediatrician. Upon first meeting her, you notice that part of her sternum seems to stick out from under her shirt." },
        { type: "clinic",
          text: "As you conduct a review of systems, she tells you about how flexible she is and demonstrates this by pushing her thumb back to touch her forearm." },
        { type: "family",
          text: "She is accompanied by her father. When going over family history, he tells you about how his grandmother died suddenly in her 40s while playing tennis due to a heart problem, but he doesn't have any other information about how she died." },
        { type: "family",
          text: "The patient is wearing glasses, and when asked about them, she informs you that she is near-sighted. Her father also wears glasses, but his are necessary to correct dislocation of the lens in his eye." },
        { type: "history",
          text: "This condition is named for the physician who first described it in 1896. Upon examining a young girl, he originally named the condition 'dolichostenomelia,' which is Greek for 'long, slender limbs.'" },
        { type: "clinic",
          text: "The patient's father stands up to use the restroom, and you notice that he is very tall. You estimate that he is taller than 6'8\", and his fingers are long and slender." }
      ],
      reveal: {
        name: "Marfan syndrome",
        alt: "FBN1",
        // no animation for this case: with no art, the reveal card simply skips the animation box
        summary: `There are many genetic conditions where receiving a proper diagnosis can be life-saving, and Marfan syndrome is definitely one of them. In this condition, a variant in the FBN1 gene causes a disruption in elastic fiber formation in the extracellular matrix, which is responsible for providing elasticity to connective tissue. Disrupting the function of this gene also affects downstream growth factor signaling, which leads to dysregulation of cartilage formation.

The main symptoms of this condition include tall stature, slender limbs, scoliosis, pectus deformities, lens dislocation, myopia, and cardiovascular problems like aortic enlargement and dissection, among many others. The cardiovascular symptoms are the principal contributors to morbidity and early death, but with proper awareness and treatment, the life expectancy of a person with Marfan syndrome is close to that of the average population.

I recently learned in one of my classes that Jonathan Larson, the composer of the musical Rent, actually had Marfan syndrome and passed away from an aortic dissection the day before his musical was set to debut. As a former theater kid myself, I have always loved this musical, and learning about the composer's medical history was very impactful for me. This is an excellent reminder that correct diagnoses can and do save lives, and that our work as genetic counselors is very important!`,
        facts: [
          ["Gene", "FBN1, chromosome 15q21"],
          ["Inheritance", "Autosomal dominant"]
        ],
        counsel: [
          "This condition is autosomal dominant, meaning that an affected individual has a 50% chance of passing on the condition to each child.",
          "Marfan syndrome is inherited from an affected parent about 75% of the time, meaning that 25% of cases are de novo.",
          "The risk of aortic dissection increases during pregnancy, so affected women should consult closely with doctors while planning their pregnancies."
        ],
        sources: [
          ["GeneReviews: FBN1-Related Marfan Syndrome (NCBI Bookshelf)", "https://www.ncbi.nlm.nih.gov/books/NBK1335/"],
          ["Cleveland Clinic: Ectopia Lentis", "https://my.clevelandclinic.org/health/diseases/24551-ectopia-lentis"],
          ["The Marfan Trust: Antoine Marfan", "https://www.marfantrust.org/articles/antoine-marfan"]
        ]
      }
    }
);
