import { Subject } from '../../types';

export const PHYS_SUBJECT: Subject = {
  id: 'phys-1',
  title: 'الفيزياء 1',
  iconName: 'Zap',
  semester: 'الفصل الثاني',
  unitsCount: 4,
  lessonsCount: 12,
  questionsCount: 26,
  description: 'مقرر الفصل الدراسي الثاني (نظام المسارات) - مدخل إلى علم الفيزياء، تمثيل الحركة، الحركة المتسارعة، والقوى وقوانين نيوتن في بعد واحد.',
  color: '#1A1A1A',
  units: [
    {
      id: 'phys-u1',
      subjectId: 'phys-1',
      title: 'الفصل الأول: مدخل إلى علم الفيزياء',
      order: 1,
      description: 'الرياضيات والفيزياء، النظام الدولي للوحدات SI، القياس والدقة والضبط.',
      lessons: [
        {
          id: 'phys-u1-l0',
          subjectId: 'phys-1',
          unitId: 'phys-u1',
          title: 'الرياضيات والفيزياء والنظام الدولي SI',
          titleEn: 'Mathematics and Physics & SI Units',
          order: 1,
          duration: '22 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=6eLfiVcjcGQ',
          teacherName: 'عين دروس / أ. ناصر العبدلي',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'الفيزياء فرع من فروع العلم يعنى بدراسة العالم الطبيعي، والرياضيات هي لغة الفيزياء الدقيقة.',
          summaryContent: `**وحدات النظام الدولي للقياس (SI):**
1. الطول: المتر (m)
2. الكتلة: الكيلوجرام (kg)
3. الزمن: الثانية (s)
4. درجة الحرارة: كلفن (K)
5. كمية المادة: المول (mol)
6. التيار الكهربائي: الأمبير (A)
7. شدة الإضاءة: الشمعة (cd)

**تحليل الوحدات (Dimensional Analysis):**
طريقة للتعامل مع الوحدات بوصفها كميات جبرية للتأكد من صحة القوانين والمعادلات واشتقاق وحدات جديدة.`,
          learningObjectives: [
            'تحديد الوحدات الأساسية السبع في النظام الدولي SI.',
            'استعمال تحليل الوحدات للتحقق من صحة القوانين الفيزيائية.'
          ],
          keyTakeaways: [
            'الفيزياء تبحث في المادة والطاقة والعلاقات بينهما.',
            'تحليل الوحدات يلغي الوحدات المتشابهة في البسط والمقام.'
          ],
          flashcards: [
            {
              id: 'fc-p-u1-0',
              subjectId: 'phys-1',
              unitId: 'phys-u1',
              lessonId: 'phys-u1-l0',
              question: 'ما هي وحدة قياس درجة الحرارة في النظام الدولي SI؟',
              answer: 'الكلفن (Kelvin - K).',
              tag: 'وحدات القياس'
            }
          ],
          questions: [
            {
              id: 'q-p-u1-0',
              subjectId: 'phys-1',
              unitId: 'phys-u1',
              lessonId: 'phys-u1-l0',
              question: 'أي الوحدات التالية تعتبر وحدة أساسية في النظام الدولي SI؟',
              type: 'mcq',
              options: ['الكيلوجرام (kg)', 'النيوتن (N)', 'الجول (J)', 'الواط (W)'],
              correctAnswer: 0,
              explanation: 'الكيلوجرام هو إحدى الوحدات الأساسية السبع، بينما النيوتن والجول والواط وحدات مشتقة.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-phys-1-phys-u1-i0ow-1',
              subjectId: 'phys-1',
              unitId: 'phys-u1',
              lessonId: 'phys-u1',
              question: 'العبارة التي نتوصل إليها باستعمال التبرير الاستقرائي تُسمى:',
              type: 'mcq',
              options: ['تخميناً', 'مسلمة', 'نظرية', 'تعريفاً'],
              correctAnswer: 0,
              explanation: 'التخمين (Conjecture) هو العبارة النهائية التي يتم التوصل إليها عبر التبرير الاستقرائي بعد فحص عدة أمثلة.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-phys-1-phys-u1-i0ow-2',
              subjectId: 'phys-1',
              unitId: 'phys-u1',
              lessonId: 'phys-u1',
              question: 'ما هو الحد التالي في النمط: 1, 4, 9, 16, 25, ...؟',
              type: 'mcq',
              options: ['30', '36', '49', '32'],
              correctAnswer: 1,
              explanation: 'النمط يمثل مربعات الأعداد (1²=1, 2²=4, 3²=9, 4²=16, 5²=25)، وبالتالي الحد التالي هو 6² = 36.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-phys-1-phys-u1-i0ow-3',
              subjectId: 'phys-1',
              unitId: 'phys-u1',
              lessonId: 'phys-u1',
              question: 'أي مما يلي يمثل مثالاً مضاداً للتخمين: "إذا كان x عدداً حقيقياً، فإن x² ≥ 1"؟',
              type: 'mcq',
              options: ['x = 2', 'x = -3', 'x = 0.5', 'x = 4'],
              correctAnswer: 2,
              explanation: 'عندما x = 0.5، فإن x² = 0.25 وهو أصغر من 1، مما يثبت خطأ التخمين.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-phys-1-wjb-1',
              subjectId: 'phys-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'وحدة قياس التسارع في النظام الدولي (SI) هي:',
              type: 'mcq',
              options: ['m/s²', 'm/s', 'km/h', 'N·m'],
              correctAnswer: 0,
              explanation: 'يقاس التسارع بمعدل تغير السرعة بالنسبة للزمن: (m/s)/s = m/s².',
              difficulty: 'easy'
            }
          ]
        },
        {
          id: 'phys-u1-l1',
          subjectId: 'phys-1',
          unitId: 'phys-u1',
          title: 'القياس والدقة والضبط والسرعة',
          titleEn: 'Measurement, Precision and Accuracy',
          order: 2,
          duration: '20 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=IzayZ_Q6jss',
          teacherName: 'عين دروس / أ. ناصر العبدلي',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'الفيزياء علم يعنى بدراسة المادة والطاقة والعلاقة بينهما باستخدام القياس العلمي.',
          summaryContent: `**الدقة والضبط (Accuracy vs Precision):**
• **الدقة (Precision):** درجة الإتقان في القياس ومدى اتفاق القياسات المتكررة مع بعضها.
• **الضبط (Accuracy):** مدى اتفاق قيمة القياس مع القيمة المقبولة أو الحقيقية.

**الكميات القياسية والمتجهة:**
• **الكميات القياسية (العددية):** تتحدد بالفيزياء بالمقدار فقط (مثل: الزمن، المسافة، الكتلة).
• **الكميات المتجهة:** تتحدد بالمقدار والاتجاه معاً (مثل: الإزاحة، السرعة المتجهة، القوة).

**قانون السرعة المتجهة المتوسطة:**
v = Δx / Δt (الإزاحة مقسومة على التغير في الزمن).`,
          learningObjectives: [
            'التمييز بدقة بين مفهومي الدقة والضبط في التجارب العملية.',
            'التصنيف الصحيح للكميات القياسية والكميات المتجهة.'
          ],
          keyTakeaways: [
            'الإزاحة كمية متجهة بينما المسافة كمية قياسية.',
            'الضبط يقيس قربك من الهدف الحقيقي، بينما الدقة تقيس تقارب محاولاتك.'
          ],
          formulas: [
            {
              name: 'السرعة المتجهة v',
              formula: 'v = (x_f - x_i) / (t_f - t_i)',
              explanation: 'معدل التغير في الموقع بالنسبة للزمن.'
            }
          ],
          flashcards: [
            {
              id: 'fc-p1-1',
              subjectId: 'phys-1',
              unitId: 'phys-u1',
              lessonId: 'phys-u1-l1',
              question: 'ما الفرق بين المسافة والإزاحة؟',
              answer: 'المسافة كمية قياسية تمثل طول المسار الكلي، بينما الإزاحة كمية متجهة تمثل التغير في الموقع من البداية للنهاية مباشرة.',
              tag: 'كميات الفيزياء'
            }
          ],
          questions: [
            {
              id: 'q-p1-l1-1',
              subjectId: 'phys-1',
              unitId: 'phys-u1',
              lessonId: 'phys-u1-l1',
              question: 'أي الكميات التالية تعتبر كمية متجهة؟',
              type: 'mcq',
              options: ['الزمن', 'درجة الحرارة', 'الإزاحة', 'الكتلة'],
              correctAnswer: 2,
              explanation: 'الإزاحة تتطلب مقداراً واتجاهاً، بينما الزمن والحرارة والكتلة كميات قياسية.',
              difficulty: 'easy'
            },
            {
              id: 'q-p1-l1-2',
              subjectId: 'phys-1',
              unitId: 'phys-u1',
              lessonId: 'phys-u1-l1',
              question: 'مدى اتفاق قيمة القياس مع القيمة المقبولة يعبّر عن الدقة.',
              type: 'true-false',
              options: ['صواب', 'خطأ'],
              correctAnswer: false,
              explanation: 'خطأ، هذا يعبر عن "الضبط" (Accuracy)، بينما الدقة تعبر عن تقارب القياسات المتكررة.',
              difficulty: 'medium'
            },
            {
              id: 'q-extra-phys-1-phys-u1-i0ow-1',
              subjectId: 'phys-1',
              unitId: 'phys-u1',
              lessonId: 'phys-u1',
              question: 'أي الكميات الفيزيائية التالية تُعتبر كمية متجهة؟',
              type: 'mcq',
              options: ['السرعة المتجهة', 'المسافة', 'الكتلة', 'الزمن'],
              correctAnswer: 0,
              explanation: 'الكمية المتجهة تتطلب تحديد المقدار والاتجاه معاً مثل السرعة المتجهة والإزاحة والتسارع.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-phys-1-phys-u1-i0ow-2',
              subjectId: 'phys-1',
              unitId: 'phys-u1',
              lessonId: 'phys-u1',
              question: 'درجة إتقان القياس وتطابق القراءات المتكررة تُسمى:',
              type: 'mcq',
              options: ['الدقة (Precision)', 'الضبط (Accuracy)', 'الفرضية', 'القانون'],
              correctAnswer: 0,
              explanation: 'الدقة تعبر عن درجة إتقان القياس ومدى تقارب النتائج المتكررة من بعضها البعض.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-phys-1-phys-u1-i0ow-3',
              subjectId: 'phys-1',
              unitId: 'phys-u1',
              lessonId: 'phys-u1',
              question: 'وحدة قياس القوة في النظام الدولي للوحدات (SI) هي:',
              type: 'mcq',
              options: ['النيوتن (N)', 'الجول (J)', 'الكيلوجرام (kg)', 'المتر/ثانية'],
              correctAnswer: 0,
              explanation: 'النيوتن هو وحدة القوة المشتقة في النظام الدولي، حيث 1 N = 1 kg·m/s².',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-phys-1-wjb-2',
              subjectId: 'phys-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'قانون نيوتن الأول يُسمى أيضاً قانون:',
              type: 'mcq',
              options: ['القصور الذاتي', 'الفعل ورد الفعل', 'الجاذبية الكونية', 'حفظ الطاقة'],
              correctAnswer: 0,
              explanation: 'ينص قانون القصور الذاتي على أن الجسم يظل على حالته من سكون أو حركة منتظمة ما لم تؤثر عليه قوة محصلة.',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'phys-u2',
      subjectId: 'phys-1',
      title: 'الفصل الثاني: تمثيل الحركة',
      order: 2,
      description: 'تصوير الحركة، نموذج الجسيم النقطي، الموقع والزمن، والسرعة المتجهة.',
      lessons: [
        {
          id: 'phys-u2-l0',
          subjectId: 'phys-1',
          unitId: 'phys-u2',
          title: 'الموقع والزمن ومنحنى (الموقع - الزمن)',
          titleEn: 'Position-Time Graphs',
          order: 1,
          duration: '24 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=6eLfiVcjcGQ',
          teacherName: 'عين دروس / أ. بدر المشاري',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'يمثل منحنى (الموقع - الزمن) حركة الجسم بيانياً، ويمثل ميل هذا المنحنى السرعة المتجهة المتوسطة.',
          summaryContent: `**منحنى (الموقع - الزمن):**
• المحور الأفقي (x) يمثل الزمن t.
• المحور الرأسي (y) يمثل الموقع x.
• **ميل الخط البياني:** الميل = التغير في الموقع / التغير في الزمن = السرعة المتجهة المتوسطة (v̄).
• إذا كان الخط أفقياً فإن الجسم ساكن وسرعته صفر.
• تقاطع خطين يمثل نقطة التقاء وتساوي موقع الجسمين في تلك اللحظة الزمنية.`,
          learningObjectives: [
            'رسم وتفسير منحنيات (الموقع - الزمن).',
            'حساب السرعة المتجهة من خلال إيجاد ميل الخط البياني.'
          ],
          keyTakeaways: [
            'الميل الموجب يعني حركة في الاتجاه الموجب والميل السالب يعني حركة في الاتجاه المعاكس.'
          ],
          flashcards: [
            {
              id: 'fc-p-u2-1',
              subjectId: 'phys-1',
              unitId: 'phys-u2',
              lessonId: 'phys-u2-l0',
              question: 'ماذا يمثل ميل منحنى (الموقع - الزمن)؟',
              answer: 'يمثل السرعة المتجهة المتوسطة للجسم.',
              tag: 'منحنيات الحركة'
            }
          ],
          questions: [
            {
              id: 'q-p-u2-1',
              subjectId: 'phys-1',
              unitId: 'phys-u2',
              lessonId: 'phys-u2-l0',
              question: 'إذا كان منحنى (الموقع - الزمن) لجسم خطاً مستقيماً أفقياً موازياً لمحور الزمن، فإن هذا يعني أن الجسم:',
              type: 'mcq',
              options: ['ساكن لا يتحرك', 'يتحرك بسرعة ثابتة', 'يتحرك بتسارع متزايد', 'يسقط سقوطاً حراً'],
              correctAnswer: 0,
              explanation: 'الموقع ثابت لا يتغير مع مرور الزمن، إذن ميل المنحنى صفر والجسم ساكن.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-phys-1-phys-u2-i0ow-1',
              subjectId: 'phys-1',
              unitId: 'phys-u2',
              lessonId: 'phys-u2',
              question: 'أي الكميات الفيزيائية التالية تُعتبر كمية متجهة؟',
              type: 'mcq',
              options: ['السرعة المتجهة', 'المسافة', 'الكتلة', 'الزمن'],
              correctAnswer: 0,
              explanation: 'الكمية المتجهة تتطلب تحديد المقدار والاتجاه معاً مثل السرعة المتجهة والإزاحة والتسارع.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-phys-1-phys-u2-i0ow-2',
              subjectId: 'phys-1',
              unitId: 'phys-u2',
              lessonId: 'phys-u2',
              question: 'درجة إتقان القياس وتطابق القراءات المتكررة تُسمى:',
              type: 'mcq',
              options: ['الدقة (Precision)', 'الضبط (Accuracy)', 'الفرضية', 'القانون'],
              correctAnswer: 0,
              explanation: 'الدقة تعبر عن درجة إتقان القياس ومدى تقارب النتائج المتكررة من بعضها البعض.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-phys-1-phys-u2-i0ow-3',
              subjectId: 'phys-1',
              unitId: 'phys-u2',
              lessonId: 'phys-u2',
              question: 'وحدة قياس القوة في النظام الدولي للوحدات (SI) هي:',
              type: 'mcq',
              options: ['النيوتن (N)', 'الجول (J)', 'الكيلوجرام (kg)', 'المتر/ثانية'],
              correctAnswer: 0,
              explanation: 'النيوتن هو وحدة القوة المشتقة في النظام الدولي، حيث 1 N = 1 kg·m/s².',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-phys-1-wjb-3',
              subjectId: 'phys-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'وحدة قياس التسارع في النظام الدولي (SI) هي:',
              type: 'mcq',
              options: ['m/s²', 'm/s', 'km/h', 'N·m'],
              correctAnswer: 0,
              explanation: 'يقاس التسارع بمعدل تغير السرعة بالنسبة للزمن: (m/s)/s = m/s².',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'phys-u3',
      subjectId: 'phys-1',
      title: 'الفصل الثالث: الحركة المتسارعة',
      order: 3,
      description: 'التسارع، معادلات الحركة بتسارع منتظم، والسقوط الحر.',
      lessons: [
        {
          id: 'phys-u3-l1',
          subjectId: 'phys-1',
          unitId: 'phys-u3',
          title: 'معادلات الحركة بتسارع منتظم والسقوط الحر',
          titleEn: 'Uniform Acceleration Equations and Free Fall',
          order: 1,
          duration: '26 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=IzayZ_Q6jss',
          teacherName: 'عين دروس / أ. ناصر العبدلي',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'تصف معادلات الحركة تغير سرعة الجسم وموقعه عند التحرك بتسارع ثابت، مثل سقوط الأجسام تحت تأثير الجاذبية.',
          summaryContent: `**معادلات الحركة بتسارع منتظم:**
1. v_f = v_i + a·t
2. d = v_i·t + 0.5·a·t²
3. v_f² = v_i² + 2·a·d

**السقوط الحر (Free Fall):**
حركة جسم تحت تأثير قوة الجاذبية الأرضية فقط بإهمال مقاومة الهواء.
• تسارع السقوط الحر: g = 9.8 m/s² نحو الأسفل دائماً.
• عند قذف جسم لأعلى: تقل سرعته حتى تصبح v = 0 عند أقصى ارتفاع، ويكون التسارع دائماً -9.8 m/s².`,
          learningObjectives: [
            'حل المسائل الفيزيائية باستخدام معادلات الحركة الثلاث.',
            'حساب أقصى ارتفاع وزمن التحليق في حركة المقذوفات والسقوط الحر.'
          ],
          keyTakeaways: [
            'تسارع الجاذبية ثابت لجميع الأجسام على سطح الأرض بإهمال مقاومة الهواء.'
          ],
          formulas: [
            {
              name: 'معادلة السرعة النهائية الأولى',
              formula: 'v_f = v_i + a·t',
              explanation: 'حساب السرعة النهائية بمعلومية السرعة الابتدائية والتسارع والزمن.'
            }
          ],
          flashcards: [
            {
              id: 'fc-p-u3-1',
              subjectId: 'phys-1',
              unitId: 'phys-u3',
              lessonId: 'phys-u3-l1',
              question: 'كم تساوي سرعة الجسم المقذوف رأسياً لأعلى عند أقصى ارتفاع؟',
              answer: 'تساوي صفراً (v = 0 m/s).',
              tag: 'السقوط الحر'
            }
          ],
          questions: [
            {
              id: 'q-p-u3-1',
              subjectId: 'phys-1',
              unitId: 'phys-u3',
              lessonId: 'phys-u3-l1',
              question: 'سقط حجر سقوطاً حراً من السكون (v_i = 0)، فما سرعته بعد ثانيتين (t = 2s) بافتراض g = 9.8 m/s²؟',
              type: 'mcq',
              options: ['19.6 m/s', '9.8 m/s', '4.9 m/s', '39.2 m/s'],
              correctAnswer: 0,
              explanation: 'v_f = v_i + g·t = 0 + (9.8 × 2) = 19.6 m/s.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-phys-1-phys-u3-i0ow-1',
              subjectId: 'phys-1',
              unitId: 'phys-u3',
              lessonId: 'phys-u3',
              question: 'أي الكميات الفيزيائية التالية تُعتبر كمية متجهة؟',
              type: 'mcq',
              options: ['السرعة المتجهة', 'المسافة', 'الكتلة', 'الزمن'],
              correctAnswer: 0,
              explanation: 'الكمية المتجهة تتطلب تحديد المقدار والاتجاه معاً مثل السرعة المتجهة والإزاحة والتسارع.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-phys-1-phys-u3-i0ow-2',
              subjectId: 'phys-1',
              unitId: 'phys-u3',
              lessonId: 'phys-u3',
              question: 'درجة إتقان القياس وتطابق القراءات المتكررة تُسمى:',
              type: 'mcq',
              options: ['الدقة (Precision)', 'الضبط (Accuracy)', 'الفرضية', 'القانون'],
              correctAnswer: 0,
              explanation: 'الدقة تعبر عن درجة إتقان القياس ومدى تقارب النتائج المتكررة من بعضها البعض.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-phys-1-phys-u3-i0ow-3',
              subjectId: 'phys-1',
              unitId: 'phys-u3',
              lessonId: 'phys-u3',
              question: 'وحدة قياس القوة في النظام الدولي للوحدات (SI) هي:',
              type: 'mcq',
              options: ['النيوتن (N)', 'الجول (J)', 'الكيلوجرام (kg)', 'المتر/ثانية'],
              correctAnswer: 0,
              explanation: 'النيوتن هو وحدة القوة المشتقة في النظام الدولي، حيث 1 N = 1 kg·m/s².',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-phys-1-wjb-4',
              subjectId: 'phys-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'قانون نيوتن الأول يُسمى أيضاً قانون:',
              type: 'mcq',
              options: ['القصور الذاتي', 'الفعل ورد الفعل', 'الجاذبية الكونية', 'حفظ الطاقة'],
              correctAnswer: 0,
              explanation: 'ينص قانون القصور الذاتي على أن الجسم يظل على حالته من سكون أو حركة منتظمة ما لم تؤثر عليه قوة محصلة.',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'phys-u4',
      subjectId: 'phys-1',
      title: 'الفصل الرابع: القوى في بعد واحد وقوانين نيوتن',
      order: 4,
      description: 'القوة والحركة، قانون نيوتن الأول والثاني والثالث، والوزن والقوة المعيقة.',
      lessons: [
        {
          id: 'phys-u2-l1',
          subjectId: 'phys-1',
          unitId: 'phys-u4',
          title: 'قوانين نيوتن في الحركة',
          titleEn: 'Newton’s Laws of Motion',
          order: 1,
          duration: '28 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=6eLfiVcjcGQ',
          teacherName: 'عين دروس / أ. ناصر العبدلي',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'قوانين نيوتن تربط بين القوى المؤثرة في الأجسام وتسارعها وحركتها.',
          summaryContent: `**قوانين نيوتن الثلاثة:**
1. **القانون الأول (القصور الذاتي):** يبقى الجسم على حالته من السكون أو الحركة في خط مستقيم وبسرعة منتظمة ما لم تؤثر عليه قوة محصلة تغير من حالته.
2. **القانون الثاني:** تسارع الجسم يساوي محصلة القوة مقسومة على كتلته (F = ma).
3. **القانون الثالث (الفعل ورد الفعل):** لكل قوة فعل قوة رد فعل مساوية لها في المقدار ومعاكسة لها في الاتجاه.`,
          learningObjectives: [
            'تطبيق قوانين نيوتن الثلاثة على الحركة في خط مستقيم.',
            'حساب محصلة القوى والتسارع للأجسام المتأثرة بقوى مختلفة.'
          ],
          keyTakeaways: [
            'القصور الذاتي هو ميل الجسم لمقاومة التغير في حالته الحركية.',
            'القوة المحصلة هي سبب تسارع الجسم.'
          ],
          formulas: [
            {
              name: 'قانون نيوتن الثاني',
              formula: 'F = m × a',
              explanation: 'القوة (بالنيوتن) = الكتلة (بالكجم) × التسارع (م/ث²).'
            }
          ],
          flashcards: [
            {
              id: 'fc-p2-1',
              subjectId: 'phys-1',
              unitId: 'phys-u4',
              lessonId: 'phys-u2-l1',
              question: 'ما هو قانون نيوتن الثاني رياضياً؟',
              answer: 'F = m × a (القوة المحصلة تساوي الكتلة مضروبة في التسارع).',
              tag: 'قوانين الحركة'
            }
          ],
          questions: [
            {
              id: 'q-p2-l1-1',
              subjectId: 'phys-1',
              unitId: 'phys-u4',
              lessonId: 'phys-u2-l1',
              question: 'إذا أثرت قوة مقدارها 20 N على جسم كتلته 4 kg، فإن تسارع الجسم يساوي:',
              type: 'mcq',
              options: ['5 m/s²', '80 m/s²', '16 m/s²', '0.2 m/s²'],
              correctAnswer: 0,
              explanation: 'التسارع a = F / m = 20 / 4 = 5 m/s².',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-phys-1-phys-u4-i0ow-1',
              subjectId: 'phys-1',
              unitId: 'phys-u4',
              lessonId: 'phys-u4',
              question: 'أي الكميات الفيزيائية التالية تُعتبر كمية متجهة؟',
              type: 'mcq',
              options: ['السرعة المتجهة', 'المسافة', 'الكتلة', 'الزمن'],
              correctAnswer: 0,
              explanation: 'الكمية المتجهة تتطلب تحديد المقدار والاتجاه معاً مثل السرعة المتجهة والإزاحة والتسارع.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-phys-1-phys-u4-i0ow-2',
              subjectId: 'phys-1',
              unitId: 'phys-u4',
              lessonId: 'phys-u4',
              question: 'درجة إتقان القياس وتطابق القراءات المتكررة تُسمى:',
              type: 'mcq',
              options: ['الدقة (Precision)', 'الضبط (Accuracy)', 'الفرضية', 'القانون'],
              correctAnswer: 0,
              explanation: 'الدقة تعبر عن درجة إتقان القياس ومدى تقارب النتائج المتكررة من بعضها البعض.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-phys-1-phys-u4-i0ow-3',
              subjectId: 'phys-1',
              unitId: 'phys-u4',
              lessonId: 'phys-u4',
              question: 'وحدة قياس القوة في النظام الدولي للوحدات (SI) هي:',
              type: 'mcq',
              options: ['النيوتن (N)', 'الجول (J)', 'الكيلوجرام (kg)', 'المتر/ثانية'],
              correctAnswer: 0,
              explanation: 'النيوتن هو وحدة القوة المشتقة في النظام الدولي، حيث 1 N = 1 kg·m/s².',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-phys-1-wjb-5',
              subjectId: 'phys-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'وحدة قياس التسارع في النظام الدولي (SI) هي:',
              type: 'mcq',
              options: ['m/s²', 'm/s', 'km/h', 'N·m'],
              correctAnswer: 0,
              explanation: 'يقاس التسارع بمعدل تغير السرعة بالنسبة للزمن: (m/s)/s = m/s².',
              difficulty: 'easy'
            }
          ]
        }
      ]
    }
  ]
};
