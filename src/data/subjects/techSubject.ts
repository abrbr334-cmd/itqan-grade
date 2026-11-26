import { Subject } from '../../types';

export const TECH_SUBJECT: Subject = {
  id: 'tech-1',
  title: 'التقنية الرقمية 1-1',
  iconName: 'Monitor',
  semester: 'الفصل الأول',
  unitsCount: 3,
  lessonsCount: 6,
  questionsCount: 20,
  description: 'أساسيات علم الحاسب، الأنظمة المدمجة، العمل عبر الإنترنت، والبرمجة بلغة بايثون Python.',
  color: '#1A1A1A',
  units: [
    {
      id: 'tech-u1',
      subjectId: 'tech-1',
      title: 'الوحدة الأولى: أساسيات علم الحاسب',
      order: 1,
      description: 'تمثيل البيانات، النظام الثنائي، بنية الحاسب ووحدة المعالجة المركزية (CPU).',
      lessons: [
        {
          id: 'tech-u1-l1',
          subjectId: 'tech-1',
          unitId: 'tech-u1',
          title: 'تمثيل البيانات والنظام الثنائي',
          titleEn: 'Data Representation and Binary System',
          order: 1,
          duration: '18 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=L7C7jt5IZRQ',
          teacherName: 'أ. بدر الملوحي / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'الحاسب يتعامل مع البيانات في صورتها الرقمية باستخدام البت والبايت والنظام الثنائي (0 و 1).',
          summaryContent: `**وحدات قياس البيانات:**
• **البت (Bit):** أصغر وحدة قياس وهي تمثل إما 0 أو 1.
• **البايت (Byte):** يتكون من 8 بتات، ويمثل حرفاً واحداً أو رمزاً.
• 1 كيلوبايت (KB) = 1024 بايت.
• 1 ميجابايت (MB) = 1024 كيلوبايت.
• 1 جيجابايت (GB) = 1024 ميجابايت.

**النظام الثنائي (Binary System):**
يعتمد على الأساس 2 ويستخدم الرقمين 0 و 1 فقط للتمثيل الإلكتروني للإشارات داخل الدوائر الكهربائية (مفتوح / مغلق).
• نظام الأسكي (ASCII): نظام ترميز عالمي لتمثيل الحروف والأرقام باستخدام 8 بتات (بايت واحد).
• نظام يونيكود (Unicode): نظام موسع يمثل جميع لغات العالم بما فيها الحروف العربية.`,
          learningObjectives: [
            'التحويل بين النظام الثنائي والنظام العشري.',
            'حساب السعات التخزينية بوحدات البايت ومضاعفاتها.'
          ],
          keyTakeaways: [
            '1 بايت = 8 بت.',
            'الحاسب يستخدم النظام الثنائي بسبب طبيعة الدوائر الإلكترونية (مفتوح / مغلق).'
          ],
          flashcards: [
            {
              id: 'fc-t1-1',
              subjectId: 'tech-1',
              unitId: 'tech-u1',
              lessonId: 'tech-u1-l1',
              question: 'كم بتاً يضم البايت الواحد؟',
              answer: '8 بتات (Bits).',
              tag: 'وحدات البيانات'
            }
          ],
          questions: [
            {
              id: 'q-t1-l1-1',
              subjectId: 'tech-1',
              unitId: 'tech-u1',
              lessonId: 'tech-u1-l1',
              question: 'يتكون البايت (Byte) الواحد من كم بت؟',
              type: 'mcq',
              options: ['2 بت', '4 بت', '8 بت', '16 بت'],
              correctAnswer: 2,
              explanation: 'البايت الواحد يتشكل هندسياً من 8 بتات متتالية.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-tech-1-tech-u1-i0ox-1',
              subjectId: 'tech-1',
              unitId: 'tech-u1',
              lessonId: 'tech-u1',
              question: 'أي الكميات الفيزيائية التالية تُعتبر كمية متجهة؟',
              type: 'mcq',
              options: ['السرعة المتجهة', 'المسافة', 'الكتلة', 'الزمن'],
              correctAnswer: 0,
              explanation: 'الكمية المتجهة تتطلب تحديد المقدار والاتجاه معاً مثل السرعة المتجهة والإزاحة والتسارع.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-tech-1-tech-u1-i0ox-2',
              subjectId: 'tech-1',
              unitId: 'tech-u1',
              lessonId: 'tech-u1',
              question: 'درجة إتقان القياس وتطابق القراءات المتكررة تُسمى:',
              type: 'mcq',
              options: ['الدقة (Precision)', 'الضبط (Accuracy)', 'الفرضية', 'القانون'],
              correctAnswer: 0,
              explanation: 'الدقة تعبر عن درجة إتقان القياس ومدى تقارب النتائج المتكررة من بعضها البعض.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-tech-1-tech-u1-i0ox-3',
              subjectId: 'tech-1',
              unitId: 'tech-u1',
              lessonId: 'tech-u1',
              question: 'وحدة قياس القوة في النظام الدولي للوحدات (SI) هي:',
              type: 'mcq',
              options: ['النيوتن (N)', 'الجول (J)', 'الكيلوجرام (kg)', 'المتر/ثانية'],
              correctAnswer: 0,
              explanation: 'النيوتن هو وحدة القوة المشتقة في النظام الدولي، حيث 1 N = 1 kg·m/s².',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-tech-1-wjd-1',
              subjectId: 'tech-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'الرمز المستخدم في بايثون لكتابة التعليقات (Comments) غير المقروءة للمترجم هو:',
              type: 'mcq',
              options: ['#', '//', '/*', '--'],
              correctAnswer: 0,
              explanation: 'في بايثون يبدأ التعليق بسطر واحد برمز الهاش (#).',
              difficulty: 'easy'
            }
          ]
        },
        {
          id: 'tech-u1-l2',
          subjectId: 'tech-1',
          unitId: 'tech-u1',
          title: 'بنية الحاسب والمعمارية (CPU والذاكرة)',
          titleEn: 'Computer Architecture: CPU and Memory',
          order: 2,
          duration: '22 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=3q3nnqZWDAo',
          teacherName: 'عين دروس / أ. علي السعيدي',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'تعتمد معمارية فون نيومان على وحدة المعالجة المركزية (CPU) والذاكرة الرئيسية وأجهزة الإدخال والإخراج.',
          summaryContent: `**مكونات وحدة المعالجة المركزية (CPU):**
1. **وحدة الحساب والمنطق (ALU):** تنفيذ العمليات الرياضية (+, -, ×, ÷) والمقارنات المنطقية.
2. **وحدة التحكم (CU):** إدارة وتوجيه وتنسيق تدفق البيانات بين أجزاء الحاسب.
3. **المسجلات (Registers):** مواقع تخزين صغيرة وسريعة جداً داخل المعالج لحفظ البيانات مؤقتاً أثناء المعالجة.

**دورة الجلب والتنفيذ (Fetch-Decode-Execute):**
• جلب التعليمة من الذاكرة الرئيسية RAM.
• فك ترميز التعليمة في وحدة التحكم.
• تنفيذ التعليمة في وحدة الحساب والمنطق وحفظ النتيجة.`,
          learningObjectives: [
            'التعرف على معمارية فون نيومان ومكونات المعالج الدقيق.',
            'شرح دورة الجلب والفك والتنفيذ للتعليمات البرمجية.'
          ],
          keyTakeaways: [
            'المسجلات هي أسرع وسائط التخزين في الحاسب لأنها موجودة داخل المعالج نفسه.'
          ],
          flashcards: [
            {
              id: 'fc-t-u1-2',
              subjectId: 'tech-1',
              unitId: 'tech-u1',
              lessonId: 'tech-u1-l2',
              question: 'ما الوحدة المسؤولة عن العمليات الحسابية والمقارنات المنطقية في المعالج؟',
              answer: 'وحدة الحساب والمنطق (ALU).',
              tag: 'معمارية الحاسب'
            }
          ],
          questions: [
            {
              id: 'q-t-u1-2',
              subjectId: 'tech-1',
              unitId: 'tech-u1',
              lessonId: 'tech-u1-l2',
              question: 'أسرع أنواع وحدات التخزين داخل الحاسوب هي:',
              type: 'mcq',
              options: ['المسجلات (Registers)', 'الذاكرة العشوائية (RAM)', 'القرص الصلب (SSD)', 'الذاكرة المخبأة (Cache)'],
              correctAnswer: 0,
              explanation: 'المسجلات تقع داخل المعالج مباشرة وتعمل بنفس سرعته القصوى.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-tech-1-tech-u1-i0ox-1',
              subjectId: 'tech-1',
              unitId: 'tech-u1',
              lessonId: 'tech-u1',
              question: 'يتكون البايت (Byte) الواحد من:',
              type: 'mcq',
              options: ['8 بتات (Bits)', '4 بتات', '16 بتاً', '32 بتاً'],
              correctAnswer: 0,
              explanation: 'كل بايت يتكون من 8 وحدات بت ثنائية (0 أو 1)، ويكفي لتمثيل حرف أو رمز أبجدي واحد.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-tech-1-tech-u1-i0ox-2',
              subjectId: 'tech-1',
              unitId: 'tech-u1',
              lessonId: 'tech-u1',
              question: 'النظام العددي الذي يستعمله الحاسب الآلي داخلياً لمعالجة كافة البيانات هو:',
              type: 'mcq',
              options: ['النظام الثنائي (Binary)', 'النظام العشري', 'النظام الثماني', 'النظام الروماني'],
              correctAnswer: 0,
              explanation: 'يعتمد الحاسب على الدوائر الإلكترونية (فتح/إغلاق) الممثلة بالرقمين الثنائيين 0 و 1.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-tech-1-tech-u1-i0ox-3',
              subjectId: 'tech-1',
              unitId: 'tech-u1',
              lessonId: 'tech-u1',
              question: 'في لغة بايثون، أي من الدوال التالية تُستخدم لعرض النصوص على الشاشة؟',
              type: 'mcq',
              options: ['print()', 'input()', 'echo()', 'display()'],
              correctAnswer: 0,
              explanation: 'الدالة print() في بايثون هي الدالة القياسية للطباعة والإخراج على شاشة المستخدم.',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-tech-1-wjd-2',
              subjectId: 'tech-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'الذاكرة المؤقتة سريعة الوصول التي تفقد بياناتها عند انقطاع التيار الكهربائي هي:',
              type: 'mcq',
              options: ['RAM', 'ROM', 'Hard Disk', 'Flash Memory'],
              correctAnswer: 0,
              explanation: 'ذاكرة الوصول العشوائي (RAM) ذاكرة متطايرة تحفظ البيانات والبرامج قيد التشغيل مؤقتاً.',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'tech-u2',
      subjectId: 'tech-1',
      title: 'الوحدة الثانية: العمل عبر الإنترنت والحوسبة السحابية',
      order: 2,
      description: 'أدوات العمل الجماعي السحابي، تنظيم المهام، ومشاركة المستندات.',
      lessons: [
        {
          id: 'tech-u2-l1',
          subjectId: 'tech-1',
          unitId: 'tech-u2',
          title: 'العمل الجماعي عبر الإنترنت والحوسبة السحابية',
          titleEn: 'Online Collaboration and Cloud Computing',
          order: 1,
          duration: '20 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=3q3nnqZWDAo',
          teacherName: 'عين دروس / أ. علي السعيدي',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'توفر الحوسبة السحابية إمكانية الوصول إلى الملفات والتطبيقات والتعاون الفوري في أي وقت ومن أي مكان.',
          summaryContent: `**مزايا الحوسبة السحابية (Cloud Computing):**
• إمكانية العمل التشاركي في الوقت الفعلي على نفس المستند (مثل مستندات Google و Microsoft 365).
• توفير تكلفة شراء التجهيزات والخوادم والصيانة.
• الحفظ التلقائي والنسخ الاحتياطي المستمر للملفات.
• إمكانية الوصول من أجهزة متعددة (الحاسب، الهاتف، الجهاز اللوحي).`,
          learningObjectives: [
            'التعرف على خدمات الحوسبة السحابية ومفهوم العمل الجماعي.',
            'مشاركة الملفات وضبط صلاحيات الوصول (عرض، تعليق، تعديل).'
          ],
          keyTakeaways: [
            'الحوسبة السحابية تلغي الحاجة للتثبيت المحلي للبرامج وتضمن النسخ الاحتياطي الدائم.'
          ],
          flashcards: [
            {
              id: 'fc-t-u2-1',
              subjectId: 'tech-1',
              unitId: 'tech-u2',
              lessonId: 'tech-u2-l1',
              question: 'ما هي أهم ميزة للعمل التشاركي السحابي؟',
              answer: 'تمكين عدة مستخدمين من تحرير نفس المستند في الوقت الفعلي مع الحفظ التلقائي.',
              tag: 'الحوسبة السحابية'
            }
          ],
          questions: [
            {
              id: 'q-t-u2-1',
              subjectId: 'tech-1',
              unitId: 'tech-u2',
              lessonId: 'tech-u2-l1',
              question: 'أي مما يلي يُعد من أبرز خدمات التخزين السحابي؟',
              type: 'mcq',
              options: ['Google Drive و OneDrive', 'القرص الصلب المحلي HDD', 'ذاكرة ROM', 'منفذ USB'],
              correctAnswer: 0,
              explanation: 'Google Drive و OneDrive هما منصتان سحابيتان للمشاركة والحفظ عبر الإنترنت.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-tech-1-tech-u2-i0ox-1',
              subjectId: 'tech-1',
              unitId: 'tech-u2',
              lessonId: 'tech-u2',
              question: 'يتكون البايت (Byte) الواحد من:',
              type: 'mcq',
              options: ['8 بتات (Bits)', '4 بتات', '16 بتاً', '32 بتاً'],
              correctAnswer: 0,
              explanation: 'كل بايت يتكون من 8 وحدات بت ثنائية (0 أو 1)، ويكفي لتمثيل حرف أو رمز أبجدي واحد.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-tech-1-tech-u2-i0ox-2',
              subjectId: 'tech-1',
              unitId: 'tech-u2',
              lessonId: 'tech-u2',
              question: 'النظام العددي الذي يستعمله الحاسب الآلي داخلياً لمعالجة كافة البيانات هو:',
              type: 'mcq',
              options: ['النظام الثنائي (Binary)', 'النظام العشري', 'النظام الثماني', 'النظام الروماني'],
              correctAnswer: 0,
              explanation: 'يعتمد الحاسب على الدوائر الإلكترونية (فتح/إغلاق) الممثلة بالرقمين الثنائيين 0 و 1.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-tech-1-tech-u2-i0ox-3',
              subjectId: 'tech-1',
              unitId: 'tech-u2',
              lessonId: 'tech-u2',
              question: 'في لغة بايثون، أي من الدوال التالية تُستخدم لعرض النصوص على الشاشة؟',
              type: 'mcq',
              options: ['print()', 'input()', 'echo()', 'display()'],
              correctAnswer: 0,
              explanation: 'الدالة print() في بايثون هي الدالة القياسية للطباعة والإخراج على شاشة المستخدم.',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-tech-1-wjd-3',
              subjectId: 'tech-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'الرمز المستخدم في بايثون لكتابة التعليقات (Comments) غير المقروءة للمترجم هو:',
              type: 'mcq',
              options: ['#', '//', '/*', '--'],
              correctAnswer: 0,
              explanation: 'في بايثون يبدأ التعليق بسطر واحد برمز الهاش (#).',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'tech-u3',
      subjectId: 'tech-1',
      title: 'الوحدة الثالثة: البرمجة المتقدمة بلغة بايثون',
      order: 3,
      description: 'المتغيرات، العمليات الحسابية، الجمل الشرطية، والحلقات التكرارية في بايثون.',
      lessons: [
        {
          id: 'tech-u3-l1',
          subjectId: 'tech-1',
          unitId: 'tech-u3',
          title: 'الجمل الشرطية وحلقات التكرار في بايثون',
          titleEn: 'Conditional Statements and Loops in Python',
          order: 1,
          duration: '25 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=dwpp4gX_R_s',
          teacherName: 'عين دروس / أ. علي السعيدي',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'تستخدم الجمل الشرطية (if, elif, else) لاتخاذ القرارات، وتستخدم الحلقات (for, while) لتكرار التعليمات البرمجية.',
          summaryContent: `**الجمل الشرطية في بايثون:**
\`\`\`python
grade = 95
if grade >= 90:
    print("ممتاز - أحسنت")
elif grade >= 80:
    print("جيد جداً")
else:
    print("يحتاج لتحسين")
\`\`\`

**الحلقات التكرارية (Loops):**
1. **حلقة for:** تستخدم عندما يكون عدد مرات التكرار محدداً ومعروفاً مسبقاً:
\`\`\`python
for i in range(5):
    print(i)  # يطبع الأرقام من 0 إلى 4
\`\`\`
2. **حلقة while:** تستمر بالتكرار طالما أن الشرط صائب (True).`,
          learningObjectives: [
            'كتابة برامج بايثون تستخدم الجمل الشرطية المتعددة.',
            'استخدام دالة range() مع حلقة for لتكرار العمليات.'
          ],
          keyTakeaways: [
            'المسافة البادئة (Indentation) في بايثون إجبارية وتحدد بنية الكتل البرمجية.',
            'range(5) تبدأ من 0 وتنتهي عند 4 (تكرر 5 مرات).'
          ],
          flashcards: [
            {
              id: 'fc-t-u3-1',
              subjectId: 'tech-1',
              unitId: 'tech-u3',
              lessonId: 'tech-u3-l1',
              question: 'ما أهمية المسافة البادئة (Indentation) في لغة بايثون؟',
              answer: 'تحدد نطاق وبداية ونهاية الكتل البرمجية داخل الدوال والشروط والحلقات.',
              tag: 'بايثون'
            }
          ],
          questions: [
            {
              id: 'q-t-u3-1',
              subjectId: 'tech-1',
              unitId: 'tech-u3',
              lessonId: 'tech-u3-l1',
              question: 'ما ناتج تنفيذ الكود التالي: for x in range(3): print(x)؟',
              type: 'mcq',
              options: ['0 ثم 1 ثم 2', '1 ثم 2 ثم 3', '3 ثم 2 ثم 1', '0 ثم 1 ثم 2 ثم 3'],
              correctAnswer: 0,
              explanation: 'range(3) تولد الأرقام بدءاً من 0 وحتى الرقم الذي يسبق 3، أي: 0, 1, 2.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-tech-1-tech-u3-i0ox-1',
              subjectId: 'tech-1',
              unitId: 'tech-u3',
              lessonId: 'tech-u3',
              question: 'يتكون البايت (Byte) الواحد من:',
              type: 'mcq',
              options: ['8 بتات (Bits)', '4 بتات', '16 بتاً', '32 بتاً'],
              correctAnswer: 0,
              explanation: 'كل بايت يتكون من 8 وحدات بت ثنائية (0 أو 1)، ويكفي لتمثيل حرف أو رمز أبجدي واحد.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-tech-1-tech-u3-i0ox-2',
              subjectId: 'tech-1',
              unitId: 'tech-u3',
              lessonId: 'tech-u3',
              question: 'النظام العددي الذي يستعمله الحاسب الآلي داخلياً لمعالجة كافة البيانات هو:',
              type: 'mcq',
              options: ['النظام الثنائي (Binary)', 'النظام العشري', 'النظام الثماني', 'النظام الروماني'],
              correctAnswer: 0,
              explanation: 'يعتمد الحاسب على الدوائر الإلكترونية (فتح/إغلاق) الممثلة بالرقمين الثنائيين 0 و 1.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-tech-1-tech-u3-i0ox-3',
              subjectId: 'tech-1',
              unitId: 'tech-u3',
              lessonId: 'tech-u3',
              question: 'في لغة بايثون، أي من الدوال التالية تُستخدم لعرض النصوص على الشاشة؟',
              type: 'mcq',
              options: ['print()', 'input()', 'echo()', 'display()'],
              correctAnswer: 0,
              explanation: 'الدالة print() في بايثون هي الدالة القياسية للطباعة والإخراج على شاشة المستخدم.',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-tech-1-wjd-4',
              subjectId: 'tech-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'الذاكرة المؤقتة سريعة الوصول التي تفقد بياناتها عند انقطاع التيار الكهربائي هي:',
              type: 'mcq',
              options: ['RAM', 'ROM', 'Hard Disk', 'Flash Memory'],
              correctAnswer: 0,
              explanation: 'ذاكرة الوصول العشوائي (RAM) ذاكرة متطايرة تحفظ البيانات والبرامج قيد التشغيل مؤقتاً.',
              difficulty: 'easy'
            }
          ]
        }
      ]
    }
  ]
};
