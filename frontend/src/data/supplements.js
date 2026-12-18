/* Supplement information — general education, deliberately cautious. No dosing advice. */
  export const supplements = [
    {
      id: 'whey', name: 'Whey Protein', short: 'WHEY', category: 'Protein', form: 'tub', formLabel: 'powder tub', color: '#E07A1F',
      goals: ['Muscle Gain', 'Strength', 'Recovery', 'Weight Loss'],
      purpose: 'A milk-derived protein powder that offers a convenient way to add protein to your day.',
      benefits: ['Digests relatively quickly and contains all essential amino acids.', 'Can help people who struggle to reach their protein needs from food alone.', 'Research supports protein intake in general — not whey specifically — for muscle repair alongside resistance training.'],
      precautions: ['Contains dairy; not suitable for people with a milk allergy.', 'Concentrate contains some lactose and may cause discomfort for lactose-intolerant people.', 'Supplements are not as tightly regulated as medicines — look for third-party tested products.'],
      whoMay: 'People with high protein needs or busy schedules who find it hard to eat enough protein from regular meals.',
      safety: 'Not necessary if your diet already meets your protein needs. People with kidney disease should speak to a doctor before increasing protein intake.',
    },
    {
      id: 'casein', name: 'Casein Protein', short: 'CASEIN', category: 'Protein', form: 'tub', formLabel: 'powder tub', color: '#B8862B',
      goals: ['Muscle Gain', 'Recovery'],
      purpose: 'A slower-digesting milk protein that forms a gel in the stomach and releases amino acids gradually.',
      benefits: ['Provides a steady supply of amino acids over several hours.', 'Often used between meals or before long gaps without food.', 'Thicker texture can feel more filling than whey.'],
      precautions: ['Contains dairy; unsuitable for milk allergy.', 'Evidence that timing (e.g. before bed) matters is limited compared with total daily protein.'],
      whoMay: 'People looking for a slower-digesting protein option who already tolerate dairy.',
      safety: 'Total daily protein matters more than the type. Check labels for added sugar and third-party testing.',
    },
    {
      id: 'plant-protein', name: 'Plant-Based Protein', short: 'PLANT', category: 'Protein', form: 'tub', formLabel: 'powder tub', color: '#1F8A4C',
      goals: ['Muscle Gain', 'Recovery', 'General Health', 'Weight Loss'],
      purpose: 'Protein powders made from sources such as pea, soy, rice or hemp — suitable for vegan and dairy-free diets.',
      benefits: ['Blends (e.g. pea + rice) provide a more complete amino-acid profile.', 'Soy protein is a complete protein on its own.', 'Useful for people avoiding dairy.'],
      precautions: ['Some single-source powders are lower in certain amino acids.', 'Soy is a common allergen.', 'Plant powders can contain trace heavy metals — choose third-party tested products.'],
      whoMay: 'Vegans, vegetarians, or people who avoid dairy and want a convenient protein source.',
      safety: 'Check allergen information carefully, especially for soy, pea or gluten cross-contamination.',
    },
    {
      id: 'creatine', name: 'Creatine Monohydrate', short: 'CREATINE', category: 'Performance', form: 'pouch', formLabel: 'powder pouch', color: '#1D4E89',
      goals: ['Strength', 'Muscle Gain'],
      purpose: 'A compound the body makes naturally and stores in muscle, where it helps regenerate energy during short, intense efforts.',
      benefits: ['One of the most researched sports supplements.', 'Evidence supports improved performance in repeated high-intensity exercise such as lifting and sprinting.', 'May support greater strength and lean mass gains when combined with resistance training.'],
      precautions: ['Commonly causes a small increase in body weight from water stored in muscle.', 'Some people experience stomach discomfort.', 'People with kidney conditions should consult a doctor first.'],
      whoMay: 'Healthy adults doing strength or high-intensity training who want to learn about evidence-based performance aids.',
      safety: 'Choose plain creatine monohydrate from a tested brand. Follow product labelling and seek professional advice if you have any medical condition or take medication.',
    },
    {
      id: 'multivitamin', name: 'Multivitamins', short: 'MULTI', category: 'Vitamins & Minerals', form: 'bottle', formLabel: 'capsule bottle', color: '#6D4BD8',
      goals: ['General Health'],
      purpose: 'A combination of vitamins and minerals intended to help fill small gaps in the diet.',
      benefits: ['May help people with restricted diets or limited food variety.', 'Some groups have specific needs that a professional may address with targeted nutrients.'],
      precautions: ['Not a substitute for a balanced diet.', 'Research does not consistently show disease-prevention benefits for the general population.', 'Some formulas contain iron or vitamin A, which can be harmful in excess.'],
      whoMay: 'People with limited diets, or those advised by a healthcare provider.',
      safety: 'Avoid taking several products that contain the same nutrients. Keep iron-containing supplements away from children.',
    },
    {
      id: 'magnesium-glycinate', name: 'Magnesium Glycinate', short: 'MAGNESIUM', category: 'Vitamins & Minerals', form: 'bottle', formLabel: 'capsule bottle', color: '#2B8C9C',
      goals: ['Recovery', 'General Health'],
      purpose: 'A form of magnesium bound to the amino acid glycine. Magnesium is involved in muscle and nerve function and energy metabolism.',
      benefits: ['Usually gentler on the stomach than some other forms, such as magnesium oxide.', 'Can help people whose dietary magnesium intake is low.', 'Evidence for sleep or cramp benefits is limited and mixed.'],
      precautions: ['High intakes from supplements can cause digestive upset.', 'People with kidney disease should not take magnesium without medical advice.', 'Can interact with some antibiotics and other medicines.'],
      whoMay: 'People with low dietary magnesium (from nuts, seeds, legumes, whole grains and leafy greens) who want to discuss options with a professional.',
      safety: 'Food sources are the first choice. Ask a pharmacist about interactions if you take regular medication.',
    },
    {
      id: 'omega-3', name: 'Omega-3 (Fish / Algae Oil)', short: 'OMEGA-3', category: 'Fatty Acids', form: 'bottle', formLabel: 'softgel bottle', color: '#D7263D',
      goals: ['General Health', 'Recovery'],
      purpose: 'Provides the long-chain omega-3 fats EPA and DHA, found naturally in oily fish.',
      benefits: ['A convenient source for people who rarely eat oily fish.', 'Algae-based versions suit vegetarian and vegan diets.', 'Evidence for heart-health effects in healthy people is mixed.'],
      precautions: ['May increase bleeding risk with blood-thinning medication.', 'Fish oil is unsuitable for people with fish allergy.', 'Can cause fishy aftertaste or digestive upset.'],
      whoMay: 'People who do not regularly eat oily fish, after checking with a professional if on medication.',
      safety: 'Eating oily fish once or twice a week is the food-first alternative. Consult a doctor before use if you take anticoagulants.',
    },
    {
      id: 'vitamin-d', name: 'Vitamin D', short: 'VITAMIN D', category: 'Vitamins & Minerals', form: 'bottle', formLabel: 'capsule bottle', color: '#E0A21F',
      goals: ['General Health'],
      purpose: 'A vitamin the skin makes in sunlight; it supports calcium absorption and bone health.',
      benefits: ['Helpful for people with confirmed low levels.', 'People with limited sun exposure or darker skin may be more likely to have low levels.'],
      precautions: ['Vitamin D is fat-soluble and can build up — excessive intake can be harmful.', 'Can interact with some medications.'],
      whoMay: 'People who get little sunlight, or who have been told by a clinician that their levels are low.',
      safety: 'A blood test is the reliable way to know your levels. Ask a healthcare provider before taking high-strength products.',
    },
  ];

  export const suppCategories = ['Protein', 'Performance', 'Vitamins & Minerals', 'Fatty Acids'];
  export const suppGoals = ['Muscle Gain', 'Strength', 'Recovery', 'Weight Loss', 'General Health'];

  export const proteinCompare = {
    cols: ['Whey Concentrate', 'Whey Isolate', 'Casein', 'Plant-Based'],
    rows: [
      ['Source', 'Milk', 'Milk (further filtered)', 'Milk', 'Pea, soy, rice, hemp and blends'],
      ['Typical protein per serving', 'Lower (more carbs & fat)', 'Higher (very little carbs & fat)', 'Similar to concentrate', 'Varies by source and blend'],
      ['Lactose', 'Some', 'Very low', 'Some', 'None'],
      ['Digestion speed', 'Fast', 'Fast', 'Slow', 'Moderate'],
      ['Diet suitability', 'Vegetarian', 'Vegetarian', 'Vegetarian', 'Vegan / dairy-free'],
      ['Typical cost', '$', '$$', '$$', '$–$$'],
      ['Main consideration', 'Taste and value', 'Better for lactose sensitivity', 'Thick texture, slower release', 'Check amino-acid profile and allergens'],
    ],
  };

/* Extra detail shown in each card's "Benefits, precautions & safety" section.
   evidence: what research says, kept short. Strength labels: 'Strong', 'Moderate', 'Limited'. */
export const supplementDetails = {
  whey: {
    evidence: 'Strong evidence that enough total daily protein supports muscle gain with resistance training. Whey is one convenient source; it is not better than food protein of equal amount.',
    evidenceLevel: 'Strong',
    sideEffects: ['Bloating or gas, especially with concentrate', 'Acne flare-ups reported by some people (evidence limited)'],
    interactions: ['Allergen: milk', 'May reduce absorption of some antibiotics (e.g. tetracyclines) if taken together'],
    seekAdvice: ['Kidney or liver disease', 'Milk allergy', 'Pregnancy or breastfeeding'],
  },
  casein: {
    evidence: 'Good evidence as a protein source. Claims that night-time casein gives extra muscle are not well established.',
    evidenceLevel: 'Moderate',
    sideEffects: ['Fullness or bloating', 'Digestive discomfort in lactose-sensitive people'],
    interactions: ['Allergen: milk'],
    seekAdvice: ['Kidney disease', 'Milk allergy'],
  },
  'plant-protein': {
    evidence: 'Soy and pea–rice blends support muscle gain similarly to dairy protein when total protein is adequate.',
    evidenceLevel: 'Moderate',
    sideEffects: ['Gas or bloating from pea or legume protein'],
    interactions: ['Allergens: soy, possibly gluten (cross-contamination)', 'Soy may affect thyroid medication absorption if taken at the same time'],
    seekAdvice: ['Soy or legume allergy', 'Thyroid conditions', 'Kidney disease'],
  },
  creatine: {
    evidence: 'Strong evidence for improved high-intensity performance and strength gains with training. Claims about brain health or other effects are still being studied.',
    evidenceLevel: 'Strong',
    sideEffects: ['Water weight gain', 'Stomach cramps or diarrhoea with large single amounts'],
    interactions: ['Caution with medicines that affect the kidneys (e.g. some NSAIDs, diuretics)'],
    seekAdvice: ['Kidney disease', 'Diabetes', 'Anyone under 18', 'Pregnancy or breastfeeding'],
  },
  multivitamin: {
    evidence: 'Can correct dietary shortfalls. Large studies do not consistently show disease prevention in well-nourished adults.',
    evidenceLevel: 'Limited',
    sideEffects: ['Nausea if taken on an empty stomach', 'Constipation from iron-containing formulas'],
    interactions: ['Vitamin K can affect warfarin', 'Calcium and iron can reduce absorption of some antibiotics and thyroid medicines'],
    seekAdvice: ['Taking blood thinners or other regular medication', 'Pregnancy (specific formulas are advised)'],
  },
  'magnesium-glycinate': {
    evidence: 'Corrects low magnesium intake. Evidence for better sleep, recovery or fewer cramps in healthy people is limited and mixed.',
    evidenceLevel: 'Limited',
    sideEffects: ['Loose stools or stomach upset at high intakes', 'Drowsiness in some people'],
    interactions: ['Can reduce absorption of some antibiotics and osteoporosis medicines (bisphosphonates)'],
    seekAdvice: ['Kidney disease', 'Heart rhythm conditions', 'Taking regular medication'],
  },
  'omega-3': {
    evidence: 'Good evidence it raises blood omega-3 levels. Benefits for heart health in healthy people and for muscle recovery are mixed.',
    evidenceLevel: 'Moderate',
    sideEffects: ['Fishy aftertaste or burps', 'Loose stools', 'Possible increased bleeding at high intakes'],
    interactions: ['Allergen: fish (fish-oil versions)', 'Blood thinners such as warfarin or aspirin'],
    seekAdvice: ['Taking blood-thinning medication', 'Before surgery', 'Fish or shellfish allergy'],
  },
  'vitamin-d': {
    evidence: 'Strong evidence for correcting a confirmed deficiency and supporting bone health. Evidence for performance benefits in people with normal levels is limited.',
    evidenceLevel: 'Moderate',
    sideEffects: ['Too much over time can raise blood calcium, causing nausea, weakness or kidney problems'],
    interactions: ['Some diuretics, steroids and seizure medicines'],
    seekAdvice: ['Kidney disease or kidney stones', 'High calcium levels', 'Taking regular medication'],
  },
};