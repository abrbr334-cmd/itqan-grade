import type { Practice } from './guide';

// Keep existing practice, bookmarks and card identifiers on their original lessons.
export const practice: Practice = {
  'math-u2-l1': {
    flashcards: [
      {"id":"fc-m4-1","subjectId":"math-1","unitId":"math-u2","lessonId":"math-u2-l1","question":"ما العلاقة بين الزاويتين المتحالفتين عند توازي المستقيمين؟","answer":"متكاملتان (مجموع قياسيهما يساوي 180°).","tag":"زوايا القاطع"},
    ],
    questions: [
      {
        id: 'q-m2-l1-1', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l1',
        question: "إذا كان المستقيمان متوازيين وكان قياس إحدى الزاويتين المتحالفتين 110°، فإن قياس الزاوية الأخرى يساوي:",
        type: 'mcq', options: ["110°","70°","90°","180°"], correctAnswer: 1, difficulty: 'easy',
        explanation: "الزاويتان المتحالفتان متكاملتان (مجموعهما 180°)، إذن 180 - 110 = 70°.",
      },
      {
        id: 'q-extra-math-1-math-u2-i0ou-1', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l1',
        question: "إذا قطع قاطع مستقيمين متوازيين، فإن أي زاويتين متبادلتين داخلياً تكونان:",
        type: 'mcq', options: ["متطابقتين","متكاملتين","متتامتين","متجاورتين"], correctAnswer: 0, difficulty: 'easy',
        explanation: "الزوايا المتبادلة داخلياً (على شكل حرف Z) بين مستقيمين متوازيين وقاطع تكون متطابقة القياس.",
      },
      {
        id: 'q-extra-math-1-math-u2-i0ou-2', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l1',
        question: "إذا كانت إحدى الزاويتين المتحالفتين قياسها 70°، فإن قياس الزاوية الأخرى المتحالفة معها يساوي:",
        type: 'mcq', options: ["110°","70°","90°","180°"], correctAnswer: 0, difficulty: 'medium',
        explanation: "الزاويتان المتحالفتان متكاملتان (مجموعهما 180°)، لذا 180° - 70° = 110°.",
      },
      {
        id: 'q-extra-math-1-math-u2-i0ou-3', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l1',
        question: "المستقيمان المتوازيان يكون لهما دائماً:",
        type: 'mcq', options: ["الميل نفسه","ميلان متعاكسان حاصل ضربهما -1","نقطة تقاطع واحدة","مجموع ميليهما صفر"], correctAnswer: 0, difficulty: 'easy',
        explanation: "المستقيمان غير الرأسيين يكونان متوازيين إذا وفقط إذا كان لهما نفس الميل (m₁ = m₂).",
      },
      {
        id: 'q-bank-math-1-wj9-8', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l1',
        question: "ميل المستقيم العمودي على مستقيم ميله (2/3) يساوي:",
        type: 'mcq', options: ["-3/2","3/2","-2/3","2/3"], correctAnswer: 0, difficulty: 'medium',
        explanation: "ميل المستقيم المتعامد هو المعكوس الجمعي والمقلوب الضربي (حاصل ضرب ميلهما = -1): -(3/2).",
      },
    ],
  },
  'math-u2-l2': {
    flashcards: [
      {"id":"fc-m2-l2-1","subjectId":"math-1","unitId":"math-u2","lessonId":"math-u2-l2","question":"إذا قطع قاطع مستقيمين متوازيين، فما قياس الزوايا المتبادلة داخلياً؟","answer":"متطابقة تماماً (لها نفس القياس).","tag":"التوازي"},
    ],
    questions: [
      {
        id: 'q-m2-l2-1', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l2',
        question: "في الشكل المتوازي، إذا كان قياس إحدى الزوايا المتبادلة داخلياً 65°، فإن قياس الزاوية المناظرة لها بالتبادل الداخلي:",
        type: 'mcq', options: ["65°","115°","90°","180°"], correctAnswer: 0, difficulty: 'easy',
        explanation: "الزوايا المتبادلة داخلياً بين مستقيمين متوازيين متطابقة ولها نفس القياس 65°.",
      },
      {
        id: 'q-extra-math-1-math-u2-i0ou-1', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l2',
        question: "التبرير الذي يستعمل حقائق وقواعد وتعاريف للوصول إلى نتائج منطقية يُسمى:",
        type: 'mcq', options: ["تبريراً استنتاجياً","تبريراً استقرائياً","تخميناً","مثالاً مضاداً"], correctAnswer: 0, difficulty: 'easy',
        explanation: "التبرير الاستنتاجي يعتمد على القوانين والمبرهنات والحقائق الثابتة للانتقال من العام إلى الخاص.",
      },
      {
        id: 'q-extra-math-1-math-u2-i0ou-2', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l2',
        question: "قانون الفصل المنطقي ينص على أنه إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن:",
        type: 'mcq', options: ["النتيجة q صائبة أيضاً","النتيجة q خاطئة","العبارة غير محددة","المعاكس صائب"], correctAnswer: 0, difficulty: 'medium',
        explanation: "وفق قانون الفصل المنطقي (Law of Detachment)، ثبوت الفرض يقتضي حتماً ثبوت النتيجة.",
      },
      {
        id: 'q-bank-math-1-wj9-9', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l2',
        question: "حالة تطابق المثلثات التي تعتمد على زاويتين والضلع المحصور بينهما تُرمز بـ:",
        type: 'mcq', options: ["ASA","AAS","SAS","SSS"], correctAnswer: 0, difficulty: 'easy',
        explanation: "رمز ASA يعني (Angle-Side-Angle) أي زاويتان والضلع الواصل بين رأسيهما.",
      },
    ],
  },
  'math-u2-l3': {
    flashcards: [
      {"id":"fc-m2-l3-1","subjectId":"math-1","unitId":"math-u2","lessonId":"math-u2-l3","question":"ما هو ميل المستقيم الرأسي؟","answer":"غير معرف لأن المقام (التغير الأفقي x2 - x1) يساوي صفراً.","tag":"ميل المستقيم"},
    ],
    questions: [
      {
        id: 'q-m2-l3-1', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l3',
        question: "إذا كان ميل مستقيم يساوي 4، فإن ميل المستقيم العمودي عليه يساوي:",
        type: 'mcq', options: ["-1/4","4","-4","1/4"], correctAnswer: 0, difficulty: 'medium',
        explanation: "ميل المستقيم المتعامد هو المعكوس المقلوب: مقلوب 4 هو 1/4 ومعكوس إشارته هو -1/4.",
      },
      {
        id: 'q-extra-math-1-math-u2-i0ou-1', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l3',
        question: "إذا قطع قاطع مستقيمين متوازيين، فإن أي زاويتين متبادلتين داخلياً تكونان:",
        type: 'mcq', options: ["متطابقتين","متكاملتين","متتامتين","متجاورتين"], correctAnswer: 0, difficulty: 'easy',
        explanation: "الزوايا المتبادلة داخلياً (على شكل حرف Z) بين مستقيمين متوازيين وقاطع تكون متطابقة القياس.",
      },
      {
        id: 'q-extra-math-1-math-u2-i0ou-2', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l3',
        question: "إذا كانت إحدى الزاويتين المتحالفتين قياسها 70°، فإن قياس الزاوية الأخرى المتحالفة معها يساوي:",
        type: 'mcq', options: ["110°","70°","90°","180°"], correctAnswer: 0, difficulty: 'medium',
        explanation: "الزاويتان المتحالفتان متكاملتان (مجموعهما 180°)، لذا 180° - 70° = 110°.",
      },
      {
        id: 'q-extra-math-1-math-u2-i0ou-3', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l3',
        question: "المستقيمان المتوازيان يكون لهما دائماً:",
        type: 'mcq', options: ["الميل نفسه","ميلان متعاكسان حاصل ضربهما -1","نقطة تقاطع واحدة","مجموع ميليهما صفر"], correctAnswer: 0, difficulty: 'easy',
        explanation: "المستقيمان غير الرأسيين يكونان متوازيين إذا وفقط إذا كان لهما نفس الميل (m₁ = m₂).",
      },
      {
        id: 'q-bank-math-1-wj9-10', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l3',
        question: "إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن q تكون صائبة وفق قانون:",
        type: 'mcq', options: ["الفصل المنطقي","القياس المنطقي","المعاكس الإيجابي","التبرير الاستقرائي"], correctAnswer: 0, difficulty: 'easy',
        explanation: "قانون الفصل المنطقي (Law of Detachment) ينص على أن صدق الفرض يتبعه صدق النتيجة حتماً.",
      },
    ],
  },
  'math-u2-l4': {
    flashcards: [
      {"id":"fc-m2-l4-1","subjectId":"math-1","unitId":"math-u2","lessonId":"math-u2-l4","question":"ما هي صيغة الميل والمقطع لمعادلة المستقيم؟","answer":"y = mx + b حيث m هو الميل و b هو المقطع من المحور الصادي.","tag":"معادلة المستقيم"},
    ],
    questions: [
      {
        id: 'q-m2-l4-1', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l4',
        question: "معادلة المستقيم الذي ميله 3 ومقطعه الصادي -2 هي:",
        type: 'mcq', options: ["y = 3x - 2","y = -2x + 3","y = 3x + 2","y = x - 2"], correctAnswer: 0, difficulty: 'easy',
        explanation: "بالتعويض في صيغة الميل والمقطع y = mx + b نجد y = 3x - 2.",
      },
      {
        id: 'q-extra-math-1-math-u2-i0ou-1', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l4',
        question: "إذا قطع قاطع مستقيمين متوازيين، فإن أي زاويتين متبادلتين داخلياً تكونان:",
        type: 'mcq', options: ["متطابقتين","متكاملتين","متتامتين","متجاورتين"], correctAnswer: 0, difficulty: 'easy',
        explanation: "الزوايا المتبادلة داخلياً (على شكل حرف Z) بين مستقيمين متوازيين وقاطع تكون متطابقة القياس.",
      },
      {
        id: 'q-extra-math-1-math-u2-i0ou-2', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l4',
        question: "إذا كانت إحدى الزاويتين المتحالفتين قياسها 70°، فإن قياس الزاوية الأخرى المتحالفة معها يساوي:",
        type: 'mcq', options: ["110°","70°","90°","180°"], correctAnswer: 0, difficulty: 'medium',
        explanation: "الزاويتان المتحالفتان متكاملتان (مجموعهما 180°)، لذا 180° - 70° = 110°.",
      },
      {
        id: 'q-extra-math-1-math-u2-i0ou-3', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l4',
        question: "المستقيمان المتوازيان يكون لهما دائماً:",
        type: 'mcq', options: ["الميل نفسه","ميلان متعاكسان حاصل ضربهما -1","نقطة تقاطع واحدة","مجموع ميليهما صفر"], correctAnswer: 0, difficulty: 'easy',
        explanation: "المستقيمان غير الرأسيين يكونان متوازيين إذا وفقط إذا كان لهما نفس الميل (m₁ = m₂).",
      },
      {
        id: 'q-bank-math-1-wj9-11', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l4',
        question: "ميل المستقيم العمودي على مستقيم ميله (2/3) يساوي:",
        type: 'mcq', options: ["-3/2","3/2","-2/3","2/3"], correctAnswer: 0, difficulty: 'medium',
        explanation: "ميل المستقيم المتعامد هو المعكوس الجمعي والمقلوب الضربي (حاصل ضرب ميلهما = -1): -(3/2).",
      },
    ],
  },
  'math-u2-l5': {
    flashcards: [
      {"id":"fc-m2-l5-1","subjectId":"math-1","unitId":"math-u2","lessonId":"math-u2-l5","question":"كيف يعرف البعد بين نقطة ومستقيم؟","answer":"هو طول القطعة المستقيمة العمودية الواصلة بين النقطة والمستقيم.","tag":"البعد والمسافة"},
    ],
    questions: [
      {
        id: 'q-m2-l5-1', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l5',
        question: "أقصر بعد بين نقطة ومستقيم يكون دائماً على طول الخط:",
        type: 'mcq', options: ["العمودي عليه","الموازي له","المائل بزاوية 45°","المماس له"], correctAnswer: 0, difficulty: 'easy',
        explanation: "البعد الهندسي المعرف هو طول القطعة المستقيمة العمودية النازلة على المستقيم.",
      },
      {
        id: 'q-extra-math-1-math-u2-i0ou-1', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l5',
        question: "إذا قطع قاطع مستقيمين متوازيين، فإن أي زاويتين متبادلتين داخلياً تكونان:",
        type: 'mcq', options: ["متطابقتين","متكاملتين","متتامتين","متجاورتين"], correctAnswer: 0, difficulty: 'easy',
        explanation: "الزوايا المتبادلة داخلياً (على شكل حرف Z) بين مستقيمين متوازيين وقاطع تكون متطابقة القياس.",
      },
      {
        id: 'q-extra-math-1-math-u2-i0ou-2', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l5',
        question: "إذا كانت إحدى الزاويتين المتحالفتين قياسها 70°، فإن قياس الزاوية الأخرى المتحالفة معها يساوي:",
        type: 'mcq', options: ["110°","70°","90°","180°"], correctAnswer: 0, difficulty: 'medium',
        explanation: "الزاويتان المتحالفتان متكاملتان (مجموعهما 180°)، لذا 180° - 70° = 110°.",
      },
      {
        id: 'q-extra-math-1-math-u2-i0ou-3', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l5',
        question: "المستقيمان المتوازيان يكون لهما دائماً:",
        type: 'mcq', options: ["الميل نفسه","ميلان متعاكسان حاصل ضربهما -1","نقطة تقاطع واحدة","مجموع ميليهما صفر"], correctAnswer: 0, difficulty: 'easy',
        explanation: "المستقيمان غير الرأسيين يكونان متوازيين إذا وفقط إذا كان لهما نفس الميل (m₁ = m₂).",
      },
      {
        id: 'q-bank-math-1-wj9-12', subjectId: 'math-1', unitId: 'math-u2', lessonId: 'math-u2-l5',
        question: "حالة تطابق المثلثات التي تعتمد على زاويتين والضلع المحصور بينهما تُرمز بـ:",
        type: 'mcq', options: ["ASA","AAS","SAS","SSS"], correctAnswer: 0, difficulty: 'easy',
        explanation: "رمز ASA يعني (Angle-Side-Angle) أي زاويتان والضلع الواصل بين رأسيهما.",
      },
    ],
  },
  'math-u3-l0': {
    flashcards: [
      {"id":"fc-m3-0a","subjectId":"math-1","unitId":"math-u3","lessonId":"math-u3-l0","question":"كم يساوي مجموع زوايا أي مثلث داخلية؟","answer":"180 درجة دائماً.","tag":"زوايا المثلث"},
    ],
    questions: [
      {
        id: 'q-m3-l0-1', subjectId: 'math-1', unitId: 'math-u3', lessonId: 'math-u3-l0',
        question: "مثلث قياس زاويتين فيه 50° و 70°، فما قياس الزاوية الثالثة؟",
        type: 'mcq', options: ["60°","80°","50°","90°"], correctAnswer: 0, difficulty: 'easy',
        explanation: "مجموع زوايا المثلث 180°: 180 - (50 + 70) = 180 - 120 = 60°.",
      },
      {
        id: 'q-extra-math-1-math-u3-i0ou-1', subjectId: 'math-1', unitId: 'math-u3', lessonId: 'math-u3-l0',
        question: "مجموع قياسات الزوايا الداخلية لأي مثلث يساوي دائماً:",
        type: 'mcq', options: ["180°","360°","90°","270°"], correctAnswer: 0, difficulty: 'easy',
        explanation: "تنص نظرية مجموع زوايا المثلث على أن مجموع زواياه الثلاث يساوي 180 درجة.",
      },
      {
        id: 'q-extra-math-1-math-u3-i0ou-2', subjectId: 'math-1', unitId: 'math-u3', lessonId: 'math-u3-l0',
        question: "يتطابق مثلثان إذا تطابقت ثلاثة أضلاع في الأول مع نظائرها في الآخر وفق حالة التطابق:",
        type: 'mcq', options: ["SSS","SAS","ASA","AAS"], correctAnswer: 0, difficulty: 'easy',
        explanation: "حالة SSS ترمز إلى (Side-Side-Side) أي تطابق الأضلاع الثلاثة المتناظرة.",
      },
      {
        id: 'q-extra-math-1-math-u3-i0ou-3', subjectId: 'math-1', unitId: 'math-u3', lessonId: 'math-u3-l0',
        question: "قياس الزاوية الخارجية للمثلث يساوي دائماً:",
        type: 'mcq', options: ["مجموع قياسي الزاويتين الداخليتين البعيدتين عنها","180°","نصف قياس الزاوية المجاورة لها","90°"], correctAnswer: 0, difficulty: 'medium',
        explanation: "نظرية الزاوية الخارجية تنص على أن قياس الزاوية الخارجية يساوي مجموع قياسي الزاويتين الداخليتين غير المجاورة لها.",
      },
      {
        id: 'q-bank-math-1-wj9-13', subjectId: 'math-1', unitId: 'math-u3', lessonId: 'math-u3-l0',
        question: "إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن q تكون صائبة وفق قانون:",
        type: 'mcq', options: ["الفصل المنطقي","القياس المنطقي","المعاكس الإيجابي","التبرير الاستقرائي"], correctAnswer: 0, difficulty: 'easy',
        explanation: "قانون الفصل المنطقي (Law of Detachment) ينص على أن صدق الفرض يتبعه صدق النتيجة حتماً.",
      },
    ],
  },
  'math-u3-l1': {
    flashcards: [
      {"id":"fc-m5-1","subjectId":"math-1","unitId":"math-u3","lessonId":"math-u3-l1","question":"ماذا تعني مسلمة التطابق SAS؟","answer":"تطابق ضلعين والزاوية المحصورة بينهما في المثلث الأول مع نظائرها في المثلث الثاني.","tag":"مسلمات التطابق"},
    ],
    questions: [
      {
        id: 'q-m3-l1-1', subjectId: 'math-1', unitId: 'math-u3', lessonId: 'math-u3-l1',
        question: "إذا تطابقت أضلاع مثلث مع أضلاع مثلث آخر نظيرة لها، فإن المثلثين متطابقان بحسب مسلمة:",
        type: 'mcq', options: ["SAS","SSS","ASA","AAS"], correctAnswer: 1, difficulty: 'easy',
        explanation: "تطابق ثلاثة أضلاع يمثل المسلمة SSS (Side-Side-Side).",
      },
      {
        id: 'q-extra-math-1-math-u3-i0ou-1', subjectId: 'math-1', unitId: 'math-u3', lessonId: 'math-u3-l1',
        question: "مجموع قياسات الزوايا الداخلية لأي مثلث يساوي دائماً:",
        type: 'mcq', options: ["180°","360°","90°","270°"], correctAnswer: 0, difficulty: 'easy',
        explanation: "تنص نظرية مجموع زوايا المثلث على أن مجموع زواياه الثلاث يساوي 180 درجة.",
      },
      {
        id: 'q-extra-math-1-math-u3-i0ou-2', subjectId: 'math-1', unitId: 'math-u3', lessonId: 'math-u3-l1',
        question: "يتطابق مثلثان إذا تطابقت ثلاثة أضلاع في الأول مع نظائرها في الآخر وفق حالة التطابق:",
        type: 'mcq', options: ["SSS","SAS","ASA","AAS"], correctAnswer: 0, difficulty: 'easy',
        explanation: "حالة SSS ترمز إلى (Side-Side-Side) أي تطابق الأضلاع الثلاثة المتناظرة.",
      },
      {
        id: 'q-extra-math-1-math-u3-i0ou-3', subjectId: 'math-1', unitId: 'math-u3', lessonId: 'math-u3-l1',
        question: "قياس الزاوية الخارجية للمثلث يساوي دائماً:",
        type: 'mcq', options: ["مجموع قياسي الزاويتين الداخليتين البعيدتين عنها","180°","نصف قياس الزاوية المجاورة لها","90°"], correctAnswer: 0, difficulty: 'medium',
        explanation: "نظرية الزاوية الخارجية تنص على أن قياس الزاوية الخارجية يساوي مجموع قياسي الزاويتين الداخليتين غير المجاورة لها.",
      },
      {
        id: 'q-bank-math-1-wj9-14', subjectId: 'math-1', unitId: 'math-u3', lessonId: 'math-u3-l1',
        question: "ميل المستقيم العمودي على مستقيم ميله (2/3) يساوي:",
        type: 'mcq', options: ["-3/2","3/2","-2/3","2/3"], correctAnswer: 0, difficulty: 'medium',
        explanation: "ميل المستقيم المتعامد هو المعكوس الجمعي والمقلوب الضربي (حاصل ضرب ميلهما = -1): -(3/2).",
      },
    ],
  },
  'math-u3-l2': {
    flashcards: [
      {"id":"fc-m3-2a","subjectId":"math-1","unitId":"math-u3","lessonId":"math-u3-l2","question":"ما العلاقة بين زاويتي القاعدة في المثلث متطابق الضلعين؟","answer":"متطابقتان ولهما نفس القياس.","tag":"مثلث متطابق الضلعين"},
    ],
    questions: [
      {
        id: 'q-m3-l2-1', subjectId: 'math-1', unitId: 'math-u3', lessonId: 'math-u3-l2',
        question: "في مثلث متطابق الضلعين، إذا كان قياس زاوية الرأس 40°، فما قياس كل من زاويتي القاعدة؟",
        type: 'mcq', options: ["70°","40°","80°","60°"], correctAnswer: 0, difficulty: 'medium',
        explanation: "مجموع زوايا المثلث 180°: 180 - 40 = 140°. وبما أن زاويتي القاعدة متساويتان: 140 / 2 = 70°.",
      },
      {
        id: 'q-extra-math-1-math-u3-i0ou-1', subjectId: 'math-1', unitId: 'math-u3', lessonId: 'math-u3-l2',
        question: "التبرير الذي يستعمل حقائق وقواعد وتعاريف للوصول إلى نتائج منطقية يُسمى:",
        type: 'mcq', options: ["تبريراً استنتاجياً","تبريراً استقرائياً","تخميناً","مثالاً مضاداً"], correctAnswer: 0, difficulty: 'easy',
        explanation: "التبرير الاستنتاجي يعتمد على القوانين والمبرهنات والحقائق الثابتة للانتقال من العام إلى الخاص.",
      },
      {
        id: 'q-extra-math-1-math-u3-i0ou-2', subjectId: 'math-1', unitId: 'math-u3', lessonId: 'math-u3-l2',
        question: "قانون الفصل المنطقي ينص على أنه إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن:",
        type: 'mcq', options: ["النتيجة q صائبة أيضاً","النتيجة q خاطئة","العبارة غير محددة","المعاكس صائب"], correctAnswer: 0, difficulty: 'medium',
        explanation: "وفق قانون الفصل المنطقي (Law of Detachment)، ثبوت الفرض يقتضي حتماً ثبوت النتيجة.",
      },
      {
        id: 'q-bank-math-1-wj9-15', subjectId: 'math-1', unitId: 'math-u3', lessonId: 'math-u3-l2',
        question: "حالة تطابق المثلثات التي تعتمد على زاويتين والضلع المحصور بينهما تُرمز بـ:",
        type: 'mcq', options: ["ASA","AAS","SAS","SSS"], correctAnswer: 0, difficulty: 'easy',
        explanation: "رمز ASA يعني (Angle-Side-Angle) أي زاويتان والضلع الواصل بين رأسيهما.",
      },
    ],
  },
  'math-u4-l1': {
    flashcards: [
      {"id":"fc-m4-1a","subjectId":"math-1","unitId":"math-u4","lessonId":"math-u4-l1","question":"ما هي النسبة التي يقسم بها مركز المثلث القطعة المتوسطة من جهة الرأس؟","answer":"بنسبة 2 : 1 (أي ثلثي الطول من الرأس وثلث الطول من القاعدة).","tag":"مراكز المثلث"},
    ],
    questions: [
      {
        id: 'q-m4-l1-1', subjectId: 'math-1', unitId: 'math-u4', lessonId: 'math-u4-l1',
        question: "إذا كان طول القطعة المتوسطة في مثلث يساوي 12 cm، فإن بعد مركز المثلث عن الرأس يساوي:",
        type: 'mcq', options: ["8 cm","4 cm","6 cm","10 cm"], correctAnswer: 0, difficulty: 'easy',
        explanation: "البعد عن الرأس = 2/3 × 12 = 8 cm.",
      },
      {
        id: 'q-extra-math-1-math-u4-i0ou-1', subjectId: 'math-1', unitId: 'math-u4', lessonId: 'math-u4-l1',
        question: "إذا قطع قاطع مستقيمين متوازيين، فإن أي زاويتين متبادلتين داخلياً تكونان:",
        type: 'mcq', options: ["متطابقتين","متكاملتين","متتامتين","متجاورتين"], correctAnswer: 0, difficulty: 'easy',
        explanation: "الزوايا المتبادلة داخلياً (على شكل حرف Z) بين مستقيمين متوازيين وقاطع تكون متطابقة القياس.",
      },
      {
        id: 'q-extra-math-1-math-u4-i0ou-2', subjectId: 'math-1', unitId: 'math-u4', lessonId: 'math-u4-l1',
        question: "إذا كانت إحدى الزاويتين المتحالفتين قياسها 70°، فإن قياس الزاوية الأخرى المتحالفة معها يساوي:",
        type: 'mcq', options: ["110°","70°","90°","180°"], correctAnswer: 0, difficulty: 'medium',
        explanation: "الزاويتان المتحالفتان متكاملتان (مجموعهما 180°)، لذا 180° - 70° = 110°.",
      },
      {
        id: 'q-extra-math-1-math-u4-i0ou-3', subjectId: 'math-1', unitId: 'math-u4', lessonId: 'math-u4-l1',
        question: "المستقيمان المتوازيان يكون لهما دائماً:",
        type: 'mcq', options: ["الميل نفسه","ميلان متعاكسان حاصل ضربهما -1","نقطة تقاطع واحدة","مجموع ميليهما صفر"], correctAnswer: 0, difficulty: 'easy',
        explanation: "المستقيمان غير الرأسيين يكونان متوازيين إذا وفقط إذا كان لهما نفس الميل (m₁ = m₂).",
      },
      {
        id: 'q-bank-math-1-wj9-16', subjectId: 'math-1', unitId: 'math-u4', lessonId: 'math-u4-l1',
        question: "إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن q تكون صائبة وفق قانون:",
        type: 'mcq', options: ["الفصل المنطقي","القياس المنطقي","المعاكس الإيجابي","التبرير الاستقرائي"], correctAnswer: 0, difficulty: 'easy',
        explanation: "قانون الفصل المنطقي (Law of Detachment) ينص على أن صدق الفرض يتبعه صدق النتيجة حتماً.",
      },
    ],
  },
  'math-u4-l2': {
    flashcards: [
      {"id":"fc-m4-2a","subjectId":"math-1","unitId":"math-u4","lessonId":"math-u4-l2","question":"هل يمكن للأطوال 3 cm, 4 cm, 8 cm أن تشكل مثلثاً؟","answer":"لا، لأن مجموع الضلعين الصغيرين 3 + 4 = 7 وهو أصغر من الضلع الثالث 8.","tag":"متباينة المثلث"},
    ],
    questions: [
      {
        id: 'q-m4-l2-1', subjectId: 'math-1', unitId: 'math-u4', lessonId: 'math-u4-l2',
        question: "أي من مجموعات الأطوال التالية يمكن أن تكون أطوال أضلاع مثلث؟",
        type: 'mcq', options: ["3 cm, 5 cm, 7 cm","2 cm, 3 cm, 6 cm","4 cm, 4 cm, 9 cm","1 cm, 2 cm, 3 cm"], correctAnswer: 0, difficulty: 'easy',
        explanation: "في الخيار (أ): 3 + 5 = 8 وهو أكبر من 7، لذلك تحقق نظرية متباينة المثلث.",
      },
      {
        id: 'q-extra-math-1-math-u4-i0ou-1', subjectId: 'math-1', unitId: 'math-u4', lessonId: 'math-u4-l2',
        question: "مجموع قياسات الزوايا الداخلية لأي مثلث يساوي دائماً:",
        type: 'mcq', options: ["180°","360°","90°","270°"], correctAnswer: 0, difficulty: 'easy',
        explanation: "تنص نظرية مجموع زوايا المثلث على أن مجموع زواياه الثلاث يساوي 180 درجة.",
      },
      {
        id: 'q-extra-math-1-math-u4-i0ou-2', subjectId: 'math-1', unitId: 'math-u4', lessonId: 'math-u4-l2',
        question: "يتطابق مثلثان إذا تطابقت ثلاثة أضلاع في الأول مع نظائرها في الآخر وفق حالة التطابق:",
        type: 'mcq', options: ["SSS","SAS","ASA","AAS"], correctAnswer: 0, difficulty: 'easy',
        explanation: "حالة SSS ترمز إلى (Side-Side-Side) أي تطابق الأضلاع الثلاثة المتناظرة.",
      },
      {
        id: 'q-extra-math-1-math-u4-i0ou-3', subjectId: 'math-1', unitId: 'math-u4', lessonId: 'math-u4-l2',
        question: "قياس الزاوية الخارجية للمثلث يساوي دائماً:",
        type: 'mcq', options: ["مجموع قياسي الزاويتين الداخليتين البعيدتين عنها","180°","نصف قياس الزاوية المجاورة لها","90°"], correctAnswer: 0, difficulty: 'medium',
        explanation: "نظرية الزاوية الخارجية تنص على أن قياس الزاوية الخارجية يساوي مجموع قياسي الزاويتين الداخليتين غير المجاورة لها.",
      },
      {
        id: 'q-bank-math-1-wj9-17', subjectId: 'math-1', unitId: 'math-u4', lessonId: 'math-u4-l2',
        question: "ميل المستقيم العمودي على مستقيم ميله (2/3) يساوي:",
        type: 'mcq', options: ["-3/2","3/2","-2/3","2/3"], correctAnswer: 0, difficulty: 'medium',
        explanation: "ميل المستقيم المتعامد هو المعكوس الجمعي والمقلوب الضربي (حاصل ضرب ميلهما = -1): -(3/2).",
      },
    ],
  },
};
