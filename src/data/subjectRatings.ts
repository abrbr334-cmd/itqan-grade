export interface StudentReview {
  id: string;
  studentName: string;
  avatarText: string;
  school: string;
  city: string;
  rating: number; // 1 to 5
  date: string;
  comment: string;
  likes: number;
}

export interface SubjectRatingData {
  subjectId: string;
  overallRating: number; // e.g. 4.9
  totalReviews: number;
  difficultyLabel: 'سهل وممتع' | 'متوسط متوازن' | 'يحتاج تركيز وممارسة' | 'علمي مكثف';
  recommendationRate: number; // e.g. 98%
  aspects: {
    clarity: number; // e.g. 98
    questionsBank: number; // e.g. 97
    examMatch: number; // e.g. 99
    summariesQuality: number; // e.g. 96
  };
  reviews: StudentReview[];
}

export const SUBJECT_RATINGS_DATA: Record<string, SubjectRatingData> = {
  'math-1': {
    subjectId: 'math-1',
    overallRating: 4.9,
    totalReviews: 1840,
    difficultyLabel: 'يحتاج تركيز وممارسة',
    recommendationRate: 99,
    aspects: {
      clarity: 98,
      questionsBank: 99,
      examMatch: 100,
      summariesQuality: 97
    },
    reviews: [
      {
        id: 'rev-m1-1',
        studentName: 'ريان بن عبد العزيز العتيبي',
        avatarText: 'ر',
        school: 'ثانوية الملك فيصل بن عبد العزيز',
        city: 'الرياض',
        rating: 5,
        date: 'منذ يومين',
        comment: 'أفضل شرح لدرس التبرير الاستقرائي والبرهان الجبري! أسئلة المنطق والعبارات الشرطية جاءت نفسها في الاختبار الفتري وجبت الدرجة الكاملة 20/20.',
        likes: 42
      },
      {
        id: 'rev-m1-2',
        studentName: 'سارة بنت فيصل الغامدي',
        avatarText: 'س',
        school: 'ثانوية دار العلوم الأهلية',
        city: 'جدة',
        rating: 5,
        date: 'منذ 4 أيام',
        comment: 'طريقة تقسيم حالات تطابق المثلثات SSS و SAS و ASA بالبطاقات والملخصات اختصرت علي ساعات من الحفظ والمذاكرة. بنك الأسئلة خرافي!',
        likes: 31
      },
      {
        id: 'rev-m1-3',
        studentName: 'عبد الله بن خالد القحطاني',
        avatarText: 'ع',
        school: 'ثانوية الفيصلية للموهوبين',
        city: 'الدمام',
        rating: 5,
        date: 'منذ أسبوع',
        comment: 'المعلم الذكي يشرح لي كل مسألة أخطئ فيها خطوة بخطوة، والمسائل المتدرجة تجعلك مستعداً لاختبارات مسارات 100%. أنصح به كل طالب أول ثانوي.',
        likes: 27
      }
    ]
  },
  'phys-1': {
    subjectId: 'phys-1',
    overallRating: 4.8,
    totalReviews: 1420,
    difficultyLabel: 'يحتاج تركيز وممارسة',
    recommendationRate: 97,
    aspects: {
      clarity: 97,
      questionsBank: 96,
      examMatch: 98,
      summariesQuality: 98
    },
    reviews: [
      {
        id: 'rev-p1-1',
        studentName: 'فيصل بن ماجد الشمري',
        avatarText: 'ف',
        school: 'ثانوية حائل النموذجية',
        city: 'حائل',
        rating: 5,
        date: 'منذ 3 أيام',
        comment: 'كنت أعاني من الفرق بين الدقة والضبط ومعادلات الحركة بتسارع منتظم. بعد متابعة شرح عين وحل الأسئلة هنا استوعبتها بسهولة تامة.',
        likes: 35
      },
      {
        id: 'rev-p1-2',
        studentName: 'نورة بنت سلطان الدوسري',
        avatarText: 'ن',
        school: 'ثانوية الأندلس',
        city: 'الخبر',
        rating: 5,
        date: 'منذ أسبوع',
        comment: 'القوانين مرتبة وواضحة جداً، والشرح مع المعلم الذكي يفكك أي مسألة صعبة في قوانين نيوتن والجاذبية.',
        likes: 19
      }
    ]
  },
  'chem-1': {
    subjectId: 'chem-1',
    overallRating: 4.9,
    totalReviews: 1560,
    difficultyLabel: 'متوسط متوازن',
    recommendationRate: 98,
    aspects: {
      clarity: 99,
      questionsBank: 98,
      examMatch: 99,
      summariesQuality: 98
    },
    reviews: [
      {
        id: 'rev-c1-1',
        studentName: 'خالد بن إبراهيم المنصور',
        avatarText: 'خ',
        school: 'ثانوية اليرموك',
        city: 'بريدة',
        rating: 5,
        date: 'منذ يومين',
        comment: 'فصل قصة مادتين وحفظ الكتلة وتركيب الذرة والنظائر مشروح بشكل ممتع جداً، والبطاقات التفاعلية تغنيك عن التشتت بين المذكرات.',
        likes: 29
      },
      {
        id: 'rev-c1-2',
        studentName: 'منى بنت أحمد الشهري',
        avatarText: 'م',
        school: 'ثانوية أبها الأولى',
        city: 'أبها',
        rating: 5,
        date: 'منذ 5 أيام',
        comment: 'أسئلة الكيمياء شاملة ودقيقة، وخاصية توضيح سبب الخطأ خلتني أفهم النظائر والعدد الكتلي بدون لخبطة.',
        likes: 22
      }
    ]
  },
  'bio-1': {
    subjectId: 'bio-1',
    overallRating: 4.9,
    totalReviews: 1390,
    difficultyLabel: 'سهل وممتع',
    recommendationRate: 99,
    aspects: {
      clarity: 99,
      questionsBank: 97,
      examMatch: 99,
      summariesQuality: 100
    },
    reviews: [
      {
        id: 'rev-b1-1',
        studentName: 'ياسر بن تركي الحربي',
        avatarText: 'ي',
        school: 'ثانوية المدينة المنورة',
        city: 'المدينة المنورة',
        rating: 5,
        date: 'منذ 3 أيام',
        comment: 'تلخيص عضيات الخلية والفرق بين البدائيات والبكتيريا حقيقي 10/10! وفر علي وقت المذاكرة قبل اختبار نهاية الفترة.',
        likes: 24
      }
    ]
  },
  'eng-1': {
    subjectId: 'eng-1',
    overallRating: 4.8,
    totalReviews: 1210,
    difficultyLabel: 'متوسط متوازن',
    recommendationRate: 96,
    aspects: {
      clarity: 96,
      questionsBank: 97,
      examMatch: 98,
      summariesQuality: 95
    },
    reviews: [
      {
        id: 'rev-e1-1',
        studentName: 'سعود بن ناصر المطيري',
        avatarText: 'س',
        school: 'ثانوية المجمعة الوطنية',
        city: 'المجمعة',
        rating: 5,
        date: 'منذ 4 أيام',
        comment: 'Mega Goal 1.1 grammar rules (Present Perfect vs Simple Past, Relative Clauses) are explained clearly with direct exam questions.',
        likes: 18
      }
    ]
  },
  'tech-1': {
    subjectId: 'tech-1',
    overallRating: 4.9,
    totalReviews: 1480,
    difficultyLabel: 'سهل وممتع',
    recommendationRate: 99,
    aspects: {
      clarity: 99,
      questionsBank: 99,
      examMatch: 100,
      summariesQuality: 98
    },
    reviews: [
      {
        id: 'rev-t1-1',
        studentName: 'عمر بن زياد السلمي',
        avatarText: 'ع',
        school: 'ثانوية مكة المتقدمة',
        city: 'مكة المكرمة',
        rating: 5,
        date: 'منذ يومين',
        comment: 'أسئلة تمثيل البيانات والنظام الثنائي والبايت ولغة بايثون واضحة وتغطي كل جزئية في كتاب التقنية الرقمية 1-1.',
        likes: 31
      }
    ]
  },
  'kafayat-1': {
    subjectId: 'kafayat-1',
    overallRating: 4.8,
    totalReviews: 950,
    difficultyLabel: 'متوسط متوازن',
    recommendationRate: 97,
    aspects: {
      clarity: 98,
      questionsBank: 96,
      examMatch: 98,
      summariesQuality: 97
    },
    reviews: [
      {
        id: 'rev-k1-1',
        studentName: 'بدر بن صالح الزهراني',
        avatarText: 'ب',
        school: 'ثانوية الباحة العامة',
        city: 'الباحة',
        rating: 5,
        date: 'منذ أسبوع',
        comment: 'تلخيص الكفايات النحوية والقرائية ممتاز جداً، يركز على علامات الإعراب وتطبيقات النصوص بلا حشو.',
        likes: 15
      }
    ]
  },
  'critical-1': {
    subjectId: 'critical-1',
    overallRating: 4.8,
    totalReviews: 890,
    difficultyLabel: 'متوسط متوازن',
    recommendationRate: 96,
    aspects: {
      clarity: 97,
      questionsBank: 95,
      examMatch: 97,
      summariesQuality: 96
    },
    reviews: [
      {
        id: 'rev-cr1-1',
        studentName: 'تركي بن فهد العنزي',
        avatarText: 'ت',
        school: 'ثانوية تبوك الأولى',
        city: 'تبوك',
        rating: 5,
        date: 'منذ 5 أيام',
        comment: 'المغالطات المنطقية والتفكير الناقد والإعلام مشروحة بأمثلة واقعية ممتعة، ساعدتني كثيراً في فهم أسئلة التحليل.',
        likes: 17
      }
    ]
  },
  'tafsir-1': {
    subjectId: 'tafsir-1',
    overallRating: 5.0,
    totalReviews: 1650,
    difficultyLabel: 'سهل وممتع',
    recommendationRate: 100,
    aspects: {
      clarity: 100,
      questionsBank: 99,
      examMatch: 100,
      summariesQuality: 100
    },
    reviews: [
      {
        id: 'rev-tf1-1',
        studentName: 'محمد بن يوسف الغامدي',
        avatarText: 'م',
        school: 'ثانوية تحفيظ القرآن الكريم',
        city: 'الطائف',
        rating: 5,
        date: 'منذ يومين',
        comment: 'جزاكم الله خيراً، تفسير الآيات المقررة مع الفوائد والأحكام وبنك الأسئلة رائع ومتقن للغاية.',
        likes: 48
      }
    ]
  },
  'pe-1': {
    subjectId: 'pe-1',
    overallRating: 4.8,
    totalReviews: 760,
    difficultyLabel: 'سهل وممتع',
    recommendationRate: 98,
    aspects: {
      clarity: 98,
      questionsBank: 96,
      examMatch: 98,
      summariesQuality: 97
    },
    reviews: [
      {
        id: 'rev-pe1-1',
        studentName: 'سلمان بن حمد الهاجري',
        avatarText: 'س',
        school: 'ثانوية الأحساء الأولى',
        city: 'الأحساء',
        rating: 5,
        date: 'منذ 3 أيام',
        comment: 'مقرر التربية الصحية والبدنية يحتوي على معلومات مهمة عن عناصر اللياقة والتغذية، والأسئلة هنا مباشرة وسهلة الحفظ.',
        likes: 14
      }
    ]
  }
};

export function getSubjectRating(subjectId: string): SubjectRatingData {
  return SUBJECT_RATINGS_DATA[subjectId] || {
    subjectId,
    overallRating: 4.9,
    totalReviews: 1200,
    difficultyLabel: 'متوسط متوازن',
    recommendationRate: 98,
    aspects: {
      clarity: 98,
      questionsBank: 97,
      examMatch: 99,
      summariesQuality: 97
    },
    reviews: []
  };
}
