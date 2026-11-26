import { Subject } from '../../types';

export const CHEM_SUBJECT: Subject = {
  id: 'chem-1',
  title: 'الكيمياء 1',
  iconName: 'FlaskConical',
  semester: 'الفصل الأول',
  unitsCount: 5,
  lessonsCount: 17,
  questionsCount: 47,
  description: 'مقدمة في الكيمياء، المادة والخواص والتغيرات، تركيب الذرة، التفاعلات الكيميائية، والمول.',
  color: '#1A1A1A',
  units: [
    {
      id: 'chem-u1',
      subjectId: 'chem-1',
      title: 'الفصل الأول: مقدمة في الكيمياء',
      order: 1,
      description: 'قصة مادتين، الكيمياء والمادة، والطرائق العلمية والسلامة في المختبر.',
      lessons: [
        {
          id: 'chem-u1-l0',
          subjectId: 'chem-1',
          unitId: 'chem-u1',
          title: 'قصة مادتين (الأوزون ومركبات CFCs)',
          titleEn: 'A Story of Two Substances',
          order: 1,
          duration: '20 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=k_gJd_j21u8',
          teacherName: 'أ. معاذ الشلال / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'تعتبر طبقة الأوزون درعاً واقياً للأرض من الأشعة فوق البنفسجية، ومركبات الكلوروفلوروكربون تهدد استقرارها.',
          summaryContent: `**طبقة الأوزون (O3):**
تتكون في طبقة الستراتوسفير عندما تتفاعل جزيئات الأكسجين O2 مع الأشعة فوق البنفسجية UV لتكوين غاز الأوزون O3.
• المعدل الطبيعي للأوزون هو 300 دبلسون (DU).
• ثقب الأوزون هو تقلص سمك طبقة الأوزون فوق القارة القطبية الجنوبية.

**مركبات الكلوروفلوروكربون (CFCs):**
مادة مكونة من الكلور والفلور والكربون، طورها توماس ميجلي عام 1928 لاستخدامها كمبردات آمنة وغير سامة في الثلاجات وبخاخات الرذاذ، ثم تبين تأثيرها التدميري لطبقة الأوزون.`,
          learningObjectives: [
            'شرح كيفية تكون غاز الأوزون وأهميته للحياة على الأرض.',
            'توضيح الاستخدامات الأصلية لمركبات CFCs وسبب حظرها عالمياً.'
          ],
          keyTakeaways: [
            'الأوزون يتكون من 3 ذرات أكسجين في طبقة الستراتوسفير.',
            'مركبات CFCs تفكك جزيئات الأوزون مسببة ثقب الأوزون.'
          ],
          flashcards: [
            {
              id: 'fc-c-u1-1',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1-l0',
              question: 'أين تتكون طبقة الأوزون في الغلاف الجوي؟',
              answer: 'في طبقة الستراتوسفير (Stratosphere).',
              tag: 'الغلاف الجوي'
            }
          ],
          questions: [
            {
              id: 'q-c-u1-1',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1-l0',
              question: 'ما الوحدة القياسية المستخدمة لقياس كمية غاز الأوزون في الجو؟',
              type: 'mcq',
              options: ['دوبسون (DU)', 'نيوتن (N)', 'باسكال (Pa)', 'مول (mol)'],
              correctAnswer: 0,
              explanation: 'تقاس كمية الأوزون بوحدة دوبسون (Dobson Unit - DU) والمعدل الطبيعي 300 DU.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u1-i0op-1',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1',
              question: 'أي الكميات الفيزيائية التالية تُعتبر كمية متجهة؟',
              type: 'mcq',
              options: ['السرعة المتجهة', 'المسافة', 'الكتلة', 'الزمن'],
              correctAnswer: 0,
              explanation: 'الكمية المتجهة تتطلب تحديد المقدار والاتجاه معاً مثل السرعة المتجهة والإزاحة والتسارع.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u1-i0op-2',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1',
              question: 'درجة إتقان القياس وتطابق القراءات المتكررة تُسمى:',
              type: 'mcq',
              options: ['الدقة (Precision)', 'الضبط (Accuracy)', 'الفرضية', 'القانون'],
              correctAnswer: 0,
              explanation: 'الدقة تعبر عن درجة إتقان القياس ومدى تقارب النتائج المتكررة من بعضها البعض.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u1-i0op-3',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1',
              question: 'وحدة قياس القوة في النظام الدولي للوحدات (SI) هي:',
              type: 'mcq',
              options: ['النيوتن (N)', 'الجول (J)', 'الكيلوجرام (kg)', 'المتر/ثانية'],
              correctAnswer: 0,
              explanation: 'النيوتن هو وحدة القوة المشتقة في النظام الدولي، حيث 1 N = 1 kg·m/s².',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-chem-1-wj6-1',
              subjectId: 'chem-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'العدد الذري لأي عنصر يمثل عدد:',
              type: 'mcq',
              options: ['البروتونات في النواة', 'النيوترونات فقط', 'الإلكترونات والنيوترونات معاً', 'البروتونات والنيوترونات'],
              correctAnswer: 0,
              explanation: 'العدد الذري (Z) يساوي عدد البروتونات في نواة الذرة، وهو الهوية المميزة لكل عنصر.',
              difficulty: 'easy'
            }
          ]
        },
        {
          id: 'chem-u1-l1',
          subjectId: 'chem-1',
          unitId: 'chem-u1',
          title: 'خواص المادة وتغيراتها',
          titleEn: 'Properties and Changes of Matter',
          order: 2,
          duration: '22 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=PA-Bgu5QMV0',
          teacherName: 'أ. محمد زيادة / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'المادة هي كل ما له كتلة ويشغل شغلاً في الفراغ، وتتغير فيزيائياً وكيميائياً.',
          summaryContent: `**التغير الفيزيائي vs التغير الكيميائي:**
• **التغير الفيزيائي:** يتغير شكل المادة أو حالتها دون تغيير تركيبه الكيميائي (مثل: انصهار الثلج، تمزيق الورق).
• **التغير الكيميائي:** يتضمن تحول مادة أو أكثر إلى مواد جديدة بتركيب كيميائي مختلف (مثل: صدأ الحديد، احتراق الخشب).

**دلائل حدوث التغير الكيميائي:**
1. تغير اللون.
2. تصاعد غاز أو انبعاث رائحة.
3. تكوّن راسب صلب.
4. تغير الحرارة أو انبعاث ضوء.

**قانون حفظ الكتلة:**
الكتلة لا تفنى ولا تستحدث في التفاعل الكيميائي، بل تتغير من شكل لآخر (كتلة المتفاعلات = كتلة النواتج).`,
          learningObjectives: [
            'التمييز بين التغيرات الفيزيائية والتغيرات الكيميائية للمادة.',
            'تطبيق قانون حفظ الكتلة في الحسابات والتفاعلات الكيميائية.'
          ],
          keyTakeaways: [
            'في التغير الكيميائي تنشأ مواد جديدة تماماً.',
            'قانون حفظ الكتلة ينطبق على جميع التفاعلات الكيميائية.',
            'الانصهار والغليان تغيرات فيزيائية وليست كيميائية.'
          ],
          formulas: [
            {
              name: 'قانون حفظ الكتلة',
              formula: 'كتلة المتفاعلات = كتلة النواتج',
              explanation: 'إجمالي كتلة المواد الدخلة في التفاعل يساوي كتلة المواد الناتجة.'
            }
          ],
          keyToMemorize: [
            'صدأ الحديد، الاحتراق، التعفن = تغيرات كيميائية.',
            'الانصهار، التكثف، التبخر، التسامي = تغيرات فيزيائية.'
          ],
          flashcards: [
            {
              id: 'fc-c1-1',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1-l1',
              question: 'ما الفرق الأساسي بين التغير الفيزيائي والتغير الكيميائي؟',
              answer: 'التغير الكيميائي ينتج مواد جديدة ذات خواص مختلفة، بينما التغير الفيزيائي يغير الحالة أو الشكل فقط.',
              tag: 'مفاهيم كيميائية'
            },
            {
              id: 'fc-c1-2',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1-l1',
              question: 'ما ينص عليه قانون حفظ الكتلة؟',
              answer: 'الكتلة لا تفنى ولا تستحدث أثناء التفاعل الكيميائي (كتلة المتفاعلات = كتلة النواتج).',
              tag: 'قوانين الكيمياء'
            }
          ],
          questions: [
            {
              id: 'q-c1-l1-1',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1-l1',
              question: 'أي مما يلي يُعد مثالاً على تغير كيميائي؟',
              type: 'mcq',
              options: ['انصهار قالب الجليد', 'صدأ مسمار من الحديد', 'تقطيع الخشب', 'غليان الماء'],
              correctAnswer: 1,
              explanation: 'صدأ الحديد ينتج مادة جديدة (أكسيد الحديد)، بينما الباقي تغيرات فيزيائية.',
              difficulty: 'easy'
            },
            {
              id: 'q-c1-l1-2',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1-l1',
              question: 'إذا تفاعل 10g من الهيدروجين مع 80g من الأكسجين لتكوين الماء، فإن كتلة الماء الناتجة تساوي ___ جرام.',
              type: 'fill-blank',
              correctAnswer: '90',
              explanation: 'حسب قانون حفظ الكتلة: كتلة النواتج = كتلة المتفاعلات = 10 + 80 = 90g.',
              difficulty: 'medium'
            },
            {
              id: 'q-c1-l1-3',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1-l1',
              question: 'تبخر الماء وتحوله إلى بخار يعتبر تغيراً كيميائياً.',
              type: 'true-false',
              options: ['صواب', 'خطأ'],
              correctAnswer: false,
              explanation: 'خطأ، تبخر الماء هو تغير فيزيائي لحالة المادة دون تغير التركيب الكيميائي (H2O).',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u1-i0op-1',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1',
              question: 'أي التغيرات التالية يُعتبر تغيراً كيميائياً؟',
              type: 'mcq',
              options: ['صدأ الحديد', 'انصهار الجليد', 'تقطيع الورق', 'تبخر الماء'],
              correctAnswer: 0,
              explanation: 'صدأ الحديد ينتج مادة جديدة تماماً (أكسيد الحديد)، بينما الانصهار والتبخر والتقطيع تغيرات فيزيائية.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u1-i0op-2',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1',
              question: 'ينص قانون حفظ الكتلة على أن الكتلة أثناء التفاعل الكيميائي:',
              type: 'mcq',
              options: ['لا تفنى ولا تُستحدث', 'تزداد بمقدار النصف', 'تقل بسبب الحرارة', 'تتضاعف'],
              correctAnswer: 0,
              explanation: 'كتلة المواد المتفاعلة تساوي دائماً كتلة المواد الناتجة من التفاعل في نظام مغلق.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u1-i0op-3',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1',
              question: 'الجسيمات ذات الشحنة السالبة التي تدور حول نواة الذرة هي:',
              type: 'mcq',
              options: ['الإلكترونات', 'البروتونات', 'النيوترونات', 'الفوتونات'],
              correctAnswer: 0,
              explanation: 'الإلكترونات جسيمات سالبة الشحنة وكتلتها مهملة مقارنة بالبروتونات والنيوترونات في النواة.',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-chem-1-wj6-2',
              subjectId: 'chem-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'ذرات العنصر نفسه التي تختلف في عدد النيوترونات تُسمى:',
              type: 'mcq',
              options: ['النظائر (Isotopes)', 'الأيونات', 'الجزيئات', 'المركبات'],
              correctAnswer: 0,
              explanation: 'النظائر هي ذرات لنفس العنصر لها نفس عدد البروتونات لكنها تختلف في عدد النيوترونات وبالتالي في العدد الكتلي.',
              difficulty: 'easy'
            }
          ]
        },
        {
          id: 'chem-u1-l2',
          subjectId: 'chem-1',
          unitId: 'chem-u1',
          title: 'الطرائق العلمية والسلامة في المختبر',
          titleEn: 'Scientific Methods and Lab Safety',
          order: 3,
          duration: '18 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=k_gJd_j21u8',
          teacherName: 'أ. إبراهيم الشمري / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'تتبع الكيمياء الطريقة العلمية: الملاحظة، الفرضية، التجربة، والاستنتاج. والسلامة في المختبر ركيزة أولى.',
          summaryContent: `**خطوات الطريقة العلمية:**
1. **البيانات النوعية (Qualitative):** معلومات تصف اللون أو الرائحة أو الشكل.
2. **البيانات الكمية (Quantitative):** معلومات رقمية مقاسة (كتلة، حجم، درجة حرارة).
3. **الفرضية (Hypothesis):** تفسير مؤقت لظاهرة ما قابل للاختبار.
4. **المتغير المستقل:** المتغير الذي يخطط الباحث لتغييره.
5. **المتغير التابع:** قيمته تتغير تبعاً لتغير المتغير المستقل.
6. **الضابط (Control):** معيار للمقارنة في التجربة.`,
          learningObjectives: [
            'التمييز بين البيانات النوعية والكمية.',
            'تحديد المتغير المستقل والتابع والضابط في التجارب.'
          ],
          keyTakeaways: [
            'البيانات الكمية تحتوي دائماً على أرقام ووحدات قياس.',
            'الفرضية تصبح نظرية بعد دعمها بتجارب متكررة مستفيضة.'
          ],
          flashcards: [
            {
              id: 'fc-c-u1-2',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1-l2',
              question: 'ما هو المتغير التابع في التجربة؟',
              answer: 'هو المتغير الذي تتغير قيمته استجابة لتغير المتغير المستقل.',
              tag: 'الطريقة العلمية'
            }
          ],
          questions: [
            {
              id: 'q-c-u1-2',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1-l2',
              question: '"كثافة عينة النحاس تساوي 8.96 g/cm³" تعتبر هذه المعلومة بياناً:',
              type: 'mcq',
              options: ['كمياً', 'نوعياً', 'استنتاجياً', 'فرضياً'],
              correctAnswer: 0,
              explanation: 'تحتوي على رقم ووحدة قياس دقيقة إذن هي بيان كمي (Quantitative).',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u1-i0op-1',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1',
              question: 'أي الكميات الفيزيائية التالية تُعتبر كمية متجهة؟',
              type: 'mcq',
              options: ['السرعة المتجهة', 'المسافة', 'الكتلة', 'الزمن'],
              correctAnswer: 0,
              explanation: 'الكمية المتجهة تتطلب تحديد المقدار والاتجاه معاً مثل السرعة المتجهة والإزاحة والتسارع.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u1-i0op-2',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1',
              question: 'درجة إتقان القياس وتطابق القراءات المتكررة تُسمى:',
              type: 'mcq',
              options: ['الدقة (Precision)', 'الضبط (Accuracy)', 'الفرضية', 'القانون'],
              correctAnswer: 0,
              explanation: 'الدقة تعبر عن درجة إتقان القياس ومدى تقارب النتائج المتكررة من بعضها البعض.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u1-i0op-3',
              subjectId: 'chem-1',
              unitId: 'chem-u1',
              lessonId: 'chem-u1',
              question: 'وحدة قياس القوة في النظام الدولي للوحدات (SI) هي:',
              type: 'mcq',
              options: ['النيوتن (N)', 'الجول (J)', 'الكيلوجرام (kg)', 'المتر/ثانية'],
              correctAnswer: 0,
              explanation: 'النيوتن هو وحدة القوة المشتقة في النظام الدولي، حيث 1 N = 1 kg·m/s².',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-chem-1-wj6-3',
              subjectId: 'chem-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'العدد الذري لأي عنصر يمثل عدد:',
              type: 'mcq',
              options: ['البروتونات في النواة', 'النيوترونات فقط', 'الإلكترونات والنيوترونات معاً', 'البروتونات والنيوترونات'],
              correctAnswer: 0,
              explanation: 'العدد الذري (Z) يساوي عدد البروتونات في نواة الذرة، وهو الهوية المميزة لكل عنصر.',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'chem-u2',
      subjectId: 'chem-1',
      title: 'الفصل الثاني: المادة - الخواص والتغيرات',
      order: 2,
      description: 'المخاليط، العناصر والمركبات، وقوانين النسب الثابتة والمتضاعفة.',
      lessons: [
        {
          id: 'chem-u2-l0',
          subjectId: 'chem-1',
          unitId: 'chem-u2',
          title: 'المخاليط وتصنيفها وطرق فصلها',
          titleEn: 'Mixtures and Separation Techniques',
          order: 1,
          duration: '24 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=8lKz9T0G2o0',
          teacherName: 'عين دروس / أ. محمد زيادة',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'المخلوط مزيج من مادتين أو أكثر تحتفظ فيه كل مادة بخواصها الأصلية، ويفصل بطرق فيزيائية.',
          summaryContent: `**أنواع المخاليط:**
1. **مخلوط متجانس (محلول):** له تركيب ثابت وخواص منتظمة ولا يمكن تمييز مكوناته (مثل: ماء البحر، سبائك الفولاذ).
2. **مخلوط غير متجانس:** لا تمتزج مكوناته بانتظام ويمكن تمييزها بالعين (مثل: السلطة، الرمل والماء).

**طرق فصل المخاليط:**
• **الترشيح (Filtration):** لفصل مادة صلبة غير ذائبة عن سائل باستخدام حاجز مسامي.
• **التقطير (Distillation):** لفصل سوائل متجانسة بالاعتماد على الاختلاف في درجات غليانها.
• **التبلور (Crystallization):** للحصول على مادة صلبة نقية من محلولها المشبع.
• **التسامي (Sublimation):** لفصل مادة صلبة تتحول مباشرة إلى غاز دون المرور بالحالة السائلة.
• **الكروماتوجرافيا (Chromatography):** لفصل مكونات الحبر والأصباغ بالاعتماد على قدرتها على الحركة عبر وسط.`,
          learningObjectives: [
            'المقارنة بين المخاليط المتجانسة وغير المتجانسة.',
            'اختيار الطريقة الفيزيائية المناسبة لفصل مكونات أي خليط.'
          ],
          keyTakeaways: [
            'السبائك المعدنية تعتبر مخاليط متجانسة من الفلزات.',
            'فصل المخاليط يعتمد كلياً على الفروق في الخواص الفيزيائية.'
          ],
          flashcards: [
            {
              id: 'fc-c-u2-1',
              subjectId: 'chem-1',
              unitId: 'chem-u2',
              lessonId: 'chem-u2-l0',
              question: 'ما هي الطريقة الأنسب لفصل سائلين يختلفان في درجات الغليان؟',
              answer: 'التقطير (Distillation).',
              tag: 'طرق الفصل'
            }
          ],
          questions: [
            {
              id: 'q-c-u2-1',
              subjectId: 'chem-1',
              unitId: 'chem-u2',
              lessonId: 'chem-u2-l0',
              question: 'أي الطرق التالية تُستخدم لفصل مكونات الحبر الملون؟',
              type: 'mcq',
              options: ['الكروماتوجرافيا', 'الترشيح', 'التقطير', 'التسامي'],
              correctAnswer: 0,
              explanation: 'الكروماتوجرافيا (فصل الألوان) هي التقنية المعتمدة لفصل الأصباغ والأحبار.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u2-i0op-1',
              subjectId: 'chem-1',
              unitId: 'chem-u2',
              lessonId: 'chem-u2',
              question: 'أي التغيرات التالية يُعتبر تغيراً كيميائياً؟',
              type: 'mcq',
              options: ['صدأ الحديد', 'انصهار الجليد', 'تقطيع الورق', 'تبخر الماء'],
              correctAnswer: 0,
              explanation: 'صدأ الحديد ينتج مادة جديدة تماماً (أكسيد الحديد)، بينما الانصهار والتبخر والتقطيع تغيرات فيزيائية.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u2-i0op-2',
              subjectId: 'chem-1',
              unitId: 'chem-u2',
              lessonId: 'chem-u2',
              question: 'ينص قانون حفظ الكتلة على أن الكتلة أثناء التفاعل الكيميائي:',
              type: 'mcq',
              options: ['لا تفنى ولا تُستحدث', 'تزداد بمقدار النصف', 'تقل بسبب الحرارة', 'تتضاعف'],
              correctAnswer: 0,
              explanation: 'كتلة المواد المتفاعلة تساوي دائماً كتلة المواد الناتجة من التفاعل في نظام مغلق.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u2-i0op-3',
              subjectId: 'chem-1',
              unitId: 'chem-u2',
              lessonId: 'chem-u2',
              question: 'الجسيمات ذات الشحنة السالبة التي تدور حول نواة الذرة هي:',
              type: 'mcq',
              options: ['الإلكترونات', 'البروتونات', 'النيوترونات', 'الفوتونات'],
              correctAnswer: 0,
              explanation: 'الإلكترونات جسيمات سالبة الشحنة وكتلتها مهملة مقارنة بالبروتونات والنيوترونات في النواة.',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-chem-1-wj6-4',
              subjectId: 'chem-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'ذرات العنصر نفسه التي تختلف في عدد النيوترونات تُسمى:',
              type: 'mcq',
              options: ['النظائر (Isotopes)', 'الأيونات', 'الجزيئات', 'المركبات'],
              correctAnswer: 0,
              explanation: 'النظائر هي ذرات لنفس العنصر لها نفس عدد البروتونات لكنها تختلف في عدد النيوترونات وبالتالي في العدد الكتلي.',
              difficulty: 'easy'
            }
          ]
        },
        {
          id: 'chem-u2-l2',
          subjectId: 'chem-1',
          unitId: 'chem-u2',
          title: 'العناصر والمركبات وقوانين النسب',
          titleEn: 'Elements, Compounds and Laws of Definite Proportions',
          order: 2,
          duration: '23 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=0wQ7p0T5f6k',
          teacherName: 'عين دروس / أ. إبراهيم الشمري',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'العنصر مادة نقية لا يمكن تجزئتها، والمركب اتحاد كيميائي لعنصرين أو أكثر بنسب كتلية ثابتة.',
          summaryContent: `**قانون النسب الثابتة (Proust):**
المركب يتكون دائماً من العناصر نفسها بنسب كتلية ثابتة مهما اختلفت كمية العينة أو طريقة تحضيرها.
• النسبة المئوية بالكتلة = (كتلة العنصر / كتلة المركب) × 100%

**قانون النسب المتضاعفة (Dalton):**
عند تكوّن مركبات مختلفة من العناصر نفسها، فإن كتل أحد العنصرين التي تتحد مع كتلة ثابتة من العنصر الآخر تكون في صورة نسب عددية صحيحة بسيطة (مثل H2O و H2O2).`,
          learningObjectives: [
            'حساب النسبة المئوية بالكتلة لعناصر المركب.',
            'التطبيق والمقارنة بين قانون النسب الثابتة وقانون النسب المتضاعفة.'
          ],
          keyTakeaways: [
            'الماء النقي يحتوي دائماً على 11.2% هيدروجين و 88.8% أكسجين بالكتلة.'
          ],
          flashcards: [
            {
              id: 'fc-c-u2-2',
              subjectId: 'chem-1',
              unitId: 'chem-u2',
              lessonId: 'chem-u2-l2',
              question: 'ما هو قانون النسب الثابتة؟',
              answer: 'المركب يتكون دائماً من العناصر نفسها بنسب كتلية ثابتة مهما اختلفت كميته.',
              tag: 'قوانين النسب'
            }
          ],
          questions: [
            {
              id: 'q-c-u2-2',
              subjectId: 'chem-1',
              unitId: 'chem-u2',
              lessonId: 'chem-u2-l2',
              question: 'تكوّن أول أكسيد الكربون (CO) وثاني أكسيد الكربون (CO2) من الكربون والأكسجين يوضح قانون:',
              type: 'mcq',
              options: ['النسب المتضاعفة', 'النسب الثابتة', 'حفظ الكتلة', 'الغاز المثالي'],
              correctAnswer: 0,
              explanation: 'تكون مركبات مختلفة من نفس العنصرين بنسب عددية بسيطة (1:2) يوضح قانون النسب المتضاعفة.',
              difficulty: 'medium'
            },
            {
              id: 'q-extra-chem-1-chem-u2-i0op-1',
              subjectId: 'chem-1',
              unitId: 'chem-u2',
              lessonId: 'chem-u2',
              question: 'أي التغيرات التالية يُعتبر تغيراً كيميائياً؟',
              type: 'mcq',
              options: ['صدأ الحديد', 'انصهار الجليد', 'تقطيع الورق', 'تبخر الماء'],
              correctAnswer: 0,
              explanation: 'صدأ الحديد ينتج مادة جديدة تماماً (أكسيد الحديد)، بينما الانصهار والتبخر والتقطيع تغيرات فيزيائية.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u2-i0op-2',
              subjectId: 'chem-1',
              unitId: 'chem-u2',
              lessonId: 'chem-u2',
              question: 'ينص قانون حفظ الكتلة على أن الكتلة أثناء التفاعل الكيميائي:',
              type: 'mcq',
              options: ['لا تفنى ولا تُستحدث', 'تزداد بمقدار النصف', 'تقل بسبب الحرارة', 'تتضاعف'],
              correctAnswer: 0,
              explanation: 'كتلة المواد المتفاعلة تساوي دائماً كتلة المواد الناتجة من التفاعل في نظام مغلق.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u2-i0op-3',
              subjectId: 'chem-1',
              unitId: 'chem-u2',
              lessonId: 'chem-u2',
              question: 'الجسيمات ذات الشحنة السالبة التي تدور حول نواة الذرة هي:',
              type: 'mcq',
              options: ['الإلكترونات', 'البروتونات', 'النيوترونات', 'الفوتونات'],
              correctAnswer: 0,
              explanation: 'الإلكترونات جسيمات سالبة الشحنة وكتلتها مهملة مقارنة بالبروتونات والنيوترونات في النواة.',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-chem-1-wj6-5',
              subjectId: 'chem-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'العدد الذري لأي عنصر يمثل عدد:',
              type: 'mcq',
              options: ['البروتونات في النواة', 'النيوترونات فقط', 'الإلكترونات والنيوترونات معاً', 'البروتونات والنيوترونات'],
              correctAnswer: 0,
              explanation: 'العدد الذري (Z) يساوي عدد البروتونات في نواة الذرة، وهو الهوية المميزة لكل عنصر.',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'chem-u3',
      subjectId: 'chem-1',
      title: 'الفصل الثالث: تركيب الذرة والنظائر',
      order: 3,
      description: 'الأفكار القديمة، اكتشاف الجسيمات دون الذرية، الأعداد الذرية، والتحلل الإشعاعي.',
      lessons: [
        {
          id: 'chem-u2-l1',
          subjectId: 'chem-1',
          unitId: 'chem-u3',
          title: 'مكونات الذرة والنظائر',
          titleEn: 'Structure of the Atom and Isotopes',
          order: 1,
          duration: '25 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=Mo8Rs6Ix__0',
          teacherName: 'عين دروس / أ. إبراهيم الشمري',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'تتكون الذرة من نواة صغيرة كثيفة تحتوى بروتونات ونيوترونات، تدور حولها الإلكترونات.',
          summaryContent: `**الجسيمات الذرية:**
• **البروتون (p⁺):** موجب الشحنة، داخل النواة.
• **النيوترون (n⁰):** متعادل الشحنة، داخل النواة.
• **الإلكترون (e⁻):** سالب الشحنة، يدور في السحابة الإلكترونية حول النواة.

**العدد الذري وعدد الكتلة:**
• **العدد الذري (Z):** عدد البروتونات في النواة (ويساوي عدد الإلكترونات في الذرة المتعادلة).
• **عدد الكتلة (A):** مجموع عدد البروتونات والنيوترونات (A = Z + N).
• **النظائر:** ذرات لنفس العنصر تتفق في العدد الذري وتختلف في عدد الكتلة بسب اختلاف النيوترونات.`,
          learningObjectives: [
            'التعرف على خصائص ومواقع الإلكترونات والبروتونات والنيوترونات.',
            'حساب العدد الذري والكتلي وعدد النيوترونات لأي نظير.'
          ],
          keyTakeaways: [
            'العدد الذري يحدد هوية العنصر ولا يتغير.',
            'النظائر تشترك في الخواص الكيميائية لأن لها نفس عدد الإلكترونات.'
          ],
          formulas: [
            {
              name: 'عدد الكتلة A',
              formula: 'عدد الكتلة (A) = عدد البروتونات (Z) + عدد النيوترونات (N)',
              explanation: 'حساب إجمالي الجسيمات داخل النواة.'
            }
          ],
          flashcards: [
            {
              id: 'fc-c2-1',
              subjectId: 'chem-1',
              unitId: 'chem-u3',
              lessonId: 'chem-u2-l1',
              question: 'ما هي النظائر؟',
              answer: 'ذرات لنفس العنصر لها نفس العدد الذري وتختلف في عدد النيوترونات (وعدد الكتلة).',
              tag: 'تركيب الذرة'
            }
          ],
          questions: [
            {
              id: 'q-c2-l1-1',
              subjectId: 'chem-1',
              unitId: 'chem-u3',
              lessonId: 'chem-u2-l1',
              question: 'عنصر ذريته احتوت على 11 بروتون و 12 نيوترون، ما هو عدد الكتلة لهذه الذرة؟',
              type: 'mcq',
              options: ['11', '12', '23', '1'],
              correctAnswer: 2,
              explanation: 'عدد الكتلة = عدد البروتونات + عدد النيوترونات = 11 + 12 = 23.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u3-i0op-1',
              subjectId: 'chem-1',
              unitId: 'chem-u3',
              lessonId: 'chem-u3',
              question: 'أي التغيرات التالية يُعتبر تغيراً كيميائياً؟',
              type: 'mcq',
              options: ['صدأ الحديد', 'انصهار الجليد', 'تقطيع الورق', 'تبخر الماء'],
              correctAnswer: 0,
              explanation: 'صدأ الحديد ينتج مادة جديدة تماماً (أكسيد الحديد)، بينما الانصهار والتبخر والتقطيع تغيرات فيزيائية.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u3-i0op-2',
              subjectId: 'chem-1',
              unitId: 'chem-u3',
              lessonId: 'chem-u3',
              question: 'ينص قانون حفظ الكتلة على أن الكتلة أثناء التفاعل الكيميائي:',
              type: 'mcq',
              options: ['لا تفنى ولا تُستحدث', 'تزداد بمقدار النصف', 'تقل بسبب الحرارة', 'تتضاعف'],
              correctAnswer: 0,
              explanation: 'كتلة المواد المتفاعلة تساوي دائماً كتلة المواد الناتجة من التفاعل في نظام مغلق.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u3-i0op-3',
              subjectId: 'chem-1',
              unitId: 'chem-u3',
              lessonId: 'chem-u3',
              question: 'الجسيمات ذات الشحنة السالبة التي تدور حول نواة الذرة هي:',
              type: 'mcq',
              options: ['الإلكترونات', 'البروتونات', 'النيوترونات', 'الفوتونات'],
              correctAnswer: 0,
              explanation: 'الإلكترونات جسيمات سالبة الشحنة وكتلتها مهملة مقارنة بالبروتونات والنيوترونات في النواة.',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-chem-1-wj6-6',
              subjectId: 'chem-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'ذرات العنصر نفسه التي تختلف في عدد النيوترونات تُسمى:',
              type: 'mcq',
              options: ['النظائر (Isotopes)', 'الأيونات', 'الجزيئات', 'المركبات'],
              correctAnswer: 0,
              explanation: 'النظائر هي ذرات لنفس العنصر لها نفس عدد البروتونات لكنها تختلف في عدد النيوترونات وبالتالي في العدد الكتلي.',
              difficulty: 'easy'
            }
          ]
        },
        {
          id: 'chem-u3-l2',
          subjectId: 'chem-1',
          unitId: 'chem-u3',
          title: 'الأنوية غير المستقرة والتحلل الإشعاعي',
          titleEn: 'Unstable Nuclei and Radioactive Decay',
          order: 2,
          duration: '22 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=5V7T5U8X7zQ',
          teacherName: 'عين دروس / أ. محمد زيادة',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'تطلق الأنوية غير المستقرة إشعاعات لتفقد طاقة وتصل إلى حالة الاستقرار، عبر تفاعلات نووية.',
          summaryContent: `**أنواع الإشعاعات النووية:**
1. **جسيمات ألفا (α):** تحتوي بروتونين ونيوترونين (نواة هيليوم He²⁺)، شحنتها +2، وقدرتها على النفاذ ضعيفة (توقفها ورقة).
2. **جسيمات بيتا (β):** إلكترونات سريعة شحنتها -1، وقدرتها على النفاذ متوسطة (توقفها صفيحة ألومنيوم).
3. **أشعة جاما (γ):** فوتونات طاقة كهرومغناطيسية عالية لا شحنة لها ولا كتلة، وقدرتها على الاختراق هائلة جداً (يوقفها رصاص سميك).`,
          learningObjectives: [
            'المقارنة بين جسيمات ألفا وبيتا وأشعة جاما من حيث الشحنة والكتلة والقدرة على النفاذ.',
            'تفسير أسباب عدم استقرار أنوية الذرات والنسبة بين النيوترونات والبروتونات.'
          ],
          keyTakeaways: [
            'أشعة جاما لا تغير العدد الذري أو الكتلي لأنها طاقة كهرومغناطيسية صرفة.',
            'انبعاث جسيم ألفا يقلل عدد الكتلة بمقدار 4 والعدد الذري بمقدار 2.'
          ],
          flashcards: [
            {
              id: 'fc-c-u3-2',
              subjectId: 'chem-1',
              unitId: 'chem-u3',
              lessonId: 'chem-u3-l2',
              question: 'ما هي جسيمات ألفا؟',
              answer: 'أنوية هيليوم تتكون من 2 بروتون و 2 نيوترون وتحمل شحنة ثنائية موجبة (+2).',
              tag: 'النشاط الإشعاعي'
            }
          ],
          questions: [
            {
              id: 'q-c-u3-2',
              subjectId: 'chem-1',
              unitId: 'chem-u3',
              lessonId: 'chem-u3-l2',
              question: 'أي الإشعاعات التالية يمتلك أعلى قدرة على النفاذ والاختراق؟',
              type: 'mcq',
              options: ['أشعة جاما', 'جسيمات ألفا', 'جسيمات بيتا', 'البروتونات'],
              correctAnswer: 0,
              explanation: 'أشعة جاما هي موجات كهرومغناطيسية ذات طاقة هائلة تمكنها من اختراق المواد الكثيفة كالرصاص.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u3-i0op-1',
              subjectId: 'chem-1',
              unitId: 'chem-u3',
              lessonId: 'chem-u3',
              question: 'أي التغيرات التالية يُعتبر تغيراً كيميائياً؟',
              type: 'mcq',
              options: ['صدأ الحديد', 'انصهار الجليد', 'تقطيع الورق', 'تبخر الماء'],
              correctAnswer: 0,
              explanation: 'صدأ الحديد ينتج مادة جديدة تماماً (أكسيد الحديد)، بينما الانصهار والتبخر والتقطيع تغيرات فيزيائية.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u3-i0op-2',
              subjectId: 'chem-1',
              unitId: 'chem-u3',
              lessonId: 'chem-u3',
              question: 'ينص قانون حفظ الكتلة على أن الكتلة أثناء التفاعل الكيميائي:',
              type: 'mcq',
              options: ['لا تفنى ولا تُستحدث', 'تزداد بمقدار النصف', 'تقل بسبب الحرارة', 'تتضاعف'],
              correctAnswer: 0,
              explanation: 'كتلة المواد المتفاعلة تساوي دائماً كتلة المواد الناتجة من التفاعل في نظام مغلق.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u3-i0op-3',
              subjectId: 'chem-1',
              unitId: 'chem-u3',
              lessonId: 'chem-u3',
              question: 'الجسيمات ذات الشحنة السالبة التي تدور حول نواة الذرة هي:',
              type: 'mcq',
              options: ['الإلكترونات', 'البروتونات', 'النيوترونات', 'الفوتونات'],
              correctAnswer: 0,
              explanation: 'الإلكترونات جسيمات سالبة الشحنة وكتلتها مهملة مقارنة بالبروتونات والنيوترونات في النواة.',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-chem-1-wj6-7',
              subjectId: 'chem-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'العدد الذري لأي عنصر يمثل عدد:',
              type: 'mcq',
              options: ['البروتونات في النواة', 'النيوترونات فقط', 'الإلكترونات والنيوترونات معاً', 'البروتونات والنيوترونات'],
              correctAnswer: 0,
              explanation: 'العدد الذري (Z) يساوي عدد البروتونات في نواة الذرة، وهو الهوية المميزة لكل عنصر.',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'chem-u4',
      subjectId: 'chem-1',
      title: 'الفصل الرابع: التفاعلات الكيميائية',
      order: 4,
      description: 'كتابة المعادلات، تصنيف التفاعلات، والتفاعلات في المحاليل المائية.',
      lessons: [
        {
          id: 'chem-u4-l1',
          subjectId: 'chem-1',
          unitId: 'chem-u4',
          title: 'تصنيف التفاعلات الكيميائية',
          titleEn: 'Classifying Chemical Reactions',
          order: 1,
          duration: '25 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=DVe9RNv1lg8',
          teacherName: 'عين دروس / أ. معاذ الشلال',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'تصنف التفاعلات الكيميائية إلى: تكوين، احتراق، تفكك، إحلال بسيط، وإحلال مزدوج.',
          summaryContent: `**أنواع التفاعلات الكيميائية:**
1. **تفاعل التكوين (Synthesis):** اتحاد مادتين أو أكثر لإنتاج مادة واحدة جديدة (A + B → AB).
2. **تفاعل الاحتراق (Combustion):** اتحاد المادة مع الأكسجين وإطلاق طاقة ضوئية وحرارية.
3. **تفاعل التفكك (Decomposition):** تفكك مركب واحد إلى عنصرين أو أكثر (AB → A + B).
4. **تفاعل الإحلال البسيط:** يحل عنصر أنشط محل عنصر أقل نشاطاً في مركب (A + BX → AX + B).
5. **تفاعل الإحلال المزدوج:** تبادل الأيونات بين مركبين (AX + BY → AY + BX).`,
          learningObjectives: [
            'تصنيف التفاعلات الكيميائية وكتابة معادلاتها الموزونة.',
            'استخدام سلسلة النشاط الكيميائي لتوقع حدوث تفاعلات الإحلال البسيط.'
          ],
          keyTakeaways: [
            'سلسلة النشاط الكيميائي تحدد قدرة الفلز على طرد فلز آخر في الإحلال البسيط.'
          ],
          flashcards: [
            {
              id: 'fc-c-u4-1',
              subjectId: 'chem-1',
              unitId: 'chem-u4',
              lessonId: 'chem-u4-l1',
              question: 'ما هو تفاعل التكوين؟',
              answer: 'تفاعل كيميائي تتحد فيه مادتان أو أكثر لتكوين مركب واحد فقط.',
              tag: 'أنواع التفاعلات'
            }
          ],
          questions: [
            {
              id: 'q-c-u4-1',
              subjectId: 'chem-1',
              unitId: 'chem-u4',
              lessonId: 'chem-u4-l1',
              question: 'التفاعل: 2Na + Cl2 → 2NaCl يُصنف كتفاعل:',
              type: 'mcq',
              options: ['تكوين', 'تفكك', 'إحلال بسيط', 'إحلال مزدوج'],
              correctAnswer: 0,
              explanation: 'اتحاد مادتين لتكوين مادة واحدة هو تفاعل تكوين (Synthesis).',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u4-i0op-1',
              subjectId: 'chem-1',
              unitId: 'chem-u4',
              lessonId: 'chem-u4',
              question: 'أي التغيرات التالية يُعتبر تغيراً كيميائياً؟',
              type: 'mcq',
              options: ['صدأ الحديد', 'انصهار الجليد', 'تقطيع الورق', 'تبخر الماء'],
              correctAnswer: 0,
              explanation: 'صدأ الحديد ينتج مادة جديدة تماماً (أكسيد الحديد)، بينما الانصهار والتبخر والتقطيع تغيرات فيزيائية.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u4-i0op-2',
              subjectId: 'chem-1',
              unitId: 'chem-u4',
              lessonId: 'chem-u4',
              question: 'ينص قانون حفظ الكتلة على أن الكتلة أثناء التفاعل الكيميائي:',
              type: 'mcq',
              options: ['لا تفنى ولا تُستحدث', 'تزداد بمقدار النصف', 'تقل بسبب الحرارة', 'تتضاعف'],
              correctAnswer: 0,
              explanation: 'كتلة المواد المتفاعلة تساوي دائماً كتلة المواد الناتجة من التفاعل في نظام مغلق.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u4-i0op-3',
              subjectId: 'chem-1',
              unitId: 'chem-u4',
              lessonId: 'chem-u4',
              question: 'الجسيمات ذات الشحنة السالبة التي تدور حول نواة الذرة هي:',
              type: 'mcq',
              options: ['الإلكترونات', 'البروتونات', 'النيوترونات', 'الفوتونات'],
              correctAnswer: 0,
              explanation: 'الإلكترونات جسيمات سالبة الشحنة وكتلتها مهملة مقارنة بالبروتونات والنيوترونات في النواة.',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-chem-1-wj6-8',
              subjectId: 'chem-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'ذرات العنصر نفسه التي تختلف في عدد النيوترونات تُسمى:',
              type: 'mcq',
              options: ['النظائر (Isotopes)', 'الأيونات', 'الجزيئات', 'المركبات'],
              correctAnswer: 0,
              explanation: 'النظائر هي ذرات لنفس العنصر لها نفس عدد البروتونات لكنها تختلف في عدد النيوترونات وبالتالي في العدد الكتلي.',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'chem-u5',
      subjectId: 'chem-1',
      title: 'الفصل الخامس: المول والحسابات الكيميائية',
      order: 5,
      description: 'المول وعدد أفوجادرو، الكتلة المولية، والصيغة الأولية والجزيئية.',
      lessons: [
        {
          id: 'chem-u5-l1',
          subjectId: 'chem-1',
          unitId: 'chem-u5',
          title: 'قياس المادة (المول وعدد أفوجادرو والكتلة المولية)',
          titleEn: 'Measuring Matter: The Mole and Molar Mass',
          order: 1,
          duration: '28 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=sLKbMdwqk6A',
          teacherName: 'عين دروس / أ. محمد زيادة',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'المول هو وحدة النظام الدولي لقياس كمية المادة، ويحتوي على 6.022 × 10²³ جسيم (عدد أفوجادرو).',
          summaryContent: `**مفهوم المول:**
المول الواحد من أي مادة يحتوي على عدد ثابت من الجسيمات يُسمى **عدد أفوجادرو (N_A)**:
N_A = 6.022 × 10²³ جسيم/مول

**الكتلة المولية (Molar Mass):**
هي الكتلة بالجرامات لمول واحد من أي مادة نقية (g/mol)، وتساوي عددياً الكتلة الذرية الموجودة في الجدول الدوري.
• عدد المولات (n) = الكتلة بالجرام (m) / الكتلة المولية (M)`,
          learningObjectives: [
            'التحويل بين عدد المولات وعدد الجسيمات باستخدام عدد أفوجادرو.',
            'حساب الكتلة المولية للمركبات والعناصر والتحويل بين الكتلة والمولات.'
          ],
          keyTakeaways: [
            'المول يربط بين العالم المجهري (الذرات) والعالم المرئي (الجرامات بالمختبر).'
          ],
          formulas: [
            {
              name: 'قانون عدد المولات',
              formula: 'n = m / M',
              explanation: 'عدد المولات = الكتلة بالجرام ÷ الكتلة المولية'
            }
          ],
          flashcards: [
            {
              id: 'fc-c-u5-1',
              subjectId: 'chem-1',
              unitId: 'chem-u5',
              lessonId: 'chem-u5-l1',
              question: 'كم يبلغ عدد أفوجادرو؟',
              answer: '6.022 × 10²³ جسيم في كل مول.',
              tag: 'المول'
            }
          ],
          questions: [
            {
              id: 'q-c-u5-1',
              subjectId: 'chem-1',
              unitId: 'chem-u5',
              lessonId: 'chem-u5-l1',
              question: 'كم عدد المولات في 24g من الكربون (الكتلة المولية للكربون = 12 g/mol)؟',
              type: 'mcq',
              options: ['2 مول', '1 مول', '0.5 مول', '24 مول'],
              correctAnswer: 0,
              explanation: 'عدد المولات = الكتلة ÷ الكتلة المولية = 24 / 12 = 2 mol.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u5-i0op-1',
              subjectId: 'chem-1',
              unitId: 'chem-u5',
              lessonId: 'chem-u5',
              question: 'أي الكميات الفيزيائية التالية تُعتبر كمية متجهة؟',
              type: 'mcq',
              options: ['السرعة المتجهة', 'المسافة', 'الكتلة', 'الزمن'],
              correctAnswer: 0,
              explanation: 'الكمية المتجهة تتطلب تحديد المقدار والاتجاه معاً مثل السرعة المتجهة والإزاحة والتسارع.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u5-i0op-2',
              subjectId: 'chem-1',
              unitId: 'chem-u5',
              lessonId: 'chem-u5',
              question: 'درجة إتقان القياس وتطابق القراءات المتكررة تُسمى:',
              type: 'mcq',
              options: ['الدقة (Precision)', 'الضبط (Accuracy)', 'الفرضية', 'القانون'],
              correctAnswer: 0,
              explanation: 'الدقة تعبر عن درجة إتقان القياس ومدى تقارب النتائج المتكررة من بعضها البعض.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-chem-1-chem-u5-i0op-3',
              subjectId: 'chem-1',
              unitId: 'chem-u5',
              lessonId: 'chem-u5',
              question: 'وحدة قياس القوة في النظام الدولي للوحدات (SI) هي:',
              type: 'mcq',
              options: ['النيوتن (N)', 'الجول (J)', 'الكيلوجرام (kg)', 'المتر/ثانية'],
              correctAnswer: 0,
              explanation: 'النيوتن هو وحدة القوة المشتقة في النظام الدولي، حيث 1 N = 1 kg·m/s².',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-chem-1-wj6-9',
              subjectId: 'chem-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'العدد الذري لأي عنصر يمثل عدد:',
              type: 'mcq',
              options: ['البروتونات في النواة', 'النيوترونات فقط', 'الإلكترونات والنيوترونات معاً', 'البروتونات والنيوترونات'],
              correctAnswer: 0,
              explanation: 'العدد الذري (Z) يساوي عدد البروتونات في نواة الذرة، وهو الهوية المميزة لكل عنصر.',
              difficulty: 'easy'
            }
          ]
        }
      ]
    }
  ]
};
