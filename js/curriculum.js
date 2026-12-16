/* =========================================================================
   Curriculum data
   -------------------------------------------------------------------------
   Every board, level and subject the app knows about lives in this file.
   Source: "Academic Syllabus Compendium" (team syllabus PDF), with paper and
   unit names checked against the boards' own websites where marked.

   To add or fix a subject, edit the data below. No other file needs to change.

   Shape of a stage (one level of one subject):
     papers : list of paper or unit names (or null if not confirmed)
     topics : flat list of topic names
       OR
     groups : [ [groupName, [topics]], ... ]  topics grouped by paper or area
   ========================================================================= */

window.StudyApp = window.StudyApp || {};

(function (K) {
  'use strict';

  /* ---------- Exam boards ---------- */
  const BOARDS = [
    { id: 'cie', name: 'Cambridge International', short: 'CIE', blurb: 'O Level, AS Level and A Level', color: '#5590CC', levels: ['o', 'as', 'a2'] },
    { id: 'oxaqa', name: 'Oxford AQA', short: 'OxA', blurb: 'International GCSE, AS Level and A Level', color: '#9D8AD5', levels: ['o', 'as', 'a2'] },
    { id: 'edexcel', name: 'Pearson Edexcel', short: 'PE', blurb: 'International GCSE, IAS and IAL', color: '#C87D52', levels: ['o', 'as', 'a2'] },
    // Hidden for now. Set hidden to false to bring SSC and HSC back.
    { id: 'nctb', name: 'Bangla Medium (NCTB)', short: 'NCTB', blurb: 'SSC and HSC, Science and Business Studies groups', color: '#4D8B50', levels: ['ssc', 'hsc'], hidden: true }
  ];

  /* ---------- Levels, named the way each board names them ---------- */
  const LEVELS = {
    cie: {
      o: { name: 'O Level', sub: 'Two year course, usually Classes 9 and 10.' },
      as: { name: 'AS Level', sub: 'First year of A Level. You sit the AS papers.' },
      a2: { name: 'A2 Level', sub: 'Second year of A Level. You sit the A2 papers to complete the full A Level.' }
    },
    oxaqa: {
      o: { name: 'International GCSE (O Level)', sub: 'Two year course, usually Classes 9 and 10.' },
      as: { name: 'International AS Level', sub: 'First year of A Level. You sit the AS units.' },
      a2: { name: 'International A2 Level', sub: 'Second year of A Level. You sit the A2 units to complete the full A Level.' }
    },
    edexcel: {
      o: { name: 'International GCSE (O Level)', sub: 'Two year course, usually Classes 9 and 10.' },
      as: { name: 'IAS (AS Level)', sub: 'First year of the International A Level. You sit the IAS units.' },
      a2: { name: 'IA2 (A2 Level)', sub: 'Second year. You sit the IA2 units to complete the full IAL.' }
    },
    nctb: {
      ssc: { name: 'SSC', sub: 'Secondary School Certificate, Classes 9 and 10.' },
      hsc: { name: 'HSC', sub: 'Higher Secondary Certificate, Classes 11 and 12.' }
    }
  };

  /* ---------- NCTB groups ---------- */
  const GROUPS = [
    { id: 'science', name: 'Science' },
    { id: 'business', name: 'Business Studies' }
  ];

  /* =======================================================================
     CAMBRIDGE INTERNATIONAL (CIE)
     ======================================================================= */
  const CIE = {
    o: [
      { key: 'bangla', name: 'Bangla', code: '3204', topics: ['Reading Comprehension', 'Directed Writing', 'Composition (Narrative, Descriptive, Argumentative)', 'Summary Writing', 'Translation (English to Bangla and Bangla to English)', 'Grammar and Vocabulary Usage'] },
      { key: 'english', name: 'English Language', code: '1123', topics: ['Reading for Ideas and Meaning', 'Summary Writing', 'Language Analysis', 'Directed Writing (Letters, Reports, Speeches, Articles)', 'Narrative and Descriptive Composition'] },
      { key: 'math', name: 'Mathematics D', code: '4024', topics: ['Number and Operations', 'Algebra and Graphs', 'Coordinate Geometry', 'Geometry', 'Mensuration', 'Trigonometry', 'Vectors and Transformations', 'Probability', 'Statistics'] },
      { key: 'addmath', name: 'Additional Mathematics', code: '4037', topics: ['Functions', 'Quadratic Functions', 'Equations, Inequalities and Graphs', 'Indices and Surds', 'Factors of Polynomials', 'Simultaneous Equations', 'Logarithmic and Exponential Functions', 'Straight Line Graphs', 'Circular Measure', 'Trigonometry', 'Permutations and Combinations', 'Series', 'Vectors in Two Dimensions', 'Differentiation and Integration'] },
      { key: 'chemistry', name: 'Chemistry', code: '5070', topics: ['States of Matter', 'Atoms, Elements and Compounds', 'Stoichiometry', 'Electrochemistry', 'Chemical Energetics', 'Chemical Reactions', 'Acids, Bases and Salts', 'The Periodic Table', 'Metals', 'Chemistry of the Environment', 'Organic Chemistry', 'Experimental Techniques and Chemical Analysis'] },
      { key: 'physics', name: 'Physics', code: '5054', topics: ['Motion, Forces and Energy', 'Thermal Physics', 'Waves', 'Electricity and Magnetism', 'Nuclear Physics', 'Space Physics'] },
      { key: 'economics', name: 'Economics', code: '2281', topics: ['The Basic Economic Problem', 'The Allocation of Resources', 'Microeconomic Decision Makers', 'Government and the Macroeconomy', 'Economic Development', 'International Trade and Globalisation'] },
      { key: 'business', name: 'Business Studies', code: '7115', topics: ['Understanding Business Activity', 'People in Business', 'Marketing', 'Operations Management', 'Financial Information and Decisions', 'External Influences on Business Activity'] },
      { key: 'cs', name: 'Computer Science', code: '2210', topics: ['Data Representation', 'Data Transmission', 'Hardware', 'Software', 'The Internet and its Uses', 'Automated and Emerging Technologies', 'Algorithm Design and Problem-Solving', 'Programming', 'Databases', 'Boolean Logic'] },
      { key: 'accounting', name: 'Accounting', code: '7707', topics: ['The Fundamentals of Accounting', 'Sources and Recording of Data', 'Verification of Accounting Records', 'Accounting Procedures', 'Preparation of Financial Statements', 'Analysis and Interpretation', 'Accounting Principles and Policies'] }
    ],
    al: [
      {
        key: 'math', name: 'Mathematics (Pure and Statistics)', code: '9709',
        as: {
          papers: ['Paper 1: Pure Mathematics 1', 'Paper 5: Probability and Statistics 1'],
          groups: [
            ['Pure Mathematics 1', ['Quadratics', 'Functions', 'Coordinate Geometry', 'Circular Measure', 'Trigonometry', 'Series', 'Differentiation', 'Integration']],
            ['Probability and Statistics 1', ['Representation of Data', 'Permutations and Combinations', 'Probability', 'Discrete Random Variables', 'The Normal Distribution']]
          ]
        },
        a2: {
          papers: ['Paper 3: Pure Mathematics 3', 'Paper 6: Probability and Statistics 2'],
          groups: [
            ['Pure Mathematics 3', ['Algebra', 'Logarithmic and Exponential Functions', 'Trigonometry', 'Differentiation', 'Integration', 'Numerical Solution of Equations', 'Vectors', 'Differential Equations', 'Complex Numbers']],
            ['Probability and Statistics 2', ['The Poisson Distribution', 'Linear Combinations of Random Variables', 'Continuous Random Variables', 'Sampling and Estimation', 'Hypothesis Tests']]
          ]
        }
      },
      {
        key: 'chemistry', name: 'Chemistry', code: '9701',
        as: {
          papers: ['Paper 1: Multiple Choice', 'Paper 2: AS Level Structured Questions', 'Paper 3: Advanced Practical Skills'],
          topics: ['Atomic Structure', 'Atoms, Molecules and Stoichiometry', 'Chemical Bonding', 'States of Matter', 'Chemical Energetics', 'Electrochemistry', 'Equilibria', 'Reaction Kinetics', 'The Periodic Table', 'Nitrogen and Sulfur', 'Introduction to Organic Chemistry', 'Hydrocarbons', 'Halogen Compounds', 'Hydroxy Compounds', 'Carbonyl Compounds', 'Carboxylic Acids and Derivatives', 'Nitrogen Compounds', 'Polymerisation', 'Organic Synthesis', 'Analytical Techniques']
        },
        a2: {
          papers: ['Paper 4: A Level Structured Questions', 'Paper 5: Planning, Analysis and Evaluation'],
          topics: ['Chemical Energetics (Lattice Energy and Entropy)', 'Electrochemistry (Standard Electrode Potentials)', 'Equilibria (Acids, Bases and Partition Coefficients)', 'Reaction Kinetics (Rate Equations)', 'Chemistry of Transition Elements', 'Benzene and its Compounds', 'Carboxylic Acids and Acyl Chlorides', 'Organic Nitrogen Compounds', 'Polymerisation', 'Organic Synthesis', 'Analytical Techniques (NMR and Chromatography)']
        }
      },
      {
        key: 'physics', name: 'Physics', code: '9702',
        as: {
          papers: ['Paper 1: Multiple Choice', 'Paper 2: AS Level Structured Questions', 'Paper 3: Advanced Practical Skills'],
          topics: ['Physical Quantities and Units', 'Kinematics', 'Dynamics', 'Forces, Density and Pressure', 'Work, Energy and Power', 'Deformation of Solids', 'Waves', 'Superposition', 'Electricity', 'D.C. Circuits', 'Particle Physics']
        },
        a2: {
          papers: ['Paper 4: A Level Structured Questions', 'Paper 5: Planning, Analysis and Evaluation'],
          topics: ['Motion in a Circle', 'Gravitational Fields', 'Temperature', 'Ideal Gases', 'Thermodynamics', 'Oscillations', 'Electric Fields', 'Capacitance', 'Magnetic Fields', 'Alternating Currents', 'Quantum Physics', 'Nuclear Physics', 'Medical Physics', 'Astronomy and Cosmology']
        }
      },
      {
        key: 'cs', name: 'Computer Science', code: '9618',
        as: {
          papers: ['Paper 1: Theory Fundamentals', 'Paper 2: Fundamental Problem-solving and Programming Skills'],
          topics: ['Information Representation', 'Communication', 'Hardware', 'Processor Fundamentals', 'System Software', 'Security, Privacy and Data Integrity', 'Ethics and Ownership', 'Databases', 'Algorithm Design and Problem-Solving', 'Data Types and Structures', 'Programming', 'Software Development']
        },
        a2: {
          papers: ['Paper 3: Advanced Theory', 'Paper 4: Practical'],
          topics: ['Data Representation (User-defined and Floating-point)', 'Communication and Internet Technologies', 'Hardware and Virtual Machines', 'System Software', 'Security', 'Artificial Intelligence (AI)', 'Computational Thinking and Problem-Solving', 'Further Programming (OOP, Recursion, Exception Handling)']
        }
      },
      {
        key: 'psychology', name: 'Psychology', code: '9990',
        as: {
          papers: ['Paper 1: Approaches, Issues and Debates', 'Paper 2: Research Methods'],
          topics: ['Research Methods', 'Biological Approach', 'Cognitive Approach', 'Learning Approach', 'Social Approach']
        },
        a2: {
          papers: ['Paper 3: Specialist Options: Theory', 'Paper 4: Specialist Options: Application'],
          topics: ['Clinical Psychology', 'Consumer Psychology', 'Health Psychology', 'Organisational Psychology']
        }
      },
      {
        key: 'business', name: 'Business', code: '9609',
        as: {
          papers: ['Paper 1: Business Concepts 1', 'Paper 2: Business Concepts 2'],
          topics: ['Business and its Environment', 'Human Resource Management', 'Marketing', 'Operations Management', 'Finance and Accounting']
        },
        a2: {
          papers: ['Paper 3: Business Decision-making', 'Paper 4: Business Strategy'],
          topics: ['Business Strategy', 'Organisational Structure', 'Business Communication', 'Strategic Marketing', 'Operations Planning', 'Financial Statements Analysis and Investment Appraisal']
        }
      },
      {
        key: 'economics', name: 'Economics', code: '9708',
        as: {
          papers: ['Paper 1: Multiple Choice', 'Paper 2: Data Response and Essays'],
          topics: ['Basic Economic Ideas and Resource Allocation', 'The Price System and the Microeconomy', 'Government Microeconomic Intervention', 'The Macroeconomy', 'Government Macroeconomic Intervention', 'International Economic Issues']
        },
        a2: {
          papers: ['Paper 3: Multiple Choice', 'Paper 4: Data Response and Essays'],
          topics: ['Utility, Indifference Curves and Budget Lines', 'Efficiency and Market Failure', 'Cost, Revenue and Profit', 'Market Structures', 'Labour Market Forces', 'Economic Growth and Sustainability', 'National Income Statistics', 'Money and Banking', 'Globalisation and Exchange Rates']
        }
      },
      {
        key: 'accounting', name: 'Accounting', code: '9706',
        as: {
          papers: ['Paper 1: Multiple Choice', 'Paper 2: Fundamental Accounting'],
          groups: [
            ['Financial Accounting', ['Types of Business Entity', 'The Accounting System', 'Accounting for Non-Current Assets', 'Reconciliation and Verification', 'Preparation of Financial Statements', 'Analysis and Communication of Accounting Information']],
            ['Cost and Management Accounting', ['Costs and Cost Behaviour', 'Traditional Costing Methods']]
          ]
        },
        a2: {
          papers: ['Paper 3: Financial Accounting', 'Paper 4: Cost and Management Accounting'],
          groups: [
            ['Financial Accounting', ['Financial Statements for Partnerships, Clubs, Manufacturing and Limited Companies', 'Regulatory and Ethical Considerations', 'Business Acquisition and Merger', 'Computerised Accounting Systems', 'Analysis and Communication']],
            ['Cost and Management Accounting', ['Activity Based Costing', 'Standard Costing', 'Budgeting and Budgetary Control', 'Investment Appraisal']]
          ]
        }
      }
    ]
  };

  /* =======================================================================
     OXFORD AQA
     Unit names checked on oxfordaqa.com for Maths, Physics, Computer
     Science and Economics Unit 1. Other units are listed by number only
     until the team confirms their titles.
     ======================================================================= */
  const OXAQA = {
    o: [
      { key: 'bangla', name: 'Bangla', unavailable: 'Not offered by Oxford AQA at International GCSE. Students usually sit Bangla with Cambridge or Edexcel.' },
      { key: 'english', name: 'English Language', code: '9270', topics: ['Literary Non-Fiction and Composition', 'Source-based Reading', 'Writing for Audience and Purpose (Descriptive, Narrative, Discursive)', 'Spoken Language', 'Reading and Writing Coursework Option'] },
      { key: 'math', name: 'Mathematics', code: '9260', note: 'Oxford AQA’s version of Mathematics D.', topics: ['Number', 'Algebra', 'Geometry and Measures', 'Statistics and Probability', 'Extension tier: Functions, Calculus basics, Vectors and Trigonometry'] },
      { key: 'addmath', name: 'Additional Mathematics', unavailable: 'Not offered by Oxford AQA at International GCSE. Students usually sit it with Cambridge, or Further Pure Mathematics with Edexcel.' },
      { key: 'chemistry', name: 'Chemistry', code: '9202', topics: ['Atomic Structure and the Periodic Table', 'Structure, Bonding and the Properties of Matter', 'Chemical Changes', 'Chemical Analysis', 'Acids, Bases and Salts', 'Quantitative Chemistry', 'Trends within the Periodic Table', 'The Rate and Extent of Chemical Change', 'Energy Changes', 'Organic Chemistry'] },
      { key: 'physics', name: 'Physics', code: '9203', topics: ['Forces and their Effects', 'Energy', 'Waves', 'Particle Model of Matter', 'Electricity and Magnetism', 'Generating and Distributing Electricity and Household Use', 'Nuclear Physics', 'Space Physics'] },
      {
        key: 'economics', name: 'Economics', code: '9214',
        groups: [
          ['How Markets Work', ['Economic Foundations', 'Resource Allocation', 'How Prices are Determined', 'Production, Costs, Revenue and Profit', 'Competitive and Concentrated Markets', 'Market Failure']],
          ['How the Economy Works', ['Introduction to the National Economy', 'Government Objectives', 'How the Government Manages the Economy', 'International Trade and the Global Economy', 'The Role of Money and Financial Markets']]
        ]
      },
      { key: 'business', name: 'Business', code: '9225', topics: ['Business in the Real World', 'Influences on Business', 'Business Operations', 'Human Resources', 'Marketing', 'Finance'] },
      { key: 'cs', name: 'Computer Science', code: '9210', topics: ['Algorithms', 'Programming', 'Data Representation', 'Computer Systems', 'Computer Networks', 'Cyber Security', 'Relational Databases and SQL', 'Ethical, Legal and Environmental Impacts of Digital Technology'] },
      { key: 'accounting', name: 'Accounting', code: '9215', topics: ['The Purpose of Accounting', 'Double Entry Bookkeeping', 'Verification of Accounting Records', 'Accounting Concepts', 'Financial Statements of Sole Traders', 'Limited Company Accounts', 'Analysis and Evaluation of Financial Information'] }
    ],
    al: [
      {
        key: 'math', name: 'Mathematics (Pure and Statistics)', code: '9660',
        as: {
          papers: ['Unit P1: Pure Mathematics', 'Unit PSM1: Pure Mathematics, Statistics and Mechanics'],
          groups: [
            ['Unit P1', ['Algebra', 'Coordinate Geometry', 'Differentiation', 'Integration']],
            ['Unit PSM1', ['Trigonometry', 'Exponentials and Logarithms', 'Statistical Sampling', 'Data Presentation', 'Probability', 'Discrete Random Variables', 'Kinematics']]
          ]
        },
        a2: {
          papers: ['Unit P2: Pure Mathematics', 'Unit S2: Statistics'],
          groups: [
            ['Unit P2', ['Proof', 'Functions', 'Sequences and Series', 'Trigonometry', 'Calculus', 'Numerical Methods', 'Vectors']],
            ['Unit S2', ['Continuous Random Variables', 'Normal Distribution', 'Estimation', 'Hypothesis Testing', 'Correlation and Regression']]
          ]
        }
      },
      {
        key: 'chemistry', name: 'Chemistry', code: '9620',
        as: {
          papers: ['Unit 1', 'Unit 2'],
          groups: [
            ['Physical Chemistry', ['Atomic Structure', 'Amount of Substance', 'Bonding', 'Energetics', 'Kinetics', 'Chemical Equilibria', 'Oxidation and Reduction']],
            ['Inorganic Chemistry', ['Periodicity', 'Group 2', 'Group 7']],
            ['Organic Chemistry', ['Alkanes', 'Halogenoalkanes', 'Alkenes', 'Alcohols', 'Organic Analysis']]
          ]
        },
        a2: {
          papers: ['Unit 3', 'Unit 4', 'Unit 5'],
          groups: [
            ['Physical Chemistry', ['Thermodynamics', 'Rate Equations', 'Equilibrium Constant Kp', 'Electrode Potentials', 'Acids and Bases']],
            ['Inorganic Chemistry', ['Properties of Period 3 Elements', 'Transition Metals', 'Reactions of Ions in Aqueous Solution']],
            ['Organic Chemistry', ['Optical Isomerism', 'Aldehydes and Ketones', 'Carboxylic Acids and Derivatives', 'Aromatic Chemistry', 'Amines', 'Polymers', 'Amino Acids, Proteins and DNA', 'Organic Synthesis', 'NMR Spectroscopy', 'Chromatography']]
          ]
        }
      },
      {
        key: 'physics', name: 'Physics', code: '9630',
        as: {
          papers: ['Unit 1: Mechanics, materials and atoms', 'Unit 2: Electricity, waves and particles'],
          topics: ['Measurements and their Errors', 'Mechanics and Materials', 'Particles, Radiation and Radioactivity', 'Electricity', 'Oscillations and Waves']
        },
        a2: {
          papers: ['Unit 3: Fields and their consequences', 'Unit 4: Energy and energy resources', 'Unit 5: Physics in practice and multiple choice'],
          topics: ['Circular and Periodic Motion', 'Gravitational Fields and Satellites', 'Electric Fields and Capacitance', 'Exponential Change', 'Magnetic Fields', 'Thermal Physics', 'Nuclear Energy', 'Energy Sources']
        }
      },
      {
        key: 'cs', name: 'Computer Science', code: '9645',
        as: {
          papers: ['Unit 1: Programming', 'Unit 2: Concepts and principles of computer science'],
          topics: ['Fundamentals of Programming', 'Fundamentals of Data Structures', 'Systematic Approach to Problem Solving', 'Theory of Computation', 'Fundamentals of Data Representation', 'Fundamentals of Computer Systems', 'Computer Organisation and Architecture', 'Consequences of Uses of Computing', 'Communication and Networking']
        },
        a2: {
          papers: ['Unit 3: Advanced programming', 'Unit 4: Advanced concepts and principles of computer science'],
          topics: ['Further Data Structures (Trees, Graphs, Hash Tables)', 'Further Algorithms (Search, Sort, Traversal, Big-O Notation)', 'Fundamentals of Databases and Big Data', 'Functional Programming', 'Systematic Approach to Problem Solving']
        }
      },
      {
        key: 'psychology', name: 'Psychology', code: '9685',
        as: {
          papers: ['Unit 1', 'Unit 2'],
          topics: ['Memory', 'Social Influence', 'Psychopathology', 'Biopsychology', 'Cognitive Development', 'Research Methods']
        },
        a2: {
          papers: ['Unit 3', 'Unit 4'],
          topics: ['Issues and Debates in Psychology', 'Relationships', 'Eating Behaviour', 'Forensics', 'Applied Research Methods and Inferential Statistics']
        }
      },
      {
        key: 'business', name: 'Business', code: '9625',
        as: {
          papers: ['Unit 1', 'Unit 2'],
          topics: ['Business and Leadership', 'Marketing', 'Operations', 'Finance', 'Human Resources']
        },
        a2: {
          papers: ['Unit 3', 'Unit 4'],
          topics: ['Developing Business Strategy', 'Managing Strategic Change', 'Global Business Strategy', 'International Marketing and Operations']
        }
      },
      {
        key: 'economics', name: 'Economics', code: '9640',
        as: {
          papers: ['Unit 1: The operation of markets, market failure and the role of government', 'Unit 2: The national economy in a global context'],
          topics: ['The Operation of Markets', 'Market Failure and Government Intervention', 'The National Economy in a Global Context']
        },
        a2: {
          papers: ['Unit 3', 'Unit 4'],
          groups: [
            ['Business Behaviour and the Distribution of Income', ['Firm Objectives', 'Market Structures', 'Labour Markets', 'Poverty and Inequality']],
            ['Economic Development and the Global Economy', ['Globalisation', 'Trade', 'Balance of Payments', 'Exchange Rates', 'Development Economics']]
          ]
        }
      },
      {
        key: 'accounting', name: 'Accounting', code: '9615',
        as: {
          papers: null,
          topics: ['Role of the Accountant', 'Types of Business Organisation', 'Double Entry', 'Accounting Concepts', 'Financial Statements of Sole Traders', 'Budgeting', 'Marginal Costing']
        },
        a2: {
          papers: null,
          topics: ['Incomplete Records', 'Partnership Accounts', 'Limited Company Accounts', 'Analysis and Evaluation of Financial Statements', 'Standard Costing and Variance Analysis', 'Absorption and Activity Based Costing', 'Capital Investment Appraisal']
        }
      }
    ]
  };

  /* =======================================================================
     PEARSON EDEXCEL
     ======================================================================= */
  const EDEXCEL = {
    o: [
      { key: 'bangla', name: 'Bangla', code: '4BA0', topics: ['Reading Comprehension and Inference', 'Translation (English to Bangla and Bangla to English)', 'Grammar and Vocabulary Accuracy', 'Continuous Writing (Narrative, Descriptive, Argumentative and Discursive Essays)'] },
      { key: 'english', name: 'English Language A', code: '4EA1', topics: ['Non-Fiction Texts (Anthology and Unseen Reading)', 'Transactional Writing (Letters, Articles, Speeches, Guides)', 'Poetry and Prose Texts', 'Imaginative Writing'] },
      { key: 'math', name: 'Mathematics A', code: '4MA1', note: 'Edexcel’s version of Mathematics D.', topics: ['Numbers and the Number System', 'Equations, Formulae and Identities', 'Sequences, Functions and Graphs', 'Geometry and Trigonometry', 'Vectors and Transformation Geometry', 'Statistics and Probability'] },
      { key: 'addmath', name: 'Further Pure Mathematics', code: '4PM1', note: 'Edexcel’s version of Additional Mathematics.', topics: ['Logarithmic Functions and Indices', 'The Quadratic Function', 'Identities and Inequalities', 'Graphs', 'Series', 'The Binomial Series', 'Scalar and Vector Quantities', 'Rectangular Cartesian Coordinates', 'Calculus (Differentiation and Integration)', 'Trigonometry'] },
      {
        key: 'chemistry', name: 'Chemistry', code: '4CH1',
        groups: [
          ['Principles of Chemistry', ['States of Matter', 'Elements, Compounds and Mixtures', 'Atomic Structure', 'The Periodic Table', 'Chemical Formulae', 'Ionic, Covalent and Metallic Bonding', 'Electrolysis']],
          ['Inorganic Chemistry', ['Group 1', 'Group 7', 'Gases in the Atmosphere', 'Reactivity Series', 'Extraction of Metals', 'Acids, Alkalis and Titrations', 'Chemical Tests']],
          ['Physical Chemistry', ['Energetics', 'Rates of Reaction', 'Reversible Reactions and Equilibria']],
          ['Organic Chemistry', ['Crude Oil', 'Alkanes', 'Alkenes', 'Alcohols', 'Carboxylic Acids', 'Esters', 'Synthetic Polymers']]
        ]
      },
      { key: 'physics', name: 'Physics', code: '4PH1', topics: ['Forces and Motion', 'Electricity', 'Waves', 'Energy Resources and Energy Transfers', 'Solids, Liquids and Gases', 'Magnetism and Electromagnetism', 'Radioactivity and Particles', 'Astrophysics'] },
      {
        key: 'economics', name: 'Economics', code: '4EC1',
        groups: [
          ['Microeconomics and Business Economics', ['The Market System', 'Business Economics']],
          ['Macroeconomics and the Global Economy', ['Government and the Economy', 'The Global Economy']]
        ]
      },
      { key: 'business', name: 'Business', code: '4BS1', topics: ['Business Activity and Influences on Business', 'People in Business', 'Business Finance', 'Marketing', 'Business Operations'] },
      { key: 'cs', name: 'Computer Science', code: '4CP0', topics: ['Problem Solving (Algorithms, Decomposition and Abstraction)', 'Programming (Constructs, Data Types, Structures, Input and Output, Operators, Subprograms)', 'Data (Binary, Data Representation, Data Storage and Compression, Encryption)', 'Computers (Machines and Computational Modelling, Hardware, Logic, Software, Programming Languages)', 'Communication and the Internet (Networks, Network Security, The Internet and World Wide Web)', 'The Bigger Picture (Emerging Trends, Issues and Impact)'] },
      { key: 'accounting', name: 'Accounting', code: '4AC1', topics: ['The Accounting Environment', 'Introduction to Bookkeeping', 'Introduction to Control Processes', 'The Preparation of Financial Statements', 'Accounting for End of Period Adjustments'] }
    ],
    al: [
      {
        key: 'math', name: 'Mathematics (Pure and Statistics)', code: 'YMA01',
        as: {
          papers: ['Pure Mathematics 1 (P1)', 'Pure Mathematics 2 (P2)', 'Statistics 1 (S1)'],
          groups: [
            ['Pure Mathematics 1', ['Algebra and Functions', 'Coordinate Geometry', 'Trigonometry', 'Differentiation', 'Integration']],
            ['Pure Mathematics 2', ['Proof', 'Algebra and Functions', 'Coordinate Geometry', 'Sequences and Series', 'Exponentials and Logarithms', 'Trigonometry', 'Differentiation', 'Integration']],
            ['Statistics 1', ['Mathematical Models', 'Representation and Summary of Data', 'Probability', 'Correlation and Regression', 'Discrete Random Variables', 'The Normal Distribution']]
          ]
        },
        a2: {
          papers: ['Pure Mathematics 3 (P3)', 'Pure Mathematics 4 (P4)', 'Statistics 2 (S2)'],
          groups: [
            ['Pure Mathematics 3', ['Algebra and Functions', 'Trigonometry', 'Exponentials and Logarithms', 'Differentiation', 'Integration', 'Numerical Methods']],
            ['Pure Mathematics 4', ['Proof', 'Algebra and Functions', 'Coordinate Geometry', 'Binomial Expansion', 'Differentiation', 'Integration', 'Vectors']],
            ['Statistics 2', ['The Binomial and Poisson Distributions', 'Continuous Random Variables', 'Continuous Distributions', 'Sampling', 'Hypothesis Tests']]
          ]
        }
      },
      {
        key: 'chemistry', name: 'Chemistry', code: 'YCH11',
        as: {
          papers: ['Unit 1: Structure, Bonding and Introduction to Organic Chemistry', 'Unit 2: Energetics, Group Chemistry, Halogenoalkanes and Alcohols', 'Unit 3: Practical Skills in Chemistry I'],
          topics: ['Structure and Bonding', 'Introduction to Organic Chemistry', 'Energetics', 'Group Chemistry', 'Halogenoalkanes and Alcohols', 'Practical Skills I']
        },
        a2: {
          papers: ['Unit 4: Rates, Equilibria and Further Organic Chemistry', 'Unit 5: Transition Metals and Organic Nitrogen Chemistry', 'Unit 6: Practical Skills in Chemistry II'],
          topics: ['Rates of Reaction', 'Equilibria', 'Further Organic Chemistry', 'Transition Metals', 'Organic Nitrogen Chemistry', 'Practical Skills II']
        }
      },
      {
        key: 'physics', name: 'Physics', code: 'YPH11',
        as: {
          papers: ['Unit 1: Mechanics and Materials', 'Unit 2: Waves and Electricity', 'Unit 3: Practical Skills in Physics I'],
          topics: ['Mechanics', 'Materials', 'Waves', 'Electricity', 'Practical Skills I']
        },
        a2: {
          papers: ['Unit 4: Further Mechanics, Fields and Particles', 'Unit 5: Thermodynamics, Radiation, Oscillations and Cosmology', 'Unit 6: Practical Skills in Physics II'],
          topics: ['Further Mechanics', 'Fields', 'Particles', 'Thermodynamics', 'Radiation', 'Oscillations', 'Cosmology', 'Practical Skills II']
        }
      },
      {
        /* New Edexcel IAL Computer Science, first teaching September 2026.
           Code and unit titles taken from Pearson's specification (Issue 1,
           March 2026). The topic list below came from the team PDF and
           should be checked against that specification. */
        key: 'cs', name: 'Computer Science', code: 'YCP01',
        as: {
          papers: ['Unit 1: Principles of Computer Science', 'Unit 2: Practical Programming and Problem-solving'],
          topics: ['Problem Solving', 'Programming', 'Data', 'Computers', 'Communication and the Internet', 'The Bigger Picture']
        },
        a2: {
          papers: ['Unit 3: Advanced Principles of Computer Science', 'Unit 4: Advanced Practical Programming and Problem-solving'],
          topics: ['Advanced Data Structures and Algorithms', 'Object-Oriented and Functional Programming', 'Relational Databases', 'Operating Systems and Architecture', 'Network Protocols and Security']
        }
      },
      {
        key: 'psychology', name: 'Psychology', code: 'YPS01',
        as: {
          papers: ['Unit 1: Social and Cognitive Psychology', 'Unit 2: Biological Psychology, Learning Theories and Development'],
          topics: ['Social Psychology', 'Cognitive Psychology', 'Biological Psychology', 'Learning Theories', 'Development']
        },
        a2: {
          papers: ['Unit 3: Applications of Psychology', 'Unit 4: Clinical Psychology and Psychological Skills'],
          topics: ['Developmental Psychology', 'Criminological Psychology', 'Health Psychology', 'Clinical Psychology', 'Psychological Skills']
        }
      },
      {
        key: 'business', name: 'Business', code: 'YBS11',
        as: {
          papers: ['Unit 1: Marketing and People', 'Unit 2: Managing Business Activities'],
          topics: ['Marketing', 'People', 'Managing Business Activities']
        },
        a2: {
          papers: ['Unit 3: Business Decisions and Strategy', 'Unit 4: Global Business'],
          topics: ['Business Decisions', 'Business Strategy', 'Global Business']
        }
      },
      {
        key: 'economics', name: 'Economics', code: 'YEC11',
        as: {
          papers: ['Unit 1: Markets in Action', 'Unit 2: Macroeconomic Performance and Policy'],
          topics: ['Markets in Action', 'Macroeconomic Performance and Policy']
        },
        a2: {
          papers: ['Unit 3: Business Behaviour', 'Unit 4: Developments in the Global Economy'],
          topics: ['Business Behaviour', 'Developments in the Global Economy']
        }
      },
      {
        key: 'accounting', name: 'Accounting', code: 'YAC11',
        as: {
          papers: ['Unit 1: The Accounting System and Costing'],
          topics: ['Principles of Accounting', 'Control Procedures', 'Financial Statements of Organisations', 'Introduction to Costing']
        },
        a2: {
          papers: ['Unit 2: Corporate and Management Accounting'],
          topics: ['Limited Companies', 'Investment Ratios', 'Statement of Cash Flows', 'Budgeting', 'Standard Costing', 'Project Appraisal', 'Break-Even Analysis']
        }
      }
    ]
  };

  /* =======================================================================
     BANGLA MEDIUM (NCTB)
     group: 'compulsory' | 'science' | 'business'
     ======================================================================= */
  const NCTB = {
    ssc: [
      { key: 'bangla', name: 'Bangla', group: 'compulsory', papers: ['1st Paper', '2nd Paper'], topics: ['Prose', 'Poetry', 'Novel: Kakatarua', 'Drama: Bohipir', 'Phonology and Morphology', 'Syntax', 'Sandhi, Samas and Karok', 'Essay Writing', 'Application and Letter Writing', 'Summary and Amplification'] },
      { key: 'english', name: 'English', group: 'compulsory', papers: ['1st Paper', '2nd Paper'], topics: ['Reading Comprehension (Seen and Unseen Passages)', 'Information Transfer', 'Summary Writing', 'Grammar (Articles, Prepositions, Right Form of Verbs, Narration, Transformation of Sentences, Tag Questions, Connectors, Punctuation)', 'Paragraph', 'Dialogue', 'Email', 'Formal Letter', 'Composition Writing'] },
      { key: 'genmath', name: 'General Mathematics', group: 'compulsory', papers: null, topics: ['Real Numbers', 'Set and Function', 'Algebraic Expressions', 'Exponents and Logarithms', 'Equations in One Variable', 'Lines, Angles and Triangles', 'Practical Geometry', 'Circle', 'Trigonometric Ratio', 'Distance and Elevation', 'Algebraic Ratio and Proportion', 'Simple Simultaneous Equations', 'Finite Series', 'Ratio, Similarity and Symmetry', 'Area Related Theorems', 'Mensuration', 'Statistics'] },
      { key: 'physics', name: 'Physics', group: 'science', papers: null, topics: ['Physical Quantities and Measurement', 'Motion', 'Force', 'Work, Power and Energy', 'State of Matter and Pressure', 'Effect of Heat on Matter', 'Waves and Sound', 'Reflection of Light', 'Refraction of Light', 'Static Electricity', 'Current Electricity', 'Magnetic Effect of Current', 'Modern Physics and Electronics', 'Physics to Save Life'] },
      { key: 'chemistry', name: 'Chemistry', group: 'science', papers: null, topics: ['Concept of Chemistry', 'States of Matter', 'Structure of Matter', 'Periodic Table', 'Chemical Bond', 'Concept of Mole and Chemical Counting', 'Chemical Reactions', 'Chemistry and Energy', 'Acid-Base Balance', 'Mineral Resources: Metal and Nonmetal', 'Mineral Resources: Fossils', 'Chemistry in Our Lives'] },
      { key: 'highermath', name: 'Higher Mathematics', group: 'science', papers: null, topics: ['Set and Function', 'Algebraic Expressions', 'Geometry', 'Geometric Constructions', 'Equation', 'Inequality', 'Infinite Series', 'Trigonometry', 'Exponential and Logarithmic Function', 'Binomial Expansion', 'Coordinate Geometry', 'Planar Vector', 'Solid Geometry', 'Probability'] },
      { key: 'accounting', name: 'Accounting', group: 'business', papers: null, topics: ['Introduction to Accounting', 'Transaction', 'Double Entry System', 'Capital and Revenue Transactions', 'Accounts', 'Journal', 'Ledger', 'Cash Book', 'Trial Balance', 'Financial Statements', 'Cost Price, Production Cost and Selling Price', 'Family and Self-Employment Accounting'] },
      { key: 'finance', name: 'Finance and Banking', group: 'business', papers: null, topics: ['Finance and Business Finance', 'Sources of Finance', 'Time Value of Money', 'Risk and Uncertainty', 'Capital Budgeting', 'Cost of Capital', 'Share, Bond and Debenture', 'Banking Business and its Types', 'Commercial Bank and its Functions', 'Central Bank', 'Bank Account', 'Bank Deposit', 'Customer Relations'] },
      { key: 'entrepreneurship', name: 'Business Entrepreneurship', group: 'business', papers: null, topics: ['Introduction to Business', 'Entrepreneurship', 'Self-Employment', 'Business Based on Ownership', 'Legal Aspects of Business', 'Business Plan', 'Industries of Bangladesh', 'Management', 'Marketing', 'Ethics and Social Responsibility'] }
    ],
    hsc: [
      { key: 'bangla', name: 'Bangla', group: 'compulsory', papers: ['1st Paper', '2nd Paper'], topics: ['Selected Prose and Poetry', 'Novel: Lalsalu', 'Drama: Sirajuddoula', 'Pronunciation Rules', 'Spelling Rules', 'Grammatical Word Classes', 'Syntax', 'Translation', 'Terminology', 'Report, Dialogue and Essay Writing'] },
      { key: 'english', name: 'English', group: 'compulsory', papers: ['1st Paper', '2nd Paper'], topics: ['Reading Comprehension and Flowcharts', 'Summary Writing', 'Cloze Tests (With and Without Clues)', 'Rearranging Sentences', 'Grammar (Prepositions, Special Phrases, Completing Sentences, Right Form of Verbs, Narrative Style, Modifiers, Sentence Connectors, Synonym and Antonym)', 'Formal Letters', 'Reports', 'Paragraphs', 'Compositions'] },
      { key: 'ict', name: 'Information and Communication Technology', group: 'compulsory', papers: null, topics: ['ICT: World and Bangladesh Perspective', 'Communication Systems and Networking', 'Number Systems and Digital Devices (Logic Gates)', 'Introduction to Web Design and HTML', 'Programming Language (C Programming)', 'Database Management System (DBMS and SQL)'] },
      {
        key: 'physics', name: 'Physics', group: 'science', papers: ['1st Paper', '2nd Paper'],
        groups: [
          ['1st Paper', ['Physical World and Measurement', 'Vector', 'Dynamics', 'Newtonian Mechanics', 'Work, Energy and Power', 'Gravitation and Gravity', 'Structural Properties of Matter', 'Periodic Motion', 'Waves', 'Ideal Gas and Kinetic Theory of Gases']],
          ['2nd Paper', ['Thermodynamics', 'Static Electricity', 'Current Electricity', 'Magnetic Effect of Current and Magnetism', 'Electromagnetic Induction and Alternating Current', 'Geometrical Optics', 'Physical Optics', 'Introduction to Modern Physics', 'Atomic Model and Nuclear Physics', 'Semiconductor and Electronics', 'Astronomy']]
        ]
      },
      {
        key: 'chemistry', name: 'Chemistry', group: 'science', papers: ['1st Paper', '2nd Paper'],
        groups: [
          ['1st Paper', ['Safe Use of Laboratory', 'Qualitative Chemistry', 'Periodic Properties and Chemical Bonding', 'Chemical Changes', 'Vocational Chemistry']],
          ['2nd Paper', ['Environmental Chemistry', 'Organic Chemistry', 'Quantitative Chemistry', 'Electrochemistry', 'Economic Chemistry']]
        ]
      },
      {
        key: 'highermath', name: 'Higher Mathematics', group: 'science', papers: ['1st Paper', '2nd Paper'],
        groups: [
          ['1st Paper', ['Matrix and Determinant', 'Vector', 'Straight Line', 'Circle', 'Permutation and Combination', 'Trigonometric Ratios', 'Trigonometric Ratios of Associated Angles', 'Function and Graph of Function', 'Differentiation', 'Integration']],
          ['2nd Paper', ['Real Number and Inequality', 'Linear Programming', 'Complex Number', 'Polynomial and Polynomial Equations', 'Binomial Expansion', 'Conics', 'Inverse Trigonometric Functions and Trigonometric Equations', 'Statics', 'Motion of Particles in a Plane', 'Measure of Dispersion and Probability']]
        ]
      },
      {
        key: 'accounting', name: 'Accounting', group: 'business', papers: ['1st Paper', '2nd Paper'],
        groups: [
          ['1st Paper', ['Introduction to Accounting', 'Books of Accounts', 'Bank Reconciliation Statement', 'Trial Balance', 'Principles of Accounting', 'Accounting for Receivables', 'Worksheet', 'Accounting for Tangible and Intangible Assets', 'Financial Statements', 'Single Entry System']],
          ['2nd Paper', ['Accounts of Non-Trading Concerns', 'Partnership Business Accounts', 'Cash Flow Statement', 'Joint Stock Company Capital', 'Financial Statements of Joint Stock Companies', 'Financial Statement Analysis', 'Cost Accounting', 'Accounting for Inventory', 'Management Accounting (CVP Analysis and Budgeting)']]
        ]
      },
      { key: 'fbi', name: 'Finance, Banking and Insurance', group: 'business', papers: ['1st Paper', '2nd Paper'], topics: ['Introduction to Finance', 'Financial Market', 'Time Value of Money', 'Financial Analysis', 'Short-term and Long-term Financing', 'Capital Budgeting', 'Cost of Capital', 'Working Capital Management', 'Banking System', 'Central Bank', 'Commercial Bank', 'E-Banking', 'Basic Concepts of Insurance', 'Life and General Insurance'] },
      { key: 'management', name: 'Business Organisation and Management', group: 'business', papers: ['1st Paper', '2nd Paper'], topics: ['Basic Concepts of Business', 'Business Environment', 'Sole Proprietorship', 'Partnership', 'Joint Stock Company', 'Cooperative Society', 'State Enterprises', 'Business Support Services', 'Concepts of Management', 'Planning', 'Organizing', 'Staffing', 'Directing', 'Motivation', 'Leadership', 'Communication', 'Controlling'] }
    ]
  };

  const DATA = { cie: CIE, oxaqa: OXAQA, edexcel: EDEXCEL, nctb: NCTB };

  /* ---------- Helpers used by the rest of the app ---------- */

  // Turn a stage into a list of topic groups: [{ name, topics }]
  function topicGroups(stage) {
    if (!stage) return [];
    if (stage.groups) return stage.groups.map(([name, topics]) => ({ name, topics }));
    if (stage.topics) return [{ name: null, topics: stage.topics }];
    return [];
  }

  function board(id) {
    return BOARDS.find((b) => b.id === id) || null;
  }

  function level(boardId, levelId) {
    const set = LEVELS[boardId];
    return set && set[levelId] ? Object.assign({ id: levelId }, set[levelId]) : null;
  }

  function levelsFor(boardId) {
    const b = board(boardId);
    return b ? b.levels.map((id) => level(boardId, id)) : [];
  }

  function group(id) {
    return GROUPS.find((g) => g.id === id) || null;
  }

  // Every subject a student could pick for this board, level and group.
  // Each item: { key, name, code, note, unavailable, compulsory,
  //              papers, topicGroups, topicCount, buildsOn }
  function subjectsFor(boardId, levelId, groupId) {
    const data = DATA[boardId];
    if (!data || !levelId) return [];

    if (boardId === 'nctb') {
      return (data[levelId] || [])
        .filter((s) => s.group === 'compulsory' || s.group === groupId)
        .map((s) => finish({
          key: s.key, name: s.name, code: null,
          compulsory: s.group === 'compulsory',
          papers: s.papers, topicGroups: topicGroups(s)
        }));
    }

    if (levelId === 'o') {
      return data.o.map((s) => finish({
        key: s.key, name: s.name, code: s.code || null, note: s.note || null,
        unavailable: s.unavailable || null, papers: null, topicGroups: topicGroups(s)
      }));
    }

    // AS or A2: same subject list, different papers and topics
    return data.al.map((s) => {
      const stage = s[levelId];
      return finish({
        key: s.key, name: s.name, code: s.code, note: s.note || null,
        papers: stage.papers, topicGroups: topicGroups(stage),
        buildsOn: levelId === 'a2' ? s.as.papers : null
      });
    });
  }

  function finish(s) {
    s.topicCount = s.topicGroups.reduce((n, g) => n + g.topics.length, 0);
    return s;
  }

  K.curriculum = {
    boards: BOARDS.filter((b) => !b.hidden),
    groups: GROUPS,
    board, level, levelsFor, group, subjectsFor,
    needsGroup: (boardId) => boardId === 'nctb'
  };
})(window.StudyApp);
