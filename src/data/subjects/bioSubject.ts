import { Subject } from '../../types';

export const BIO_SUBJECT: Subject = {
  id: 'bio-1',
  title: 'الأحياء 1',
  iconName: 'Dna',
  semester: 'الفصل الأول',
  unitsCount: 5,
  lessonsCount: 10,
  questionsCount: 22,
  description: 'دراسة الحياة، تنظيم تنوع الحياة، البكتيريا والفيروسات، الخلية وعضياتها، والطلائعيات والفطريات.',
  color: '#1A1A1A',
  units: [
    {
      id: 'bio-u1-study',
      subjectId: 'bio-1',
      title: 'الفصل الأول: دراسة الحياة',
      order: 1,
      description: 'مدخل إلى علم الأحياء، خصائص الحياة، وطبيعة العلم وطرائقه.',
      lessons: [
        {
          id: 'bio-u1-l0',
          subjectId: 'bio-1',
          unitId: 'bio-u1-study',
          title: 'مدخل إلى علم الأحياء وخصائص الحياة',
          titleEn: 'Introduction to Biology & Characteristics of Life',
          order: 1,
          duration: '22 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=hJn5V9tIxIE',
          teacherName: 'أ. أحمد الحوت / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'علم الأحياء يبحث في تراكيب الكائنات الحية ووظائفها ومستويات تنظيمها وعلاقاتها مع بيئتها.',
          summaryContent: `**خصائص الكائنات الحية:**
1. **مكون من خلية أو أكثر:** الخلية وحدة التركيب والوظيفة.
2. **إظهار التنظيم (التعضي):** خلايا ← أنسجة ← أعضاء ← أجهزة ← كائن حي.
3. **النمو:** زيادة في كتلة الكائن الحي.
4. **التكاثر:** نقل الصفات الوراثية للحفاظ على النوع ومنع انقراضه.
5. **الحاجة إلى الطاقة:** للقيام بالعمليات الحيوية (التنفس، الحركة، الأيض).
6. **الاستجابة للمثيرات:** رد الفعل تجاه المؤثرات الداخلية والخارجية.
7. **المحافظة على الاتزان الداخلي (Homeostasis):** تنظيم الظروف الداخلية للخلية للحفاظ على الحياة.
8. **التكيف (Adaptation):** صفات وراثية استجابة لعوامل بيئية تسهم في بقاء النوع.`,
          learningObjectives: [
            'تحديد الخصائص الثماني المشتركة لجميع الكائنات الحية.',
            'توضيح مفهوم الاتزان الداخلي والتكيف البيئي.'
          ],
          keyTakeaways: [
            'التكاثر ليس ضرورياً لبقاء الفرد الواحد حياً، لكنه أساسي لبقاء النوع من الانقراض.',
            'الاتزان الداخلي يضمن ثبات درجة الحرارة وتركيز السوائل في الجسم.'
          ],
          flashcards: [
            {
              id: 'fc-b-u1-0',
              subjectId: 'bio-1',
              unitId: 'bio-u1-study',
              lessonId: 'bio-u1-l0',
              question: 'ما هو الاتزان الداخلي (Homeostasis)؟',
              answer: 'تنظيم الظروف الداخلية للكائن الحي للحفاظ على حياته واستقراره.',
              tag: 'خصائص الحياة'
            }
          ],
          questions: [
            {
              id: 'q-b-u1-0',
              subjectId: 'bio-1',
              unitId: 'bio-u1-study',
              lessonId: 'bio-u1-l0',
              question: 'أي الخصائص التالية ليست ضرورية لبقاء الفرد الواحد على قيد الحياة ولكنه ضروري لبقاء النوع؟',
              type: 'mcq',
              options: ['التكاثر', 'التنفس', 'الاتزان الداخلي', 'التغذية'],
              correctAnswer: 0,
              explanation: 'التكاثر يحافظ على استمرار النوع من الانقراض، وعدم التكاثر لا يؤدي لموت الكائن الفرد.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-bio-1-bio-u1-study-i0on-1',
              subjectId: 'bio-1',
              unitId: 'bio-u1-study',
              lessonId: 'bio-u1-study',
              question: 'العضية المسؤولة عن تحويل الطاقة وإنتاج مركب ATP في الخلية هي:',
              type: 'mcq',
              options: ['الميتوكندريا', 'أجسام جولجي', 'الريبوسومات', 'النوية'],
              correctAnswer: 0,
              explanation: 'الميتوكندريا هي محطة توليد الطاقة للخلية حيث يتم فيها التنفس الخلوي وإنتاج ATP.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-bio-1-bio-u1-study-i0on-2',
              subjectId: 'bio-1',
              unitId: 'bio-u1-study',
              lessonId: 'bio-u1-study',
              question: 'تتميز الخلية النباتية عن الخلية الحيوانية بوجود:',
              type: 'mcq',
              options: ['الجدار الخلوي والبلاستيدات الخضراء', 'الغشاء البلازمي', 'الميتوكندريا', 'السيتوبلازم'],
              correctAnswer: 0,
              explanation: 'الجدار الخلوي السليلوزي والبلاستيدات الخضراء تميز الخلية النباتية وتمنحها دعامتها وقدرتها على البناء الضوئي.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-bio-1-bio-u1-study-i0on-3',
              subjectId: 'bio-1',
              unitId: 'bio-u1-study',
              lessonId: 'bio-u1-study',
              question: 'الاسم العلمي للكائن الحي يُكتب باللغة:',
              type: 'mcq',
              options: ['اللاتينية وفق نظام التسمية الثنائية', 'الإنجليزية', 'العربية', 'الفرنسية'],
              correctAnswer: 0,
              explanation: 'وضع لينيوس نظام التسمية الثنائية باللغة اللاتينية عالمياً، بحيث يبدأ باسم الجنس ثم النوع.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-bio-1-wj4-1',
              subjectId: 'bio-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'أي من الكائنات التالية بدائية النواة (لا تمتلك غشاءً نووياً محيطاً بالمادة الوراثية)؟',
              type: 'mcq',
              options: ['البكتيريا', 'الخميرة', 'الأميبا', 'النبات'],
              correctAnswer: 0,
              explanation: 'البكتيريا والبدائيات هي الكائنات الحية وحيدة الخلية الوحيدة التي تصنف كبدائيات النواة.',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'bio-u2',
      subjectId: 'bio-1',
      title: 'الفصل الثاني: تنظيم تنوع الحياة والتصنيف',
      order: 2,
      description: 'تاريخ التصنيف، نظام لينيوس، التسمية الثنائية، والممالك الست.',
      lessons: [
        {
          id: 'bio-u2-l1',
          subjectId: 'bio-1',
          unitId: 'bio-u2',
          title: 'تاريخ التصنيف والتسمية الثنائية ونظام الممالك',
          titleEn: 'History of Classification and the Six Kingdoms',
          order: 1,
          duration: '25 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=DPcvirltg78',
          teacherName: 'عين دروس / أ. محمد عواد',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'نظام لينيوس يعتمد التسمية الثنائية ومستويات التصنيف الهرمية من فوق المملكة إلى النوع.',
          summaryContent: `**التسمية الثنائية (Binomial Nomenclature):**
نظام طوره كارلوس لينيوس يعطي كل كائن حي اسماً علمياً مكوناً من جزأين باللغة اللاتينية:
1. اسم الجنس (Genus): يكتب بحرف كبير Capital.
2. اسم النوع (Species): يكتب بحرف صغير small.
(مثال: الإنسان العاقل Homo sapiens).

**مراتب التصنيف الهرمية الثماني:**
فوق المملكة ← المملكة ← الشعبة ← الطائفة ← الرتبة ← الفصيلة ← الجنس ← النوع.

**فوق الممالك الثلاث:**
1. فوق مملكة البدائيات (مملكة البكتيريا البدائية).
2. فوق مملكة البكتيريا (مملكة البكتيريا الحقيقية).
3. فوق مملكة حقيقيات النوى (الطلائعيات، الفطريات، النباتات، الحيوانات).`,
          learningObjectives: [
            'كتابة الاسم العلمي للكائن الحي بالطريقة الصحيحة وفق التسمية الثنائية.',
            'ترتيب مستويات التصنيف الثماني تصاعدياً وتنازلياً.'
          ],
          keyTakeaways: [
            'النوع هو أصغر وأدق مرتبة تصنيفية، ويضم أفراداً متشابهين قادرين على التزاوج والتكاثر.',
            'الاسم العلمي يكتب بالخط المائل أو تحته خط.'
          ],
          flashcards: [
            {
              id: 'fc-b-u2-1',
              subjectId: 'bio-1',
              unitId: 'bio-u2',
              lessonId: 'bio-u2-l1',
              question: 'ما هي المرتبة التصنيفية الأدنى والأكثر تحديداً؟',
              answer: 'النوع (Species).',
              tag: 'مراتب التصنيف'
            }
          ],
          questions: [
            {
              id: 'q-b-u2-1',
              subjectId: 'bio-1',
              unitId: 'bio-u2',
              lessonId: 'bio-u2-l1',
              question: 'الاسم العلمي الصحيح المكتوب وفق نظام التسمية الثنائية للقط المنزلي هو:',
              type: 'mcq',
              options: ['Felis catus', 'felis catus', 'FELIS CATUS', 'Felis Catus'],
              correctAnswer: 0,
              explanation: 'اسم الجنس يبدأ بحرف كبير Felis واسم النوع بحرف صغير catus.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-bio-1-bio-u2-i0on-1',
              subjectId: 'bio-1',
              unitId: 'bio-u2',
              lessonId: 'bio-u2',
              question: 'العضية المسؤولة عن تحويل الطاقة وإنتاج مركب ATP في الخلية هي:',
              type: 'mcq',
              options: ['الميتوكندريا', 'أجسام جولجي', 'الريبوسومات', 'النوية'],
              correctAnswer: 0,
              explanation: 'الميتوكندريا هي محطة توليد الطاقة للخلية حيث يتم فيها التنفس الخلوي وإنتاج ATP.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-bio-1-bio-u2-i0on-2',
              subjectId: 'bio-1',
              unitId: 'bio-u2',
              lessonId: 'bio-u2',
              question: 'تتميز الخلية النباتية عن الخلية الحيوانية بوجود:',
              type: 'mcq',
              options: ['الجدار الخلوي والبلاستيدات الخضراء', 'الغشاء البلازمي', 'الميتوكندريا', 'السيتوبلازم'],
              correctAnswer: 0,
              explanation: 'الجدار الخلوي السليلوزي والبلاستيدات الخضراء تميز الخلية النباتية وتمنحها دعامتها وقدرتها على البناء الضوئي.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-bio-1-bio-u2-i0on-3',
              subjectId: 'bio-1',
              unitId: 'bio-u2',
              lessonId: 'bio-u2',
              question: 'الاسم العلمي للكائن الحي يُكتب باللغة:',
              type: 'mcq',
              options: ['اللاتينية وفق نظام التسمية الثنائية', 'الإنجليزية', 'العربية', 'الفرنسية'],
              correctAnswer: 0,
              explanation: 'وضع لينيوس نظام التسمية الثنائية باللغة اللاتينية عالمياً، بحيث يبدأ باسم الجنس ثم النوع.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-bio-1-wj4-2',
              subjectId: 'bio-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'أعلى وأشمل رتبة في هرم التصنيف الحديث للكائنات الحية هي:',
              type: 'mcq',
              options: ['فوق المملكة (Domain)', 'المملكة (Kingdom)', 'الشعبة (Phylum)', 'الطائفة (Class)'],
              correctAnswer: 0,
              explanation: 'فوق المملكة تضم تحتها الممالك الحيوية وتنقسم إلى ثلاث: البدائيات، البكتيريا، وحقيقيات النواة.',
              difficulty: 'medium'
            }
          ]
        }
      ]
    },
    {
      id: 'bio-u3',
      subjectId: 'bio-1',
      title: 'الفصل الثالث: البكتيريا والفيروسات',
      order: 3,
      description: 'البكتيريا البدائية والحقيقية، تركيب الفيروسات، وتضاعفها والبريونات.',
      lessons: [
        {
          id: 'bio-u3-l1',
          subjectId: 'bio-1',
          unitId: 'bio-u3',
          title: 'البكتيريا والفيروسات والبريونات',
          titleEn: 'Bacteria, Viruses and Prions',
          order: 1,
          duration: '26 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=JaiVbrgdhsQ',
          teacherName: 'أ. أحمد الحوت / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'البكتيريا كائنات حية بدائية النواة، بينما الفيروسات شريط غير حي من مادة وراثية محاط بغلاف بروتيني.',
          summaryContent: `**البكتيريا (Bacteria):**
كائنات مجهرية وحيدة الخلية بدائية النواة، جدارها الخلوي في البكتيريا الحقيقية يحوي **ببتيدوجلايكان (Peptidoglycan)**.
• أشكال البكتيريا: كروية، عصوية، لولبية.
• تتكاثر لاجنسياً بالانشطار الثنائي (Binary Fission) كل 20 دقيقة في الظروف الملائمة.

**الفيروسات (Viruses):**
تراكيب لا خلوية لا تعتبر كائنات حية لأنها لا تتنفس ولا تنمو ولا تتحرك بذاتها، وتحتاج لخلية عائل للتضاعف.
• دورات التضاعف: دورة التحلل (سريعة)، والدورة الاندماجية (كامنة).
• **البريون (Prion):** بروتين مسبب للعدوى والمرض (مثل جنون البقر).`,
          learningObjectives: [
            'المقارنة بين البكتيريا البدائية والبكتيريا الحقيقية.',
            'تفسير عدم تصنيف الفيروسات ضمن الكائنات الحية في نظام التصنيف الحديث.'
          ],
          keyTakeaways: [
            'المضادات الحيوية تعالج العدوى البكتيرية فقط ولا تؤثر إطلاقاً على الفيروسات.',
            'البريون بروتين مشوه مسبب للأمراض العصبية الانتكاسية.'
          ],
          flashcards: [
            {
              id: 'fc-b-u3-1',
              subjectId: 'bio-1',
              unitId: 'bio-u3',
              lessonId: 'bio-u3-l1',
              question: 'ما المركب الكيميائي الرئيسي في جدار البكتيريا الحقيقية؟',
              answer: 'الببتيدوجلايكان (Peptidoglycan).',
              tag: 'البكتيريا'
            }
          ],
          questions: [
            {
              id: 'q-b-u3-1',
              subjectId: 'bio-1',
              unitId: 'bio-u3',
              lessonId: 'bio-u3-l1',
              question: 'أي مما يلي يُعد صحيحاً بالنسبة للفيروسات؟',
              type: 'mcq',
              options: [
                'شريط وراثي محاط بغلاف بروتيني لا يتضاعف إلا داخل خلية العائل',
                'كائنات حية حقيقية النواة',
                'تتأثر مباشرة بالمضادات الحيوية الشائعة',
                'تمتلك ميتوكندريا لتوليد الطاقة'],
              correctAnswer: 0,
              explanation: 'الفيروسات جسيمات لا خلوية تتكون من حمض نووي وغلاف بروتيني (محفظة) وتعتمد على العائل.',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-bio-1-wj4-3',
              subjectId: 'bio-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'أي من الكائنات التالية بدائية النواة (لا تمتلك غشاءً نووياً محيطاً بالمادة الوراثية)؟',
              type: 'mcq',
              options: ['البكتيريا', 'الخميرة', 'الأميبا', 'النبات'],
              correctAnswer: 0,
              explanation: 'البكتيريا والبدائيات هي الكائنات الحية وحيدة الخلية الوحيدة التي تصنف كبدائيات النواة.',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'bio-u1',
      subjectId: 'bio-1',
      title: 'الفصل الرابع: خلية الكائن الحي',
      order: 4,
      description: 'تركيب الخلية، الغشاء البلازمي، النواة والعضيات، والتنفس الخلوي والبناء الضوئي.',
      lessons: [
        {
          id: 'bio-u1-l1',
          subjectId: 'bio-1',
          unitId: 'bio-u1',
          title: 'تركيب الخلية والعضيات',
          titleEn: 'Cell Structure and Organelles',
          order: 1,
          duration: '24 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=hJn5V9tIxIE',
          teacherName: 'أ. أحمد الحوت / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'الخلية هي وحدة البناء والوظيفة الأساسية في جميع الكائنات الحية.',
          summaryContent: `**الفرق بين بدائية النواة وحقيقية النواة:**
• **بدائية النواة (Prokaryotes):** لا تحوي نواة محددة ولا عضيات محاطة بأغشية (مثل: البكتيريا).
• **حقيقية النواة (Eukaryotes):** تحوي نواة حقيقية محاطة بغشاء وعضيات غشائية (مثل: النباتات والحيوانات).

**أهم عضيات الخلية:**
1. **النواة:** تحتوي المادة الوراثية (DNA) وتوجه نشاطات الخلية.
2. **الميتوكندريا:** مصنع إنتاج الطاقة (ATP) في الخلية.
3. **البلاستيدات الخضراء:** تمتص الضوء للقيام بالبناء الضوئي في النباتات.
4. **الريبوسومات:** العضيات المسؤولة عن بناء البروتينات.`,
          learningObjectives: [
            'المقارنة بين الخلية بدائية النواة وحقيقية النواة.',
            'تحديد وظائف عضيات الخلية الحية (الميتوكندريا، الريبوسومات، البلاستيدات).'
          ],
          keyTakeaways: [
            'الميتوكندريا هي بيوت الطاقة في الخلية.',
            'البلاستيدات والجدار الخلوي توجد في الخلية النباتية دون الحيوانية.'
          ],
          flashcards: [
            {
              id: 'fc-b1-1',
              subjectId: 'bio-1',
              unitId: 'bio-u1',
              lessonId: 'bio-u1-l1',
              question: 'ما العضية المسؤولة عن إنتاج مركبات الطاقة (ATP) في الخلية؟',
              answer: 'الميتوكندريا (Mitochondria).',
              tag: 'عضيات الخلية'
            }
          ],
          questions: [
            {
              id: 'q-b1-l1-1',
              subjectId: 'bio-1',
              unitId: 'bio-u1',
              lessonId: 'bio-u1-l1',
              question: 'العضية المسؤولة عن تصنيع البروتينات داخل الخلية هي:',
              type: 'mcq',
              options: ['الميتوكندريا', 'الريبوسومات', 'أجسام جولجي', 'الفجوة العصارية'],
              correctAnswer: 1,
              explanation: 'الريبوسومات تقوم بتجميع الأحماض الأمينية لبناء البروتين.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-bio-1-bio-u1-i0oo-1',
              subjectId: 'bio-1',
              unitId: 'bio-u1',
              lessonId: 'bio-u1',
              question: 'أي التغيرات التالية يُعتبر تغيراً كيميائياً؟',
              type: 'mcq',
              options: ['صدأ الحديد', 'انصهار الجليد', 'تقطيع الورق', 'تبخر الماء'],
              correctAnswer: 0,
              explanation: 'صدأ الحديد ينتج مادة جديدة تماماً (أكسيد الحديد)، بينما الانصهار والتبخر والتقطيع تغيرات فيزيائية.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-bio-1-bio-u1-i0oo-2',
              subjectId: 'bio-1',
              unitId: 'bio-u1',
              lessonId: 'bio-u1',
              question: 'ينص قانون حفظ الكتلة على أن الكتلة أثناء التفاعل الكيميائي:',
              type: 'mcq',
              options: ['لا تفنى ولا تُستحدث', 'تزداد بمقدار النصف', 'تقل بسبب الحرارة', 'تتضاعف'],
              correctAnswer: 0,
              explanation: 'كتلة المواد المتفاعلة تساوي دائماً كتلة المواد الناتجة من التفاعل في نظام مغلق.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-bio-1-bio-u1-i0oo-3',
              subjectId: 'bio-1',
              unitId: 'bio-u1',
              lessonId: 'bio-u1',
              question: 'الجسيمات ذات الشحنة السالبة التي تدور حول نواة الذرة هي:',
              type: 'mcq',
              options: ['الإلكترونات', 'البروتونات', 'النيوترونات', 'الفوتونات'],
              correctAnswer: 0,
              explanation: 'الإلكترونات جسيمات سالبة الشحنة وكتلتها مهملة مقارنة بالبروتونات والنيوترونات في النواة.',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-bio-1-wj4-4',
              subjectId: 'bio-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'أعلى وأشمل رتبة في هرم التصنيف الحديث للكائنات الحية هي:',
              type: 'mcq',
              options: ['فوق المملكة (Domain)', 'المملكة (Kingdom)', 'الشعبة (Phylum)', 'الطائفة (Class)'],
              correctAnswer: 0,
              explanation: 'فوق المملكة تضم تحتها الممالك الحيوية وتنقسم إلى ثلاث: البدائيات، البكتيريا، وحقيقيات النواة.',
              difficulty: 'medium'
            }
          ]
        }
      ]
    },
    {
      id: 'bio-u5',
      subjectId: 'bio-1',
      title: 'الفصل الخامس: الطلائعيات والفطريات',
      order: 5,
      description: 'مدخل إلى الطلائعيات، الأوليات، الطحالب، والفطريات ودورها البيئي.',
      lessons: [
        {
          id: 'bio-u5-l1',
          subjectId: 'bio-1',
          unitId: 'bio-u5',
          title: 'الطلائعيات وتنوعها والفطريات',
          titleEn: 'Protists and Fungi Diversity',
          order: 1,
          duration: '25 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=DPcvirltg78',
          teacherName: 'عين دروس / أ. محمد عواد',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'الطلائعيات كائنات حقيقية النواة وحيدة أو عديدة الخلايا، والفطريات كائنات غير ذاتية التغذية جدارها من الكايتين.',
          summaryContent: `**الطلائعيات (Protists):**
1. **الطلائعيات الشبيهة بالحيوانات (الأوليات):** غير ذاتية التغذية (مثل: الأميبا بالأقدام الكاذبة، البراميسيوم بالأهداب، التريبانوسوما بالأسواط).
2. **الطلائعيات الشبيهة بالنباتات (الطحالب):** ذاتية التغذية تقوم بالبناء الضوئي (الدياتومات، السوطيات الدوارة، الطحالب الخضراء).
3. **الطلائعيات الشبيهة بالفطريات:** الفطريات الغروية والفطر المائي.

**الفطريات (Fungi):**
كائنات حقيقية النواة جدارها الخلوي مكون من مادة **الكايتين (Chitin)**، وتتغذى بالامتصاص (رمية أو تطفلية أو تكافلية مثل الأشنات).`,
          learningObjectives: [
            'تصنيف مجموعات الطلائعيات وفق طريقة حصولها على الغذاء وحركتها.',
            'تحديد الخصائص المميزة للفطريات وجدارها الكايتيني ودورها كمحللات في البيئة.'
          ],
          keyTakeaways: [
            'الأشنات علاقة تكافلية بين فطر وطحلب وتعتبر مؤشراً حيوياً لتلوث الهواء.'
          ],
          flashcards: [
            {
              id: 'fc-b-u5-1',
              subjectId: 'bio-1',
              unitId: 'bio-u5',
              lessonId: 'bio-u5-l1',
              question: 'ما المركب المكون للجدار الخلوي في الفطريات؟',
              answer: 'الكايتين (Chitin).',
              tag: 'الفطريات'
            }
          ],
          questions: [
            {
              id: 'q-b-u5-1',
              subjectId: 'bio-1',
              unitId: 'bio-u5',
              lessonId: 'bio-u5-l1',
              question: 'تتحرك الأميبا وتلتهم الغذاء باستخدام:',
              type: 'mcq',
              options: ['الأقدام الكاذبة', 'الأهداب', 'الأسواط', 'الانزلاق'],
              correctAnswer: 0,
              explanation: 'الأميبا تستخدم امتدادات سيتوبلازمية تسمى الأقدام الكاذبة للحركة والبلعمة.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-bio-1-bio-u5-i0oo-1',
              subjectId: 'bio-1',
              unitId: 'bio-u5',
              lessonId: 'bio-u5',
              question: 'أي التغيرات التالية يُعتبر تغيراً كيميائياً؟',
              type: 'mcq',
              options: ['صدأ الحديد', 'انصهار الجليد', 'تقطيع الورق', 'تبخر الماء'],
              correctAnswer: 0,
              explanation: 'صدأ الحديد ينتج مادة جديدة تماماً (أكسيد الحديد)، بينما الانصهار والتبخر والتقطيع تغيرات فيزيائية.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-bio-1-bio-u5-i0oo-2',
              subjectId: 'bio-1',
              unitId: 'bio-u5',
              lessonId: 'bio-u5',
              question: 'ينص قانون حفظ الكتلة على أن الكتلة أثناء التفاعل الكيميائي:',
              type: 'mcq',
              options: ['لا تفنى ولا تُستحدث', 'تزداد بمقدار النصف', 'تقل بسبب الحرارة', 'تتضاعف'],
              correctAnswer: 0,
              explanation: 'كتلة المواد المتفاعلة تساوي دائماً كتلة المواد الناتجة من التفاعل في نظام مغلق.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-bio-1-bio-u5-i0oo-3',
              subjectId: 'bio-1',
              unitId: 'bio-u5',
              lessonId: 'bio-u5',
              question: 'الجسيمات ذات الشحنة السالبة التي تدور حول نواة الذرة هي:',
              type: 'mcq',
              options: ['الإلكترونات', 'البروتونات', 'النيوترونات', 'الفوتونات'],
              correctAnswer: 0,
              explanation: 'الإلكترونات جسيمات سالبة الشحنة وكتلتها مهملة مقارنة بالبروتونات والنيوترونات في النواة.',
              difficulty: 'easy'
            },
            {
              id: 'q-bank-bio-1-wj4-5',
              subjectId: 'bio-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'أي من الكائنات التالية بدائية النواة (لا تمتلك غشاءً نووياً محيطاً بالمادة الوراثية)؟',
              type: 'mcq',
              options: ['البكتيريا', 'الخميرة', 'الأميبا', 'النبات'],
              correctAnswer: 0,
              explanation: 'البكتيريا والبدائيات هي الكائنات الحية وحيدة الخلية الوحيدة التي تصنف كبدائيات النواة.',
              difficulty: 'easy'
            }
          ]
        }
      ]
    }
  ]
};
