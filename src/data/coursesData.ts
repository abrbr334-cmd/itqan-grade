import { Category, Course, SummaryItem } from '../types';

export const CATEGORIES: Category[] = [
  { id: 'all', name: 'جميع التخصصات', iconName: 'LayoutGrid', count: 6 },
  { id: 'ai', name: 'الذكاء الاصطناعي', iconName: 'Sparkles', count: 2 },
  { id: 'programming', name: 'البرمجة والتقنية', iconName: 'Code2', count: 1 },
  { id: 'business', name: 'إدارة الأعمال', iconName: 'Briefcase', count: 1 },
  { id: 'languages', name: 'اللغات والاتصال', iconName: 'Languages', count: 1 },
  { id: 'science', name: 'العلوم والأكاديميا', iconName: 'Atom', count: 1 },
];

export const STANDALONE_SUMMARIES: SummaryItem[] = [
  {
    id: 'sum-ai-101',
    title: 'ملخص شامل: هندسة الأوامر والذكاء الاصطناعي التوليدي',
    category: 'ai',
    categoryName: 'الذكاء الاصطناعي',
    pagesCount: 14,
    readTime: '12 دقيقة',
    level: 'جميع المستويات',
    author: 'د. خالد العمري',
    fileSize: '2.4 MB',
    summaryContent: `### ملخص شامل في هندسة الأوامر Prompt Engineering

يقدم هذا الملخص الشامل الدليل العملي لاستخدام النماذج اللغوية الكبيرة (LLMs) بفعالية وتطوير تطبيقات الذكاء الاصطناعي.

#### 1. المبادئ الأساسية لبناء الأوامر الفعالة
* **الوضوح والسياق (Context & Clarity):** إعطاء النموذج دوراً محدداً (مثال: "أنت خبير في التسويق") وتزويده بالخلفية الكاملة.
* **التعليمات المباشرة:** استخدام أفعال أمر واضحة وإكساب النص هيكلية محددة باستخدام علامات الترقيم أو Markdown.
* **التقسيم المنهجي (Chain of Thought):** طلب التفكير خطوة بخطوة عند حل المشكلات المعقدة والرياضية.

#### 2. تقنيات الهندسة المتقدمة
* **Zero-Shot Prompting:** إعطاء الأمر مباشرة دون أمثلة سابقة.
* **Few-Shot Prompting:** تقديم 2 إلى 3 أمثلة توضيحية للشكل المطلوب المخرجات عليه.
* **RAG (Retrieval-Augmented Generation):** ربط النماذج بقواعد بيانات خارجية للحصول على إجابات دقيقة ومحدثة.

#### 3. معالجة الأخطاء والتأكد من الصحة
* الحد من الهلوسة (Hallucination) عبر تقييد الإجابة بالسياق المرفق فقط.
* مراجعة معايير الأمان وتجنب تسريب المعلومات الحساسة.`,
    keyTerms: [
      { term: 'LLM', definition: 'نموذج لغوي كبير مدرب على كميات هائلة من النصوص لقراءة وتوليد الكلام البشري.' },
      { term: 'Prompt', definition: 'النص أو التعليمات المدخلة للنموذج للتحكم في المخرجات.' },
      { term: 'Hallucination (الهلوسة)', definition: 'توليد معلومات غير صحيحة أو اختلاق حقائق من قبل نماذج الذكاء الاصطناعي.' },
      { term: 'Few-Shot Learning', definition: 'تزويد النموذج بأمثلة توضيحية قليلة داخل الأمر لتحسين جودة الإجابة.' }
    ]
  },
  {
    id: 'sum-fullstack-202',
    title: 'ملزومة المراجعة السريعة: React 19 و TypeScript',
    category: 'programming',
    categoryName: 'البرمجة والتقنية',
    pagesCount: 18,
    readTime: '15 دقيقة',
    level: 'متوسط',
    author: 'م. سارة المحمد',
    fileSize: '3.1 MB',
    summaryContent: `### ملخص مفاهيم React الحديثة وبناء الواجهات

ملخص مكثف لأهم المفاهيم والأدوات المستخدمة في تطوير الواجهات الأمامية باستخدام مكتبة React ولغة TypeScript.

#### 1. المكونات والتأثيرات Side Effects
* **الفرق بين Props و State:** المكونات الاستاتيكية تقبل Props، بينما Dynamic State تُدار عبر Hooks.
* **قواعد useEffect:** تجنب تحديث الحالة المباشر داخل useEffect لمنع الحلقات اللانهائية.
* **Memoization:** استخدام \`useMemo\` و \`useCallback\` عند إجراء حسابات ثقيلة فقط.

#### 2. لغة TypeScript مع React
* تعريف المكونات باستخدام Props Interfaces المحددة مسبقاً.
* الاستفادة من Generics لبناء مكونات قابلة لإعادة الاستخدام بأمان نوعي كامل.`,
    keyTerms: [
      { term: 'JSX', definition: 'صيغة امتداد للغة JavaScript تسمح بكتابة شفرة تشبه HTML داخل مكونات React.' },
      { term: 'Virtual DOM', definition: 'نسخة خفيفة في الذاكرة عن الواجهة الفعلية لتسريع التحديثات وتقليل إعادة الرسم.' },
      { term: 'State', definition: 'كائن يمثل حالة المكون الداخلية التي تتغير مع تفاعل المستخدم.' }
    ]
  },
  {
    id: 'sum-biz-301',
    title: 'دليل التخطيط الاسترايجي ومؤشرات الأداء OKRs & KPIs',
    category: 'business',
    categoryName: 'إدارة الأعمال',
    pagesCount: 22,
    readTime: '20 دقيقة',
    level: 'متوسط',
    author: 'أ. طارق الشمري',
    fileSize: '4.0 MB',
    summaryContent: `### دليل إدارة المؤسسات ومؤشرات الأداء القياسية

ملخص شامل لأفضل الممارسات الإدارية لبناء استراتيجيات النمو وصياغة الأهداف الاستراتيجية.

#### 1. تحليل البيئة الداخلية والخارجية (SWOT & PESTEL)
* **نقاط القوة والضعف:** تقييم الموارد الداخلية والتكنولوجيا والكفاءات.
* **الفرص والتهديدات:** مراقبة الاتجاهات السوقية والتغيرات التنظيمية والبيئية.

#### 2. الفرق بين KPIs و OKRs
* **KPIs (Key Performance Indicators):** قياس استقرار الأنشطة التشغيلية الحالية (مثال: معدل الاحتفاظ بالعملاء).
* **OKRs (Objectives and Key Results):** وضع أهداف طموحة للتطوير والابتكار مع نتائج قابلة للقياس الكمي.`,
    keyTerms: [
      { term: 'OKR', definition: 'إطار عمل لتحديد الأهداف والنتائج الرئيسية للتركيز على النمو الاستراتيجي.' },
      { term: 'KPI', definition: 'مؤشر قياس الكمية والكفاءة في تحقيق الأهداف التشغيلية.' },
      { term: 'SWOT Analysis', definition: 'تحليل رباعي لنقاط القوة والضعف والفرص والتهديدات للمؤسسة.' }
    ]
  }
];

export const COURSES: Course[] = [
  {
    id: 'course-ai-mastery',
    title: 'احتراف الذكاء الاصطناعي التوليدي وهندسة الأوامر',
    subtitle: 'تعلم كيفية استخدام Gemini وتطوير التطبيقات الذكية بأسلوب عملي مبسط',
    description: 'دورة تدريبية شاملة تغطي أساسيات النماذج اللغوية، كتابة الأوامر الاحترافية، أتمتة الأعمال، وبناء المساعدين الذكيين مع توفير ملخصات تفاعلية واختبارات لضمان الفهم.',
    category: 'ai',
    categoryName: 'الذكاء الاصطناعي',
    level: 'مبتدئ',
    instructor: {
      name: 'د. خالد العمري',
      title: 'خبير ذكاء اصطناعي وأستاذ جامعي',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
    },
    rating: 4.9,
    reviewsCount: 1240,
    studentsCount: 3850,
    durationHours: 8,
    lessonsCount: 4,
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80',
    badge: 'الأكثر طلباً ',
    tags: ['Gemini', 'Prompt Engineering', 'LLMs', 'الذكاء الاصطناعي'],
    summary: STANDALONE_SUMMARIES[0],
    lessons: [
      {
        id: 'lesson-ai-1',
        title: 'الدرس الأول: مقدمة إلى النماذج اللغوية الكبيرة (LLMs)',
        duration: '18 دقيقة',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: `### ملخص الدرس الأول: مقدمة النماذج اللغوية الكبيرة

في هذا الدرس نتعرف على الآلية العملية التي تعمل بها نماذج الذكاء الاصطناعي التوليدي وكيفية معالجتها للبيانات النصية.

* **آلية التنبؤ:** تعتمد النماذج على التنبؤ بالكلمة التالية بناءً على الاحتمالات الرياضية.
* **البيانات والتدريب:** تم تدريب هذه النماذج على مليارات النصوص لتفهم السياق والقواعد اللغوية.
* **أنواع النماذج:** الفرق بين النماذج العامة المغلقة والنماذج المفتوحة المصدر.`,
        keyTakeaways: [
          'النماذج اللغوية تعتمد على التنبؤ الاحتمالي بالنصوص',
          'جودة المخرجات تعتمد مباشرة على صياغة المدخلات',
          'استخدام النماذج الحديثة مثل Gemini يوفر دقة عالية في الفهم العربي'
        ],
        flashcards: [
          {
            id: 'fc-1',
            question: 'ما هي الفكرة الأساسية لتطوير النماذج اللغوية الكبيرة (LLMs)؟',
            answer: 'معالجة النصوص وتوقع الكلمات التالية بناءً على نماذج التعلم العميق والتدريب الشبكي المكثف.',
            tag: 'أساسيات'
          },
          {
            id: 'fc-2',
            question: 'ما المقصود بـ Token في معالجة اللغة الطبيعية؟',
            answer: 'هو الوحدة الأساسية لقياس النص المكتوب (قد تكون كلمة أو جزءاً من الكلمة).',
            tag: 'مصطلحات'
          }
        ],
        quiz: [
          {
            id: 'q-1',
            question: 'ما العامل الأكثر تأثيراً في الحصول على إجابة دقيقة من نموذج الذكاء الاصطناعي؟',
            options: [
              'سرعة الاتصال بالإنترنت فقط',
              'وضوح السياق والتعليمات المحددة في الأمر (Prompt)',
              'طول النص المكتوب دون ترتيب',
              'استخدام نظام تشغيل معين'
            ],
            correctAnswerIndex: 1,
            explanation: 'وضوح الأمر وتوفير السياق الكافي يساعد النموذج على توجيه إجابته بدقة نحو الهدف المطلوب.'
          },
          {
            id: 'q-2',
            question: 'أي من التالية يُعد النتيجة المباشرة لظاهرة "الهلوسة" (Hallucination)؟',
            options: [
              'بطء استجابة السيرفر',
              'توليد إجابات تحتوي على معلومات مخترعة غير صحيحة بثقة عالية',
              'توقف النموذج عن العمل تماماً',
              'تغيير لغة الواجهة'
            ],
            correctAnswerIndex: 1,
            explanation: 'تحدث الهلوسة عندما يخترع النموذج حقائق غير موجوة في البيانات المتاحة له.'
          }
        ]
      },
      {
        id: 'lesson-ai-2',
        title: 'الدرس الثاني: صياغة الأوامر الاحترافية والأساليب الخمسة',
        duration: '22 دقيقة',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: `### ملخص الدرس الثاني: الأساليب الخمسة لبناء الأوامر

نستعرض الأساليب المعتمدة لتصميم أمر احترافي يحقق النتائج من المرة الأولى.

1. **تحديد الدور (Role Assignment):** اجعل النموذج يتحدد بشخصية الخبير.
2. **تحديد المهمة (Task Statement):** حدد الفعل والهدف بوضوح.
3. **إرفاق السياق (Context):** أضف المعطيات والقيود الهامة.
4. **تحديد صيغة المخرجات (Output Format):** جدول، نقاط، ملخص، أو JSON.
5. **إضافة الأسلوب (Tone/Style):** رسمي، مبسط للطلاب، أو أكاديمي.`,
        keyTakeaways: [
          'استخدم صيغة Role + Task + Context + Format لضمان أعلى جودة',
          'حدد القيود الناتجة كعدم تجاوز عدد كلمات معين',
          'طلب أمثلة توضيحية Few-Shot يحسن المخرجات بشكل كبير'
        ],
        flashcards: [
          {
            id: 'fc-3',
            question: 'ما هي قاعدة Role + Task + Context + Format؟',
            answer: 'هي البنية الأساسية لكتابة أمر ذكاء اصطناعي مكتمل يحصل على النتيجة المطلوبة مباشرة.',
            tag: 'صياغة الأوامر'
          }
        ],
        quiz: [
          {
            id: 'q-3',
            question: 'عند طلب مخرجات بتنسيق جدول، أي عنصر في الأمر يكون حاسماً؟',
            options: [
              'عنصر تحديد صيغة المخرجات (Output Format)',
              'إيقاف الكوكيز',
              'استخدام الأحرف الكبيرة فقط',
              'إضافة صور شخصية'
            ],
            correctAnswerIndex: 0,
            explanation: 'عنصر تحديد الصيغة هو الذي يوجه النموذج لتشكيل الإجابة على شكل جدول أوردة بيانات.'
          }
        ]
      },
      {
        id: 'lesson-ai-3',
        title: 'الدرس الثالث: التلخيص الذكي وتوليد الملازم الدراسية',
        duration: '25 دقيقة',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: `### ملخص الدرس الثالث: كيف تلخص الكتب والمحاضرات

تطبيقات عملية لتحويل المحاضرات الطويلة والمستندات إلى ملخصات مركزة وبطاقات مراجعة.

* **استخراج المفاهيم:** استخراج المصطلحات وتعريفاتها الرئيسية.
* **إنشاء الأسئلة التقييمية:** طلب توليد اختبارات قصيرة لمراجعة المعلومات.
* **تحويل النص إلى جداول مقارنة:** تسهيل الحفظ المقارن بين المفاهيم.`,
        keyTakeaways: [
          'يمكن للذكاء الاصطناعي اختصار 80% من وقت المراجعة',
          'استخدام الجداول وبطاقات الذاكرة يزيد معدل الاستيعاب'
        ],
        flashcards: [
          {
            id: 'fc-4',
            question: 'كيف يمكن التأكد من شمولية الملخص المنشأ بالذكاء الاصطناعي؟',
            answer: 'عبر إرفاق عناوين الفصول الرئيسية وطلب تغطية كل جزء بنقاط محددة.',
            tag: 'التلخيص'
          }
        ],
        quiz: [
          {
            id: 'q-4',
            question: 'ما الفائدة الرئيسية من توليد بطاقات الاستذكار (Flashcards)؟',
            options: [
              'زيادة حجم الملف فقط',
              'تفعيل الاستدعاء النشط (Active Recall) لتقوية الذاكرة',
              'إلغاء الحاجة للقراءة',
              'تسريع الشاشة'
            ],
            correctAnswerIndex: 1,
            explanation: 'بطاقات الاستذكار تعتمد على مبدأ الاستدعاء النشط الذي أثبتت الدراسات كفاءته عالية في الحفظ والترسيخ.'
          }
        ]
      },
      {
        id: 'lesson-ai-4',
        title: 'الدرس الرابع: تطبيقات التلخيص المتقدمة والمساعد الذكي',
        duration: '30 دقيقة',
        videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
        summary: `### ملخص الدرس الرابع: بناء المساعد الشخصي للمذاكرة

ربط المهارات المكتسبة لإنشاء بيئة ذاكرة شخصية تساعد في الدراسة والاستعداد للامتحانات.`,
        keyTakeaways: [
          'المساعد الذكي يتيح طرح أسئلة استفسارية على ملخصاتك',
          'المراجعة الدورية المبرمجة تضمن التفوق الدراسي'
        ],
        flashcards: [],
        quiz: []
      }
    ]
  },
  {
    id: 'course-fullstack-dev',
    title: 'تطوير المواقع الكاملة بـ React و Node.js',
    subtitle: 'من الأساسيات إلى بناء تطبيقات حقيقية سريعة ومتجاوبة',
    description: 'تعلم بناء تطبيقات الإنترنت الحديثة مع التركيز على React 19، Tailwind CSS، معالجة البيانات، والربط مع الخوادم السحابية مع ملخصات كاملة للكود والأوامر.',
    category: 'programming',
    categoryName: 'البرمجة والتقنية',
    level: 'متوسط',
    instructor: {
      name: 'م. سارة المحمد',
      title: 'مهندسة برمجيات أولى',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
    },
    rating: 4.8,
    reviewsCount: 980,
    studentsCount: 2910,
    durationHours: 12,
    lessonsCount: 3,
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    badge: 'دورة تطبيقية ',
    tags: ['React', 'TypeScript', 'Tailwind', 'Node.js'],
    summary: STANDALONE_SUMMARIES[1],
    lessons: [
      {
        id: 'lesson-fs-1',
        title: 'الدرس الأول: بنية التطبيقات الحديثة والواجهات المتجاوبة',
        duration: '25 دقيقة',
        summary: `### ملخص الدرس الأول: تصميم الواجهات بـ Tailwind CSS

شرح لأهم كلاسات Tailwind لبناء شبكات متجاوبة وأنيقة.

* **Flexbox & Grid:** التعامل مع المحاذاة الشاقولية والأفقية.
* **الألوان والتباين:** اتباع معايير WCAG لإتاحة الوصول.`,
        keyTakeaways: [
          'استخدم كلاسات Tailwind لتقليل كتابة ملفات CSS منفصلة',
          'التصميم المتجاوب يبدأ من قياسات الشاشات الصغيرة Mobile-First'
        ],
        flashcards: [
          {
            id: 'fc-fs-1',
            question: 'ما فائدة استخدام Tailwind CSS مع React؟',
            answer: 'سرعة التطوير والتنسيق المباشر داخل المكونات مع حزم نهائية خفيفة الوزن.',
            tag: 'تصميم'
          }
        ],
        quiz: [
          {
            id: 'q-fs-1',
            question: 'ما الاختصار الخاص بمحاذاة العناصر في المنتصف في Flexbox بـ Tailwind؟',
            options: [
              'flex items-center justify-center',
              'display middle',
              'align-center text-center',
              'float center'
            ],
            correctAnswerIndex: 0,
            explanation: 'الكلاسات flex items-center justify-center هي الطريقة القياسية لتوسيط العناصر شاقولياً وأفقياً.'
          }
        ]
      },
      {
        id: 'lesson-fs-2',
        title: 'الدرس الثاني: إدارة الحالة وTypeScript الأمان النوعي',
        duration: '35 دقيقة',
        summary: `### ملخص الدرس الثاني: إدارة البيانات في React

كيف تدير الحالة المحلية والعالمية وتضمن خلو الشفرة من الأخطاء البرمجية.`,
        keyTakeaways: ['TypeScript يمنع أخطاء Runtime قبل التشغيل'],
        flashcards: [],
        quiz: []
      },
      {
        id: 'lesson-fs-3',
        title: 'الدرس الثالث: الربط مع الخوادم وبناء API الهادئة',
        duration: '40 دقيقة',
        summary: `### ملخص الدرس الثالث: الاتصال عبر REST APIs

شرح استخدام fetch و async/await وإدارة أخطاء الاتصال.`,
        keyTakeaways: ['إظهار مؤشر التحميل Loading Spinner يحسن تجربة المستخدم'],
        flashcards: [],
        quiz: []
      }
    ]
  },
  {
    id: 'course-business-strategy',
    title: 'التخطيط الاستراتيجي وإدارة المشاريع الناجحة',
    subtitle: 'استراتيجيات نمو الشركات وإدارة فرق العمل وتحديد أهداف النمو',
    description: 'مسار إداري متكامل لمنظمي المشاريع ورواد الأعمال لتعلم أدوات الإدارة الاستراتيجية صياغة خطط العمل وتحديد مؤشرات الأداء مع ملازم ملخصة جاهزة.',
    category: 'business',
    categoryName: 'إدارة الأعمال',
    level: 'متوسط',
    instructor: {
      name: 'أ. طارق الشمري',
      title: 'مستشار تطوير الأعمال والتخطيط',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
    },
    rating: 4.9,
    reviewsCount: 860,
    studentsCount: 2100,
    durationHours: 6,
    lessonsCount: 2,
    coverImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
    badge: 'اعتماد إداري ',
    tags: ['إدارة الأعمال', 'التخطيط', 'KPIs', 'القيادة'],
    summary: STANDALONE_SUMMARIES[2],
    lessons: [
      {
        id: 'lesson-biz-1',
        title: 'الدرس الأول: أدوات التحليل الاستراتيجي SWOT و PESTEL',
        duration: '30 دقيقة',
        summary: `### ملخص أدوات التحليل الإداري

تحليل البيئة التنافسية والفرص المتاحة للمشروع.`,
        keyTakeaways: ['التحليل المستمر يمنع المفاجآت السوقية'],
        flashcards: [
          {
            id: 'fc-b-1',
            question: 'ماذا تعني الأشكال الأربعة في تحليل SWOT؟',
            answer: 'Strengths (القوة), Weaknesses (الضعف), Opportunities (الفرص), Threats (التهديدات).',
            tag: 'تحليل'
          }
        ],
        quiz: [
          {
            id: 'q-b-1',
            question: 'أي من العناصر التالية يمثل البيئة الداخلية للمؤسسة في تحليل SWOT؟',
            options: [
              'الفرص والتهديدات',
              'نقاط القوة والضعف',
              'القوانين الحكومية',
              'تغيرات الطقس'
            ],
            correctAnswerIndex: 1,
            explanation: 'نقاط القوة والضعف هي عناصر داخلية تسيطر عليها المؤسسة وتستطيع تعديلها.'
          }
        ]
      },
      {
        id: 'lesson-biz-2',
        title: 'الدرس الثاني: صياغة الأهداف الاستراتيجية ومؤشرات الأداء',
        duration: '35 دقيقة',
        summary: `### ملخص صياغة OKRs و KPIs

كيف ترسم خطة عمل واضحة وتتابع تنفيذها أسبوعياً.`,
        keyTakeaways: ['الأهداف القابلة للقياس تحفز فريق العمل'],
        flashcards: [],
        quiz: []
      }
    ]
  },
  {
    id: 'course-english-business',
    title: 'اللغة الإنجليزية للأعمال والتواصل المهني',
    subtitle: 'إتقان كتابة الإيميلات، مقابلات العمل، والعروض التقديمية بثقة',
    description: 'دورة لغوية مكثفة تتضمن ملخصات لأهم المصطلحات الإدارية والقواعد المباشرة ونماذج الإيميلات المجهزة للاستخدام الفوري.',
    category: 'languages',
    categoryName: 'اللغات والاتصال',
    level: 'مبتدئ',
    instructor: {
      name: 'أ. نورة التميمي',
      title: 'مدربة لغة إنجليزية معتمدة',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
    },
    rating: 4.7,
    reviewsCount: 620,
    studentsCount: 1850,
    durationHours: 5,
    lessonsCount: 2,
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80',
    badge: 'مهارات اتصال ',
    tags: ['English', 'Business Communication', 'Emails', 'Vocabulary'],
    summary: {
      id: 'sum-eng-401',
      title: 'ملخص المصطلحات الإنجليزية الأكثر استخداماً في الشركات',
      category: 'languages',
      categoryName: 'اللغات والاتصال',
      pagesCount: 10,
      readTime: '10 دقائق',
      level: 'جميع المستويات',
      author: 'أ. نورة التميمي',
      fileSize: '1.8 MB',
      summaryContent: `### ملخص التواصل المهني وكتابة البريد الإلكتروني

أهم الصيغ المستخدمة في مراسلات العمل الرسمية والاجتماعات.

* **بداية الإيميل:** I hope this email finds you well.
* **طلب المتابعة:** Following up on our previous conversation...
* **المرفقات:** Please find attached the requested report.
* **الختام:** Best regards / Sincerely.`,
      keyTerms: [
        { term: 'Follow-up', definition: 'متابعة موضوع أو مهمة سابقة مع العميل أو الفريق.' },
        { term: 'Deliverable', definition: 'المنتج أو المخرج النهائي المطلوب تسليمه.' },
        { term: 'Touch base', definition: 'التواصل السريع للتحديث أو مناقشة تطورات جديدة.' }
      ]
    },
    lessons: [
      {
        id: 'lesson-eng-1',
        title: 'الدرس الأول: صياغة البريد الإلكتروني المهني بأسلوب احترافي',
        duration: '20 دقيقة',
        summary: `### ملخص درس الإيميلات الرسمية

قواعد الوضوح والإيجاز في المراسلات الإدارية.`,
        keyTakeaways: ['اجعل عنوان الإيميل مباشراً وواضحاً'],
        flashcards: [
          {
            id: 'fc-eng-1',
            question: 'ما المعنى الحرفي لـ "As per our conversation"؟',
            answer: 'بناءً على ما تم الاتفاق عليه في حديثنا/اجتماعنا السابق.',
            tag: 'عبارات رسمية'
          }
        ],
        quiz: [
          {
            id: 'q-eng-1',
            question: 'أي من الجمل التالية يُفضل استخدامها عند إرفاق ملف بالبريد الإلكتروني؟',
            options: [
              'I send file look now',
              'Please find the attached document for your review',
              'File is here in email',
              'Check below fast'
            ],
            correctAnswerIndex: 1,
            explanation: 'العبارة "Please find attached..." هي الصيغة المهنية الأكثر قبولاً وتداولاً في بيئة العمل.'
          }
        ]
      },
      {
        id: 'lesson-eng-2',
        title: 'الدرس الثاني: مهارات تقديم العروض والمقابلات الشخصية',
        duration: '25 دقيقة',
        summary: `### ملخص العروض التقديمية والمقابلات

كيف تعبر عن خبرتك وإنجازاتك باللغة الإنجليزية بثقة.`,
        keyTakeaways: ['استخدم أفعال الحركة Action Verbs لشرح الإنجازات'],
        flashcards: [],
        quiz: []
      }
    ]
  },
  {
    id: 'course-physics-summary',
    title: 'أساسيات الفيزياء والميكانيكا الكلاسيكية',
    subtitle: 'ملخصات قوانين الحركة، الطاقة، والتطبيقات الأكاديمية',
    description: 'مرجع أكاديمي مبسط للطلاب يضم ملخصات القوانين الفيزياء الأساسية وشرح مفصل لحل المسائل الرياضية واختبارات تقييمية.',
    category: 'science',
    categoryName: 'العلوم والأكاديميا',
    level: 'مبتدئ',
    instructor: {
      name: 'د. يوسف الحسان',
      title: 'أستاذ الفيزياء بجامعة الملك سعود',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
    },
    rating: 4.9,
    reviewsCount: 1100,
    studentsCount: 3400,
    durationHours: 7,
    lessonsCount: 2,
    coverImage: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=800&auto=format&fit=crop&q=80',
    badge: 'ملزومة دراسية ',
    tags: ['الفيزياء', 'قوانين الحركة', 'العلوم', 'جامعي'],
    summary: {
      id: 'sum-phy-501',
      title: 'ملخص قوانين نيوتن والميكانيكا الكلاسيكية',
      category: 'science',
      categoryName: 'العلوم والأكاديميا',
      pagesCount: 16,
      readTime: '15 دقيقة',
      level: 'جميع المستويات',
      author: 'د. يوسف الحسان',
      fileSize: '2.9 MB',
      summaryContent: `### ملخص قوانين الفيزياء الحركية

تجميع لكافة القوانين الأساسية التي يحتاجها الطالب لحل المسائل.

#### 1. قوانين نيوتن للحركة
* **القانون الأول (القصور الذاتي):** الجسم الساكن يبقى ساكناً والمتحرك يستمر بحركته ما لم تؤثر عليه قوة خارجية.
* **القانون الثاني (F = m × a):** القوة تساوي الكتلة مضروبة في التسارع.
* **القانون الثالث (الفعل ورد الفعل):** لكل فعل قوة رد فعل مساوية له بالفي المقدار ومضادة بالاتجاه.

#### 2. حفظ الطاقة والميكانيكا
* الطاقة لا تفنى ولا تستحدث من العدم ولكن تتحول من شكل إلى آخر.
* الشغل (W) = القوة (F) × الإزاحة (d).`,
      keyTerms: [
        { term: 'Inertia (القصور الذاتي)', definition: 'مقاومة الجسم للتغير في حالته الحركية من السكون أو الحركة.' },
        { term: 'Acceleration (التسارع)', definition: 'معدل تغير السرعة بالنسبة للزمن.' },
        { term: 'Kinetic Energy (الطاقة الحركية)', definition: 'الطاقة التي يمتلكها الجسم بسبب حركته (E = 0.5 * m * v²).' }
      ]
    },
    lessons: [
      {
        id: 'lesson-phy-1',
        title: 'الدرس الأول: قوانين الحركة في خط مستقيم وتطبيقاتها',
        duration: '22 دقيقة',
        summary: `### ملخص معادلات الحركة بخط مستقيم

قوانين السرعة والتسارع المنتظم.`,
        keyTakeaways: ['تأكد دائماً من توحيد الوحدات إلى النظام الدولي SI Units'],
        flashcards: [
          {
            id: 'fc-phy-1',
            question: 'ما هي وحدة قياس القوة في النظام الدولي؟',
            answer: 'النيوتن (Newton) وتكافئ (kg·m/s²).',
            tag: 'وحدات'
          }
        ],
        quiz: [
          {
            id: 'q-phy-1',
            question: 'إذا تضاعفت كتلة جسم مع ثبات القوة المؤثرة عليه، ماذا يحدث للتسارع؟',
            options: [
              'يتضاعف مرتين',
              'ينخفض إلى النصف',
              'يبقى كما هو دون تغيير',
              'ينعدم تماماً'
            ],
            correctAnswerIndex: 1,
            explanation: 'حسب قانون نيوتن الثاني (a = F/m)، العلاقة عكسية بين الكتلة والتسارع عند ثبات القوة.'
          }
        ]
      },
      {
        id: 'lesson-phy-2',
        title: 'الدرس الثاني: الشغل والطاقة وتحولات الطاقة الميكانيكية',
        duration: '28 دقيقة',
        summary: `### ملخص قانون حفظ الطاقة الميكانيكية

طريقة حساب الشغل والطاقة الكامنة والطاقة الحركية.`,
        keyTakeaways: ['الشغل ينعدم إذا كانت القوة عمودية على اتجاه الحركة'],
        flashcards: [],
        quiz: []
      }
    ]
  }
];
