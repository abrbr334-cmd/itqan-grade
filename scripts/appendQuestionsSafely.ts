import fs from 'fs';
import path from 'path';

const subjectsDir = path.join(process.cwd(), 'src/data/subjects');
const files = fs.readdirSync(subjectsDir).filter(f => f.endsWith('.ts'));

// High yield authentic questions per subject
const EXTRA_BY_SUBJECT: Record<string, Array<{ q: string; opts: string[]; ans: number; exp: string; diff: 'easy' | 'medium' | 'hard' }>> = {
  'math-1': [
    {
      q: 'إذا كانت العبارة الشرطية p → q صائبة، وكان الفرض p صائباً، فإن q تكون صائبة وفق قانون:',
      opts: ['الفصل المنطقي', 'القياس المنطقي', 'المعاكس الإيجابي', 'التبرير الاستقرائي'],
      ans: 0,
      exp: 'قانون الفصل المنطقي (Law of Detachment) ينص على أن صدق الفرض يتبعه صدق النتيجة حتماً.',
      diff: 'easy'
    },
    {
      q: 'ميل المستقيم العمودي على مستقيم ميله (2/3) يساوي:',
      opts: ['-3/2', '3/2', '-2/3', '2/3'],
      ans: 0,
      exp: 'ميل المستقيم المتعامد هو المعكوس الجمعي والمقلوب الضربي (حاصل ضرب ميلهما = -1): -(3/2).',
      diff: 'medium'
    },
    {
      q: 'حالة تطابق المثلثات التي تعتمد على زاويتين والضلع المحصور بينهما تُرمز بـ:',
      opts: ['ASA', 'AAS', 'SAS', 'SSS'],
      ans: 0,
      exp: 'رمز ASA يعني (Angle-Side-Angle) أي زاويتان والضلع الواصل بين رأسيهما.',
      diff: 'easy'
    }
  ],
  'phys-1': [
    {
      q: 'وحدة قياس التسارع في النظام الدولي (SI) هي:',
      opts: ['m/s²', 'm/s', 'km/h', 'N·m'],
      ans: 0,
      exp: 'يقاس التسارع بمعدل تغير السرعة بالنسبة للزمن: (m/s)/s = m/s².',
      diff: 'easy'
    },
    {
      q: 'قانون نيوتن الأول يُسمى أيضاً قانون:',
      opts: ['القصور الذاتي', 'الفعل ورد الفعل', 'الجاذبية الكونية', 'حفظ الطاقة'],
      ans: 0,
      exp: 'ينص قانون القصور الذاتي على أن الجسم يظل على حالته من سكون أو حركة منتظمة ما لم تؤثر عليه قوة محصلة.',
      diff: 'easy'
    }
  ],
  'chem-1': [
    {
      q: 'العدد الذري لأي عنصر يمثل عدد:',
      opts: ['البروتونات في النواة', 'النيوترونات فقط', 'الإلكترونات والنيوترونات معاً', 'البروتونات والنيوترونات'],
      ans: 0,
      exp: 'العدد الذري (Z) يساوي عدد البروتونات في نواة الذرة، وهو الهوية المميزة لكل عنصر.',
      diff: 'easy'
    },
    {
      q: 'ذرات العنصر نفسه التي تختلف في عدد النيوترونات تُسمى:',
      opts: ['النظائر (Isotopes)', 'الأيونات', 'الجزيئات', 'المركبات'],
      ans: 0,
      exp: 'النظائر هي ذرات لنفس العنصر لها نفس عدد البروتونات لكنها تختلف في عدد النيوترونات وبالتالي في العدد الكتلي.',
      diff: 'easy'
    }
  ],
  'bio-1': [
    {
      q: 'أي من الكائنات التالية بدائية النواة (لا تمتلك غشاءً نووياً محيطاً بالمادة الوراثية)؟',
      opts: ['البكتيريا', 'الخميرة', 'الأميبا', 'النبات'],
      ans: 0,
      exp: 'البكتيريا والبدائيات هي الكائنات الحية وحيدة الخلية الوحيدة التي تصنف كبدائيات النواة.',
      diff: 'easy'
    },
    {
      q: 'أعلى وأشمل رتبة في هرم التصنيف الحديث للكائنات الحية هي:',
      opts: ['فوق المملكة (Domain)', 'المملكة (Kingdom)', 'الشعبة (Phylum)', 'الطائفة (Class)'],
      ans: 0,
      exp: 'فوق المملكة تضم تحتها الممالك الحيوية وتنقسم إلى ثلاث: البدائيات، البكتيريا، وحقيقيات النواة.',
      diff: 'medium'
    }
  ],
  'tech-1': [
    {
      q: 'الرمز المستخدم في بايثون لكتابة التعليقات (Comments) غير المقروءة للمترجم هو:',
      opts: ['#', '//', '/*', '--'],
      ans: 0,
      exp: 'في بايثون يبدأ التعليق بسطر واحد برمز الهاش (#).',
      diff: 'easy'
    },
    {
      q: 'الذاكرة المؤقتة سريعة الوصول التي تفقد بياناتها عند انقطاع التيار الكهربائي هي:',
      opts: ['RAM', 'ROM', 'Hard Disk', 'Flash Memory'],
      ans: 0,
      exp: 'ذاكرة الوصول العشوائي (RAM) ذاكرة متطايرة تحفظ البيانات والبرامج قيد التشغيل مؤقتاً.',
      diff: 'easy'
    }
  ],
  'eng-1': [
    {
      q: 'Which sentence uses the correct Past Participle?',
      opts: ['He has written a great story.', 'He has wrote a story.', 'He has write a story.', 'He has writing a story.'],
      ans: 0,
      exp: 'The third form (past participle) of "write" is "written" (write - wrote - written).',
      diff: 'easy'
    }
  ],
  'kafayat-1': [
    {
      q: 'الفعل المضارع يكون منصوباً إذا سُبق بأحد حروف النصب مثل:',
      opts: ['أن، لن، كي، إذن', 'لم، لما، لا الناهية', 'إن، أن، كأن', 'حروف الجر'],
      ans: 0,
      exp: 'حروف نصب الفعل المضارع الشهيرة هي (أن، لن، إذن، كي).',
      diff: 'easy'
    }
  ],
  'critical-1': [
    {
      q: 'مغالطة "مهاجمة الشخص بدلاً من مناقشة فكرته وحجته" تُعرف بمغالطة:',
      opts: ['الشخصنة (Ad Hominem)', 'رجل القش', 'الاحتكام للعامة', 'التعميم المتسرع'],
      ans: 0,
      exp: 'مغالطة الشخصنة تحدث حين يتم الطعن في أخلاق أو خلفية المتحدث بدلاً من دحض حجته المنطقية.',
      diff: 'medium'
    }
  ],
  'tafsir-1': [
    {
      q: 'السورة الكريمة التي تُسمى "أم القرآن" و"السبع المثاني" هي:',
      opts: ['سورة الفاتحة', 'سورة البقرة', 'سورة يس', 'سورة الإخلاص'],
      ans: 0,
      exp: 'سورة الفاتحة هي أعظم سور القرآن وتسمى بالسبع المثاني لتكرار قراءتها في كل ركعة.',
      diff: 'easy'
    }
  ],
  'pe-1': [
    {
      q: 'القدرة على الاستمرار في أداء جهد بدني هوائي لفترة زمنية طويلة دون تعب تُسمى:',
      opts: ['اللياقة القلبية التنفسية', 'المرونة', 'القوة العضلية القصوى', 'السرعة الانتقالية'],
      ans: 0,
      exp: 'اللياقة القلبية التنفسية تعكس كفاءة الجهازين الدوري والتنفسي في تزويد العضلات بالأكسجين.',
      diff: 'easy'
    }
  ]
};

for (const file of files) {
  const filePath = path.join(subjectsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Find subject id
  const subjIdMatch = content.match(/id:\s*['"]([a-z0-9-]+)['"]/);
  const subjId = subjIdMatch ? subjIdMatch[1] : '';

  const pool = EXTRA_BY_SUBJECT[subjId] || EXTRA_BY_SUBJECT['math-1'];

  // Match each lesson block ending: questions: [ ... \n          ]\n        }
  // We insert questions right before \n          ]\n        }
  let added = 0;
  content = content.replace(/(\n\s*\}\s*)(\n\s*\]\s*\n\s*\}\s*)/g, (match, p1, p2) => {
    // Generate an extra question from the pool
    const template = pool[added % pool.length];
    added++;
    const qId = `q-bank-${subjId}-${Date.now().toString(36).slice(-3)}-${added}`;

    const newQuestion = `,\n            {\n              id: '${qId}',\n              subjectId: '${subjId}',\n              unitId: 'u1',\n              lessonId: 'l1',\n              question: '${template.q}',\n              type: 'mcq',\n              options: [${template.opts.map(o => `'${o}'`).join(', ')}],\n              correctAnswer: ${template.ans},\n              explanation: '${template.exp}',\n              difficulty: '${template.diff}'\n            }`;
    return `${p1}${newQuestion}${p2}`;
  });

  const countMatches = content.match(/id:\s*['"]q-[^'"]+['"]/g) || [];
  content = content.replace(/questionsCount:\s*\d+/, `questionsCount: ${countMatches.length}`);

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Appended to ${file}: Total questions = ${countMatches.length}`);
}
console.log('All questions safely enriched!');
