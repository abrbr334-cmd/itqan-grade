import { Subject, Unit } from '../../types';
import { chapterLesson, math } from './reasoning/lesson';
import { induction } from './reasoning/induction';
import { logic, conditional } from './reasoning/logic';
import { deduction, axioms } from './reasoning/proofs';
import { algebra } from './reasoning/algebra';
import { segments } from './reasoning/segments';
import { angles } from './reasoning/angles';

import { guideLesson, geometryUnit } from './geometry/guide';
import { practice } from './geometry/practice';
import { preparation, biconditional } from './geometry/preparation';
import { parallel } from './geometry/parallel';
import { congruence } from './geometry/congruence';
import { relations } from './geometry/relations';

const units: Unit[] = [
    {
      id: 'math-u1',
      subjectId: 'math-1',
      title: 'الفصل الأول · التبرير والبرهان',
      order: 1,
      description: 'من الأنماط والتخمين والمنطق إلى البراهين الجبرية وإثبات علاقات القطع المستقيمة والزوايا.',
      lessons: [
        guideLesson('math-u1', 1, preparation),
        // Progress and bookmarks use the original lesson IDs, independently of display order.
        chapterLesson(induction, {
          id: 'math-u1-l1',
          subjectId: 'math-1',
          unitId: 'math-u1',
          title: 'التبرير الاستقرائي والتخمين',
          titleEn: 'Inductive Reasoning and Conjecture',
          syllabusCode: '1-1',
          order: 2,
          duration: '20 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=bFgpG-DWycA',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'التبرير الاستقرائي هو تبرير تستعمل فيه أمثلة محددة للوصول إلى نتيجة أو تخمين.',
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
        }),
        chapterLesson(logic, {
          id: 'math-u1-logic',
          subjectId: 'math-1',
          unitId: 'math-u1',
          title: 'المنطق',
          titleEn: 'Logic',
          syllabusCode: '1-2',
          order: 3,
          duration: '28 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=0Q5cziu2LOY',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'تتحدد قيمة صواب العبارة المركبة من قيم صواب أجزائها والرابط المستعمل بينها.',
          learningObjectives: ['تحديد قيمة صواب الوصل والفصل.', 'نفي العبارات الكلية والوجودية.', 'ربط المنطق بعمليات المجموعات.'],
          keyTakeaways: ['يتطلب الوصل صواب الطرفين، ويكفي للفصل صواب أحدهما.', 'عند نفي عبارة تشمل جميع العناصر، ابحث عن استثناء واحد.'],
          flashcards: [],
          questions: [],
        }),
        chapterLesson(conditional, {
          id: 'math-u1-l2',
          subjectId: 'math-1',
          unitId: 'math-u1',
          title: 'العبارات الشرطية',
          titleEn: 'Conditional Statements',
          syllabusCode: '1-3',
          order: 4,
          duration: '25 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=0Q5cziu2LOY',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'العبارة المنطقية تكون إما صائبة (T) أو خاطئة (F). والعبارة الشرطية تكتب على صورة: إذا كان p فإن q.',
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
          keyToMemorize: conditional.summary,
          examNotes: [
            'سؤال كلاسيكي في الاختبارات: اختر العبارة المتكافئة منطقياً مع العبارة الشرطية → الإجابة هي "المعاكس الإيجابي".'
          ],
          flashcards: [
            {
              id: 'fc-m2-1',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l2',
              question: `متى تكون العبارة الشرطية ${math('p → q')} خاطئة؟`,
              answer: 'عندما يكون الفرض (p) صائباً (T) والنتيجة (q) خاطئة (F).',
              tag: 'جدول الصواب'
            },
            {
              id: 'fc-m2-2',
              subjectId: 'math-1',
              unitId: 'math-u1',
              lessonId: 'math-u1-l2',
              question: `ما هو المعاكس الإيجابي للعبارة ${math('p → q')}؟`,
              answer: `نفي النتيجة يؤدي إلى نفي الفرض ${math('~q → ~p')}.`,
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
        }),
        guideLesson('math-u1', 5, biconditional),
        chapterLesson(deduction, {
          id: 'math-u1-l4',
          subjectId: 'math-1',
          unitId: 'math-u1',
          title: 'التبرير الاستنتاجي',
          titleEn: 'Deductive Reasoning',
          syllabusCode: '1-4',
          order: 6,
          duration: '22 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=4l4Nn7G_s2c',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'التبرير الاستنتاجي يستعمل حقائق وقواعد وتعاريف للوصول إلى نتائج منطقية.',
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
              answer: deduction.definitions['قانون القياس المنطقي'],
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
        }),
        chapterLesson(axioms, {
          id: 'math-u1-l5',
          subjectId: 'math-1',
          unitId: 'math-u1',
          title: 'المسلمات والبراهين الحرة',
          titleEn: 'Postulates and Paragraph Proofs',
          syllabusCode: '1-5',
          order: 7,
          duration: '25 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=s2tiMGmbY7E',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'المسلمة هي عبارة تقبل على أنها صحيحة دون برهان، وتعد أساس البراهين الهندسية.',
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
        }),
        chapterLesson(algebra, {
          id: 'math-u1-l3',
          subjectId: 'math-1',
          unitId: 'math-u1',
          title: 'البرهان الجبري',
          titleEn: 'Algebraic Proof',
          syllabusCode: '1-6',
          order: 8,
          duration: '22 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=5u9BQj2SczE',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'البرهان الجبري هو برهان يتكون من سلسلة عبارات جبرية يبرر كل منها بخاصية معينة.',
          learningObjectives: [
            'استخدام خصائص الأعداد الحقيقية لتبرير خطوات حل المعادلات.',
            'كتابة براهين جبرية ذات عمودين.',
            'توظيف خصائص التطابق والمساواة في الهندسة.'
          ],
          keyTakeaways: [
            'استعمال خصائص الجبر يبرر كل خطوة في حل المعادلة.',
            'يمكن تطبيق خصائص المساواة على أطوال القطع وقياسات الزوايا.'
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
        }),
        chapterLesson(segments, {
          id: 'math-u1-l6',
          subjectId: 'math-1',
          unitId: 'math-u1',
          title: 'إثبات علاقات بين القطع المستقيمة',
          titleEn: 'Proving Segment Relationships',
          syllabusCode: '1-7',
          order: 9,
          duration: '21 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=5bSc60FL1eY',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'مسلمة جمع أطوال القطع المستقيمة تمكننا من إثبات تطابق القطع وعلاقات التساوي.',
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
        }),
        chapterLesson(angles, {
          id: 'math-u1-l7',
          subjectId: 'math-1',
          unitId: 'math-u1',
          title: 'إثبات علاقات بين الزوايا',
          titleEn: 'Proving Angle Relationships',
          syllabusCode: '1-8',
          order: 10,
          duration: '27 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=IsuEiL2yjjg',
          teacherName: 'أ. أحمد الفديد / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'الزاويتان المتكاملتان مجموعهما 180°، والمتتامتان 90°، والمتقابلتان بالرأس متطابقتان دائماً.',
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
        })
      ]
    },
    geometryUnit(2, 'الفصل الثاني · التوازي والتعامد', 'القواطع والزوايا وإثبات التوازي والميل ومعادلات المستقيم والمسافة.', parallel, practice),
    geometryUnit(3, 'الفصل الثالث · المثلثات المتطابقة', 'تصنيف المثلثات وزواياها وحالات التطابق والبرهان الإحداثي.', congruence, practice),
    geometryUnit(4, 'الفصل الرابع · العلاقات في المثلث', 'المنصفات والمتوسطات والارتفاعات والمتباينات والبرهان غير المباشر.', relations, practice),
];

const lessons = units.flatMap(unit => unit.lessons);
export const MATH_SUBJECT: Subject = {
  id: 'math-1',
  title: 'الرياضيات 1',
  iconName: 'Calculator',
  semester: 'الفصل الأول',
  unitsCount: units.length,
  lessonsCount: lessons.length,
  questionsCount: lessons.reduce((count, lesson) => count + lesson.questions.length, 0),
  description: 'التبرير والبرهان، التوازي والتعامد، المثلثات المتطابقة، والعلاقات في المثلث في منهج أول ثانوي مسارات.',
  color: '#1A1A1A',
  units,
};
