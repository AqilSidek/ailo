// Comprehensive vitamin and supplement database with symptom mappings
export const vitaminDatabase = {
  vitamins: {
    vitaminD: {
      name: 'Vitamin D',
      type: 'vitamin',
      benefits: ['Bone health', 'Immune system support', 'Mood regulation'],
      symptoms: [
        'bone pain',
        'muscle weakness',
        'fatigue',
        'depression',
        'frequent infections',
        'slow wound healing',
        'hair loss',
        'bone fractures',
        'rickets',
        'osteoporosis'
      ],
      dosage: {
        daily: '1000-4000 IU',
        deficiency: '5000-10000 IU',
        maintenance: '1000-2000 IU'
      },
      sources: ['Sunlight', 'Fatty fish', 'Fortified dairy', 'Eggs'],
      warnings: ['Can cause toxicity in high doses', 'Consult doctor if taking blood thinners'],
      interactions: ['Calcium supplements', 'Blood thinners', 'Steroids']
    },
    vitaminB12: {
      name: 'Vitamin B12',
      type: 'vitamin',
      benefits: ['Nerve function', 'Red blood cell formation', 'DNA synthesis'],
      symptoms: [
        'fatigue',
        'weakness',
        'numbness',
        'tingling',
        'memory problems',
        'depression',
        'anemia',
        'balance problems',
        'pale skin',
        'shortness of breath'
      ],
      dosage: {
        daily: '2.4 mcg',
        deficiency: '1000-2000 mcg',
        maintenance: '100-500 mcg'
      },
      sources: ['Meat', 'Fish', 'Dairy', 'Fortified cereals'],
      warnings: ['May cause acne in high doses', 'Can interact with diabetes medications'],
      interactions: ['Metformin', 'Proton pump inhibitors', 'H2 blockers']
    },
    vitaminC: {
      name: 'Vitamin C',
      type: 'vitamin',
      benefits: ['Immune support', 'Collagen synthesis', 'Antioxidant'],
      symptoms: [
        'frequent colds',
        'slow wound healing',
        'bleeding gums',
        'dry skin',
        'joint pain',
        'fatigue',
        'scurvy',
        'bruising easily',
        'rough skin',
        'corkscrew hair'
      ],
      dosage: {
        daily: '65-90 mg',
        deficiency: '1000-2000 mg',
        maintenance: '500-1000 mg'
      },
      sources: ['Citrus fruits', 'Berries', 'Bell peppers', 'Broccoli'],
      warnings: ['High doses may cause diarrhea', 'Can interfere with cancer treatments'],
      interactions: ['Iron supplements', 'Aspirin', 'Warfarin']
    },
    iron: {
      name: 'Iron',
      type: 'mineral',
      benefits: ['Oxygen transport', 'Energy production', 'Immune function'],
      symptoms: [
        'fatigue',
        'weakness',
        'pale skin',
        'shortness of breath',
        'dizziness',
        'cold hands and feet',
        'brittle nails',
        'unusual cravings',
        'headaches',
        'anemia'
      ],
      dosage: {
        daily: '8-18 mg',
        deficiency: '50-100 mg',
        maintenance: '18-27 mg'
      },
      sources: ['Red meat', 'Spinach', 'Beans', 'Fortified cereals'],
      warnings: ['Can cause constipation', 'Toxic in high doses', 'Take with vitamin C'],
      interactions: ['Calcium supplements', 'Coffee', 'Tea', 'Antacids']
    },
    magnesium: {
      name: 'Magnesium',
      type: 'mineral',
      benefits: ['Muscle function', 'Nerve function', 'Bone health'],
      symptoms: [
        'muscle cramps',
        'anxiety',
        'insomnia',
        'headaches',
        'irregular heartbeat',
        'constipation',
        'fatigue',
        'nausea',
        'loss of appetite',
        'muscle twitches'
      ],
      dosage: {
        daily: '310-420 mg',
        deficiency: '400-800 mg',
        maintenance: '200-400 mg'
      },
      sources: ['Nuts', 'Seeds', 'Leafy greens', 'Whole grains'],
      warnings: ['Can cause diarrhea in high doses', 'May interact with heart medications'],
      interactions: ['Digoxin', 'Diuretics', 'Antibiotics']
    },
    omega3: {
      name: 'Omega-3 Fatty Acids',
      type: 'supplement',
      benefits: ['Heart health', 'Brain function', 'Anti-inflammatory'],
      symptoms: [
        'depression',
        'anxiety',
        'joint pain',
        'dry skin',
        'memory problems',
        'heart problems',
        'inflammation',
        'mood swings',
        'concentration issues',
        'eye problems'
      ],
      dosage: {
        daily: '250-500 mg EPA/DHA',
        deficiency: '1000-2000 mg',
        maintenance: '500-1000 mg'
      },
      sources: ['Fatty fish', 'Flaxseeds', 'Walnuts', 'Chia seeds'],
      warnings: ['May increase bleeding risk', 'Can interact with blood thinners'],
      interactions: ['Warfarin', 'Aspirin', 'Blood pressure medications']
    },
    zinc: {
      name: 'Zinc',
      type: 'mineral',
      benefits: ['Immune function', 'Wound healing', 'Taste and smell'],
      symptoms: [
        'frequent infections',
        'slow wound healing',
        'loss of taste',
        'loss of smell',
        'hair loss',
        'diarrhea',
        'skin problems',
        'night blindness',
        'growth retardation',
        'delayed sexual maturation'
      ],
      dosage: {
        daily: '8-11 mg',
        deficiency: '15-30 mg',
        maintenance: '8-15 mg'
      },
      sources: ['Oysters', 'Red meat', 'Poultry', 'Beans'],
      warnings: ['Can cause nausea', 'May interfere with copper absorption'],
      interactions: ['Antibiotics', 'Penicillamine', 'Calcium supplements']
    },
    vitaminE: {
      name: 'Vitamin E',
      type: 'vitamin',
      benefits: ['Antioxidant', 'Skin health', 'Eye health'],
      symptoms: [
        'muscle weakness',
        'vision problems',
        'immune problems',
        'nerve damage',
        'dry skin',
        'hair loss',
        'balance problems',
        'coordination issues',
        'peripheral neuropathy',
        'retinopathy'
      ],
      dosage: {
        daily: '15 mg',
        deficiency: '100-400 mg',
        maintenance: '50-100 mg'
      },
      sources: ['Nuts', 'Seeds', 'Vegetable oils', 'Leafy greens'],
      warnings: ['High doses may increase bleeding risk', 'Can interfere with blood thinners'],
      interactions: ['Warfarin', 'Aspirin', 'Vitamin K']
    },
    folate: {
      name: 'Folate (Vitamin B9)',
      type: 'vitamin',
      benefits: ['DNA synthesis', 'Red blood cell formation', 'Fetal development'],
      symptoms: [
        'fatigue',
        'weakness',
        'pale skin',
        'shortness of breath',
        'irritability',
        'headaches',
        'heart palpitations',
        'sore tongue',
        'mouth ulcers',
        'anemia'
      ],
      dosage: {
        daily: '400 mcg',
        deficiency: '1000-5000 mcg',
        maintenance: '400-800 mcg'
      },
      sources: ['Leafy greens', 'Beans', 'Citrus fruits', 'Fortified grains'],
      warnings: ['High doses can mask B12 deficiency', 'May interact with seizure medications'],
      interactions: ['Methotrexate', 'Phenytoin', 'Sulfasalazine']
    },
    calcium: {
      name: 'Calcium',
      type: 'mineral',
      benefits: ['Bone health', 'Muscle function', 'Nerve transmission'],
      symptoms: [
        'bone pain',
        'muscle cramps',
        'numbness',
        'tingling',
        'irregular heartbeat',
        'brittle nails',
        'tooth decay',
        'osteoporosis',
        'fractures',
        'muscle spasms'
      ],
      dosage: {
        daily: '1000-1200 mg',
        deficiency: '1500-2000 mg',
        maintenance: '1000-1200 mg'
      },
      sources: ['Dairy products', 'Leafy greens', 'Fortified foods', 'Sardines'],
      warnings: ['Can cause kidney stones', 'May interfere with iron absorption'],
      interactions: ['Iron supplements', 'Thyroid medications', 'Antibiotics']
    }
  }
};

// Helper function to find vitamins based on symptoms
export const findVitaminsForSymptoms = (symptoms) => {
  const recommendations = [];
  const symptomList = symptoms.map(s => s.toLowerCase().trim());
  
  Object.entries(vitaminDatabase.vitamins).forEach(([key, vitamin]) => {
    const matchingSymptoms = vitamin.symptoms.filter(symptom => 
      symptomList.some(userSymptom => 
        symptom.includes(userSymptom) || userSymptom.includes(symptom)
      )
    );
    
    if (matchingSymptoms.length > 0) {
      recommendations.push({
        ...vitamin,
        id: key,
        matchingSymptoms,
        relevanceScore: matchingSymptoms.length / vitamin.symptoms.length
      });
    }
  });
  
  // Sort by relevance score (most relevant first)
  return recommendations.sort((a, b) => b.relevanceScore - a.relevanceScore);
};

// Common symptoms list for autocomplete
export const commonSymptoms = [
  'fatigue', 'weakness', 'muscle pain', 'joint pain', 'headaches',
  'depression', 'anxiety', 'memory problems', 'concentration issues',
  'sleep problems', 'hair loss', 'dry skin', 'frequent infections',
  'slow wound healing', 'bone pain', 'muscle cramps', 'numbness',
  'tingling', 'pale skin', 'shortness of breath', 'dizziness',
  'irregular heartbeat', 'constipation', 'diarrhea', 'nausea',
  'loss of appetite', 'weight loss', 'weight gain', 'mood swings',
  'irritability', 'vision problems', 'hearing problems', 'balance problems',
  'coordination issues', 'cold hands and feet', 'excessive sweating',
  'night sweats', 'hot flashes', 'menstrual irregularities',
  'low libido', 'erectile dysfunction', 'infertility', 'growth problems',
  'developmental delays', 'learning difficulties', 'behavioral problems'
];
