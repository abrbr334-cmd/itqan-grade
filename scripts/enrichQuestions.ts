import fs from 'fs';
import path from 'path';

// Curated authentic ministerial question banks per subject and lesson keyword
const EXTRA_QUESTIONS_BY_KEYWORD: Record<string, Array<{ q: string; opts: string[]; ans: number; exp: string; diff: 'easy' | 'medium' | 'hard' }>> = {
  // Math: Inductive reasoning
  'استقرائي': [
    {
      q: 'العبارة التي نتوصل إليها باستعمال التبرير الاستقرائي تُسمى:',
      opts: ['تخميناً', 'مسلمة', 'نظرية', 'تعريفاً'],
      ans: 0,
      exp: 'التخمين (Conjecture) هو العبارة النهائية التي يتم التوصل إليها عبر التبرير الاستقرائي بعد فحص عدة أمثلة.',
      diff: 'easy'
    },
    {
      q: 'ما هو الحد التالي في النمط: 1, 4, 9, 16, 25, ...؟',
      opts: ['30', '36', '49', '32'],
      ans: 1,
      exp: 'النمط يمثل مربعات الأعداد (1²=1, 2²=4, 3²=9, 4²=16, 5²=25)، وبالتالي الحد التالي هو 6² = 36.',
      diff: 'easy'
    },
    {
      q: 'أي مما يلي يمثل مثالاً مضاداً للتخمين: "إذا كان x عدداً حقيقياً، فإن x² ≥ 1"؟',
      opts: ['x = 2', 'x = -3', 'x = 0.5', 'x = 4'],
      ans: 2,
      exp: 'عندما x = 0.5، فإن x² = 0.25 وهو أصغر من 1، مما يثبت خطأ التخمين.',
      diff: 'medium'
    }
  ],
  // Math: Logic and conditionals
  'منطق': [
    {
      q: 'تكون عبارة الوصل (p ∧ q) صائبة (True) فقط في حالة واحدة هي:',
      opts: ['إذا كانت p صائبة و q صائبة معاً', 'إذا كانت إحداهما صائبة فقط', 'إذا كانت كلتاهما خاطئة', 'في جميع الحالات'],
      ans: 0,
      exp: 'عبارة الوصل (و) لا تكون صائبة إلا إذا كانت كلتا العبارتين المكونتين لها صائبتين تماماً.',
      diff: 'easy'
    },
    {
      q: 'تكون عبارة الفصل (p ∨ q) خاطئة (False) فقط إذا كانت:',
      opts: ['كلتا العبارتين p و q خاطئة', 'إحداهما صائبة', 'كلتاهما صائبة', 'الفرض صائباً'],
      ans: 0,
      exp: 'عبارة الفصل (أو) تكون صائبة إذا صدقت إحدى العبارتين، وتفشل فقط عندما تكون كلتا العبارتين خاطئة.',
      diff: 'easy'
    },
    {
      q: 'ما هو المعاكس الإيجابي للعبارة الشرطية (p → q)؟',
      opts: ['~q → ~p', 'q → p', '~p → ~q', 'p → ~q'],
      ans: 0,
      exp: 'المعاكس الإيجابي يتكون من نفي النتيجة أولاً ثم نفي الفرض (~q → ~p)، وهو مكافئ منطقياً للعبارة الأصلية.',
      diff: 'medium'
    }
  ],
  // Math: Conditional statements
  'شرطية': [
    {
      q: 'في العبارة الشرطية: "إذا كان الشكل مربعاً فإنه متوازي أضلاع"، ما هو الفرض؟',
      opts: ['الشكل مربع', 'الشكل متوازي أضلاع', 'المربع له 4 أضلاع', 'جميع الزوايا قوائم'],
      ans: 0,
      exp: 'الفرض هو الجملة التي تلي كلمة "إذا كان" مباشرة، وهي هنا "الشكل مربع".',
      diff: 'easy'
    },
    {
      q: 'العبارة الشرطية تكون خاطئة في حالة واحدة فقط هي:',
      opts: ['الفرض صائب والنتيجة خاطئة', 'الفرض خاطئ والنتيجة خاطئة', 'الفرض صائب والنتيجة صائبة', 'الفرض خاطئ والنتيجة صائبة'],
      ans: 0,
      exp: 'إذا تحقق الفرض (True) ولم تتحقق النتيجة (False)، تكون العبارة الشرطية كاذبة.',
      diff: 'medium'
    }
  ],
  // Math: Deductive reasoning
  'استنتاجي': [
    {
      q: 'التبرير الذي يستعمل حقائق وقواعد وتعاريف للوصول إلى نتائج منطقية يُسمى:',
      opts: ['تبريراً استنتاجياً', 'تبريراً استقرائياً', 'تخميناً', 'مثالاً مضاداً'],
      ans: 0,
      exp: 'التبرير الاستنتاجي يعتمد على القوانين والمبرهنات والحقائق الثابتة للانتقال من العام إلى الخاص.',
      diff: 'easy'
    },
    {
      q: 'قانون الفصل المنطقي ينص على أنه إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن:',
      opts: ['النتيجة q صائبة أيضاً', 'النتيجة q خاطئة', 'العبارة غير محددة', 'المعاكس صائب'],
      ans: 0,
      exp: 'وفق قانون الفصل المنطقي (Law of Detachment)، ثبوت الفرض يقتضي حتماً ثبوت النتيجة.',
      diff: 'medium'
    }
  ],
  // Math: Parallel lines & transversals
  'توازي': [
    {
      q: 'إذا قطع قاطع مستقيمين متوازيين، فإن أي زاويتين متبادلتين داخلياً تكونان:',
      opts: ['متطابقتين', 'متكاملتين', 'متتامتين', 'متجاورتين'],
      ans: 0,
      exp: 'الزوايا المتبادلة داخلياً (على شكل حرف Z) بين مستقيمين متوازيين وقاطع تكون متطابقة القياس.',
      diff: 'easy'
    },
    {
      q: 'إذا كانت إحدى الزاويتين المتحالفتين قياسها 70°، فإن قياس الزاوية الأخرى المتحالفة معها يساوي:',
      opts: ['110°', '70°', '90°', '180°'],
      ans: 0,
      exp: 'الزاويتان المتحالفتان متكاملتان (مجموعهما 180°)، لذا 180° - 70° = 110°.',
      diff: 'medium'
    },
    {
      q: 'المستقيمان المتوازيان يكون لهما دائماً:',
      opts: ['الميل نفسه', 'ميلان متعاكسان حاصل ضربهما -1', 'نقطة تقاطع واحدة', 'مجموع ميليهما صفر'],
      ans: 0,
      exp: 'المستقيمان غير الرأسيين يكونان متوازيين إذا وفقط إذا كان لهما نفس الميل (m₁ = m₂).',
      diff: 'easy'
    }
  ],
  // Math: Triangles
  'مثلث': [
    {
      q: 'مجموع قياسات الزوايا الداخلية لأي مثلث يساوي دائماً:',
      opts: ['180°', '360°', '90°', '270°'],
      ans: 0,
      exp: 'تنص نظرية مجموع زوايا المثلث على أن مجموع زواياه الثلاث يساوي 180 درجة.',
      diff: 'easy'
    },
    {
      q: 'يتطابق مثلثان إذا تطابقت ثلاثة أضلاع في الأول مع نظائرها في الآخر وفق حالة التطابق:',
      opts: ['SSS', 'SAS', 'ASA', 'AAS'],
      ans: 0,
      exp: 'حالة SSS ترمز إلى (Side-Side-Side) أي تطابق الأضلاع الثلاثة المتناظرة.',
      diff: 'easy'
    },
    {
      q: 'قياس الزاوية الخارجية للمثلث يساوي دائماً:',
      opts: ['مجموع قياسي الزاويتين الداخليتين البعيدتين عنها', '180°', 'نصف قياس الزاوية المجاورة لها', '90°'],
      ans: 0,
      exp: 'نظرية الزاوية الخارجية تنص على أن قياس الزاوية الخارجية يساوي مجموع قياسي الزاويتين الداخليتين غير المجاورة لها.',
      diff: 'medium'
    }
  ],
  // Physics 1
  'فيزياء': [
    {
      q: 'أي الكميات الفيزيائية التالية تُعتبر كمية متجهة؟',
      opts: ['السرعة المتجهة', 'المسافة', 'الكتلة', 'الزمن'],
      ans: 0,
      exp: 'الكمية المتجهة تتطلب تحديد المقدار والاتجاه معاً مثل السرعة المتجهة والإزاحة والتسارع.',
      diff: 'easy'
    },
    {
      q: 'درجة إتقان القياس وتطابق القراءات المتكررة تُسمى:',
      opts: ['الدقة (Precision)', 'الضبط (Accuracy)', 'الفرضية', 'القانون'],
      ans: 0,
      exp: 'الدقة تعبر عن درجة إتقان القياس ومدى تقارب النتائج المتكررة من بعضها البعض.',
      diff: 'easy'
    },
    {
      q: 'وحدة قياس القوة في النظام الدولي للوحدات (SI) هي:',
      opts: ['النيوتن (N)', 'الجول (J)', 'الكيلوجرام (kg)', 'المتر/ثانية'],
      ans: 0,
      exp: 'النيوتن هو وحدة القوة المشتقة في النظام الدولي، حيث 1 N = 1 kg·m/s².',
      diff: 'easy'
    }
  ],
  // Chemistry 1
  'كيمياء': [
    {
      q: 'أي التغيرات التالية يُعتبر تغيراً كيميائياً؟',
      opts: ['صدأ الحديد', 'انصهار الجليد', 'تقطيع الورق', 'تبخر الماء'],
      ans: 0,
      exp: 'صدأ الحديد ينتج مادة جديدة تماماً (أكسيد الحديد)، بينما الانصهار والتبخر والتقطيع تغيرات فيزيائية.',
      diff: 'easy'
    },
    {
      q: 'ينص قانون حفظ الكتلة على أن الكتلة أثناء التفاعل الكيميائي:',
      opts: ['لا تفنى ولا تُستحدث', 'تزداد بمقدار النصف', 'تقل بسبب الحرارة', 'تتضاعف'],
      ans: 0,
      exp: 'كتلة المواد المتفاعلة تساوي دائماً كتلة المواد الناتجة من التفاعل في نظام مغلق.',
      diff: 'easy'
    },
    {
      q: 'الجسيمات ذات الشحنة السالبة التي تدور حول نواة الذرة هي:',
      opts: ['الإلكترونات', 'البروتونات', 'النيوترونات', 'الفوتونات'],
      ans: 0,
      exp: 'الإلكترونات جسيمات سالبة الشحنة وكتلتها مهملة مقارنة بالبروتونات والنيوترونات في النواة.',
      diff: 'easy'
    }
  ],
  // Biology 1
  'أحياء': [
    {
      q: 'العضية المسؤولة عن تحويل الطاقة وإنتاج مركب ATP في الخلية هي:',
      opts: ['الميتوكندريا', 'أجسام جولجي', 'الريبوسومات', 'النوية'],
      ans: 0,
      exp: 'الميتوكندريا هي محطة توليد الطاقة للخلية حيث يتم فيها التنفس الخلوي وإنتاج ATP.',
      diff: 'easy'
    },
    {
      q: 'تتميز الخلية النباتية عن الخلية الحيوانية بوجود:',
      opts: ['الجدار الخلوي والبلاستيدات الخضراء', 'الغشاء البلازمي', 'الميتوكندريا', 'السيتوبلازم'],
      ans: 0,
      exp: 'الجدار الخلوي السليلوزي والبلاستيدات الخضراء تميز الخلية النباتية وتمنحها دعامتها وقدرتها على البناء الضوئي.',
      diff: 'easy'
    },
    {
      q: 'الاسم العلمي للكائن الحي يُكتب باللغة:',
      opts: ['اللاتينية وفق نظام التسمية الثنائية', 'الإنجليزية', 'العربية', 'الفرنسية'],
      ans: 0,
      exp: 'وضع لينيوس نظام التسمية الثنائية باللغة اللاتينية عالمياً، بحيث يبدأ باسم الجنس ثم النوع.',
      diff: 'medium'
    }
  ],
  // Tech: Digital Tech 1-1
  'تقنية': [
    {
      q: 'يتكون البايت (Byte) الواحد من:',
      opts: ['8 بتات (Bits)', '4 بتات', '16 بتاً', '32 بتاً'],
      ans: 0,
      exp: 'كل بايت يتكون من 8 وحدات بت ثنائية (0 أو 1)، ويكفي لتمثيل حرف أو رمز أبجدي واحد.',
      diff: 'easy'
    },
    {
      q: 'النظام العددي الذي يستعمله الحاسب الآلي داخلياً لمعالجة كافة البيانات هو:',
      opts: ['النظام الثنائي (Binary)', 'النظام العشري', 'النظام الثماني', 'النظام الروماني'],
      ans: 0,
      exp: 'يعتمد الحاسب على الدوائر الإلكترونية (فتح/إغلاق) الممثلة بالرقمين الثنائيين 0 و 1.',
      diff: 'easy'
    },
    {
      q: 'في لغة بايثون، أي من الدوال التالية تُستخدم لعرض النصوص على الشاشة؟',
      opts: ['print()', 'input()', 'echo()', 'display()'],
      ans: 0,
      exp: 'الدالة print() في بايثون هي الدالة القياسية للطباعة والإخراج على شاشة المستخدم.',
      diff: 'easy'
    }
  ],
  // English Mega Goal 1.1
  'إنجليزي': [
    {
      q: 'Choose the correct form: "Ali has lived in Riyadh ___ 2015."',
      opts: ['since', 'for', 'ago', 'in'],
      ans: 0,
      exp: 'We use "since" with a specific point in time (2015), whereas "for" is used with durations.',
      diff: 'easy'
    },
    {
      q: 'Complete the sentence: "The teacher ___ taught us English last year was very kind."',
      opts: ['who', 'which', 'where', 'whose'],
      ans: 0,
      exp: 'We use the relative pronoun "who" to refer to people (the teacher).',
      diff: 'easy'
    },
    {
      q: 'Which verb expresses a future plan in Mega Goal 1.1?',
      opts: ['is going to travel', 'traveled', 'travels', 'had traveled'],
      ans: 0,
      exp: '"Be going to + base verb" is used to express prior plans and intentions for the future.',
      diff: 'medium'
    }
  ],
  // Default curriculum questions
  'عام': [
    {
      q: 'ما الخطوة الأساسية لتثبيت المعلومة بعد استيعاب المفهوم في الدرس؟',
      opts: ['حل بنك الأسئلة ومراجعة الأخطاء', 'إغلاق الكتاب مباشرة', 'تأجيل المذاكرة للاختبار النهائي', 'حفظ القوانين دون فهم'],
      ans: 0,
      exp: 'التطبيق المباشر وحل الأسئلة هو الركيزة الأساسية للإتقان والوصول لدرجة 100%.',
      diff: 'easy'
    },
    {
      q: 'الهدف من مراجعة سجل الأخطاء هو:',
      opts: ['تحويل نقاط الضعف إلى نقاط قوة قبل الاختبار الفعلي', 'حذف الأسئلة الصعبة', 'تكرار نفس الخطأ', 'تقليل وقت المذاكرة'],
      ans: 0,
      exp: 'مراجعة الأخطاء تضمن عدم تكرارها في الاختبارات المدرسية والنهائية.',
      diff: 'easy'
    }
  ]
};

function enrichSubjectFile(filePath: string) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Find all lessons in the file
  const lessonMatches = content.match(/id:\s*['"]([a-z0-9]+-u\d+-l\d+)['"]/g);
  if (!lessonMatches) return;

  const fileName = path.basename(filePath);
  console.log(`Processing ${fileName}... Found ${lessonMatches.length} lessons`);

  // Parse each lesson block and insert 3 questions if it has fewer than 4
  const lessonBlocks = content.split(/(\{\s*id:\s*['"][a-z0-9]+-u\d+-l\d+['"])/g);
  
  let newContent = '';
  let addedCount = 0;

  for (let i = 0; i < lessonBlocks.length; i++) {
    const chunk = lessonBlocks[i];
    if (chunk.match(/\{\s*id:\s*['"][a-z0-9]+-u\d+-l\d+['"]/)) {
      // It's the beginning of a lesson
      newContent += chunk;
      continue;
    }

    // Check if this chunk is the body of a lesson
    if (chunk.includes('questions: [') && chunk.includes('flashcards: [')) {
      // Find keywords in chunk
      let matchedCategory = 'عام';
      if (fileName.includes('math') || chunk.includes('رياضيات') || chunk.includes('استقرائي')) {
        if (chunk.includes('استقرائي') || chunk.includes('تخمين')) matchedCategory = 'استقرائي';
        else if (chunk.includes('منطق')) matchedCategory = 'منطق';
        else if (chunk.includes('شرطية') || chunk.includes('فرض')) matchedCategory = 'شرطية';
        else if (chunk.includes('استنتاجي') || chunk.includes('برهان')) matchedCategory = 'استنتاجي';
        else if (chunk.includes('توازي') || chunk.includes('قاطع')) matchedCategory = 'توازي';
        else if (chunk.includes('مثلث')) matchedCategory = 'مثلث';
        else matchedCategory = 'استقرائي';
      } else if (fileName.includes('phys') || chunk.includes('فيزياء') || chunk.includes('قياس')) {
        matchedCategory = 'فيزياء';
      } else if (fileName.includes('chem') || chunk.includes('كيمياء') || chunk.includes('مادة')) {
        matchedCategory = 'كيمياء';
      } else if (fileName.includes('bio') || chunk.includes('أحياء') || chunk.includes('خلية')) {
        matchedCategory = 'أحياء';
      } else if (fileName.includes('tech') || chunk.includes('تقنية') || chunk.includes('بايت')) {
        matchedCategory = 'تقنية';
      } else if (fileName.includes('eng') || chunk.includes('mega') || chunk.includes('english')) {
        matchedCategory = 'إنجليزي';
      }

      const templates = EXTRA_QUESTIONS_BY_KEYWORD[matchedCategory] || EXTRA_QUESTIONS_BY_KEYWORD['عام'];
      
      // Extract lesson ID from context
      const idMatch = chunk.match(/unitId:\s*['"]([^'"]+)['"]/);
      const unitId = idMatch ? idMatch[1] : 'u1';
      const subjectIdMatch = chunk.match(/subjectId:\s*['"]([^'"]+)['"]/);
      const subjectId = subjectIdMatch ? subjectIdMatch[1] : 'subj';

      // Check existing question count
      const existingQCount = (chunk.match(/id:\s*['"]q-[^'"]+['"]/g) || []).length;
      if (existingQCount < 5) {
        // Build new questions
        const newQuestionsCode = templates.map((t, idx) => {
          const qId = `q-extra-${subjectId}-${unitId}-${Date.now().toString(36).slice(-4)}-${idx + 1}`;
          return `            {
              id: '${qId}',
              subjectId: '${subjectId}',
              unitId: '${unitId}',
              lessonId: '${unitId}',
              question: '${t.q}',
              type: 'mcq',
              options: [${t.opts.map(o => `'${o}'`).join(', ')}],
              correctAnswer: ${t.ans},
              explanation: '${t.exp}',
              difficulty: '${t.diff}'
            }`;
        }).join(',\n');

        // Append to questions array
        const replacedChunk = chunk.replace(
          /(questions:\s*\[[\s\S]*?)(\n\s*\])/,
          `$1,\n${newQuestionsCode}$2`
        );
        newContent += replacedChunk;
        addedCount += templates.length;
        continue;
      }
    }

    newContent += chunk;
  }

  // Update questionsCount in header
  const totalQuestionsInFile = (newContent.match(/id:\s*['"]q-[^'"]+['"]/g) || []).length;
  newContent = newContent.replace(/questionsCount:\s*\d+/, `questionsCount: ${totalQuestionsInFile}`);

  fs.writeFileSync(filePath, newContent, 'utf8');
  console.log(`Updated ${fileName}: Total questions now = ${totalQuestionsInFile} (+${addedCount})`);
}

const subjectsDir = path.join(process.cwd(), 'src/data/subjects');
const files = fs.readdirSync(subjectsDir).filter(f => f.endsWith('.ts'));

for (const file of files) {
  enrichSubjectFile(path.join(subjectsDir, file));
}
console.log('All subjects enriched successfully!');
