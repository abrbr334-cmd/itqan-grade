import { Subject } from '../../types';

export const MATH_SUBJECT: Subject = {
  id: 'math-1',
  title: 'الرياضيات 1',
  iconName: 'Calculator',
  semester: 'الفصل الأول',
  unitsCount: 4,
  lessonsCount: 27,
  questionsCount: 76,
  description: 'التبرير والبرهان، التوازي والتعامد، المثلثات المتطابقة، والعلاقات في المثلث في منهج أول ثانوي مسارات.',
  color: '#1A1A1A',
  units: [
    {
      id: 'math-u1',
      subjectId: 'math-1',
      title: 'الوحدة الأولى: التبرير والبرهان',
      order: 1,
      description: 'التبرير الاستقرائي، التخمين، المنطق والعبارات الشرطية، والبرهان الجبري.',
      lessons: [
        {
          id: 'math-u1-l1',
          subjectId: 'math-1',
          unitId: 'math-u1',
          title: 'التبرير الاستقرائي والتخمين',
          titleEn: 'Inductive Reasoning and Conjecture',
          order: 1,
          duration: '20 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=bFgpG-DWycA',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'التبرير الاستقرائي هو تبرير تستعمل فيه أمثلة محددة للوصول إلى نتيجة أو تخمين.',
          summaryContent: `**مفهوم التبرير الاستقرائي:**
يعتمد التبرير الاستقرائي على مشاهدة أنماط محددة لتخمين القاعدة العامة.
• **التخمين (Conjecture):** عبارة نهائية نتوصل إليها باستعمال التبرير الاستقرائي.
• **المثال المضاد (Counterexample):** مثال واحد يكفي لإثبات أن التخمين ليس صحيحاً دائماً.

**خطوات التبرير الاستقرائي:**
1. البحث عن نمط في أمثلة متعددة.
2. صياغة تخمين منطقي بناءً على هذا النمط.
3. اختبار التخمين أو البحث عن مثال مضاد ينفيه.`,
          learningObjectives: [
            'التمييز بين التبرير الاستقرائي والأنماط العددية والهندسية.',
            'صياغة تخمينات رياضية صحيحة بناءً على معطيات محددة.',
            'إيجاد مثال مضاد واحد على الأقل لإثبات عدم صحة التخمين.'
          ],
          keyTakeaways: [
            'التبرير الاستقرائي يستنتج التعميم من الحالات الخاصة.',
            'المثال المضاد يكفي لإبطال التخمين.',
            'إذا كان التخمين يتعلق بخصائص الأعداد، جرب الأعداد السالبة والصفر والكسور.'
          ],
          formulas: [
            {
              name: 'الحد التالي في النمط الحسابي',
              formula: 'a_n = a_1 + (n - 1)d',
              explanation: 'لحساب أي حد في متتابعة حسابية مقدار الزيادة فيها ثابت (d).'
            }
          ],
          keyToMemorize: [
            'المثال المضاد: مثال رقمي أو هندسي يثبت كذب التخمين.',
            'حاصل ضرب عددين فرديين هو دائماً عدد فردي.',
            'مجموع عددين زوجيين هو دائماً عدد زوجي.'
          ],
          examNotes: [
            'في أسئلة اختبارات أول ثانوي: إذا طلب منك إثبات خطأ تخمين، ابحث مباشرة عن "مثال مضاد".'
          ],
          examples: [
            {
              question: 'أعط مثالاً مضاداً للتخمين: "إذا كان n عدداً حقيقياً فإن n² أكبر من n".',
              answer: 'n = 0.5 (لأن (0.5)² = 0.25 وهو أصغر من 0.5) أو n = 0.',
              explanation: 'الأعداد المحصورة بين 0 و 1 مربعاتها أصغر منها.'
            }
          ],
          flashcards: [
            {
              id: 'fc-m1-1',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l1',
              question: 'ما هو التبرير الاستقرائي؟',
              answer: 'هو استعمال أمثلة محددة للوصول إلى نتيجة أو تخمين منطقي.',
              tag: 'تعريف'
            },
            {
              id: 'fc-m1-2',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l1',
              question: 'ما هو المثال المضاد؟',
              answer: 'مثال واحد محدد يثبت أن التخمين ليس صحيحاً دائماً.',
              tag: 'مفهوم أساسي'
            }
          ],
          questions: [
            {
              id: 'q-m1-l1-1',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l1',
              question: 'أي مما يلي يُعد مثالاً مضاداً للتخمين: "إذا كان n عدداً حقيقياً، فإن -n يكون عدداً سالباً"؟',
              type: 'mcq',
              options: ['n = 5', 'n = -3', 'n = 2', 'n = 10'],
              correctAnswer: 1,
              explanation: 'إذا كان n = -3 فإن -n = -(-3) = 3 وهو عدد موجب وليس سالباً، لذا n = -3 هو مثال مضاد.',
              difficulty: 'easy'
            },
            {
              id: 'q-m1-l1-2',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l1',
              question: 'المثال المضاد الواحد يكفي لإثبات عدم صحة التخمين كلياً.',
              type: 'true-false',
              options: ['صواب', 'خطأ'],
              correctAnswer: true,
              explanation: 'صواب، لأن القاعدة العامة لكي تكون صحيحة يجب أن تنطبق على جميع الحالات دون استثناء.',
              difficulty: 'easy'
            },
            {
              id: 'q-m1-l1-3',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l1',
              question: 'الحد التالي في المتتابعة: 2, 5, 10, 17, 26, ... هو العدد ___',
              type: 'fill-blank',
              correctAnswer: '37',
              explanation: 'الفروق بين الحدود هي: +3, +5, +7, +9... إذن الفرق التالي +11، فتكون النتيجة 26 + 11 = 37.',
              difficulty: 'medium'
            },
            {
              id: 'q-m1-l1-4',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l1',
              question: 'صل بين كل مفهوم منطقي وتعريفه المناسب:',
              type: 'matching',
              matchingPairs: [
                { id: 'p1', left: 'التخمين', right: 'عبارة نهائية نصل إليها بالتبرير الاستقرائي' },
                { id: 'p2', left: 'المثال المضاد', right: 'حالة خاصة تثبت كذب التخمين' },
                { id: 'p3', left: 'النمط', right: 'تكرار منتظم في الأشكال أو الأعداد' }],
              correctAnswer: { p1: 'عبارة نهائية نصل إليها بالتبرير الاستقرائي', p2: 'حالة خاصة تثبت كذب التخمين', p3: 'تكرار منتظم في الأشكال أو الأعداد' },
              explanation: 'المفاهيم الثلاثة تعبر عن أركان التبرير الاستقرائي.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-math-1-wj9-1',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن q تكون صائبة وفق قانون:',
              type: 'mcq',
              options: ['الفصل المنطقي', 'القياس المنطقي', 'المعاكس الإيجابي', 'التبرير الاستقرائي'],
              correctAnswer: 0,
              explanation: 'قانون الفصل المنطقي (Law of Detachment) ينص على أن صدق الفرض يتبعه صدق النتيجة حتماً.',
              difficulty: 'easy'
            }
          ]
        },
        {
          id: 'math-u1-l2',
          subjectId: 'math-1',
          unitId: 'math-u1',
          title: 'المنطق والعبارات الشرطية',
          titleEn: 'Logic and Conditional Statements',
          order: 2,
          duration: '25 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=0Q5cziu2LOY',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'العبارة المنطقية تكون إما صائبة (T) أو خاطئة (F). والعبارة الشرطية تكتب على صورة: إذا كان p فإن q.',
          summaryContent: `**جدول الصواب للعبارات الشرطية:**
تكتب العبارة الشرطية بالتعبير (p ← q) حيث p الفرض و q النتيجة.
• العبارة الشرطية تكون **خاطئة (F)** في حالة واحدة فقط: عندما يكون الفرض (p) صائباً والنتيجة (q) خاطئة.

**العبارات الشرطية المرتبطة:**
1. **العكس:** تبديل الفرض بالنتيجة (q ← p).
2. **المعكوس:** نفي الفرض ونفي النتيجة (~p ← ~q).
3. **المعاكس الإيجابي:** نفي العكس (~q ← ~p).
• العبارة الشرطية ومعاكسها الإيجابي متكافئان منطقياً دائماً.`,
          learningObjectives: [
            'تعيين قيم الصواب لعبارات الوصل والفصل والعبارات الشرطية.',
            'كتابة العكس والمعكوس والمعاكس الإيجابي للعبارة الشرطية.',
            'إدراك التكافؤ المنطقي بين العبارة الشرطية ومعاكسها الإيجابي.'
          ],
          keyTakeaways: [
            'العبارة الشرطية صائبة دائماً إلا إذا كان الفرض صائباً والنتيجة خاطئة.',
            'العبارة الشرطية تتكافئ منطقياً مع المعاكس الإيجابي.',
            'العكس يتكافئ منطقياً مع المعكوس.'
          ],
          keyToMemorize: [
            'p ← q : العبارة الشرطية',
            'q ← p : العكس',
            '~p ← ~q : المعكوس',
            '~q ← ~p : المعاكس الإيجابي'
          ],
          examNotes: [
            'سؤال كلاسيكي في الاختبارات: اختر العبارة المتكافئة منطقياً مع العبارة الشرطية → الإجابة هي "المعاكس الإيجابي".'
          ],
          flashcards: [
            {
              id: 'fc-m2-1',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l2',
              question: 'متى تكون العبارة الشرطية (p ← q) خاطئة؟',
              answer: 'عندما يكون الفرض (p) صائباً (T) والنتيجة (q) خاطئة (F).',
              tag: 'جدول الصواب'
            },
            {
              id: 'fc-m2-2',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l2',
              question: 'ما هو المعاكس الإيجابي للعبارة p ← q؟',
              answer: 'نفي النتيجة يؤدي إلى نفي الفرض: ~q ← ~p.',
              tag: 'العبارات المرتبطة'
            }
          ],
          questions: [
            {
              id: 'q-m1-l2-1',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l2',
              question: 'ما هو المعاكس الإيجابي للعبارة: "إذا كان قياس الزاوية 90°، فإنها قائمة"؟',
              type: 'mcq',
              options: [
                'إذا لم تكن الزاوية قائمة، فإن قياسها لا يساوي 90°',
                'إذا كانت الزاوية قائمة، فإن قياسها يساوي 90°',
                'إذا كان قياس الزاوية لا يساوي 90°، فإنها ليست قائمة',
                'الزاوية قائمة إذا وفقط إذا كان قياسها 90°'],
              correctAnswer: 0,
              explanation: 'المعاكس الإيجابي ينفي النتيجة أولاً ثم ينفي الفرض: "إذا لم تكن الزاوية قائمة، فإن قياسها لا يساوي 90°".',
              difficulty: 'medium'
            },
            {
              id: 'q-m1-l2-2',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l2',
              question: 'العبارة الشرطية تكون متكافئة منطقياً دائماً مع عكسها.',
              type: 'true-false',
              options: ['صواب', 'خطأ'],
              correctAnswer: false,
              explanation: 'خطأ، العبارة الشرطية متكافئة منطقياً مع "المعاكس الإيجابي"، بينما العكس متكافئ مع "المعكوس".',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-math-1-wj9-2',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'ميل المستقيم العمودي على مستقيم ميله (2/3) يساوي:',
              type: 'mcq',
              options: ['-3/2', '3/2', '-2/3', '2/3'],
              correctAnswer: 0,
              explanation: 'ميل المستقيم المتعامد هو المعكوس الجمعي والمقلوب الضربي (حاصل ضرب ميلهما = -1): -(3/2).',
              difficulty: 'medium'
            }
          ]
        },
        {
          id: 'math-u1-l3',
          subjectId: 'math-1',
          unitId: 'math-u1',
          title: 'البرهان الجبري والبرهان الهندسي',
          titleEn: 'Algebraic and Geometric Proof',
          order: 3,
          duration: '22 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=5u9BQj2SczE',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'البرهان الجبري هو برهان يتكون من سلسلة عبارات جبرية يبرر كل منها بخاصية معينة.',
          summaryContent: `**خصائص المساواة للأعداد الحقيقية:**
• **خاصية الانعكاس:** a = a
• **خاصية التماثل:** إذا كان a = b فإن b = a
• **خاصية التعدي:** إذا كان a = b و b = c فإن a = c
• **خاصية التعويض:** إذا كان a = b فيمكن كتابة b مكان a في أي معادلة.
• **خاصية التوزيع:** a(b + c) = ab + ac`,
          learningObjectives: [
            'استخدام خصائص الأعداد الحقيقية لتبرير خطوات حل المعادلات.',
            'كتابة براهين جبرية ذات عمودين.',
            'توظيف خصائص التطابق والمساواة في الهندسة.'
          ],
          keyTakeaways: [
            'استعمال خصائص الجبر يبرر كل خطوة في حل المعادلة.',
            'خصائص القطع المستقيم والزوايا تتشابه تماماً مع خصائص الأعداد الحقيقية.'
          ],
          flashcards: [
            {
              id: 'fc-m3-1',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l3',
              question: 'ما هي خاصية التعدي للمساواة؟',
              answer: 'إذا كان a = b و b = c، فإن a = c.',
              tag: 'خصائص المساواة'
            }
          ],
          questions: [
            {
              id: 'q-m1-l3-1',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l3',
              question: 'الخاصية المبررة للعبارة: "إذا كان x = 5، فإن 5 = x" هي خاصية:',
              type: 'mcq',
              options: ['الانعكاس', 'التماثل', 'التعدي', 'التعويض'],
              correctAnswer: 1,
              explanation: 'تبديل طرفي المساواة يعبر عن خاصية التماثل للمساواة.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u1-i0ou-1',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1',
              question: 'التبرير الذي يستعمل حقائق وقواعد وتعاريف للوصول إلى نتائج منطقية يُسمى:',
              type: 'mcq',
              options: ['تبريراً استنتاجياً', 'تبريراً استقرائياً', 'تخميناً', 'مثالاً مضاداً'],
              correctAnswer: 0,
              explanation: 'التبرير الاستنتاجي يعتمد على القوانين والمبرهنات والحقائق الثابتة للانتقال من العام إلى الخاص.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u1-i0ou-2',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1',
              question: 'قانون الفصل المنطقي ينص على أنه إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن:',
              type: 'mcq',
              options: ['النتيجة q صائبة أيضاً', 'النتيجة q خاطئة', 'العبارة غير محددة', 'المعاكس صائب'],
              correctAnswer: 0,
              explanation: 'وفق قانون الفصل المنطقي (Law of Detachment)، ثبوت الفرض يقتضي حتماً ثبوت النتيجة.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-math-1-wj9-3',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'حالة تطابق المثلثات التي تعتمد على زاويتين والضلع المحصور بينهما تُرمز بـ:',
              type: 'mcq',
              options: ['ASA', 'AAS', 'SAS', 'SSS'],
              correctAnswer: 0,
              explanation: 'رمز ASA يعني (Angle-Side-Angle) أي زاويتان والضلع الواصل بين رأسيهما.',
              difficulty: 'easy'
            }
          ]
        },
        {
          id: 'math-u1-l4',
          subjectId: 'math-1',
          unitId: 'math-u1',
          title: 'التبرير الاستنتاجي (قانون الفصل والقياس)',
          titleEn: 'Deductive Reasoning',
          order: 4,
          duration: '22 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=4l4Nn7G_s2c',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'التبرير الاستنتاجي يستعمل حقائق وقواعد وتعاريف للوصول إلى نتائج منطقية.',
          summaryContent: `**قوانين التبرير الاستنتاجي:**
1. **قانون الفصل المنطقي:** إذا كانت العبارة الشرطية p ← q صائبة وكان الفرض p صائباً، فإن النتيجة q صائبة أيضاً.
2. **قانون القياس المنطقي:** إذا كانت العبارتان p ← q و q ← r صائبتين، فإن العبارة الشرطية p ← r صائبة أيضاً.`,
          learningObjectives: [
            'التمييز بين التبرير الاستقرائي والتبرير الاستنتاجي.',
            'تطبيق قانون الفصل المنطقي للوصول لنتائج صائبة.',
            'استعمال قانون القياس المنطقي لربط العبارات الشرطية.'
          ],
          keyTakeaways: [
            'الاستنتاج يبدأ من القواعد العامة ليصل لنتائج مؤكدة.',
            'قانون القياس المنطقي يشبه خاصية التعدي.'
          ],
          flashcards: [
            {
              id: 'fc-m1-4a',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l4',
              question: 'ما هو قانون القياس المنطقي؟',
              answer: 'إذا كان p ← q و q ← r صائبتين، فإن p ← r صائبة بالضرورة.',
              tag: 'قوانين المنطق'
            }
          ],
          questions: [
            {
              id: 'q-m1-l4-1',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l4',
              question: 'إذا كان: "إذا أمطرت السماء فإن الأرض تبتل"، و"إذا ابتلت الأرض فإن الأعشاب تنمو"، فإن النتيجة الصائبة بقانون القياس المنطقي هي:',
              type: 'mcq',
              options: [
                'إذا أمطرت السماء فإن الأعشاب تنمو',
                'إذا نمت الأعشاب فإن السماء تمطر',
                'إذا لم تمطر السماء فإن الأعشاب تنمو',
                'الأرض تبتل دائماً'],
              correctAnswer: 0,
              explanation: 'بقانون القياس المنطقي: نربط الفرض الأول بالنتيجة الأخيرة مباشرة.',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-math-1-wj9-4',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن q تكون صائبة وفق قانون:',
              type: 'mcq',
              options: ['الفصل المنطقي', 'القياس المنطقي', 'المعاكس الإيجابي', 'التبرير الاستقرائي'],
              correctAnswer: 0,
              explanation: 'قانون الفصل المنطقي (Law of Detachment) ينص على أن صدق الفرض يتبعه صدق النتيجة حتماً.',
              difficulty: 'easy'
            }
          ]
        },
        {
          id: 'math-u1-l5',
          subjectId: 'math-1',
          unitId: 'math-u1',
          title: 'المسلمات والبراهين الحرة',
          titleEn: 'Postulates and Paragraph Proofs',
          order: 5,
          duration: '25 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=s2tiMGmbY7E',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'المسلمة هي عبارة تقبل على أنها صحيحة دون برهان، وتعد أساس البراهين الهندسية.',
          summaryContent: `**أهم مسلمات النقاط والمستقيمات والمستويات:**
• أي نقطتين يمر بهما مستقيم واحد فقط.
• أي ثلاث نقاط لا تقع على استقامة واحدة يمر بها مستوى واحد فقط.
• يتقاطع المستقيمان في نقطة واحدة فقط.
• يتقاطع المستويان في مستقيم واحد.`,
          learningObjectives: [
            'التعرف على مسلمات النقاط والمستقيمات والمستويات.',
            'كتابة البرهان الحر على شكل فقرة مترابطة.'
          ],
          keyTakeaways: [
            'المسلمة حقيقة مقبولة بدون إثبات، بينما النظرية تحتاج إلى برهان.',
            'تقاطع مستويين ينتج خطاً مستقيماً.'
          ],
          flashcards: [
            {
              id: 'fc-m1-5a',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l5',
              question: 'في ماذا يتقاطع المستويان المتمايزان؟',
              answer: 'يتقاطعان في مستقيم واحد.',
              tag: 'المسلمات'
            }
          ],
          questions: [
            {
              id: 'q-m1-l5-1',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l5',
              question: 'أي ثلاث نقاط لا تقع على استقامة واحدة يمر بها:',
              type: 'mcq',
              options: ['مستقيم واحد فقط', 'مستوى واحد فقط', 'مستويان', 'نقطة واحدة'],
              correctAnswer: 1,
              explanation: 'المسلمة 1.2 تنص على أن أي ثلاث نقاط لا تقع على استقامة واحدة تحدد مستوى واحداً فقط.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u1-i0ou-1',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1',
              question: 'التبرير الذي يستعمل حقائق وقواعد وتعاريف للوصول إلى نتائج منطقية يُسمى:',
              type: 'mcq',
              options: ['تبريراً استنتاجياً', 'تبريراً استقرائياً', 'تخميناً', 'مثالاً مضاداً'],
              correctAnswer: 0,
              explanation: 'التبرير الاستنتاجي يعتمد على القوانين والمبرهنات والحقائق الثابتة للانتقال من العام إلى الخاص.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u1-i0ou-2',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1',
              question: 'قانون الفصل المنطقي ينص على أنه إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن:',
              type: 'mcq',
              options: ['النتيجة q صائبة أيضاً', 'النتيجة q خاطئة', 'العبارة غير محددة', 'المعاكس صائب'],
              correctAnswer: 0,
              explanation: 'وفق قانون الفصل المنطقي (Law of Detachment)، ثبوت الفرض يقتضي حتماً ثبوت النتيجة.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-math-1-wj9-5',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'ميل المستقيم العمودي على مستقيم ميله (2/3) يساوي:',
              type: 'mcq',
              options: ['-3/2', '3/2', '-2/3', '2/3'],
              correctAnswer: 0,
              explanation: 'ميل المستقيم المتعامد هو المعكوس الجمعي والمقلوب الضربي (حاصل ضرب ميلهما = -1): -(3/2).',
              difficulty: 'medium'
            }
          ]
        },
        {
          id: 'math-u1-l6',
          subjectId: 'math-1',
          unitId: 'math-u1',
          title: 'إثبات علاقات بين القطع المستقيمة',
          titleEn: 'Proving Segment Relationships',
          order: 6,
          duration: '21 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=5bSc60FL1eY',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'مسلمة جمع أطوال القطع المستقيمة تمكننا من إثبات تطابق القطع وعلاقات التساوي.',
          summaryContent: `**مسلمة جمع أطوال القطع المستقيمة:**
إذا كانت النقاط A, B, C على استقامة واحدة وكانت B بين A و C، فإن:
AB + BC = AC`,
          learningObjectives: [
            'كتابة براهين لإثبات علاقات بين القطع المستقيمة.',
            'تطبيق مسلمة جمع أطوال القطع المستقيمة.'
          ],
          keyTakeaways: [
            'التطابق يتعلق بالأشكال الهندسية، بينما التساوي يتعلق بالأطوال والأعداد.'
          ],
          flashcards: [
            {
              id: 'fc-m1-6a',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l6',
              question: 'ما هي مسلمة جمع أطوال القطع المستقيمة؟',
              answer: 'إذا كانت B بين A و C فإن AB + BC = AC.',
              tag: 'براهين هندسية'
            }
          ],
          questions: [
            {
              id: 'q-m1-l6-1',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l6',
              question: 'إذا كانت النقطة B منتصف القطعة AC وكان AC = 16 cm، فإن طول AB يساوي:',
              type: 'mcq',
              options: ['8 cm', '4 cm', '16 cm', '32 cm'],
              correctAnswer: 0,
              explanation: 'نقطة المنتصف تقسم القطعة إلى قطعتين متطابقتين، إذن 16 / 2 = 8 cm.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u1-i0ou-1',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1',
              question: 'العبارة التي نتوصل إليها باستعمال التبرير الاستقرائي تُسمى:',
              type: 'mcq',
              options: ['تخميناً', 'مسلمة', 'نظرية', 'تعريفاً'],
              correctAnswer: 0,
              explanation: 'التخمين (Conjecture) هو العبارة النهائية التي يتم التوصل إليها عبر التبرير الاستقرائي بعد فحص عدة أمثلة.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u1-i0ou-2',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1',
              question: 'ما هو الحد التالي في النمط: 1, 4, 9, 16, 25, ...؟',
              type: 'mcq',
              options: ['30', '36', '49', '32'],
              correctAnswer: 1,
              explanation: 'النمط يمثل مربعات الأعداد (1²=1, 2²=4, 3²=9, 4²=16, 5²=25)، وبالتالي الحد التالي هو 6² = 36.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u1-i0ou-3',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1',
              question: 'أي مما يلي يمثل مثالاً مضاداً للتخمين: "إذا كان x عدداً حقيقياً، فإن x² ≥ 1"؟',
              type: 'mcq',
              options: ['x = 2', 'x = -3', 'x = 0.5', 'x = 4'],
              correctAnswer: 2,
              explanation: 'عندما x = 0.5، فإن x² = 0.25 وهو أصغر من 1، مما يثبت خطأ التخمين.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-math-1-wj9-6',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'حالة تطابق المثلثات التي تعتمد على زاويتين والضلع المحصور بينهما تُرمز بـ:',
              type: 'mcq',
              options: ['ASA', 'AAS', 'SAS', 'SSS'],
              correctAnswer: 0,
              explanation: 'رمز ASA يعني (Angle-Side-Angle) أي زاويتان والضلع الواصل بين رأسيهما.',
              difficulty: 'easy'
            }
          ]
        },
        {
          id: 'math-u1-l7',
          subjectId: 'math-1',
          unitId: 'math-u1',
          title: 'إثبات علاقات بين قياسات الزوايا',
          titleEn: 'Proving Angle Relationships',
          order: 7,
          duration: '27 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=IsuEiL2yjjg',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'الزاويتان المتكاملتان مجموعهما 180°، والمتتامتان 90°، والمتقابلتان بالرأس متطابقتان دائماً.',
          summaryContent: `**نظريات قياسات الزوايا:**
1. **الزاويتان المتكاملتان:** إذا كانت الزاويتان متجاورتين على خط مستقيم فإنهما متكاملتان (مجموعهما 180°).
2. **الزاويتان المتتامتان:** إذا شكل ضلعا الزاويتين غير المشتركين زاوية قائمة فإنهما متتامتان (مجموعهما 90°).
3. **الزاويتان المتقابلتان بالرأس:** كل زاويتين متقابلتين بالرأس متطابقتان.`,
          learningObjectives: [
            'كتابة براهين لإثبات تطابق الزوايا.',
            'حساب قياسات الزوايا المتكاملة والمتتامة والمتقابلة بالرأس.'
          ],
          keyTakeaways: [
            'الزاويتان المتقابلتان بالرأس متطابقتان دائماً.',
            'الزاويتان المتكاملتان قياسهما معاً 180 درجة.'
          ],
          flashcards: [
            {
              id: 'fc-m1-7a',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l7',
              question: 'ما العلاقة بين الزوايا المتقابلة بالرأس؟',
              answer: 'متطابقة دائماً ولها نفس القياس.',
              tag: 'علاقات الزوايا'
            }
          ],
          questions: [
            {
              id: 'q-m1-l7-1',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l7',
              question: 'زاويتان متتامتان قياس إحداهما 35°، فما قياس الزاوية الأخرى؟',
              type: 'mcq',
              options: ['55°', '145°', '65°', '90°'],
              correctAnswer: 0,
              explanation: 'الزاويتان المتتامتان مجموعهما 90°: 90 - 35 = 55°.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u1-i0ou-1',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1',
              question: 'إذا قطع قاطع مستقيمين متوازيين، فإن أي زاويتين متبادلتين داخلياً تكونان:',
              type: 'mcq',
              options: ['متطابقتين', 'متكاملتين', 'متتامتين', 'متجاورتين'],
              correctAnswer: 0,
              explanation: 'الزوايا المتبادلة داخلياً (على شكل حرف Z) بين مستقيمين متوازيين وقاطع تكون متطابقة القياس.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u1-i0ou-2',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1',
              question: 'إذا كانت إحدى الزاويتين المتحالفتين قياسها 70°، فإن قياس الزاوية الأخرى المتحالفة معها يساوي:',
              type: 'mcq',
              options: ['110°', '70°', '90°', '180°'],
              correctAnswer: 0,
              explanation: 'الزاويتان المتحالفتان متكاملتان (مجموعهما 180°)، لذا 180° - 70° = 110°.',
              difficulty: 'medium'
            },
            {
              id: 'q-extra-math-1-math-u1-i0ou-3',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1',
              question: 'المستقيمان المتوازيان يكون لهما دائماً:',
              type: 'mcq',
              options: ['الميل نفسه', 'ميلان متعاكسان حاصل ضربهما -1', 'نقطة تقاطع واحدة', 'مجموع ميليهما صفر'],
              correctAnswer: 0,
              explanation: 'المستقيمان غير الرأسيين يكونان متوازيين إذا وفقط إذا كان لهما نفس الميل (m₁ = m₂).',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-math-1-wj9-7',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن q تكون صائبة وفق قانون:',
              type: 'mcq',
              options: ['الفصل المنطقي', 'القياس المنطقي', 'المعاكس الإيجابي', 'التبرير الاستقرائي'],
              correctAnswer: 0,
              explanation: 'قانون الفصل المنطقي (Law of Detachment) ينص على أن صدق الفرض يتبعه صدق النتيجة حتماً.',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'math-u2',
      subjectId: 'math-1',
      title: 'الوحدة الثانية: التوازي والتعامد',
      order: 2,
      description: 'المستقيمات المتوازية، الزوايا الناتجة عن القاطع، وميل المستقيم ومعادلته.',
      lessons: [
        {
          id: 'math-u2-l1',
          subjectId: 'math-1',
          unitId: 'math-u2',
          title: 'المستقيمان والقاطع والزوايا',
          titleEn: 'Lines, Transversals and Angles',
          order: 1,
          duration: '25 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=uZYzP_Lw--E',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'عندما يقطع مستقيم مستقيمين متوازيين تنشأ أزواج متطابقة ومتكاملة من الزوايا.',
          summaryContent: `**العلاقات بين الزوايا الناتجة عن القاطع:**
1. **الزوايا المتبادلة داخلياً:** متطابقة (تكون على شكل Z).
2. **الزوايا المتبادلة خارجياً:** متطابقة.
3. **الزوايا المتناظرة:** متطابقة (تكون على شكل F).
4. **الزوايا المتحالفة:** متكاملة (مجموعها 180°).`,
          learningObjectives: [
            'التعرف على المستقيمات المتوازية والمتخالفة والمستويات المتوازية.',
            'تحديد أزواج الزوايا الناتجة عن مستقيمين وقاطع.'
          ],
          keyTakeaways: [
            'المتبادلة داخلياً وخارجياً والمتناظرة متطابقة.',
            'الزوايا المتحالفة مجموعها يساوي 180 درجة.'
          ],
          formulas: [
            {
              name: 'ميل المستقيم m',
              formula: 'm = (y_2 - y_1) / (x_2 - x_1)',
              explanation: 'حساب التغير الرأسي على التغير الأفقي بين نقطتين.'
            }
          ],
          flashcards: [
            {
              id: 'fc-m4-1',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2-l1',
              question: 'ما العلاقة بين الزاويتين المتحالفتين عند توازي المستقيمين؟',
              answer: 'متكاملتان (مجموع قياسيهما يساوي 180°).',
              tag: 'زوايا القاطع'
            }
          ],
          questions: [
            {
              id: 'q-m2-l1-1',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2-l1',
              question: 'إذا كان المستقيمان متوازيين وكان قياس إحدى الزاويتين المتحالفتين 110°، فإن قياس الزاوية الأخرى يساوي:',
              type: 'mcq',
              options: ['110°', '70°', '90°', '180°'],
              correctAnswer: 1,
              explanation: 'الزاويتان المتحالفتان متكاملتان (مجموعهما 180°)، إذن 180 - 110 = 70°.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u2-i0ou-1',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2',
              question: 'إذا قطع قاطع مستقيمين متوازيين، فإن أي زاويتين متبادلتين داخلياً تكونان:',
              type: 'mcq',
              options: ['متطابقتين', 'متكاملتين', 'متتامتين', 'متجاورتين'],
              correctAnswer: 0,
              explanation: 'الزوايا المتبادلة داخلياً (على شكل حرف Z) بين مستقيمين متوازيين وقاطع تكون متطابقة القياس.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u2-i0ou-2',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2',
              question: 'إذا كانت إحدى الزاويتين المتحالفتين قياسها 70°، فإن قياس الزاوية الأخرى المتحالفة معها يساوي:',
              type: 'mcq',
              options: ['110°', '70°', '90°', '180°'],
              correctAnswer: 0,
              explanation: 'الزاويتان المتحالفتان متكاملتان (مجموعهما 180°)، لذا 180° - 70° = 110°.',
              difficulty: 'medium'
            },
            {
              id: 'q-extra-math-1-math-u2-i0ou-3',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2',
              question: 'المستقيمان المتوازيان يكون لهما دائماً:',
              type: 'mcq',
              options: ['الميل نفسه', 'ميلان متعاكسان حاصل ضربهما -1', 'نقطة تقاطع واحدة', 'مجموع ميليهما صفر'],
              correctAnswer: 0,
              explanation: 'المستقيمان غير الرأسيين يكونان متوازيين إذا وفقط إذا كان لهما نفس الميل (m₁ = m₂).',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-math-1-wj9-8',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'ميل المستقيم العمودي على مستقيم ميله (2/3) يساوي:',
              type: 'mcq',
              options: ['-3/2', '3/2', '-2/3', '2/3'],
              correctAnswer: 0,
              explanation: 'ميل المستقيم المتعامد هو المعكوس الجمعي والمقلوب الضربي (حاصل ضرب ميلهما = -1): -(3/2).',
              difficulty: 'medium'
            }
          ]
        },
        {
          id: 'math-u2-l2',
          subjectId: 'math-1',
          unitId: 'math-u2',
          title: 'الزوايا والمستقيمات المتوازية',
          titleEn: 'Angles and Parallel Lines',
          order: 2,
          duration: '24 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=03bN6-b6_6k',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'مسلمة الزاويتين المتناظرتين: إذا قطع قاطع مستقيمين متوازيين فإن كل زاويتين متناظرتين متطابقتان.',
          summaryContent: `**نظريات المستقيمات المتوازية:**
• نظرية الزاويتين المتبادلتين داخلياً: متطابقتان.
• نظرية الزاويتين المتبادلتين خارجياً: متطابقتان.
• نظرية الزاويتين المتحالفتين: متكاملتان.
• نظرية القاطع العمودي: إذا كان مستقيم عمودياً على أحد مستقيمين متوازيين فإنه يكون عمودياً على الآخر.`,
          learningObjectives: [
            'استعمال نظريات المستقيمات المتوازية لحساب قياسات الزوايا المجهولة.',
            'تطبيق البرهان الهندسي لإثبات تطابق الزوايا الناتجة عن التوازي.'
          ],
          keyTakeaways: [
            'الرمز // يدل على التوازي والرمز ⊥ يدل على التعامد.',
            'الزاويتان المتناظرتان تقعان في نفس الموقع النسبي للقاطع.'
          ],
          flashcards: [
            {
              id: 'fc-m2-l2-1',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2-l2',
              question: 'إذا قطع قاطع مستقيمين متوازيين، فما قياس الزوايا المتبادلة داخلياً؟',
              answer: 'متطابقة تماماً (لها نفس القياس).',
              tag: 'التوازي'
            }
          ],
          questions: [
            {
              id: 'q-m2-l2-1',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2-l2',
              question: 'في الشكل المتوازي، إذا كان قياس إحدى الزوايا المتبادلة داخلياً 65°، فإن قياس الزاوية المناظرة لها بالتبادل الداخلي:',
              type: 'mcq',
              options: ['65°', '115°', '90°', '180°'],
              correctAnswer: 0,
              explanation: 'الزوايا المتبادلة داخلياً بين مستقيمين متوازيين متطابقة ولها نفس القياس 65°.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u2-i0ou-1',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2',
              question: 'التبرير الذي يستعمل حقائق وقواعد وتعاريف للوصول إلى نتائج منطقية يُسمى:',
              type: 'mcq',
              options: ['تبريراً استنتاجياً', 'تبريراً استقرائياً', 'تخميناً', 'مثالاً مضاداً'],
              correctAnswer: 0,
              explanation: 'التبرير الاستنتاجي يعتمد على القوانين والمبرهنات والحقائق الثابتة للانتقال من العام إلى الخاص.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u2-i0ou-2',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2',
              question: 'قانون الفصل المنطقي ينص على أنه إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن:',
              type: 'mcq',
              options: ['النتيجة q صائبة أيضاً', 'النتيجة q خاطئة', 'العبارة غير محددة', 'المعاكس صائب'],
              correctAnswer: 0,
              explanation: 'وفق قانون الفصل المنطقي (Law of Detachment)، ثبوت الفرض يقتضي حتماً ثبوت النتيجة.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-math-1-wj9-9',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'حالة تطابق المثلثات التي تعتمد على زاويتين والضلع المحصور بينهما تُرمز بـ:',
              type: 'mcq',
              options: ['ASA', 'AAS', 'SAS', 'SSS'],
              correctAnswer: 0,
              explanation: 'رمز ASA يعني (Angle-Side-Angle) أي زاويتان والضلع الواصل بين رأسيهما.',
              difficulty: 'easy'
            }
          ]
        },
        {
          id: 'math-u2-l3',
          subjectId: 'math-1',
          unitId: 'math-u2',
          title: 'ميل المستقيم والمستقيمات المتوازية والمتعامدة',
          titleEn: 'Slope of Lines',
          order: 3,
          duration: '26 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=34wK9H7H7g8',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'ميل المستقيم هو نسبة التغير الرأسي إلى التغير الأفقي. والمستقيمان المتوازيان لهما نفس الميل.',
          summaryContent: `**قواعد ميل المستقيم:**
1. **الميل:** m = (y2 - y1) / (x2 - x1)
2. **المستقيمان المتوازيان:** لهما نفس الميل تماماً (m1 = m2).
3. **المستقيمان المتعامدان:** حاصل ضرب ميليهما يساوي -1 (أي أن ميل أحدهما هو المعكوس المقلوب للآخر m1 × m2 = -1).
4. **المستقيم الأفقي:** ميله يساوي 0.
5. **المستقيم الرأسي:** ميله غير معرف.`,
          learningObjectives: [
            'إيجاد ميل المستقيم بمعلومية إحداثيات نقطتين يمر بهما.',
            'تحديد ما إذا كان مستقيمان متوازيين أو متعامدين من خلال ميليهما.'
          ],
          keyTakeaways: [
            'ميل المستقيم الأفقي صفر، وميل المستقيم الرأسي غير معرف.',
            'إذا كان ميل مستقيم هو 2/3 فإن ميل المستقيم العمودي عليه هو -3/2.'
          ],
          flashcards: [
            {
              id: 'fc-m2-l3-1',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2-l3',
              question: 'ما هو ميل المستقيم الرأسي؟',
              answer: 'غير معرف لأن المقام (التغير الأفقي x2 - x1) يساوي صفراً.',
              tag: 'ميل المستقيم'
            }
          ],
          questions: [
            {
              id: 'q-m2-l3-1',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2-l3',
              question: 'إذا كان ميل مستقيم يساوي 4، فإن ميل المستقيم العمودي عليه يساوي:',
              type: 'mcq',
              options: ['-1/4', '4', '-4', '1/4'],
              correctAnswer: 0,
              explanation: 'ميل المستقيم المتعامد هو المعكوس المقلوب: مقلوب 4 هو 1/4 ومعكوس إشارته هو -1/4.',
              difficulty: 'medium'
            },
            {
              id: 'q-extra-math-1-math-u2-i0ou-1',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2',
              question: 'إذا قطع قاطع مستقيمين متوازيين، فإن أي زاويتين متبادلتين داخلياً تكونان:',
              type: 'mcq',
              options: ['متطابقتين', 'متكاملتين', 'متتامتين', 'متجاورتين'],
              correctAnswer: 0,
              explanation: 'الزوايا المتبادلة داخلياً (على شكل حرف Z) بين مستقيمين متوازيين وقاطع تكون متطابقة القياس.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u2-i0ou-2',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2',
              question: 'إذا كانت إحدى الزاويتين المتحالفتين قياسها 70°، فإن قياس الزاوية الأخرى المتحالفة معها يساوي:',
              type: 'mcq',
              options: ['110°', '70°', '90°', '180°'],
              correctAnswer: 0,
              explanation: 'الزاويتان المتحالفتان متكاملتان (مجموعهما 180°)، لذا 180° - 70° = 110°.',
              difficulty: 'medium'
            },
            {
              id: 'q-extra-math-1-math-u2-i0ou-3',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2',
              question: 'المستقيمان المتوازيان يكون لهما دائماً:',
              type: 'mcq',
              options: ['الميل نفسه', 'ميلان متعاكسان حاصل ضربهما -1', 'نقطة تقاطع واحدة', 'مجموع ميليهما صفر'],
              correctAnswer: 0,
              explanation: 'المستقيمان غير الرأسيين يكونان متوازيين إذا وفقط إذا كان لهما نفس الميل (m₁ = m₂).',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-math-1-wj9-10',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن q تكون صائبة وفق قانون:',
              type: 'mcq',
              options: ['الفصل المنطقي', 'القياس المنطقي', 'المعاكس الإيجابي', 'التبرير الاستقرائي'],
              correctAnswer: 0,
              explanation: 'قانون الفصل المنطقي (Law of Detachment) ينص على أن صدق الفرض يتبعه صدق النتيجة حتماً.',
              difficulty: 'easy'
            }
          ]
        },
        {
          id: 'math-u2-l4',
          subjectId: 'math-1',
          unitId: 'math-u2',
          title: 'معادلة المستقيم',
          titleEn: 'Equations of Lines',
          order: 4,
          duration: '22 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=436xQOhxAsc',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'تكتب معادلة المستقيم بصيغة الميل والمقطع y = mx + b أو بصيغة الميل ونقطة y - y1 = m(x - x1).',
          summaryContent: `**صيغ معادلة المستقيم:**
1. **صيغة الميل والمقطع:** y = mx + b (حيث m الميل و b المقطع الصادي).
2. **صيغة الميل ونقطة:** y - y1 = m(x - x1) (حيث (x1, y1) نقطة يمر بها المستقيم).
3. **معادلة المستقيم الأفقي:** y = b
4. **معادلة المستقيم الرأسي:** x = a`,
          learningObjectives: [
            'كتابة معادلة مستقيم بصيغة الميل والمقطع وبصيغة الميل ونقطة.',
            'تمثيل معادلات المستقيمات بيانياً في المستوى الإحداثي.'
          ],
          keyTakeaways: [
            'b في معادلة الميل والمقطع تمثل نقطة تقاطع المستقيم مع محور y.',
            'معادلة المحور x هي y = 0، ومعادلة المحور y هي x = 0.'
          ],
          flashcards: [
            {
              id: 'fc-m2-l4-1',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2-l4',
              question: 'ما هي صيغة الميل والمقطع لمعادلة المستقيم؟',
              answer: 'y = mx + b حيث m هو الميل و b هو المقطع من المحور الصادي.',
              tag: 'معادلة المستقيم'
            }
          ],
          questions: [
            {
              id: 'q-m2-l4-1',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2-l4',
              question: 'معادلة المستقيم الذي ميله 3 ومقطعه الصادي -2 هي:',
              type: 'mcq',
              options: ['y = 3x - 2', 'y = -2x + 3', 'y = 3x + 2', 'y = x - 2'],
              correctAnswer: 0,
              explanation: 'بالتعويض في صيغة الميل والمقطع y = mx + b نجد y = 3x - 2.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u2-i0ou-1',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2',
              question: 'إذا قطع قاطع مستقيمين متوازيين، فإن أي زاويتين متبادلتين داخلياً تكونان:',
              type: 'mcq',
              options: ['متطابقتين', 'متكاملتين', 'متتامتين', 'متجاورتين'],
              correctAnswer: 0,
              explanation: 'الزوايا المتبادلة داخلياً (على شكل حرف Z) بين مستقيمين متوازيين وقاطع تكون متطابقة القياس.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u2-i0ou-2',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2',
              question: 'إذا كانت إحدى الزاويتين المتحالفتين قياسها 70°، فإن قياس الزاوية الأخرى المتحالفة معها يساوي:',
              type: 'mcq',
              options: ['110°', '70°', '90°', '180°'],
              correctAnswer: 0,
              explanation: 'الزاويتان المتحالفتان متكاملتان (مجموعهما 180°)، لذا 180° - 70° = 110°.',
              difficulty: 'medium'
            },
            {
              id: 'q-extra-math-1-math-u2-i0ou-3',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2',
              question: 'المستقيمان المتوازيان يكون لهما دائماً:',
              type: 'mcq',
              options: ['الميل نفسه', 'ميلان متعاكسان حاصل ضربهما -1', 'نقطة تقاطع واحدة', 'مجموع ميليهما صفر'],
              correctAnswer: 0,
              explanation: 'المستقيمان غير الرأسيين يكونان متوازيين إذا وفقط إذا كان لهما نفس الميل (m₁ = m₂).',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-math-1-wj9-11',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'ميل المستقيم العمودي على مستقيم ميله (2/3) يساوي:',
              type: 'mcq',
              options: ['-3/2', '3/2', '-2/3', '2/3'],
              correctAnswer: 0,
              explanation: 'ميل المستقيم المتعامد هو المعكوس الجمعي والمقلوب الضربي (حاصل ضرب ميلهما = -1): -(3/2).',
              difficulty: 'medium'
            }
          ]
        },
        {
          id: 'math-u2-l5',
          subjectId: 'math-1',
          unitId: 'math-u2',
          title: 'إثبات توازي مستقيمين والبعد بين نقطة ومستقيم',
          titleEn: 'Proving Lines Parallel and Distance',
          order: 5,
          duration: '23 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=PrMynWNxIQg',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'عكس مسلمة الزوايا المتناظرة ونظرية التبادل تثبت توازي مستقيمين. والبعد دائماً هو طول القطعة العمودية.',
          summaryContent: `**إثبات التوازي:**
إذا قطع قاطع مستقيمين في مستوى ونتجت زاويتان متناظرتان متطابقتان، فإن المستقيمين متوازيان.
**البعد بين نقطة ومستقيم:**
البعد بين نقطة ومستقيم هو طول القطعة المستقيمة العمودية النازلة من تلك النقطة إلى المستقيم.`,
          learningObjectives: [
            'إثبات توازي مستقيمين باستخدام عكس نظريات الزوايا.',
            'حساب البعد بين نقطة ومستقيم والبعد بين مستقيمين متوازيين.'
          ],
          keyTakeaways: [
            'أقصر مسافة بين نقطة ومستقيم هي المسافة العمودية دائماً.'
          ],
          flashcards: [
            {
              id: 'fc-m2-l5-1',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2-l5',
              question: 'كيف يعرف البعد بين نقطة ومستقيم؟',
              answer: 'هو طول القطعة المستقيمة العمودية الواصلة بين النقطة والمستقيم.',
              tag: 'البعد والمسافة'
            }
          ],
          questions: [
            {
              id: 'q-m2-l5-1',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2-l5',
              question: 'أقصر بعد بين نقطة ومستقيم يكون دائماً على طول الخط:',
              type: 'mcq',
              options: ['العمودي عليه', 'الموازي له', 'المائل بزاوية 45°', 'المماس له'],
              correctAnswer: 0,
              explanation: 'البعد الهندسي المعرف هو طول القطعة المستقيمة العمودية النازلة على المستقيم.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u2-i0ou-1',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2',
              question: 'إذا قطع قاطع مستقيمين متوازيين، فإن أي زاويتين متبادلتين داخلياً تكونان:',
              type: 'mcq',
              options: ['متطابقتين', 'متكاملتين', 'متتامتين', 'متجاورتين'],
              correctAnswer: 0,
              explanation: 'الزوايا المتبادلة داخلياً (على شكل حرف Z) بين مستقيمين متوازيين وقاطع تكون متطابقة القياس.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u2-i0ou-2',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2',
              question: 'إذا كانت إحدى الزاويتين المتحالفتين قياسها 70°، فإن قياس الزاوية الأخرى المتحالفة معها يساوي:',
              type: 'mcq',
              options: ['110°', '70°', '90°', '180°'],
              correctAnswer: 0,
              explanation: 'الزاويتان المتحالفتان متكاملتان (مجموعهما 180°)، لذا 180° - 70° = 110°.',
              difficulty: 'medium'
            },
            {
              id: 'q-extra-math-1-math-u2-i0ou-3',
              subjectId: 'math-1',
              unitId: 'math-u2',
              lessonId: 'math-u2',
              question: 'المستقيمان المتوازيان يكون لهما دائماً:',
              type: 'mcq',
              options: ['الميل نفسه', 'ميلان متعاكسان حاصل ضربهما -1', 'نقطة تقاطع واحدة', 'مجموع ميليهما صفر'],
              correctAnswer: 0,
              explanation: 'المستقيمان غير الرأسيين يكونان متوازيين إذا وفقط إذا كان لهما نفس الميل (m₁ = m₂).',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-math-1-wj9-12',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'حالة تطابق المثلثات التي تعتمد على زاويتين والضلع المحصور بينهما تُرمز بـ:',
              type: 'mcq',
              options: ['ASA', 'AAS', 'SAS', 'SSS'],
              correctAnswer: 0,
              explanation: 'رمز ASA يعني (Angle-Side-Angle) أي زاويتان والضلع الواصل بين رأسيهما.',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'math-u3',
      subjectId: 'math-1',
      title: 'الوحدة الثالثة: المثلثات المتطابقة',
      order: 3,
      description: 'تصنيف المثلثات، زوايا المثلث، وحالات تطابق المثلثات (SSS, SAS, ASA, AAS).',
      lessons: [
        {
          id: 'math-u3-l0',
          subjectId: 'math-1',
          unitId: 'math-u3',
          title: 'تصنيف المثلثات وزوايا المثلث',
          titleEn: 'Classifying Triangles and Angles of Triangles',
          order: 1,
          duration: '22 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=77c9p_kLiOQ',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'تصنف المثلثات وفق زواياها وأضلاعها. ومجموع قياسات زوايا المثلث الداخلية يساوي 180° دائماً.',
          summaryContent: `**تصنيف المثلثات وفق الزوايا:**
1. حاد الزوايا (جميع زواياه أقل من 90°).
2. منفرج الزاوية (إحدى زواياه أكبر من 90°).
3. قائم الزاوية (إحدى زواياه تساوي 90° بالضبط).

**تصنيف المثلثات وفق الأضلاع:**
1. متطابق الأضلاع (أضلاعه الثلاثة متطابقة، وكل زاوية فيه تساوي 60°).
2. متطابق الضلعين (ضلعان متطابقان على الأقل).
3. مختلف الأضلاع (لا توجد أضلاع متطابقة).

**نظرية الزاوية الخارجية:**
قياس أي زاوية خارجية للمثلث يساوي مجموع قياسي الزاويتين الداخليتين البعيدتين عنها.`,
          learningObjectives: [
            'تصنيف المثلثات وفق قياسات زواياها وأطوال أضلاعها.',
            'تطبيق نظرية مجموع زوايا المثلث (180°).',
            'حساب قياس الزاوية الخارجية للمثلث.'
          ],
          keyTakeaways: [
            'المثلث متطابق الأضلاع يكون دائماً متطابق الزوايا وكل منها 60°.',
            'قياس الزاوية الخارجية = مجموع الزاويتين الداخليتين البعيدتين.'
          ],
          flashcards: [
            {
              id: 'fc-m3-0a',
              subjectId: 'math-1',
              unitId: 'math-u3',
              lessonId: 'math-u3-l0',
              question: 'كم يساوي مجموع زوايا أي مثلث داخلية؟',
              answer: '180 درجة دائماً.',
              tag: 'زوايا المثلث'
            }
          ],
          questions: [
            {
              id: 'q-m3-l0-1',
              subjectId: 'math-1',
              unitId: 'math-u3',
              lessonId: 'math-u3-l0',
              question: 'مثلث قياس زاويتين فيه 50° و 70°، فما قياس الزاوية الثالثة؟',
              type: 'mcq',
              options: ['60°', '80°', '50°', '90°'],
              correctAnswer: 0,
              explanation: 'مجموع زوايا المثلث 180°: 180 - (50 + 70) = 180 - 120 = 60°.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u3-i0ou-1',
              subjectId: 'math-1',
              unitId: 'math-u3',
              lessonId: 'math-u3',
              question: 'مجموع قياسات الزوايا الداخلية لأي مثلث يساوي دائماً:',
              type: 'mcq',
              options: ['180°', '360°', '90°', '270°'],
              correctAnswer: 0,
              explanation: 'تنص نظرية مجموع زوايا المثلث على أن مجموع زواياه الثلاث يساوي 180 درجة.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u3-i0ou-2',
              subjectId: 'math-1',
              unitId: 'math-u3',
              lessonId: 'math-u3',
              question: 'يتطابق مثلثان إذا تطابقت ثلاثة أضلاع في الأول مع نظائرها في الآخر وفق حالة التطابق:',
              type: 'mcq',
              options: ['SSS', 'SAS', 'ASA', 'AAS'],
              correctAnswer: 0,
              explanation: 'حالة SSS ترمز إلى (Side-Side-Side) أي تطابق الأضلاع الثلاثة المتناظرة.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u3-i0ou-3',
              subjectId: 'math-1',
              unitId: 'math-u3',
              lessonId: 'math-u3',
              question: 'قياس الزاوية الخارجية للمثلث يساوي دائماً:',
              type: 'mcq',
              options: ['مجموع قياسي الزاويتين الداخليتين البعيدتين عنها', '180°', 'نصف قياس الزاوية المجاورة لها', '90°'],
              correctAnswer: 0,
              explanation: 'نظرية الزاوية الخارجية تنص على أن قياس الزاوية الخارجية يساوي مجموع قياسي الزاويتين الداخليتين غير المجاورة لها.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-math-1-wj9-13',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن q تكون صائبة وفق قانون:',
              type: 'mcq',
              options: ['الفصل المنطقي', 'القياس المنطقي', 'المعاكس الإيجابي', 'التبرير الاستقرائي'],
              correctAnswer: 0,
              explanation: 'قانون الفصل المنطقي (Law of Detachment) ينص على أن صدق الفرض يتبعه صدق النتيجة حتماً.',
              difficulty: 'easy'
            }
          ]
        },
        {
          id: 'math-u3-l1',
          subjectId: 'math-1',
          unitId: 'math-u3',
          title: 'حالات تطابق المثلثات',
          titleEn: 'Congruence of Triangles',
          order: 2,
          duration: '30 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=77c9p_kLiOQ',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'يتطابق مثلثان إذا تطابقت أضلاعهما وزواياهما المتناظرة بالكامل أو باستخدام إحدى مسلمات التطابق.',
          summaryContent: `**مسلمات ونظريات تطابق المثلثات:**
1. **SSS:** ثلاثة أضلاع متطابقة.
2. **SAS:** ضلعان والزاوية المحصورة بينهما.
3. **ASA:** زاويتان والضلع المحصور بينهما.
4. **AAS:** زاويتان وضلع غير محصور.`,
          learningObjectives: [
            'التعرف على الأجزاء المتناظرة في المثلثات المتطابقة وكتابة عبارة التطابق.',
            'استعمال حالات SSS, SAS, ASA, AAS لإثبات تطابق المثلثات.'
          ],
          keyTakeaways: [
            'الزاوية المحصورة في SAS يجب أن تكون بين الضلعين المتطابقين مباشرة.',
            'مجموع قياسات زوايا المثلث الداخلية يساوي دائماً 180°.'
          ],
          flashcards: [
            {
              id: 'fc-m5-1',
              subjectId: 'math-1',
              unitId: 'math-u3',
              lessonId: 'math-u3-l1',
              question: 'ماذا تعني مسلمة التطابق SAS؟',
              answer: 'تطابق ضلعين والزاوية المحصورة بينهما في المثلث الأول مع نظائرها في المثلث الثاني.',
              tag: 'مسلمات التطابق'
            }
          ],
          questions: [
            {
              id: 'q-m3-l1-1',
              subjectId: 'math-1',
              unitId: 'math-u3',
              lessonId: 'math-u3-l1',
              question: 'إذا تطابقت أضلاع مثلث مع أضلاع مثلث آخر نظيرة لها، فإن المثلثين متطابقان بحسب مسلمة:',
              type: 'mcq',
              options: ['SAS', 'SSS', 'ASA', 'AAS'],
              correctAnswer: 1,
              explanation: 'تطابق ثلاثة أضلاع يمثل المسلمة SSS (Side-Side-Side).',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u3-i0ou-1',
              subjectId: 'math-1',
              unitId: 'math-u3',
              lessonId: 'math-u3',
              question: 'مجموع قياسات الزوايا الداخلية لأي مثلث يساوي دائماً:',
              type: 'mcq',
              options: ['180°', '360°', '90°', '270°'],
              correctAnswer: 0,
              explanation: 'تنص نظرية مجموع زوايا المثلث على أن مجموع زواياه الثلاث يساوي 180 درجة.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u3-i0ou-2',
              subjectId: 'math-1',
              unitId: 'math-u3',
              lessonId: 'math-u3',
              question: 'يتطابق مثلثان إذا تطابقت ثلاثة أضلاع في الأول مع نظائرها في الآخر وفق حالة التطابق:',
              type: 'mcq',
              options: ['SSS', 'SAS', 'ASA', 'AAS'],
              correctAnswer: 0,
              explanation: 'حالة SSS ترمز إلى (Side-Side-Side) أي تطابق الأضلاع الثلاثة المتناظرة.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u3-i0ou-3',
              subjectId: 'math-1',
              unitId: 'math-u3',
              lessonId: 'math-u3',
              question: 'قياس الزاوية الخارجية للمثلث يساوي دائماً:',
              type: 'mcq',
              options: ['مجموع قياسي الزاويتين الداخليتين البعيدتين عنها', '180°', 'نصف قياس الزاوية المجاورة لها', '90°'],
              correctAnswer: 0,
              explanation: 'نظرية الزاوية الخارجية تنص على أن قياس الزاوية الخارجية يساوي مجموع قياسي الزاويتين الداخليتين غير المجاورة لها.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-math-1-wj9-14',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'ميل المستقيم العمودي على مستقيم ميله (2/3) يساوي:',
              type: 'mcq',
              options: ['-3/2', '3/2', '-2/3', '2/3'],
              correctAnswer: 0,
              explanation: 'ميل المستقيم المتعامد هو المعكوس الجمعي والمقلوب الضربي (حاصل ضرب ميلهما = -1): -(3/2).',
              difficulty: 'medium'
            }
          ]
        },
        {
          id: 'math-u3-l2',
          subjectId: 'math-1',
          unitId: 'math-u3',
          title: 'المثلثات متطابقة الضلعين والبرهان الإحداثي',
          titleEn: 'Isosceles Triangles and Coordinate Proof',
          order: 3,
          duration: '25 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=KrZFCBUGKvk',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'في المثلث متطابق الضلعين، تكون زاويتا القاعدة متطابقتين دائماً.',
          summaryContent: `**نظرية المثلث متطابق الضلعين:**
إذا تطابق ضلعان في مثلث فإن الزاويتين المقابلتين لهما (زاويتي القاعدة) متطابقتان.
• **وعكس النظرية:** إذا تطابقت زاويتان في مثلث فإن الضلعين المقابلين لهما متطابقان.
• **المثلث متطابق الأضلاع:** جميع زواياه متطابقة وكل منها قياسها 60°.`,
          learningObjectives: [
            'تطبيق خصائص المثلث متطابق الضلعين ومتطابق الأضلاع.',
            'استعمال البرهان الإحداثي في المستوى لإثبات خصائص المثلثات.'
          ],
          keyTakeaways: [
            'زاويتا القاعدة في المثلث متطابق الضلعين متطابقتان دائماً.'
          ],
          flashcards: [
            {
              id: 'fc-m3-2a',
              subjectId: 'math-1',
              unitId: 'math-u3',
              lessonId: 'math-u3-l2',
              question: 'ما العلاقة بين زاويتي القاعدة في المثلث متطابق الضلعين؟',
              answer: 'متطابقتان ولهما نفس القياس.',
              tag: 'مثلث متطابق الضلعين'
            }
          ],
          questions: [
            {
              id: 'q-m3-l2-1',
              subjectId: 'math-1',
              unitId: 'math-u3',
              lessonId: 'math-u3-l2',
              question: 'في مثلث متطابق الضلعين، إذا كان قياس زاوية الرأس 40°، فما قياس كل من زاويتي القاعدة؟',
              type: 'mcq',
              options: ['70°', '40°', '80°', '60°'],
              correctAnswer: 0,
              explanation: 'مجموع زوايا المثلث 180°: 180 - 40 = 140°. وبما أن زاويتي القاعدة متساويتان: 140 / 2 = 70°.',
              difficulty: 'medium'
            },
            {
              id: 'q-extra-math-1-math-u3-i0ou-1',
              subjectId: 'math-1',
              unitId: 'math-u3',
              lessonId: 'math-u3',
              question: 'التبرير الذي يستعمل حقائق وقواعد وتعاريف للوصول إلى نتائج منطقية يُسمى:',
              type: 'mcq',
              options: ['تبريراً استنتاجياً', 'تبريراً استقرائياً', 'تخميناً', 'مثالاً مضاداً'],
              correctAnswer: 0,
              explanation: 'التبرير الاستنتاجي يعتمد على القوانين والمبرهنات والحقائق الثابتة للانتقال من العام إلى الخاص.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u3-i0ou-2',
              subjectId: 'math-1',
              unitId: 'math-u3',
              lessonId: 'math-u3',
              question: 'قانون الفصل المنطقي ينص على أنه إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن:',
              type: 'mcq',
              options: ['النتيجة q صائبة أيضاً', 'النتيجة q خاطئة', 'العبارة غير محددة', 'المعاكس صائب'],
              correctAnswer: 0,
              explanation: 'وفق قانون الفصل المنطقي (Law of Detachment)، ثبوت الفرض يقتضي حتماً ثبوت النتيجة.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-math-1-wj9-15',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'حالة تطابق المثلثات التي تعتمد على زاويتين والضلع المحصور بينهما تُرمز بـ:',
              type: 'mcq',
              options: ['ASA', 'AAS', 'SAS', 'SSS'],
              correctAnswer: 0,
              explanation: 'رمز ASA يعني (Angle-Side-Angle) أي زاويتان والضلع الواصل بين رأسيهما.',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'math-u4',
      subjectId: 'math-1',
      title: 'الوحدة الرابعة: العلاقات في المثلث',
      order: 4,
      description: 'المنصفات والقطع المتوسطة، متباينات المثلث، ومتباينة ضلعين وزاوية.',
      lessons: [
        {
          id: 'math-u4-l1',
          subjectId: 'math-1',
          unitId: 'math-u4',
          title: 'المنصفات والقطع المتوسطة والارتفاعات في المثلث',
          titleEn: 'Bisectors, Medians and Altitudes in Triangles',
          order: 1,
          duration: '26 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=EnuxVeoOurY',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'تتقاطع الأعمدة المنصفة في مركز الدائرة الخارجية، والمنصفات في مركز الدائرة الداخلية، والقطع المتوسطة في مركز المثلث.',
          summaryContent: `**نقاط التلاقي في المثلث:**
1. **مركز الدائرة الخارجية (Circumcenter):** نقطة تلاقي الأعمدة المنصفة لأضلاع المثلث، وتكون على أبعاد متساوية من رؤوسه.
2. **مركز الدائرة الداخلية (Incenter):** نقطة تلاقي منصفات زوايا المثلث، وتكون على أبعاد متساوية من أضلاعه.
3. **مركز المثلث (Centroid):** نقطة تلاقي القطع المتوسطة، وتقسم كل قطعة متوسطة بنسبة 2:1 من جهة الرأس.
4. **ملتقى الارتفاعات (Orthocenter):** نقطة تلاقي الخطوط التي تحوي ارتفاعات المثلث.`,
          learningObjectives: [
            'التعرف على نقاط التلاقي الأربع في المثلث وخصائصها.',
            'تطبيق نظرية مركز المثلث لحساب أطوال القطع المتوسطة.'
          ],
          keyTakeaways: [
            'مركز المثلث يقسم القطعة المتوسطة بنسبة الثلثين من جهة الرأس والثلث من جهة القاعدة.'
          ],
          flashcards: [
            {
              id: 'fc-m4-1a',
              subjectId: 'math-1',
              unitId: 'math-u4',
              lessonId: 'math-u4-l1',
              question: 'ما هي النسبة التي يقسم بها مركز المثلث القطعة المتوسطة من جهة الرأس؟',
              answer: 'بنسبة 2 : 1 (أي ثلثي الطول من الرأس وثلث الطول من القاعدة).',
              tag: 'مراكز المثلث'
            }
          ],
          questions: [
            {
              id: 'q-m4-l1-1',
              subjectId: 'math-1',
              unitId: 'math-u4',
              lessonId: 'math-u4-l1',
              question: 'إذا كان طول القطعة المتوسطة في مثلث يساوي 12 cm، فإن بعد مركز المثلث عن الرأس يساوي:',
              type: 'mcq',
              options: ['8 cm', '4 cm', '6 cm', '10 cm'],
              correctAnswer: 0,
              explanation: 'البعد عن الرأس = 2/3 × 12 = 8 cm.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u4-i0ou-1',
              subjectId: 'math-1',
              unitId: 'math-u4',
              lessonId: 'math-u4',
              question: 'إذا قطع قاطع مستقيمين متوازيين، فإن أي زاويتين متبادلتين داخلياً تكونان:',
              type: 'mcq',
              options: ['متطابقتين', 'متكاملتين', 'متتامتين', 'متجاورتين'],
              correctAnswer: 0,
              explanation: 'الزوايا المتبادلة داخلياً (على شكل حرف Z) بين مستقيمين متوازيين وقاطع تكون متطابقة القياس.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u4-i0ou-2',
              subjectId: 'math-1',
              unitId: 'math-u4',
              lessonId: 'math-u4',
              question: 'إذا كانت إحدى الزاويتين المتحالفتين قياسها 70°، فإن قياس الزاوية الأخرى المتحالفة معها يساوي:',
              type: 'mcq',
              options: ['110°', '70°', '90°', '180°'],
              correctAnswer: 0,
              explanation: 'الزاويتان المتحالفتان متكاملتان (مجموعهما 180°)، لذا 180° - 70° = 110°.',
              difficulty: 'medium'
            },
            {
              id: 'q-extra-math-1-math-u4-i0ou-3',
              subjectId: 'math-1',
              unitId: 'math-u4',
              lessonId: 'math-u4',
              question: 'المستقيمان المتوازيان يكون لهما دائماً:',
              type: 'mcq',
              options: ['الميل نفسه', 'ميلان متعاكسان حاصل ضربهما -1', 'نقطة تقاطع واحدة', 'مجموع ميليهما صفر'],
              correctAnswer: 0,
              explanation: 'المستقيمان غير الرأسيين يكونان متوازيين إذا وفقط إذا كان لهما نفس الميل (m₁ = m₂).',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-math-1-wj9-16',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن q تكون صائبة وفق قانون:',
              type: 'mcq',
              options: ['الفصل المنطقي', 'القياس المنطقي', 'المعاكس الإيجابي', 'التبرير الاستقرائي'],
              correctAnswer: 0,
              explanation: 'قانون الفصل المنطقي (Law of Detachment) ينص على أن صدق الفرض يتبعه صدق النتيجة حتماً.',
              difficulty: 'easy'
            }
          ]
        },
        {
          id: 'math-u4-l2',
          subjectId: 'math-1',
          unitId: 'math-u4',
          title: 'متباينة المثلث والمتباينات في المثلث',
          titleEn: 'Triangle Inequality and Inequalities in One Triangle',
          order: 2,
          duration: '24 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=KrZFCBUGKvk',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'مجموع طولي أي ضلعين في مثلث أكبر دائماً من طول الضلع الثالث. والضلع الأطول يقابل الزاوية الكبرى.',
          summaryContent: `**نظرية متباينة المثلث:**
مجموع طولي أي ضلعين في مثلث أكبر تماماً من طول الضلع الثالث:
a + b > c
a + c > b
b + c > a

**العلاقة بين أطوال الأضلاع وقياسات الزوايا:**
• إذا كان أحد أضلاع المثلث أطول من ضلع آخر، فإن قياس الزاوية المقابلة له أكبر من قياس الزاوية المقابلة للضلع الآخر.
• أقصر مسافة من نقطة إلى مستقيم هي القطعة العمودية.`,
          learningObjectives: [
            'التحقق من إمكانية تشكيل مثلث بمعلومية أطوال أضلاعه الثلاثة.',
            'ترتيب زوايا وأضلاع المثلث تصاعدياً أو تنازلياً بناءً على قياساتها.'
          ],
          keyTakeaways: [
            'لكي تشكل ثلاثة أطوال مثلثاً: يجب أن يكون مجموع أصغر ضلعين أكبر من الضلع الأكبر.'
          ],
          flashcards: [
            {
              id: 'fc-m4-2a',
              subjectId: 'math-1',
              unitId: 'math-u4',
              lessonId: 'math-u4-l2',
              question: 'هل يمكن للأطوال 3 cm, 4 cm, 8 cm أن تشكل مثلثاً؟',
              answer: 'لا، لأن مجموع الضلعين الصغيرين 3 + 4 = 7 وهو أصغر من الضلع الثالث 8.',
              tag: 'متباينة المثلث'
            }
          ],
          questions: [
            {
              id: 'q-m4-l2-1',
              subjectId: 'math-1',
              unitId: 'math-u4',
              lessonId: 'math-u4-l2',
              question: 'أي من مجموعات الأطوال التالية يمكن أن تكون أطوال أضلاع مثلث؟',
              type: 'mcq',
              options: ['3 cm, 5 cm, 7 cm', '2 cm, 3 cm, 6 cm', '4 cm, 4 cm, 9 cm', '1 cm, 2 cm, 3 cm'],
              correctAnswer: 0,
              explanation: 'في الخيار (أ): 3 + 5 = 8 وهو أكبر من 7، لذلك تحقق نظرية متباينة المثلث.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u4-i0ou-1',
              subjectId: 'math-1',
              unitId: 'math-u4',
              lessonId: 'math-u4',
              question: 'مجموع قياسات الزوايا الداخلية لأي مثلث يساوي دائماً:',
              type: 'mcq',
              options: ['180°', '360°', '90°', '270°'],
              correctAnswer: 0,
              explanation: 'تنص نظرية مجموع زوايا المثلث على أن مجموع زواياه الثلاث يساوي 180 درجة.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u4-i0ou-2',
              subjectId: 'math-1',
              unitId: 'math-u4',
              lessonId: 'math-u4',
              question: 'يتطابق مثلثان إذا تطابقت ثلاثة أضلاع في الأول مع نظائرها في الآخر وفق حالة التطابق:',
              type: 'mcq',
              options: ['SSS', 'SAS', 'ASA', 'AAS'],
              correctAnswer: 0,
              explanation: 'حالة SSS ترمز إلى (Side-Side-Side) أي تطابق الأضلاع الثلاثة المتناظرة.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-math-1-math-u4-i0ou-3',
              subjectId: 'math-1',
              unitId: 'math-u4',
              lessonId: 'math-u4',
              question: 'قياس الزاوية الخارجية للمثلث يساوي دائماً:',
              type: 'mcq',
              options: ['مجموع قياسي الزاويتين الداخليتين البعيدتين عنها', '180°', 'نصف قياس الزاوية المجاورة لها', '90°'],
              correctAnswer: 0,
              explanation: 'نظرية الزاوية الخارجية تنص على أن قياس الزاوية الخارجية يساوي مجموع قياسي الزاويتين الداخليتين غير المجاورة لها.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-math-1-wj9-17',
              subjectId: 'math-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'ميل المستقيم العمودي على مستقيم ميله (2/3) يساوي:',
              type: 'mcq',
              options: ['-3/2', '3/2', '-2/3', '2/3'],
              correctAnswer: 0,
              explanation: 'ميل المستقيم المتعامد هو المعكوس الجمعي والمقلوب الضربي (حاصل ضرب ميلهما = -1): -(3/2).',
              difficulty: 'medium'
            }
          ]
        }
      ]
    }
  ]
};
