export const LANGUAGES = [
  { id: 'english', label: 'English (Standard)', native: 'English', badge: 'EN' },
  { id: 'hindi', label: 'Hindi + English (Hinglish)', native: 'हिन्दी / Hinglish', badge: 'HI' },
  { id: 'marathi', label: 'Marathi + English', native: 'मराठी / Mix', badge: 'MR' },
  { id: 'tamil', label: 'Tamil + English', native: 'தமிழ் / Mix', badge: 'TA' },
];

export const CHAPTERS = [
  // ==========================================
  // CLASS 10 — SCIENCE
  // ==========================================
  {
    id: 'c10-sci-1',
    number: 1,
    classLevel: 'Class 10',
    subject: 'Science',
    title: 'Chemical Reactions and Equations',
    description:
      'Types of chemical reactions, balancing chemical equations, oxidation-reduction (redox), corrosion, and rancidity.',
    progress: 65,
    status: 'In Progress',
    weightage: 'High Weightage (6 Marks)',
    lastStudied: '2 hours ago',
    topics: [
      {
        id: 't-balancing',
        title: 'Balancing Chemical Equations',
        simpleExplanation:
          'A chemical equation must have the same number of atoms of each element on both the reactant (left) and product (right) sides, because mass can neither be created nor destroyed.',
        multilingual: {
          english:
            'Balancing means making the count of every atom equal on both sides of the arrow. We only change the numbers in front of formulas (coefficients), never the small subscript numbers.',
          hindi:
            'Balancing ka matlab hai arrow ke dono taraf har element ke atoms barabar hona chahiye — jaise tarazu (balance) ke dono palde barabar hote hain. Yaad rakho: sirf formula ke aage number (coefficient) badalte hain, neeche ka chhota subscript kabhi nahi badalte!',
          marathi:
            'Balancing mhanje arrow chya donhi bajula pratyek element che atoms sarkhe asane — agdi taraju sarkhe. Formula chya pudhe number (coefficient) badlaycha, khalcha subscript kadhi ch badlaycha nahi!',
          tamil:
            'Balancing endral arrow-vin irandu pakkamum ovvoru element-in atoms samamaaga irukka vendum. Formula-vin munnaal ulla number-ai (coefficient) mattum maatruvom; keezhe ulla subscript-ai maatra koodaathu!',
        },
        examAnswer:
          'According to the Law of Conservation of Mass, total mass of reactants must equal total mass of products in a chemical reaction. Therefore, the number of atoms of each element remains the same before and after a chemical reaction. Balancing is performed using the hit-and-trial method by adjusting stoichiometric coefficients without altering chemical formulas.',
        definitions: [
          {
            term: 'Balanced Chemical Equation',
            definition:
              'An equation in which the number of atoms of each element is equal on both the reactant and product sides.',
          },
          {
            term: 'Skeletal Equation',
            definition:
              'An unbalanced chemical equation that merely represents the chemical formulas of reactants and products.',
          },
        ],
        examples: [
          {
            title: 'Burning of Magnesium Ribbon',
            detail: '2Mg(s) + O₂(g) → 2MgO(s). Two Mg atoms and two O atoms on both sides.',
          },
          {
            title: 'Iron + Steam Reaction',
            detail: '3Fe(s) + 4H₂O(g) → Fe₃O₄(s) + 4H₂(g). Balanced step-by-step starting with Fe₃O₄.',
          },
        ],
      },
      {
        id: 't-types',
        title: 'Types of Chemical Reactions',
        simpleExplanation:
          'Chemical reactions are grouped into Combination, Decomposition, Displacement, and Double Displacement based on how reactants rearrange to form new products.',
        multilingual: {
          english:
            'Four main types: Combination (two join into one), Decomposition (one breaks into many), Displacement (stronger element kicks out weaker one), and Double Displacement (two compounds swap partners).',
          hindi:
            '4 main types hain: Combination (do milkar ek banate hain, jaise dosti), Decomposition (ek toot kar do-teen banta hai), Displacement (zyada reactive metal kam reactive ko hata deta hai), aur Double Displacement (dono apne ions exchange kar lete hain).',
          marathi:
            '4 mukhya prakar aahet: Combination (don ekatra yeun ek banatat), Decomposition (ek tutun anek banatat), Displacement (jast reactive metal kami reactive la baher kadhto), ani Double Displacement (don compounds aapasat ions badaltat).',
          tamil:
            '4 mukkiya vagaigal: Combination (irandu serndhu ondraagum), Decomposition (ondru udaindhu palavaagum), Displacement (valimaiyana metal valimai kuraivana metal-ai veliyetrum), Double Displacement (irandu compounds ions-ai maatrikollum).',
        },
        examAnswer:
          'Chemical reactions are classified into: (1) Combination Reaction: A + B → AB; (2) Decomposition Reaction: AB → A + B (thermal, electrolytic, or photolytic); (3) Displacement Reaction: A + BC → AC + B (more reactive element displaces less reactive element); (4) Double Displacement Reaction: AB + CD → AD + CB (exchange of ions, often forming an insoluble precipitate).',
        definitions: [
          {
            term: 'Exothermic Reaction',
            definition: 'A reaction in which heat is released along with the formation of products (e.g., respiration, CaO + H₂O).',
          },
          {
            term: 'Precipitation Reaction',
            definition: 'A double displacement reaction that produces an insoluble solid called a precipitate (e.g., BaSO₄).',
          },
        ],
        examples: [
          {
            title: 'Whitewashing Walls (Combination + Exothermic)',
            detail: 'CaO(s) + H₂O(l) → Ca(OH)₂(aq) + Heat. Quick lime reacts vigorously with water to form slaked lime.',
          },
          {
            title: 'Iron Nail in Copper Sulphate (Displacement)',
            detail: 'Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s). Blue solution turns pale green and brown copper deposits on the nail.',
          },
        ],
      },
      {
        id: 't-redox',
        title: 'Oxidation, Reduction & Corrosion',
        simpleExplanation:
          'Oxidation is gaining oxygen or losing hydrogen; Reduction is losing oxygen or gaining hydrogen. When both happen together, it is called a Redox reaction.',
        multilingual: {
          english:
            'Oxidation = +Oxygen or -Hydrogen. Reduction = -Oxygen or +Hydrogen. In daily life, slow oxidation of iron causes rusting (corrosion), and oxidation of oil in chips causes rancidity.',
          hindi:
            'Simple trick: Oxidation matlab Oxygen ka judna (ya Hydrogen ka nikalna). Reduction matlab Oxygen ka nikalna (ya Hydrogen ka judna). Jab dono saath hon toh Redox! Ghar mein lohe par zang lagna (Corrosion) aur khuli chips ka taste kharab hona (Rancidity) iske real-life examples hain.',
          marathi:
            'Sopi trick: Oxidation mhanje Oxygen milvane (kinva Hydrogen ghalvane). Reduction mhanje Oxygen ghalvane (kinva Hydrogen milvane). Donhi ekatra jhale ki Redox! Lokhandala ganj chadhne (Corrosion) ani ughadya chips kharab hone (Rancidity) he yaache udaharan aahet.',
          tamil:
            'Eliyana trick: Oxidation endral Oxygen serudhal (alladhu Hydrogen neengudhal). Reduction endral Oxygen neengudhal (alladhu Hydrogen serudhal). Irandum serndhu nadandhal Redox! Irumbil thuru pidippadhu (Corrosion) matrum chips vaadai adippadhu (Rancidity) idharku udhaaranam.',
        },
        examAnswer:
          'A chemical reaction in which one reactant gets oxidised (gains oxygen or loses hydrogen) while the other gets reduced (loses oxygen or gains hydrogen) is called an oxidation-reduction or redox reaction. Corrosion is the gradual deterioration of metals by moisture and air (e.g., rusting of iron: Fe₂O₃·xH₂O). Rancidity is the aerial oxidation of fats and oils in food, prevented by flushing chips packets with nitrogen gas.',
        definitions: [
          {
            term: 'Oxidising Agent',
            definition: 'The substance that gives oxygen or removes hydrogen and itself gets reduced.',
          },
          {
            term: 'Rancidity',
            definition: 'Change in smell and taste of oily/fatty food items due to oxidation when exposed to air.',
          },
        ],
        examples: [
          {
            title: 'Copper Oxide + Hydrogen',
            detail: 'CuO + H₂ → Cu + H₂O. Here CuO is reduced to Cu (oxidising agent) and H₂ is oxidised to H₂O (reducing agent).',
          },
          {
            title: 'Nitrogen in Lays/Kurkure Packets',
            detail: 'Manufacturers flush snack bags with unreactive Nitrogen (N₂) gas to prevent oxidation and keep chips crispy.',
          },
        ],
      },
    ],
    summary: {
      overview:
        'Chapter 1 introduces how chemical changes are written as balanced equations and categorizes reactions into Combination, Decomposition, Displacement, Double Displacement, and Redox reactions.',
      keyTakeaways: [
        'Always balance equations by changing coefficients, never chemical formulas.',
        'Respiration and decomposition of vegetable matter are exothermic reactions.',
        'AgCl and AgBr decompose in sunlight (photolytic decomposition) — used in black & white photography.',
        'Corrosion of iron is rusting; rancidity of food is prevented using antioxidants or nitrogen flushing.',
      ],
      commonMistakes: [
        'Changing subscripts (e.g., writing H₂O₂ instead of 2H₂O) while balancing.',
        'Confusing oxidising agent with the substance that gets oxidised (the oxidising agent itself gets reduced!).',
      ],
    },
    mindMap: {
      centerTitle: 'Chemical Reactions & Equations',
      subtitle: 'Class 10 Science • Chapter 1',
      branches: [
        {
          id: 'b1',
          title: 'Types of Reactions',
          color: '#2563EB',
          subtopics: [
            { id: 's1', label: 'Combination (A + B → AB)', note: 'CaO + H₂O → Ca(OH)₂ + Heat' },
            { id: 's2', label: 'Decomposition (Thermal / Electro / Photo)', note: '2FeSO₄ → Fe₂O₃ + SO₂ + SO₃' },
            { id: 's3', label: 'Displacement', note: 'Fe + CuSO₄ → FeSO₄ + Cu' },
            { id: 's4', label: 'Double Displacement', note: 'Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl' },
          ],
        },
        {
          id: 'b2',
          title: 'Balancing Equations',
          color: '#06B6D4',
          subtopics: [
            { id: 's5', label: 'Law of Conservation of Mass', note: 'Mass of reactants = Mass of products' },
            { id: 's6', label: 'Hit & Trial Method', note: 'Adjust coefficients only, never subscripts' },
            { id: 's7', label: 'State Symbols (s, l, g, aq)', note: 'Include physical states for full marks' },
          ],
        },
        {
          id: 'b3',
          title: 'Oxidation & Reduction',
          color: '#16A34A',
          subtopics: [
            { id: 's8', label: 'Oxidation (+O₂ / -H₂)', note: '2Cu + O₂ → 2CuO (black)' },
            { id: 's9', label: 'Reduction (-O₂ / +H₂)', note: 'CuO + H₂ → Cu + H₂O' },
            { id: 's10', label: 'OIL RIG & Agents', note: 'Oxidising agent itself gets reduced' },
          ],
        },
        {
          id: 'b4',
          title: 'Everyday Effects',
          color: '#F59E0B',
          subtopics: [
            { id: 's11', label: 'Corrosion (Rusting)', note: 'Reddish-brown Fe₂O₃·xH₂O on iron' },
            { id: 's12', label: 'Prevention of Corrosion', note: 'Painting, oiling, galvanisation' },
            { id: 's13', label: 'Rancidity', note: 'Flushing chips packets with N₂ gas' },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'q1',
        question: 'In the reaction CuO + H₂ → Cu + H₂O, which substance acts as the oxidising agent?',
        options: ['H₂', 'CuO', 'Cu', 'H₂O'],
        correctIndex: 1,
        explanation: 'CuO supplies oxygen to H₂ and itself gets reduced to Cu, so CuO is the oxidising agent.',
        marks: 1,
      },
      {
        id: 'q2',
        question: 'Which gas is flushed into potato chips packets to prevent rancidity?',
        options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'],
        correctIndex: 2,
        explanation: 'Nitrogen (N₂) is an unreactive gas that prevents aerial oxidation of fats and oils.',
        marks: 1,
      },
      {
        id: 'q3',
        question: 'What is the colour of the precipitate formed when BaCl₂ reacts with Na₂SO₄?',
        options: ['Yellow', 'White', 'Blue', 'Reddish-brown'],
        correctIndex: 1,
        explanation: 'Barium sulphate (BaSO₄) is formed as an insoluble white precipitate.',
        marks: 1,
      },
      {
        id: 'q4',
        question: 'Silver chloride turns grey in sunlight due to which type of reaction?',
        options: ['Thermal decomposition', 'Electrolytic decomposition', 'Photolytic decomposition', 'Displacement'],
        correctIndex: 2,
        explanation: 'Sunlight breaks down AgCl into grey silver metal and chlorine gas (2AgCl → 2Ag + Cl₂).',
        marks: 1,
      },
      {
        id: 'q5',
        question: 'Which of the following is an exothermic process?',
        options: ['Melting of ice', 'Respiration in cells', 'Photosynthesis', 'Electrolysis of water'],
        correctIndex: 1,
        explanation: 'During respiration, glucose combines with oxygen in cells and releases energy (exothermic).',
        marks: 1,
      },
    ],
    flashcards: [
      { id: 'f1', front: 'What is the chemical formula of Quick Lime and Slaked Lime?', back: 'Quick Lime: CaO (Calcium Oxide)\nSlaked Lime: Ca(OH)₂ (Calcium Hydroxide)', tag: 'Formulas' },
      { id: 'f2', front: 'Why is respiration considered an exothermic reaction?', back: 'Because glucose breaks down with oxygen in our cells to release heat/energy needed by the body.', tag: 'Exam Favorite' },
      { id: 'f3', front: 'What happens when an iron nail is dipped in CuSO₄ solution?', back: 'Fe + CuSO₄ → FeSO₄ + Cu. Blue solution fades to light green and brown copper coats the nail.', tag: 'Activity 1.9' },
      { id: 'f4', front: 'State the difference between Oxidation and Reduction.', back: 'Oxidation: Gain of O₂ or loss of H₂.\nReduction: Loss of O₂ or gain of H₂.', tag: 'Core Concept' },
    ],
    examPrep: {
      importantQuestions: [
        {
          q: 'Why should a magnesium ribbon be cleaned before burning in air? (2 Marks)',
          marks: 2,
          answer:
            'Magnesium ribbon reacts with atmospheric oxygen and forms a protective layer of basic magnesium oxide (MgO) on its surface. Cleaning it with sandpaper removes this layer so magnesium burns easily and reacts directly with oxygen.',
        },
        {
          q: 'Write one equation each for decomposition reactions where energy is supplied in the form of heat, light, and electricity. (3 Marks)',
          marks: 3,
          answer:
            '• Heat (Thermal): CaCO₃(s) —Δ→ CaO(s) + CO₂(g)\n• Light (Photolytic): 2AgBr(s) —Sunlight→ 2Ag(s) + Br₂(g)\n• Electricity (Electrolytic): 2H₂O(l) —Electricity→ 2H₂(g) + O₂(g)',
        },
      ],
      keyDefinitions: [
        { term: 'Redox Reaction', def: 'A reaction in which oxidation and reduction occur simultaneously.' },
        { term: 'Corrosion', def: 'Slow eating away of metals due to attack of moisture, air, or acids.' },
        { term: 'Precipitate', def: 'An insoluble solid substance formed during a reaction in aqueous solution.' },
      ],
      formulas: [
        { name: 'Burning of Magnesium', formula: '2Mg + O₂ → 2MgO', usage: 'White dazzling flame + white ash' },
        { name: 'Thermal Decomposition of Ferrous Sulphate', formula: '2FeSO₄ → Fe₂O₃ + SO₂ + SO₃', usage: 'Green crystals turn reddish-brown; smell of burning sulphur' },
        { name: 'Double Displacement (Barium Sulphate)', formula: 'Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl', usage: 'White precipitate of BaSO₄' },
      ],
      mnemonics: [
        { title: 'OIL RIG (Redox)', trick: 'Oxidation Is Loss (of H₂/e⁻), Reduction Is Gain', meaning: 'Helps immediately identify which species is oxidised and reduced.' },
        { title: 'Kedar Nath Ka Mali Aloo Zara Feeke Pakata Hai', trick: 'K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Ag > Au', meaning: 'Reactivity series of metals in Hindi to predict Displacement reactions!' },
      ],
      writingTips: [
        'Always write balanced chemical equations with physical state symbols (s), (l), (g), (aq).',
        'Mention colour changes (e.g., blue CuSO₄ → pale green FeSO₄) in observation-based questions.',
        'Underline key terms like "Law of Conservation of Mass" or "Double Displacement".',
      ],
    },
  },
  {
    id: 'c10-sci-2',
    number: 2,
    classLevel: 'Class 10',
    subject: 'Science',
    title: 'Acids, Bases and Salts',
    description:
      'Indicators, reactions of acids and bases, pH scale in daily life, chlor-alkali process, and important salts.',
    progress: 40,
    status: 'In Progress',
    weightage: 'High Weightage (5 Marks)',
    lastStudied: '1 day ago',
    topics: [
      {
        id: 't-ph',
        title: 'pH Scale & Importance in Everyday Life',
        simpleExplanation:
          'The pH scale measures how acidic or basic a solution is from 0 to 14. 7 is neutral, below 7 is acidic, and above 7 is basic.',
        multilingual: {
          english:
            'pH 0–6.9 is acidic (more H⁺ ions), pH 7 is neutral (pure water), and pH 7.1–14 is basic (more OH⁻ ions). Our stomach uses HCl, and tooth decay starts if mouth pH drops below 5.5.',
          hindi:
            'pH scale 0 se 14 tak hota hai: 7 matlab neutral (shuddh paani). 7 se kam = Acidic (nimbu, sirka), 7 se zyada = Basic (sabun, baking soda). Agar muh ka pH 5.5 se kam ho jaye toh daant kharab (tooth decay) hone lagte hain, isliye toothpaste basic hota hai!',
          marathi:
            'pH scale 0 te 14 aste: 7 mhanje neutral. 7 peksha kami = Acidic, 7 peksha jast = Basic. Tondacha pH 5.5 peksha kami jhalas dat kidtat, mhanun toothpaste basic aste!',
          tamil:
            'pH scale 0 mudhal 14 varai: 7 endral neutral. 7-ai vida kuraivaanaal Acidic, adhigamaanaal Basic. Vaayin pH 5.5-ai vida kuraindhaal pal sotthai aagum!',
        },
        examAnswer:
          'The pH scale measures hydrogen ion concentration in a solution on a scale from 0 (very acidic) to 14 (very alkaline), with 7 representing neutrality. Biological systems work within a narrow pH range (human blood/body: 7.0–7.8). Tooth enamel corrodes when mouth pH falls below 5.5; basic toothpaste neutralizes excess acid.',
        definitions: [
          { term: 'pH', definition: 'Negative logarithm of hydronium/hydrogen ion concentration (p stands for potenz = power).' },
          { term: 'Antacid', def: 'Mild base such as Milk of Magnesia [Mg(OH)₂] used to neutralize excess stomach acid.' },
        ].map((d) => ({ term: d.term, definition: d.definition || d.def })),
        examples: [
          { title: 'Bee Sting vs Antacid', detail: 'Bee sting injects methanoic acid; applying mild base like baking soda gives relief.' },
          { title: 'Acid Rain', detail: 'When rainwater pH drops below 5.6, it is called acid rain and harms aquatic life.' },
        ],
      },
      {
        id: 't-salts',
        title: 'Important CBSE Salts (Baking Soda, Washing Soda, POP)',
        simpleExplanation:
          'Common salt (NaCl) is the raw material for making Sodium Hydroxide, Bleaching Powder, Baking Soda, Washing Soda, and Plaster of Paris.',
        multilingual: {
          english:
            'Remember the 4 key salts: Bleaching Powder (CaOCl₂), Baking Soda (NaHCO₃), Washing Soda (Na₂CO₃·10H₂O), and Plaster of Paris (CaSO₄·½H₂O).',
          hindi:
            'Char important salts yaad rakho: Pakode crispy banane wala Baking Soda (NaHCO₃), kapde dhone wala Washing Soda (Na₂CO₃·10H₂O), paani saaf karne wala Bleaching Powder (CaOCl₂), aur tooti haddi jodne wala Plaster of Paris (CaSO₄·½H₂O)!',
          marathi:
            'Char mahatvache salts: Baking Soda (NaHCO₃), Washing Soda (Na₂CO₃·10H₂O), Bleaching Powder (CaOCl₂), ani hada jodnyasathi Plaster of Paris (CaSO₄·½H₂O).',
          tamil:
            'Naangu mukkiya uppu-gal: Baking Soda (NaHCO₃), Washing Soda (Na₂CO₃·10H₂O), Bleaching Powder (CaOCl₂), matrum Plaster of Paris (CaSO₄·½H₂O).',
        },
        examAnswer:
          'Plaster of Paris (CaSO₄·½H₂O) is prepared by heating gypsum (CaSO₄·2H₂O) at 373 K. On mixing with water, it sets into a hard solid mass of gypsum again, making it ideal for plastering fractured bones and making statues.',
        definitions: [
          { term: 'Water of Crystallisation', definition: 'Fixed number of water molecules present in one formula unit of a salt (e.g., CuSO₄·5H₂O).' },
        ],
        examples: [
          { title: 'Heating Baking Soda', detail: '2NaHCO₃ —Heat→ Na₂CO₃ + H₂O + CO₂. CO₂ gas makes cakes and dhokla soft and spongy!' },
        ],
      },
    ],
    summary: {
      overview: 'Covers properties of acids & bases, universal indicator & pH scale, neutralization, chlor-alkali process, and preparation/uses of 5 essential salts.',
      keyTakeaways: [
        'Acid + Metal → Salt + H₂ gas (burns with a pop sound).',
        'Acid + Base → Salt + Water (Neutralization).',
        'Dry HCl gas does not change dry litmus paper because H⁺ ions form only in aqueous solution.',
      ],
      commonMistakes: ['Writing Plaster of Paris formula with 2H₂O instead of ½H₂O (2H₂O is Gypsum!).'],
    },
    mindMap: {
      centerTitle: 'Acids, Bases & Salts',
      subtitle: 'Class 10 Science • Chapter 2',
      branches: [
        {
          id: 'ab1',
          title: 'Indicators & pH',
          color: '#2563EB',
          subtopics: [
            { id: 'abs1', label: 'Litmus (Blue → Red = Acid)', note: 'Natural indicator from Lichen' },
            { id: 'abs2', label: 'Phenolphthalein (Pink in Base)', note: 'Colourless in acid' },
            { id: 'abs3', label: 'pH < 5.5 Tooth Decay', note: 'Neutralised by basic toothpaste' },
          ],
        },
        {
          id: 'ab2',
          title: 'Key Chemical Salts',
          color: '#16A34A',
          subtopics: [
            { id: 'abs4', label: 'Bleaching Powder (CaOCl₂)', note: 'Disinfecting drinking water' },
            { id: 'abs5', label: 'Baking Soda (NaHCO₃)', note: 'Antacid & fire extinguisher' },
            { id: 'abs6', label: 'POP (CaSO₄·½H₂O)', note: 'Heated Gypsum at 373 K' },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'aq1',
        question: 'Which gas is evolved when dilute HCl reacts with Zinc granules?',
        options: ['Oxygen', 'Hydrogen', 'Nitrogen', 'Chlorine'],
        correctIndex: 1,
        explanation: 'Zn + 2HCl → ZnCl₂ + H₂↑. Hydrogen gas burns with a pop sound.',
        marks: 1,
      },
      {
        id: 'aq2',
        question: 'At what temperature is Gypsum heated to form Plaster of Paris?',
        options: ['273 K', '373 K', '473 K', '573 K'],
        correctIndex: 1,
        explanation: 'Gypsum (CaSO₄·2H₂O) loses 1.5 molecules of water at 373 K (100°C) to form POP.',
        marks: 1,
      },
    ],
    flashcards: [
      { id: 'af1', front: 'What is the Chlor-Alkali process?', back: 'Electrolysis of brine (aq. NaCl) producing NaOH (alkali), Cl₂ gas, and H₂ gas.', tag: 'Process' },
      { id: 'af2', front: 'Why should curd not be kept in brass/copper vessels?', back: 'Curd contains lactic acid which reacts with metals to form toxic salts.', tag: 'Reasoning' },
    ],
    examPrep: {
      importantQuestions: [
        { q: 'Why does distilled water not conduct electricity, whereas rainwater does? (2 Marks)', marks: 2, answer: 'Distilled water lacks free ions. Rainwater dissolves atmospheric CO₂/SO₂ forming weak acids that ionise to conduct electricity.' },
      ],
      keyDefinitions: [
        { term: 'Alkali', def: 'A base that dissolves in water (e.g., NaOH, KOH).' },
      ],
      formulas: [
        { name: 'Plaster of Paris Setting', formula: 'CaSO₄·½H₂O + 1½H₂O → CaSO₄·2H₂O', usage: 'Sets into hard Gypsum' },
      ],
      mnemonics: [
        { title: 'BRA (Litmus)', trick: 'Blue to Red = Acid', meaning: 'Acids turn Blue litmus Red; Bases turn Red litmus Blue.' },
      ],
      writingTips: ['Always mention "in aqueous solution" when explaining H⁺ or OH⁻ ion formation.'],
    },
  },

  // ==========================================
  // CLASS 10 — MATHEMATICS
  // ==========================================
  {
    id: 'c10-math-1',
    number: 4,
    classLevel: 'Class 10',
    subject: 'Mathematics',
    title: 'Quadratic Equations',
    description:
      'Standard form ax² + bx + c = 0, factorisation method, quadratic formula, and nature of roots using discriminant.',
    progress: 80,
    status: 'Completed',
    weightage: 'High Weightage (6 Marks)',
    lastStudied: 'Yesterday',
    topics: [
      {
        id: 't-discriminant',
        title: 'Quadratic Formula & Nature of Roots',
        simpleExplanation:
          'Every quadratic equation ax² + bx + c = 0 can be solved using the quadratic formula, and the Discriminant (D = b² - 4ac) tells us whether the roots are real, equal, or imaginary.',
        multilingual: {
          english:
            'Calculate D = b² - 4ac first. If D > 0, you get two distinct real roots. If D = 0, two equal real roots. If D < 0, no real roots exist.',
          hindi:
            'Sabse pehle Discriminant D = b² - 4ac nikalo. Agar D > 0 toh 2 alag real roots milenge; D = 0 toh dono roots barabar (equal) honge; aur D < 0 (negative) aaye toh koi real root nahi hoga!',
          marathi:
            'Aadhi Discriminant D = b² - 4ac kadha. D > 0 asel tar 2 vegli real roots; D = 0 asel tar donhi roots sarkhi; ani D < 0 asel tar real roots nastat!',
          tamil:
            'Mudhalil Discriminant D = b² - 4ac kandupidiyungal. D > 0 endral 2 verupatta real roots; D = 0 endral samamaana real roots; D < 0 endral real roots illai!',
        },
        examAnswer:
          'For a quadratic equation ax² + bx + c = 0 (a ≠ 0), the roots are given by x = [-b ± √(b² - 4ac)] / 2a. The expression D = b² - 4ac is called the Discriminant. (i) If D > 0: two distinct real roots; (ii) If D = 0: two equal real roots (x = -b/2a); (iii) If D < 0: no real roots.',
        definitions: [
          { term: 'Standard Form', definition: 'ax² + bx + c = 0, where a, b, c are real numbers and a ≠ 0.' },
          { term: 'Discriminant (D)', definition: 'D = b² - 4ac, which determines the nature of roots.' },
        ],
        examples: [
          { title: 'Find nature of roots of 2x² - 4x + 3 = 0', detail: 'D = (-4)² - 4(2)(3) = 16 - 24 = -8 < 0. Hence, no real roots.' },
          { title: 'Equal roots condition', detail: 'If kx(x - 2) + 6 = 0 has equal roots, kx² - 2kx + 6 = 0 ⇒ D = 4k² - 24k = 0 ⇒ k = 6 (since k ≠ 0).' },
        ],
      },
    ],
    summary: {
      overview: 'Quadratic equations model area, speed-time, and age problems. You can solve them by splitting the middle term or using Sridharacharya’s Quadratic Formula.',
      keyTakeaways: [
        'Degree of a quadratic equation is always 2 (a ≠ 0).',
        'Discriminant D = b² - 4ac decides the nature of roots.',
        'In word problems (age, speed, dimensions), always reject negative values if invalid.',
      ],
      commonMistakes: ['Forgetting to reject k = 0 when a = k in equal-roots problems (a cannot be 0!).'],
    },
    mindMap: {
      centerTitle: 'Quadratic Equations',
      subtitle: 'Class 10 Maths • Chapter 4',
      branches: [
        {
          id: 'qm1',
          title: 'Standard Form',
          color: '#2563EB',
          subtopics: [
            { id: 'qms1', label: 'ax² + bx + c = 0 (a ≠ 0)', note: 'Highest power of variable is 2' },
            { id: 'qms2', label: 'At most 2 roots', note: 'Values of x that satisfy the equation' },
          ],
        },
        {
          id: 'qm2',
          title: 'Solution Methods',
          color: '#06B6D4',
          subtopics: [
            { id: 'qms3', label: 'Factorisation (Splitting Middle Term)', note: 'Product = a×c, Sum = b' },
            { id: 'qms4', label: 'Quadratic Formula', note: 'x = (-b ± √D) / 2a' },
          ],
        },
        {
          id: 'qm3',
          title: 'Nature of Roots (D)',
          color: '#16A34A',
          subtopics: [
            { id: 'qms5', label: 'D > 0 → Two distinct real roots', note: 'b² - 4ac > 0' },
            { id: 'qms6', label: 'D = 0 → Two equal real roots', note: 'x = -b / 2a' },
            { id: 'qms7', label: 'D < 0 → No real roots', note: 'Imaginary roots' },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'mq1',
        question: 'If the quadratic equation x² + 4x + k = 0 has real and equal roots, then k equals:',
        options: ['2', '4', '8', '16'],
        correctIndex: 1,
        explanation: 'For equal roots, D = b² - 4ac = 0 ⇒ 16 - 4(1)(k) = 0 ⇒ k = 4.',
        marks: 1,
      },
      {
        id: 'mq2',
        question: 'What are the roots of x² - 5x + 6 = 0?',
        options: ['2 and 3', '-2 and -3', '1 and 6', '-1 and 6'],
        correctIndex: 0,
        explanation: '(x - 2)(x - 3) = 0 ⇒ x = 2 or x = 3.',
        marks: 1,
      },
    ],
    flashcards: [
      { id: 'mf1', front: 'State Sridharacharya (Quadratic) Formula.', back: 'x = [-b ± √(b² - 4ac)] / 2a', tag: 'Formula' },
      { id: 'mf2', front: 'Condition for real and distinct roots?', back: 'Discriminant D = b² - 4ac > 0', tag: 'Concept' },
    ],
    examPrep: {
      importantQuestions: [
        { q: 'Find two consecutive positive integers, sum of whose squares is 365. (3 Marks)', marks: 3, answer: 'Let integers be x and x+1. x² + (x+1)² = 365 ⇒ 2x² + 2x - 364 = 0 ⇒ x² + x - 182 = 0 ⇒ (x+14)(x-13) = 0. Since positive, x = 13. Integers are 13 and 14.' },
      ],
      keyDefinitions: [{ term: 'Roots of Equation', def: 'Values of x for which ax² + bx + c = 0.' }],
      formulas: [
        { name: 'Quadratic Formula', formula: 'x = [-b ± √(b² - 4ac)] / 2a', usage: 'Works for all quadratic equations' },
        { name: 'Discriminant', formula: 'D = b² - 4ac', usage: 'Tests nature of roots' },
      ],
      mnemonics: [{ title: 'D-E-N Rule', trick: 'D > 0 Distinct, D = 0 Equal, D < 0 No real roots', meaning: 'Quick check before solving!' }],
      writingTips: ['Always state "Comparing with ax² + bx + c = 0, a = ..., b = ..., c = ..." to earn step marks.'],
    },
  },
  {
    id: 'c10-math-2',
    number: 8,
    classLevel: 'Class 10',
    subject: 'Mathematics',
    title: 'Introduction to Trigonometry',
    description:
      'Trigonometric ratios of acute angles, standard angles (0°, 30°, 45°, 60°, 90°), and fundamental trigonometric identities.',
    progress: 55,
    status: 'In Progress',
    weightage: 'High Weightage (8 Marks)',
    lastStudied: '3 days ago',
    topics: [
      {
        id: 't-trig-ratios',
        title: 'Trigonometric Ratios & Identities',
        simpleExplanation:
          'Trigonometry connects the angles of a right-angled triangle to the ratios of its sides (Perpendicular, Base, Hypotenuse).',
        multilingual: {
          english:
            'In a right triangle, sin θ = P/H, cos θ = B/H, and tan θ = P/B. The three golden identities are sin²θ + cos²θ = 1, 1 + tan²θ = sec²θ, and 1 + cot²θ = cosec²θ.',
          hindi:
            'Indian trick yaad rakho: "Pandit Badri Prasad / Har Har Bole" (P/H = sin, B/H = cos, P/B = tan). Aur sabse badi identity hai sin²θ + cos²θ = 1!',
          marathi:
            'Sopi trick: "Pandit Badri Prasad / Har Har Bole" — sin = P/H, cos = B/H, tan = P/B. Mukhya identity: sin²θ + cos²θ = 1.',
          tamil:
            'Eliyana trick: sin θ = Opposite/Hypotenuse, cos θ = Adjacent/Hypotenuse, tan θ = Opposite/Adjacent. Mukkiya identity: sin²θ + cos²θ = 1.',
        },
        examAnswer:
          'In a right-angled triangle ABC right-angled at B, for acute angle A: sin A = Perpendicular/Hypotenuse, cos A = Base/Hypotenuse, tan A = Perpendicular/Base. Fundamental identities: (1) sin²A + cos²A = 1, (2) 1 + tan²A = sec²A, (3) 1 + cot²A = cosec²A.',
        definitions: [
          { term: 'Reciprocal Ratios', definition: 'cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ.' },
        ],
        examples: [
          { title: 'Standard Value Check', detail: 'sin 30° + cos 60° = 1/2 + 1/2 = 1.' },
        ],
      },
    ],
    summary: {
      overview: 'Builds the foundation for heights & distances using 6 trigonometric ratios and 3 core Pythagorean identities.',
      keyTakeaways: ['sin θ and cos θ are always ≤ 1 for acute angles.', 'Convert everything to sin θ and cos θ when stuck on proof questions.'],
      commonMistakes: ['Writing sin(A + B) = sin A + sin B (this is FALSE!).'],
    },
    mindMap: {
      centerTitle: 'Trigonometry',
      subtitle: 'Class 10 Maths • Chapter 8',
      branches: [
        {
          id: 'tr1',
          title: '6 Trig Ratios',
          color: '#2563EB',
          subtopics: [
            { id: 'trs1', label: 'sin θ = P/H, cosec θ = H/P', note: 'Reciprocal pair' },
            { id: 'trs2', label: 'cos θ = B/H, sec θ = H/B', note: 'Reciprocal pair' },
            { id: 'trs3', label: 'tan θ = P/B = sin θ / cos θ', note: 'cot θ = B/P' },
          ],
        },
        {
          id: 'tr2',
          title: '3 Identities',
          color: '#16A34A',
          subtopics: [
            { id: 'trs4', label: 'sin²θ + cos²θ = 1', note: 'Most used in CBSE proofs' },
            { id: 'trs5', label: 'sec²θ - tan²θ = 1', note: '1 + tan²θ = sec²θ' },
            { id: 'trs6', label: 'cosec²θ - cot²θ = 1', note: '1 + cot²θ = cosec²θ' },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'tq1',
        question: 'What is the value of 9 sec²A - 9 tan²A?',
        options: ['1', '9', '8', '0'],
        correctIndex: 1,
        explanation: '9(sec²A - tan²A) = 9(1) = 9.',
        marks: 1,
      },
    ],
    flashcards: [
      { id: 'tf1', front: 'Value of tan 45° and sin 60°?', back: 'tan 45° = 1\nsin 60° = √3 / 2', tag: 'Table' },
    ],
    examPrep: {
      importantQuestions: [
        { q: 'Prove that (sin A + cosec A)² + (cos A + sec A)² = 7 + tan²A + cot²A. (4 Marks)', marks: 4, answer: 'Expand both squares using (a+b)², use sin A·cosec A = 1, cos A·sec A = 1, sin²A + cos²A = 1, and convert cosec²A = 1 + cot²A and sec²A = 1 + tan²A.' },
      ],
      keyDefinitions: [{ term: 'Trigonometry', def: 'Study of relationships between sides and angles of a triangle.' }],
      formulas: [{ name: 'Pythagorean Identity', formula: 'sin²θ + cos²θ = 1', usage: 'Core identity for proofs' }],
      mnemonics: [{ title: 'Pandit Badri Prasad', trick: 'P B P / H H B (Sona Chandi Tole)', meaning: 'P/H = Sin, B/H = Cos, P/B = Tan' }],
      writingTips: ['Draw a neat right-angled triangle and label P, B, H with respect to the given angle θ.'],
    },
  },

  // ==========================================
  // CLASS 9 — SCIENCE
  // ==========================================
  {
    id: 'c9-sci-1',
    number: 8,
    classLevel: 'Class 9',
    subject: 'Science',
    title: 'Motion',
    description:
      'Distance vs displacement, speed & velocity, uniform/non-uniform acceleration, graphical representation, and 3 equations of motion.',
    progress: 70,
    status: 'In Progress',
    weightage: 'Core Physics (7 Marks)',
    lastStudied: 'Yesterday',
    topics: [
      {
        id: 't-motion-eq',
        title: 'Equations of Motion & Graphs',
        simpleExplanation:
          'Three simple equations connect initial velocity (u), final velocity (v), acceleration (a), time (t), and distance (s) for uniformly accelerated motion.',
        multilingual: {
          english:
            'The 3 equations are: v = u + at, s = ut + ½at², and v² - u² = 2as. On a velocity-time graph, slope gives acceleration and area under the curve gives displacement.',
          hindi:
            'Motion ke 3 golden formulas yaad rakho: (1) v = u + at, (2) s = ut + ½at², (3) v² - u² = 2as. Velocity-time graph ka slope acceleration batata hai aur neeche ka area distance batata hai!',
          marathi:
            'Motion chi 3 sutre: v = u + at, s = ut + ½at², ani v² - u² = 2as. Velocity-time graph cha slope acceleration deto ani area distance deto.',
          tamil:
            'Motion-in 3 samapaadugal: v = u + at, s = ut + ½at², matrum v² - u² = 2as. Velocity-time graph-in slope acceleration-aiyum area distance-aiyum tharum.',
        },
        examAnswer:
          'For an object moving with uniform acceleration a, starting with initial velocity u and attaining final velocity v in time t covering displacement s: (1) v = u + at, (2) s = ut + ½at², (3) 2as = v² - u². Slope of v-t graph equals acceleration.',
        definitions: [
          { term: 'Acceleration', definition: 'Rate of change of velocity with respect to time: a = (v - u) / t. SI unit: m/s².' },
          { term: 'Displacement', definition: 'Shortest straight-line distance from initial to final position (vector quantity).' },
        ],
        examples: [
          { title: 'Train Starting from Rest', detail: 'If a train starts from rest (u = 0) and reaches 20 m/s in 10 s, a = (20 - 0)/10 = 2 m/s².' },
        ],
      },
    ],
    summary: {
      overview: 'Explains kinematics in one dimension using scalar/vector quantities, distance-time & velocity-time graphs, and uniform circular motion.',
      keyTakeaways: ['Displacement can be zero even when distance is non-zero (round trip).', 'Area under v-t graph = Distance travelled.'],
      commonMistakes: ['Forgetting to convert km/h to m/s by multiplying by 5/18.'],
    },
    mindMap: {
      centerTitle: 'Motion (Class 9)',
      subtitle: 'Class 9 Science • Chapter 8',
      branches: [
        {
          id: 'm1',
          title: 'Basic Quantities',
          color: '#2563EB',
          subtopics: [
            { id: 'ms1', label: 'Distance (Scalar) vs Displacement (Vector)', note: 'SI unit: metre (m)' },
            { id: 'ms2', label: 'Speed vs Velocity', note: 'SI unit: m/s' },
          ],
        },
        {
          id: 'm2',
          title: '3 Equations of Motion',
          color: '#16A34A',
          subtopics: [
            { id: 'ms3', label: 'v = u + at', note: 'Velocity-Time relation' },
            { id: 'ms4', label: 's = ut + ½at²', note: 'Position-Time relation' },
            { id: 'ms5', label: 'v² - u² = 2as', note: 'Position-Velocity relation' },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'c9mq1',
        question: 'What does the area under a velocity-time graph represent?',
        options: ['Acceleration', 'Displacement', 'Force', 'Momentum'],
        correctIndex: 1,
        explanation: 'Area under v-t graph = velocity × time = displacement.',
        marks: 1,
      },
    ],
    flashcards: [
      { id: 'c9mf1', front: 'How do you convert km/h to m/s?', back: 'Multiply by 5/18 (e.g., 36 km/h × 5/18 = 10 m/s).', tag: 'Unit Trick' },
    ],
    examPrep: {
      importantQuestions: [
        { q: 'Distinguish between speed and velocity. (2 Marks)', marks: 2, answer: 'Speed is distance per unit time (scalar, always positive). Velocity is displacement per unit time (vector, can be positive, negative, or zero).' },
      ],
      keyDefinitions: [{ term: 'Uniform Circular Motion', def: 'Motion of an object in a circular path with constant speed (accelerated motion because direction changes).' }],
      formulas: [{ name: 'Average Speed', formula: 'Total Distance / Total Time', usage: 'Non-uniform motion problems' }],
      mnemonics: [{ title: 'km/h to m/s', trick: 'Chhote unit mein jaana hai toh Chhota fraction (5/18)', meaning: 'Multiply by 5/18 for m/s, 18/5 for km/h.' }],
      writingTips: ['Always list Given data (u, v, a, t, s) with SI units before picking the equation.'],
    },
  },

  // ==========================================
  // CLASS 9 — MATHEMATICS
  // ==========================================
  {
    id: 'c9-math-1',
    number: 2,
    classLevel: 'Class 9',
    subject: 'Mathematics',
    title: 'Polynomials',
    description:
      'Degree of polynomials, zeros of a polynomial, Remainder Theorem, Factor Theorem, and algebraic identities.',
    progress: 100,
    status: 'Completed',
    weightage: 'High Weightage (8 Marks)',
    lastStudied: '4 days ago',
    topics: [
      {
        id: 't-poly-identities',
        title: 'Zeros, Factor Theorem & Algebraic Identities',
        simpleExplanation:
          'A zero of a polynomial p(x) is the value of x that makes p(x) = 0. Factor theorem says (x - a) is a factor of p(x) if and only if p(a) = 0.',
        multilingual: {
          english:
            'If substituting x = a makes p(a) = 0, then (x - a) is a factor of p(x). Key Class 9 identities include (x+y+z)², (x+y)³, and x³+y³+z³-3xyz.',
          hindi:
            'Agar x = a rakhne par polynomial p(a) = 0 aa jaye, toh samajh jao (x - a) uska pakka factor hai! Aur (a+b)³, (a+b+c)² wali identities bilkul tips par honi chahiye.',
          marathi:
            'Jar x = a thevlyavar p(a) = 0 aale, tar (x - a) ha p(x) cha factor aahe. Identities nit lakshat theva!',
          tamil:
            'x = a podumpodhu p(a) = 0 vandhaal, (x - a) oru factor aagum. Algebraic identities-ai nandraaga padikkavum.',
        },
        examAnswer:
          'Factor Theorem: If p(x) is a polynomial of degree n ≥ 1 and a is any real number, then (i) (x - a) is a factor of p(x) if p(a) = 0, and (ii) p(a) = 0 if (x - a) is a factor of p(x).',
        definitions: [
          { term: 'Degree of Polynomial', definition: 'Highest power of the variable in a non-zero polynomial.' },
        ],
        examples: [
          { title: 'Check if (x - 1) is a factor of x³ - 1', detail: 'p(1) = 1³ - 1 = 0 ⇒ Yes, (x - 1) is a factor.' },
        ],
      },
    ],
    summary: {
      overview: 'Covers types of polynomials (linear, quadratic, cubic), finding zeros, Factor Theorem, and 8 standard algebraic identities.',
      keyTakeaways: ['Degree of a non-zero constant polynomial is 0.', 'If a + b + c = 0, then a³ + b³ + c³ = 3abc.'],
      commonMistakes: ['Treating √x + 2 as a polynomial (exponents of variables must be whole numbers!).'],
    },
    mindMap: {
      centerTitle: 'Polynomials (Class 9)',
      subtitle: 'Class 9 Maths • Chapter 2',
      branches: [
        {
          id: 'p1',
          title: 'Classification',
          color: '#2563EB',
          subtopics: [
            { id: 'ps1', label: 'Linear (Degree 1)', note: 'ax + b' },
            { id: 'ps2', label: 'Quadratic (Degree 2)', note: 'ax² + bx + c' },
            { id: 'ps3', label: 'Cubic (Degree 3)', note: 'ax³ + bx² + cx + d' },
          ],
        },
        {
          id: 'p2',
          title: 'Theorems & Identities',
          color: '#16A34A',
          subtopics: [
            { id: 'ps4', label: 'Factor Theorem: p(a) = 0', note: '(x - a) is a factor' },
            { id: 'ps5', label: 'x³ + y³ + z³ - 3xyz', note: '= (x+y+z)(x²+y²+z²-xy-yz-zx)' },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'pq1',
        question: 'If x + y + z = 0, then x³ + y³ + z³ equals:',
        options: ['0', '3xyz', 'xyz', 'x² + y² + z²'],
        correctIndex: 1,
        explanation: 'Using the identity x³ + y³ + z³ - 3xyz = (x+y+z)(...), when x+y+z = 0, RHS is 0 so x³+y³+z³ = 3xyz.',
        marks: 1,
      },
    ],
    flashcards: [
      { id: 'pf1', front: 'What is the degree of the zero polynomial?', back: 'Not defined.', tag: 'MCQ Trap' },
    ],
    examPrep: {
      importantQuestions: [
        { q: 'Without actually calculating the cubes, find the value of (-12)³ + (7)³ + (5)³. (2 Marks)', marks: 2, answer: 'Since -12 + 7 + 5 = 0, using a³+b³+c³ = 3abc, answer = 3(-12)(7)(5) = -1260.' },
      ],
      keyDefinitions: [{ term: 'Zero of a Polynomial', def: 'A number c such that p(c) = 0.' }],
      formulas: [{ name: 'Cube Sum Identity', formula: '(a + b)³ = a³ + b³ + 3ab(a + b)', usage: 'Quick numerical expansions' }],
      mnemonics: [{ title: 'Whole Number Power Check', trick: 'No Negative, No Fraction power on x', meaning: 'Only whole number exponents qualify as polynomials.' }],
      writingTips: ['State the exact algebraic identity in brackets on the right side of every step.'],
    },
  },
];
