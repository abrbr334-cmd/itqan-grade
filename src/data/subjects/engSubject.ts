import { Subject } from '../../types';

export const ENG_SUBJECT: Subject = {
  id: 'eng-1',
  title: 'اللغة الإنجليزية (Mega Goal 1.1)',
  iconName: 'Languages',
  semester: 'الفصل الأول',
  unitsCount: 4,
  lessonsCount: 8,
  questionsCount: 25,
  description: 'منهج Mega Goal 1.1 لطلاب أول ثانوي: القواعد، المفردات، والمحادثة مع ترجمة عربية كاملة.',
  color: '#1A1A1A',
  units: [
    {
      id: 'eng-u1',
      subjectId: 'eng-1',
      title: 'Unit 1: Big Changes (تغييرات كبرى)',
      order: 1,
      description: 'Simple Present vs. Present Progressive, Past Simple vs. Present Perfect.',
      lessons: [
        {
          id: 'eng-u1-l1',
          subjectId: 'eng-1',
          unitId: 'eng-u1',
          title: 'المضارع البسيط مقابل المضارع المستمر',
          titleEn: 'Simple Present vs. Present Progressive',
          order: 1,
          duration: '20 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=wPLFBgPRHMc',
          teacherName: 'Mr. Mahmoud ESL / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'Understanding when to use permanent habits vs temporary happening actions.',
          summaryContent: `**Simple Present Tense (المضارع البسيط):**
يُستخدم للعادات اليومية، الروتين المتكرر، والحقائق العلمية الثابتة.
• الكلمات الدالة: always, usually, often, sometimes, every day.
• الصياغة:
  - مع المفرد (he, she, it): نضيف s للفعل (He plays tennis).
  - مع الجمع (I, we, they, you): الفعل مجرد (They play tennis).

**Present Progressive Tense (المضارع المستمر):**
يُستخدم للأحداث التي تقع الآن في لحظة التحدث أو للمواقف المؤقتة.
• الكلمات الدالة: now, right now, at the moment, currently, Look!, Listen!.
• الصياغة: am / is / are + Verb-ing.
• مثال: "Sultan is studying for his final exam right now."`,
          learningObjectives: [
            'Differentiate between habits (Simple Present) and actions in progress (Present Progressive).',
            'Correctly conjugate verbs with singular and plural subjects.',
            'Identify time expressions associated with each tense.'
          ],
          keyTakeaways: [
            'Use Simple Present for permanent facts and routines.',
            'Use Present Progressive (is/are + -ing) for actions happening now.'
          ],
          flashcards: [
            {
              id: 'fc-e1-1',
              subjectId: 'eng-1',
              unitId: 'eng-u1',
              lessonId: 'eng-u1-l1',
              question: 'When do we use Present Progressive?',
              answer: 'For actions happening right now at the moment of speaking (e.g. He is sleeping now).',
              tag: 'Grammar Rule'
            }
          ],
          questions: [
            {
              id: 'q-e1-l1-1',
              subjectId: 'eng-1',
              unitId: 'eng-u1',
              lessonId: 'eng-u1-l1',
              question: 'Choose the correct form: "Listen! The teacher ___ to us right now."',
              type: 'mcq',
              options: ['speaks', 'is speaking', 'spoke', 'has spoken'],
              correctAnswer: 1,
              explanation: '"right now" indicates present progressive action happening currently.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-eng-1-eng-u1-i0oq-1',
              subjectId: 'eng-1',
              unitId: 'eng-u1',
              lessonId: 'eng-u1',
              question: 'Choose the correct form: "Ali has lived in Riyadh ___ 2015."',
              type: 'mcq',
              options: ['since', 'for', 'ago', 'in'],
              correctAnswer: 0,
              explanation: 'We use "since" with a specific point in time (2015), whereas "for" is used with durations.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-eng-1-eng-u1-i0oq-2',
              subjectId: 'eng-1',
              unitId: 'eng-u1',
              lessonId: 'eng-u1',
              question: 'Complete the sentence: "The teacher ___ taught us English last year was very kind."',
              type: 'mcq',
              options: ['who', 'which', 'where', 'whose'],
              correctAnswer: 0,
              explanation: 'We use the relative pronoun "who" to refer to people (the teacher).',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-eng-1-eng-u1-i0oq-3',
              subjectId: 'eng-1',
              unitId: 'eng-u1',
              lessonId: 'eng-u1',
              question: 'Which verb expresses a future plan in Mega Goal 1.1?',
              type: 'mcq',
              options: ['is going to travel', 'traveled', 'travels', 'had traveled'],
              correctAnswer: 0,
              explanation: '"Be going to + base verb" is used to express prior plans and intentions for the future.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-eng-1-wj7-1',
              subjectId: 'eng-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'Which sentence uses the correct Past Participle?',
              type: 'mcq',
              options: ['He has written a great story.', 'He has wrote a story.', 'He has write a story.', 'He has writing a story.'],
              correctAnswer: 0,
              explanation: 'The third form (past participle) of "write" is "written" (write - wrote - written).',
              difficulty: 'easy'
            }
          ]
        },
        {
          id: 'eng-u1-l2',
          subjectId: 'eng-1',
          unitId: 'eng-u1',
          title: 'الماضي البسيط والمضارع التام مع Since و For',
          titleEn: 'Simple Past vs. Present Perfect with Since and For',
          order: 2,
          duration: '22 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=iCjS3tWMKTk',
          teacherName: 'Mr. Mahmoud ESL / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'Distinguishing completed past actions from actions connected to the present.',
          summaryContent: `**Simple Past (الماضي البسيط):**
يصف حدثاً انتهى في وقت محدد في الماضي.
• الكلمات الدالة: yesterday, last week, in 2020, ago.
• مثال: "I visited London in 2019."

**Present Perfect (المضارع التام):**
يصف حدثاً بدأ في الماضي وله أثر أو ما زال مستمراً حتى الآن.
• الصياغة: have / has + Past Participle (V3).
• **Since (منذ):** تأتي مع نقطة بداية محددة في الزمن (since Monday, since 2015, since 8:00 AM).
• **For (لمدة):** تأتي مع فترة زمنية ممتدة (for three days, for 5 years, for two hours).`,
          learningObjectives: [
            'Choose accurately between Simple Past and Present Perfect.',
            'Apply "Since" for starting points and "For" for duration of time.'
          ],
          keyTakeaways: [
            'Use "for" with a duration (for ten minutes).',
            'Use "since" with a fixed starting point (since yesterday).'
          ],
          flashcards: [
            {
              id: 'fc-e-u1-2',
              subjectId: 'eng-1',
              unitId: 'eng-u1',
              lessonId: 'eng-u1-l2',
              question: 'What is the difference between "since" and "for"?',
              answer: '"Since" is used for a starting point in time (since 2018), while "for" is used with a duration (for 4 years).',
              tag: 'Time Prepositions'
            }
          ],
          questions: [
            {
              id: 'q-e-u1-2',
              subjectId: 'eng-1',
              unitId: 'eng-u1',
              lessonId: 'eng-u1-l2',
              question: 'Complete the sentence: "Fahad has worked at this hospital ___ six years."',
              type: 'mcq',
              options: ['for', 'since', 'ago', 'in'],
              correctAnswer: 0,
              explanation: '"six years" is a duration of time, so we must use "for".',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-eng-1-eng-u1-i0oq-1',
              subjectId: 'eng-1',
              unitId: 'eng-u1',
              lessonId: 'eng-u1',
              question: 'Choose the correct form: "Ali has lived in Riyadh ___ 2015."',
              type: 'mcq',
              options: ['since', 'for', 'ago', 'in'],
              correctAnswer: 0,
              explanation: 'We use "since" with a specific point in time (2015), whereas "for" is used with durations.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-eng-1-eng-u1-i0oq-2',
              subjectId: 'eng-1',
              unitId: 'eng-u1',
              lessonId: 'eng-u1',
              question: 'Complete the sentence: "The teacher ___ taught us English last year was very kind."',
              type: 'mcq',
              options: ['who', 'which', 'where', 'whose'],
              correctAnswer: 0,
              explanation: 'We use the relative pronoun "who" to refer to people (the teacher).',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-eng-1-eng-u1-i0oq-3',
              subjectId: 'eng-1',
              unitId: 'eng-u1',
              lessonId: 'eng-u1',
              question: 'Which verb expresses a future plan in Mega Goal 1.1?',
              type: 'mcq',
              options: ['is going to travel', 'traveled', 'travels', 'had traveled'],
              correctAnswer: 0,
              explanation: '"Be going to + base verb" is used to express prior plans and intentions for the future.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-eng-1-wj7-2',
              subjectId: 'eng-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'Which sentence uses the correct Past Participle?',
              type: 'mcq',
              options: ['He has written a great story.', 'He has wrote a story.', 'He has write a story.', 'He has writing a story.'],
              correctAnswer: 0,
              explanation: 'The third form (past participle) of "write" is "written" (write - wrote - written).',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'eng-u2',
      subjectId: 'eng-1',
      title: 'Unit 2: Careers (المسارات المهنية)',
      order: 2,
      description: 'Relative Pronouns (who, which, that) and Conditional Sentences.',
      lessons: [
        {
          id: 'eng-u2-l1',
          subjectId: 'eng-1',
          unitId: 'eng-u2',
          title: 'ضمائر الوصل والجمل الموصولة',
          titleEn: 'Relative Pronouns: Who, Which, That',
          order: 1,
          duration: '24 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=wPLFBgPRHMc',
          teacherName: 'Mr. Mahmoud ESL / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'Relative pronouns connect clauses and describe people, animals, and things.',
          summaryContent: `**ضمائر الوصل (Relative Pronouns):**
• **Who:** تُستخدم للإشارة إلى الأشخاص العاقلين (people).
  - مثال: "The engineer *who* designed the bridge is very talented."
• **Which:** تُستخدم للأشياء غير العاقلة والحيوانات (things and animals).
  - مثال: "This is the computer *which* I bought yesterday."
• **That:** تُستخدم للأشخاص والأشياء في جمل الوصل المحددة.
• **Where:** للإشارة إلى الأماكن (places).`,
          learningObjectives: [
            'Use relative pronouns (who, which, that, where) to combine sentences.',
            'Identify jobs and career vocabulary.'
          ],
          keyTakeaways: [
            'Who is for people, which is for things, and where is for places.'
          ],
          flashcards: [
            {
              id: 'fc-e-u2-1',
              subjectId: 'eng-1',
              unitId: 'eng-u2',
              lessonId: 'eng-u2-l1',
              question: 'Which relative pronoun is used for people?',
              answer: '"Who" (or "that").',
              tag: 'Relative Pronouns'
            }
          ],
          questions: [
            {
              id: 'q-e-u2-1',
              subjectId: 'eng-1',
              unitId: 'eng-u2',
              lessonId: 'eng-u2-l1',
              question: 'Choose the correct pronoun: "A pilot is a person ___ flies airplanes."',
              type: 'mcq',
              options: ['who', 'which', 'where', 'when'],
              correctAnswer: 0,
              explanation: '"A pilot" is a person, so we use the relative pronoun "who".',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-eng-1-eng-u2-i0oq-1',
              subjectId: 'eng-1',
              unitId: 'eng-u2',
              lessonId: 'eng-u2',
              question: 'Choose the correct form: "Ali has lived in Riyadh ___ 2015."',
              type: 'mcq',
              options: ['since', 'for', 'ago', 'in'],
              correctAnswer: 0,
              explanation: 'We use "since" with a specific point in time (2015), whereas "for" is used with durations.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-eng-1-eng-u2-i0oq-2',
              subjectId: 'eng-1',
              unitId: 'eng-u2',
              lessonId: 'eng-u2',
              question: 'Complete the sentence: "The teacher ___ taught us English last year was very kind."',
              type: 'mcq',
              options: ['who', 'which', 'where', 'whose'],
              correctAnswer: 0,
              explanation: 'We use the relative pronoun "who" to refer to people (the teacher).',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-eng-1-eng-u2-i0oq-3',
              subjectId: 'eng-1',
              unitId: 'eng-u2',
              lessonId: 'eng-u2',
              question: 'Which verb expresses a future plan in Mega Goal 1.1?',
              type: 'mcq',
              options: ['is going to travel', 'traveled', 'travels', 'had traveled'],
              correctAnswer: 0,
              explanation: '"Be going to + base verb" is used to express prior plans and intentions for the future.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-eng-1-wj7-3',
              subjectId: 'eng-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'Which sentence uses the correct Past Participle?',
              type: 'mcq',
              options: ['He has written a great story.', 'He has wrote a story.', 'He has write a story.', 'He has writing a story.'],
              correctAnswer: 0,
              explanation: 'The third form (past participle) of "write" is "written" (write - wrote - written).',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'eng-u3',
      subjectId: 'eng-1',
      title: 'Unit 3: What Will Be, Will Be (المستقبل والتوقعات)',
      order: 3,
      description: 'Future with Will vs. Be Going To, and Future Conditional.',
      lessons: [
        {
          id: 'eng-u3-l1',
          subjectId: 'eng-1',
          unitId: 'eng-u3',
          title: 'صيغ المستقبل: Will مقابل Be Going To',
          titleEn: 'Future Tenses: Will vs. Be Going To',
          order: 1,
          duration: '22 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=iCjS3tWMKTk',
          teacherName: 'Mr. Mahmoud ESL / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'Expressing spontaneous decisions vs planned future intentions and evidence-based predictions.',
          summaryContent: `**Will (سوف / سـ):**
• للقرارات المفاجئة والسريعة المتخذة في نفس اللحظة (Spontaneous Decisions): "The phone is ringing. I will answer it."
• للتنبؤات العامة المبنية على الرأي الشخصي: "I think it will rain tomorrow."
• للعروض والوعود: "I will help you with your homework."

**Be Going To (ينوي / يخطط):**
• للخطط والنوايا المسبقة (Prior Plans & Intentions): "I am going to study medicine next year."
• للتنبؤات القائمة على دليل مادي مرئي حالياً: "Look at those dark clouds! It is going to rain."`,
          learningObjectives: [
            'Choose between "will" and "be going to" according to context.',
            'Express future predictions and personal intentions.'
          ],
          keyTakeaways: [
            'Will = quick decision or promise.',
            'Going to = plan made earlier or prediction with present evidence.'
          ],
          flashcards: [
            {
              id: 'fc-e-u3-1',
              subjectId: 'eng-1',
              unitId: 'eng-u3',
              lessonId: 'eng-u3-l1',
              question: 'When do we use "be going to"?',
              answer: 'For future plans made before the moment of speaking or predictions based on visible evidence.',
              tag: 'Future Forms'
            }
          ],
          questions: [
            {
              id: 'q-e-u3-1',
              subjectId: 'eng-1',
              unitId: 'eng-u3',
              lessonId: 'eng-u3-l1',
              question: 'Choose the correct form: "Look at the dark clouds! It ___ rain."',
              type: 'mcq',
              options: ['is going to', 'will', 'rains', 'was raining'],
              correctAnswer: 0,
              explanation: 'There is visible evidence (dark clouds), which requires "is going to".',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-eng-1-eng-u3-i0oq-1',
              subjectId: 'eng-1',
              unitId: 'eng-u3',
              lessonId: 'eng-u3',
              question: 'Choose the correct form: "Ali has lived in Riyadh ___ 2015."',
              type: 'mcq',
              options: ['since', 'for', 'ago', 'in'],
              correctAnswer: 0,
              explanation: 'We use "since" with a specific point in time (2015), whereas "for" is used with durations.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-eng-1-eng-u3-i0oq-2',
              subjectId: 'eng-1',
              unitId: 'eng-u3',
              lessonId: 'eng-u3',
              question: 'Complete the sentence: "The teacher ___ taught us English last year was very kind."',
              type: 'mcq',
              options: ['who', 'which', 'where', 'whose'],
              correctAnswer: 0,
              explanation: 'We use the relative pronoun "who" to refer to people (the teacher).',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-eng-1-eng-u3-i0oq-3',
              subjectId: 'eng-1',
              unitId: 'eng-u3',
              lessonId: 'eng-u3',
              question: 'Which verb expresses a future plan in Mega Goal 1.1?',
              type: 'mcq',
              options: ['is going to travel', 'traveled', 'travels', 'had traveled'],
              correctAnswer: 0,
              explanation: '"Be going to + base verb" is used to express prior plans and intentions for the future.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-eng-1-wj7-4',
              subjectId: 'eng-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'Which sentence uses the correct Past Participle?',
              type: 'mcq',
              options: ['He has written a great story.', 'He has wrote a story.', 'He has write a story.', 'He has writing a story.'],
              correctAnswer: 0,
              explanation: 'The third form (past participle) of "write" is "written" (write - wrote - written).',
              difficulty: 'easy'
            }
          ]
        }
      ]
    },
    {
      id: 'eng-u4',
      subjectId: 'eng-1',
      title: 'Unit 4: The Art of Advertising (فن الإعلانات)',
      order: 4,
      description: 'Passive Voice in Present and Past, Persuasive Language and Adjectives.',
      lessons: [
        {
          id: 'eng-u4-l1',
          subjectId: 'eng-1',
          unitId: 'eng-u4',
          title: 'المبني للمجهول في المضارع والماضي',
          titleEn: 'Passive Voice in Present and Past',
          order: 1,
          duration: '25 دقيقة',
          videoUrl: 'https://www.youtube.com/watch?v=iCjS3tWMKTk',
          teacherName: 'Mr. Mahmoud ESL / عين دروس',
          channelName: 'عين دروس',
          videoStatus: 'verified',
          verified: true,
          concept: 'Focusing on the action and the receiver rather than the doer of the action.',
          summaryContent: `**المبني للمجهول (Passive Voice):**
نستخدم المبني للمجهول عندما يكون المفعول به أو الفعل نفسه أكثر أهمية من الفاعل، أو عندما يكون الفاعل مجهولاً أو بديهياً.

• **في المضارع (Present Passive):**
Object + am / is / are + Past Participle (V3)
- مثال: "Millions of cars *are manufactured* in Japan every year."

• **في الماضي (Past Passive):**
Object + was / were + Past Participle (V3)
- مثال: "The telephone *was invented* by Alexander Graham Bell."`,
          learningObjectives: [
            'Convert active sentences to passive sentences.',
            'Understand advertising terms and marketing language.'
          ],
          keyTakeaways: [
            'Passive voice always requires a form of "Be" + Past Participle (V3).'
          ],
          flashcards: [
            {
              id: 'fc-e-u4-1',
              subjectId: 'eng-1',
              unitId: 'eng-u4',
              lessonId: 'eng-u4-l1',
              question: 'What is the structure of the Passive Voice in the Present Simple?',
              answer: 'Object + am/is/are + Past Participle (V3).',
              tag: 'Passive Voice'
            }
          ],
          questions: [
            {
              id: 'q-e-u4-1',
              subjectId: 'eng-1',
              unitId: 'eng-u4',
              lessonId: 'eng-u4-l1',
              question: 'Choose the correct passive verb: "This smart product ___ by our team last month."',
              type: 'mcq',
              options: ['was developed', 'is developed', 'developed', 'has developed'],
              correctAnswer: 0,
              explanation: '"last month" indicates the past, so we use "was developed".',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-eng-1-eng-u4-i0oq-1',
              subjectId: 'eng-1',
              unitId: 'eng-u4',
              lessonId: 'eng-u4',
              question: 'Choose the correct form: "Ali has lived in Riyadh ___ 2015."',
              type: 'mcq',
              options: ['since', 'for', 'ago', 'in'],
              correctAnswer: 0,
              explanation: 'We use "since" with a specific point in time (2015), whereas "for" is used with durations.',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-eng-1-eng-u4-i0oq-2',
              subjectId: 'eng-1',
              unitId: 'eng-u4',
              lessonId: 'eng-u4',
              question: 'Complete the sentence: "The teacher ___ taught us English last year was very kind."',
              type: 'mcq',
              options: ['who', 'which', 'where', 'whose'],
              correctAnswer: 0,
              explanation: 'We use the relative pronoun "who" to refer to people (the teacher).',
              difficulty: 'easy'
            },
            {
              id: 'q-extra-eng-1-eng-u4-i0oq-3',
              subjectId: 'eng-1',
              unitId: 'eng-u4',
              lessonId: 'eng-u4',
              question: 'Which verb expresses a future plan in Mega Goal 1.1?',
              type: 'mcq',
              options: ['is going to travel', 'traveled', 'travels', 'had traveled'],
              correctAnswer: 0,
              explanation: '"Be going to + base verb" is used to express prior plans and intentions for the future.',
              difficulty: 'medium'
            },
            {
              id: 'q-bank-eng-1-wj7-5',
              subjectId: 'eng-1',
              unitId: 'u1',
              lessonId: 'l1',
              question: 'Which sentence uses the correct Past Participle?',
              type: 'mcq',
              options: ['He has written a great story.', 'He has wrote a story.', 'He has write a story.', 'He has writing a story.'],
              correctAnswer: 0,
              explanation: 'The third form (past participle) of "write" is "written" (write - wrote - written).',
              difficulty: 'easy'
            }
          ]
        }
      ]
    }
  ]
};
