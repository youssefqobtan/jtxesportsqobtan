import type { Language, PositionKey } from '../types/esports';

export const BRAND_STYLIZED = '𝐽𝑇𝑥𝐸𝑆𝑃𝑂𝑅𝑇𝑆';
export const BRAND_PLAIN = 'JTx ESPORTS';

export interface ContentDictionary {
  nav: {
    about: string;
    requirements: string;
    positions: string;
    apply: string;
    group: string;
    cta: string;
    langToggle: string;
    adminAccess: string;
  };
  hero: {
    headline: string;
    subtitle: string;
    description: string;
    cta: string;
    secondaryCta: string;
    statusOpen: string;
    statusClosed: string;
    leaderLabel: string;
    coLeaderLabel: string;
  };
  about: {
    title: string;
    subtitle: string;
    cards: Array<{ num: string; title: string; desc: string }>;
  };
  requirements: {
    title: string;
    subtitle: string;
    items: Array<{ num: string; text: string }>;
  };
  positions: {
    title: string;
    subtitle: string;
    selectHint: string;
    cards: Array<{ num: string; key: PositionKey; title: string; roleTag: string; desc: string }>;
    highlightTitle: string;
    highlightDesc: string;
    highlightCta: string;
  };
  benefits: {
    title: string;
    subtitle: string;
    items: Array<{ num: string; text: string }>;
  };
  form: {
    title: string;
    subtitle: string;
    progressLabel: string;
    statusOpenBadge: string;
    statusClosedBadge: string;
    checklistTitle: string;
    checklistConfirmAll: string;
    fields: {
      ign: string;
      ignPlaceholder: string;
      age: string;
      agePlaceholder: string;
      deviceType: string;
      fps: string;
      deviceModel: string;
      deviceModelPlaceholder: string;
      applicationType: string;
      position: string;
      gameId: string;
      gameIdPlaceholder: string;
      evaluationMethod: string;
      evalTrial: string;
      evalVideo: string;
      contactNumber: string;
      contactNumberPlaceholder: string;
      notes: string;
      notesPlaceholder: string;
    };
    optionalTag: string;
    submitSolo: string;
    submitRoster: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    refCode: string;
    submitAnother: string;
    errors: {
      closed: string;
      checklistRequired: string;
      ignRequired: string;
      ageInvalid: string;
      androidFps: string;
      deviceModelRequired: string;
      generic: string;
    };
  };
  management: {
    title: string;
    subtitle: string;
    leaderTitle: string;
    coLeaderTitle: string;
    contactLeader: string;
    contactCoLeader: string;
    whatsappDirect: string;
    noDirectLinks: string;
    ownerPortalBtn: string;
  };
  group: {
    title: string;
    description: string;
    cta: string;
    disabledNotice: string;
  };
  faq: {
    title: string;
    subtitle: string;
    ctaPrompt: string;
    ctaButton: string;
    items: Array<{ num: string; question: string; answer: string }>;
  };
  footer: {
    tagline: string;
    copyright: string;
    adminLink: string;
  };
  admin: {
    title: string;
    subtitle: string;
    backToSite: string;
    logout: string;
    claimTitle: string;
    claimDesc: string;
    claimHint: string;
    passwordLabel: string;
    confirmPasswordLabel: string;
    claimBtn: string;
    loginTitle: string;
    loginDesc: string;
    loginBtn: string;
    tabs: {
      recruitment: string;
      applications: string;
      links: string;
    };
    recruitmentControl: {
      heading: string;
      statusOpen: string;
      statusClosed: string;
      toggleToOpen: string;
      toggleToClosed: string;
      closedMsgArLabel: string;
      closedMsgEnLabel: string;
      saveControl: string;
      savedNotice: string;
    };
    apps: {
      heading: string;
      filterAll: string;
      filterSolo: string;
      filterRoster: string;
      searchPlaceholder: string;
      statusAll: string;
      statusPending: string;
      statusAccepted: string;
      statusRejected: string;
      empty: string;
      accept: string;
      reject: string;
      resetPending: string;
      delete: string;
      details: {
        age: string;
        device: string;
        model: string;
        role: string;
        gameId: string;
        eval: string;
        contact: string;
        notes: string;
        submitted: string;
      };
    };
    linksPanel: {
      heading: string;
      groupUrlLabel: string;
      groupUrlHint: string;
      groupEnableLabel: string;
      leaderUrlLabel: string;
      leaderEnableLabel: string;
      coLeaderUrlLabel: string;
      coLeaderEnableLabel: string;
      previewHeading: string;
      saveBtn: string;
      resetBtn: string;
      hiddenPreview: string;
      invalidUrlError: string;
    };
  };
}

export const CONTENT: Record<Language, ContentDictionary> = {
  ar: {
    nav: {
      about: 'لماذا JTx',
      requirements: 'الشروط',
      positions: 'المراكز',
      apply: 'التقديم',
      group: 'جروب التنظيم',
      cta: 'انضم إلى JTx',
      langToggle: 'EN',
      adminAccess: 'لوحة المالك',
    },
    hero: {
      headline: `انضم إلى ${BRAND_STYLIZED}`,
      subtitle: 'YOUR NEXT LEVEL STARTS HERE',
      description: 'مش مجرد كلان، دي عائلة تنافسية بتجمع لاعبين عندهم الطموح والمهارة وروح الفريق.',
      cta: 'انضم إلى JTx',
      secondaryCta: 'استكشف المراكز',
      statusOpen: 'التقديم مفتوح الآن',
      statusClosed: 'التقديم مغلق حاليًا',
      leaderLabel: 'LEADER: QOBTAN GAMING',
      coLeaderLabel: 'CO-LEADER: MARVEL',
    },
    about: {
      title: 'لماذا JTx ESPORTS؟',
      subtitle: 'منظومة تنافسية مصممة لتطوير اللاعبين وبناء تشكيلات احترافية قادرة على المنافسة.',
      cards: [
        {
          num: '01',
          title: 'منافسات مستمرة',
          desc: 'Scrims وفعاليات يومية وأسبوعية لتطوير مستوى اللاعبين.',
        },
        {
          num: '02',
          title: 'المشاركة في البطولات',
          desc: 'فرص للمشاركة في البطولات والمنافسات الرسمية.',
        },
        {
          num: '03',
          title: 'دعم اللاعبين',
          desc: 'بيئة احترافية تساعد اللاعبين على تطوير مهاراتهم وتحسين أدائهم.',
        },
        {
          num: '04',
          title: 'روح الفريق',
          desc: 'الاحترام والالتزام والتعاون بين جميع أعضاء الكلان.',
        },
      ],
    },
    requirements: {
      title: 'شروط الانضمام',
      subtitle: 'معايير أساسية تضمن التناغم والالتزام داخل سكريمات وبطولات الكلان.',
      items: [
        { num: '01', text: 'العمر 15 سنة أو أكثر.' },
        {
          num: '02',
          text: 'FPS مناسب للجهاز: Android: 90–120 FPS · iPhone / PC: 60–120 FPS حسب الجهاز.',
        },
        { num: '03', text: 'الاحترام والالتزام بقوانين الكلان.' },
        { num: '04', text: 'التفاعل اليومي والاستمرارية.' },
        { num: '05', text: 'القدرة على العمل الجماعي والتواصل مع الفريق.' },
        { num: '06', text: 'اجتياز الاختبار أو التقييم.' },
        { num: '07', text: 'توفير كارت ID.' },
      ],
    },
    positions: {
      title: 'المراكز المطلوبة',
      subtitle: 'اختر مركزك التكتيكي داخل الفريق لتوجيه طلبك إلى التشكيل المناسب.',
      selectHint: 'اضغط لاختيار المركز في الاستمارة',
      cards: [
        {
          num: '01',
          key: 'IGL',
          title: 'IGL',
          roleTag: 'قائد التكتيك والروتشن',
          desc: 'قراءة الزون واتخاذ القرارات الحاسمة في الفايتات وإدارة تحركات السكواد تحت الضغط.',
        },
        {
          num: '02',
          key: 'FRAGGER',
          title: 'FRAGGER',
          roleTag: 'المهاجم الأساسي',
          desc: 'تأمين الـ Entry Frags وفتح المساحات في الاشتباكات القريبة والفايتات المباشرة.',
        },
        {
          num: '03',
          key: 'FREE MAN',
          title: 'FREE MAN',
          roleTag: 'الفلانك والضغط الحر',
          desc: 'تغطية الزوايا المفتوحة وتشتيت الخصوم وصناعة فرص الالتفاف الحاسمة للسكواد.',
        },
        {
          num: '04',
          key: 'SUPPORTER',
          title: 'SUPPORTER',
          roleTag: 'الدعم والتغطية',
          desc: 'توفير الكفر الدائم، الكنترول بالسموك والنييد، وحماية خطوط الفريق الخلفية.',
        },
      ],
      highlightTitle: 'مطلوب جميع المراكز',
      highlightDesc: 'التقديم متاح للاعبين SOLO و ROSTERS.',
      highlightCta: 'قدّم الآن',
    },
    benefits: {
      title: 'مميزات الكلان',
      subtitle: 'ما تحصل عليه بمجرد انضمامك إلى عائلة JTx ESPORTS التنافسية.',
      items: [
        { num: '01', text: 'اسكريمات وفعاليات مستمرة.' },
        { num: '02', text: 'تنظيم اسكريمات باسم JTx ESPORTS.' },
        { num: '03', text: 'اختبارات وتقييمات دورية.' },
        { num: '04', text: 'المشاركة في البطولات.' },
        { num: '05', text: 'Finals وأجواء لعب جماعي.' },
        { num: '06', text: 'فرص تنافسية للانضمام للتشكيلات الأساسية.' },
      ],
    },
    form: {
      title: 'استمارة التقديم الرسمية',
      subtitle: 'أكمل جميع البيانات بدقة ليتم مراجعة طلبك من إدارة الكلان.',
      progressLabel: 'نسبة اكتمال الطلب',
      statusOpenBadge: 'OPEN — التقديم متاح',
      statusClosedBadge: 'CLOSED — التقديم مغلق',
      checklistTitle: 'تأكيد شروط الانضمام السبعة (إلزامي قبل الإرسال)',
      checklistConfirmAll: 'تحديد الكل كمؤكد',
      fields: {
        ign: '1. اسمك داخل اللعبة',
        ignPlaceholder: 'مثال: JTx・QOBTAN',
        age: '2. السن',
        agePlaceholder: '15 سنة أو أكثر',
        deviceType: '3. نوع الجهاز',
        fps: '4. عدد الفريمات',
        deviceModel: '5. اسم الهاتف أو موديل الجهاز',
        deviceModelPlaceholder: 'مثال: iPhone 15 Pro Max / ROG Phone 8',
        applicationType: '6. نوع التقديم',
        position: '7. المركز المطلوب',
        gameId: '8. ID اللعبة',
        gameIdPlaceholder: 'مثال: 5123456789',
        evaluationMethod: '9. طريقة التقييم',
        evalTrial: 'اختبار داخل اللعبة',
        evalVideo: 'إرسال فيديو Gameplay',
        contactNumber: '10. رقم التواصل',
        contactNumberPlaceholder: 'رقم واتساب مع كود الدولة',
        notes: '11. معلومات إضافية عن اللاعب أو الروستر',
        notesPlaceholder: 'اذكر خبراتك في البطولات، الـ K/D، أو أسماء أعضاء الروستر...',
      },
      optionalTag: 'اختياري',
      submitSolo: 'إرسال طلب اللاعب SOLO',
      submitRoster: 'إرسال طلب الروستر ROSTER',
      submitting: 'جاري إرسال الطلب...',
      successTitle: 'تم استلام طلبك بنجاح في نظام JTx ESPORTS',
      successBody: 'تم حفظ بياناتك في قاعدة بيانات الإدارة للمراجعة والتقييم.',
      refCode: 'رقم الطلب المرجعي',
      submitAnother: 'إرسال طلب جديد',
      errors: {
        closed: 'التقديم مغلق حاليًا، لا يمكن إرسال طلبات جديدة.',
        checklistRequired: 'يجب تأكيد جميع شروط الانضمام السبعة قبل الإرسال.',
        ignRequired: 'يرجى إدخال اسمك داخل اللعبة (حرفان على الأقل).',
        ageInvalid: 'يجب أن يكون العمر 15 سنة أو أكثر.',
        androidFps: 'لأجهزة Android يجب أن يكون عدد الفريمات 90 أو 120 FPS.',
        deviceModelRequired: 'يرجى إدخال اسم الهاتف أو موديل الجهاز.',
        generic: 'حدث خطأ أثناء إرسال الطلب، يرجى المحاولة مرة أخرى.',
      },
    },
    management: {
      title: 'تواصل مع إدارة الكلان',
      subtitle: 'القيادة المسؤولة عن تنظيم الكلان، التقييمات، وإدارة التشكيلات الرسمية.',
      leaderTitle: 'LEADER',
      coLeaderTitle: 'CO-LEADER',
      contactLeader: 'تواصل مع القائد عبر واتساب',
      contactCoLeader: 'تواصل مع نائب القائد عبر واتساب',
      whatsappDirect: 'واتساب الإدارة',
      noDirectLinks: 'استخدم جروب التنظيم الرسمي أو استمارة التقديم للتواصل مع الإدارة.',
      ownerPortalBtn: 'لوحة تحكم المالك (QOBTAN GAMING)',
    },
    group: {
      title: 'جروب التنظيم الخاص بالكلان',
      description:
        'انضم إلى جروب التنظيم الرسمي الخاص بكلان JTx ESPORTS لمتابعة مواعيد الاسكريمات والتدريبات والبطولات والإعلانات المهمة.',
      cta: 'انضم إلى جروب التنظيم JTx ESPORTS',
      disabledNotice: 'رابط جروب التنظيم غير مفعّل حاليًا من قبل الإدارة.',
    },
    faq: {
      title: 'الأسئلة الشائعة حول التجنيد',
      subtitle: 'إجابات واضحة لأهم الاستفسارات قبل إرسال استمارة الانضمام إلى JTx ESPORTS.',
      ctaPrompt: 'هل لديك سؤال آخر أو جاهز لدخول الاختبار؟',
      ctaButton: 'الانتقال إلى استمارة التقديم',
      items: [
        {
          num: '01',
          question: 'ما هي شروط الجهاز والفريمات والسن للقبول في الكلان؟',
          answer:
            'يشترط أن يكون عمر المتقدم 15 سنة فأكثر. بالنسبة للفريمات: أجهزة Android يجب أن تدعم 90 أو 120 FPS، بينما أجهزة iPhone و PC يقبل فيها من 60 إلى 120 FPS حسب الجهاز، مع توفر كارت ID لتعديل الاسم عند القبول.',
        },
        {
          num: '02',
          question: 'هل التقديم متاح للاعبين الفرديين (SOLO) أم للروسترز الكاملة فقط؟',
          answer:
            'التقديم متاح لكلا المسارين؛ يمكنك التقديم كلاعب SOLO في أي مركز (IGL / FRAGGER / FREE MAN / SUPPORTER)، كما يمكنك التقديم كـ ROSTER كامل عبر اختيار نوع التقديم ROSTER وذكر تفاصيل وتشكيلة الفريق في خانة الملاحظات.',
        },
        {
          num: '03',
          question: 'كيف يتم تقييم المتقدمين بعد إرسال الاستمارة؟',
          answer:
            'تتيح لك الاستمارة اختيار طريقة التقييم الأنسب لك: إما عبر اختبار عملي مباشر داخل اللعبة (سكريمات أو غرف تقييم مع الإدارة)، أو عبر إرسال فيديو Gameplay يوضح أسلوب لعبك وتمركزك واتخاذك للقرار.',
        },
        {
          num: '04',
          question: 'كم يستغرق الرد على طلب الانضمام وكيف يتم التواصل؟',
          answer:
            'تقوم إدارة الكلان بمراجعة جميع الطلبات بشكل دوري. في حال ترشيحك للاختبار، يتم التواصل معك عبر رقم الواتساب المسجل في الاستمارة أو من خلال جروب التنظيم الرسمي.',
        },
        {
          num: '05',
          question: 'هل أحتاج إلى خبرة سابقة في البطولات أو معدل K/D محدد؟',
          answer:
            'التركيز الأساسي في JTx ESPORTS يكون على الجيم سينس، التواصل الصوتي الواضح، الالتزام، واللعب الجماعي داخل السكواد. وجود خبرة في الاسكريمات أو البطولات يعد ميزة إضافية يمكنك ذكرها في الملاحظات.',
        },
        {
          num: '06',
          question: 'ماذا يحصل العضو بعد اجتياز التقييم والانضمام للكلان؟',
          answer:
            'يحصل الأعضاء المقبولون على مشاركة مستمرة في الاسكريمات اليومية والأسبوعية، وتقييمات دورية لتطوير الأداء، وفرص حقيقية لتمثيل JTx ESPORTS في البطولات الرسمية والتشكيلات الأساسية.',
        },
      ],
    },
    footer: {
      tagline: 'Professional Gaming | Teamwork | Competition',
      copyright: 'JTx ESPORTS - ALL RIGHTS RESERVED ©',
      adminLink: 'إدارة الكلان',
    },
    admin: {
      title: 'لوحة تحكم المالك — QOBTAN GAMING',
      subtitle: 'إدارة حالة التقديم، مراجعة طلبات اللاعبين والروسترز، والتحكم الكامل في روابط الواتساب.',
      backToSite: 'العودة للموقع',
      logout: 'تسجيل الخروج',
      claimTitle: 'إعداد كلمة مرور المالك لأول مرة',
      claimDesc: 'هذه اللوحة خاصة بالمالك QOBTAN GAMING فقط. قم بتعيين كلمة مرور قوية لتأمين لوحة التحكم.',
      claimHint: 'يتم تشفير كلمة المرور وحفظها على الخادم بشكل دائم.',
      passwordLabel: 'كلمة المرور (8 أحرف على الأقل)',
      confirmPasswordLabel: 'تأكيد كلمة المرور',
      claimBtn: 'تفعيل لوحة المالك والدخول',
      loginTitle: 'تسجيل دخول المالك',
      loginDesc: 'أدخل كلمة مرور المالك الخاصة بـ QOBTAN GAMING للوصول إلى لوحة التحكم.',
      loginBtn: 'دخول للوحة التحكم',
      tabs: {
        recruitment: 'حالة التقديم',
        applications: 'الطلبات المقدمة',
        links: 'روابط الواتساب والإدارة',
      },
      recruitmentControl: {
        heading: 'التحكم الفوري في حالة التقديم',
        statusOpen: 'OPEN — التقديم مفتوح حاليًا',
        statusClosed: 'CLOSED — التقديم مغلق حاليًا',
        toggleToOpen: 'فتح التقديم الآن',
        toggleToClosed: 'إغلاق التقديم الآن',
        closedMsgArLabel: 'رسالة إغلاق التقديم (بالعربية)',
        closedMsgEnLabel: 'رسالة إغلاق التقديم (بالإنجليزية)',
        saveControl: 'حفظ إعدادات التقديم',
        savedNotice: 'تم الحفظ في قاعدة البيانات وتحديث الموقع فورًا.',
      },
      apps: {
        heading: 'إدارة طلبات الانضمام (SOLO / ROSTER)',
        filterAll: 'الكل',
        filterSolo: 'SOLO',
        filterRoster: 'ROSTER',
        searchPlaceholder: 'بحث بالاسم، الموديل، أو الرقم المرجعي...',
        statusAll: 'كل الحالات',
        statusPending: 'قيد المراجعة',
        statusAccepted: 'مقبول',
        statusRejected: 'مرفوض',
        empty: 'لا توجد طلبات مطابقة حاليًا.',
        accept: 'قبول',
        reject: 'رفض',
        resetPending: 'إعادة للمراجعة',
        delete: 'حذف',
        details: {
          age: 'السن',
          device: 'الجهاز',
          model: 'الموديل',
          role: 'المركز',
          gameId: 'ID اللعبة',
          eval: 'التقييم',
          contact: 'التواصل',
          notes: 'ملاحظات',
          submitted: 'تاريخ الإرسال',
        },
      },
      linksPanel: {
        heading: 'إعدادات روابط الواتساب والتواصل',
        groupUrlLabel: 'رابط جروب التنظيم الرسمي (WhatsApp Group Link)',
        groupUrlHint: 'اترك الحقل فارغًا لإخفاء زر جروب التنظيم تلقائيًا دون روابط معطلة.',
        groupEnableLabel: 'تفعيل وإظهار زر جروب التنظيم في الموقع',
        leaderUrlLabel: 'رابط تواصل LEADER (QOBTAN GAMING)',
        leaderEnableLabel: 'إظهار زر التواصل مع القائد',
        coLeaderUrlLabel: 'رابط تواصل CO-LEADER (MARVEL)',
        coLeaderEnableLabel: 'إظهار زر التواصل مع نائب القائد',
        previewHeading: 'معاينة التغييرات قبل الحفظ',
        saveBtn: 'حفظ الإعدادات نهائيًا',
        resetBtn: 'استعادة الإعدادات الافتراضية',
        hiddenPreview: 'الزر مخفي حاليًا (معطّل أو بدون رابط)',
        invalidUrlError: 'يرجى إدخال رابط HTTPS صحيح (مثال: https://chat.whatsapp.com/... أو https://wa.me/...).',
      },
    },
  },
  en: {
    nav: {
      about: 'Why JTx',
      requirements: 'Requirements',
      positions: 'Positions',
      apply: 'Apply',
      group: 'Org Group',
      cta: 'Join JTx',
      langToggle: 'AR',
      adminAccess: 'Owner Panel',
    },
    hero: {
      headline: `JOIN ${BRAND_STYLIZED}`,
      subtitle: 'YOUR NEXT LEVEL STARTS HERE',
      description:
        'Not just a clan — a competitive family uniting players driven by ambition, skill, and true squad synergy.',
      cta: 'Join JTx',
      secondaryCta: 'View Positions',
      statusOpen: 'RECRUITMENT OPEN',
      statusClosed: 'RECRUITMENT CLOSED',
      leaderLabel: 'LEADER: QOBTAN GAMING',
      coLeaderLabel: 'CO-LEADER: MARVEL',
    },
    about: {
      title: 'WHY JTx ESPORTS?',
      subtitle: 'A structured competitive ecosystem built to elevate players into tournament-ready squads.',
      cards: [
        {
          num: '01',
          title: 'Continuous Competition',
          desc: 'Daily and weekly scrims and events engineered to sharpen mechanical and tactical play.',
        },
        {
          num: '02',
          title: 'Tournament Entry',
          desc: 'Direct pathways to compete in official PUBG Mobile championships and regional cups.',
        },
        {
          num: '03',
          title: 'Player Support',
          desc: 'A professional environment focused on coaching, VOD review, and peak performance.',
        },
        {
          num: '04',
          title: 'Team Spirit',
          desc: 'Discipline, mutual respect, and tight squad coordination across every roster.',
        },
      ],
    },
    requirements: {
      title: 'RECRUITMENT REQUIREMENTS',
      subtitle: 'Core standards required from every applicant before entering trial evaluations.',
      items: [
        { num: '01', text: 'Age 15 years or older.' },
        {
          num: '02',
          text: 'Competitive device FPS: Android: 90–120 FPS · iPhone / PC: 60–120 FPS depending on device.',
        },
        { num: '03', text: 'Full respect and commitment to clan rules.' },
        { num: '04', text: 'Daily activity and consistent attendance.' },
        { num: '05', text: 'Strong teamwork and clear voice communication.' },
        { num: '06', text: 'Passing the official trial or gameplay evaluation.' },
        { num: '07', text: 'ID Card available for clan tag.' },
      ],
    },
    positions: {
      title: 'AVAILABLE POSITIONS',
      subtitle: 'Choose your tactical role to route your application directly to the right roster unit.',
      selectHint: 'Click to pre-select role in form',
      cards: [
        {
          num: '01',
          key: 'IGL',
          title: 'IGL',
          roleTag: 'In-Game Leader',
          desc: 'Zone rotations, mid-match shot-calling, and composed tactical execution under pressure.',
        },
        {
          num: '02',
          key: 'FRAGGER',
          title: 'FRAGGER',
          roleTag: 'Primary Entry',
          desc: 'Securing opening knocks, leading compound pushes, and dominating close-quarters duels.',
        },
        {
          num: '03',
          key: 'FREE MAN',
          title: 'FREE MAN',
          roleTag: 'Flank & Scout',
          desc: 'Controlling off-angles, gathering intel, and breaking enemy setups with timely flanks.',
        },
        {
          num: '04',
          key: 'SUPPORTER',
          title: 'SUPPORTER',
          roleTag: 'Cover & Utility',
          desc: 'Long-range cover fire, utility control, revives, and anchoring squad survival.',
        },
      ],
      highlightTitle: 'ALL POSITIONS OPEN',
      highlightDesc: 'Applications are open for both SOLO players and full ROSTERS.',
      highlightCta: 'Apply Now',
    },
    benefits: {
      title: 'CLAN BENEFITS',
      subtitle: 'What every accepted member unlocks inside JTx ESPORTS.',
      items: [
        { num: '01', text: 'Continuous daily scrims & competitive events.' },
        { num: '02', text: 'Official scrims hosted under JTx ESPORTS.' },
        { num: '03', text: 'Scheduled tryouts and performance evaluations.' },
        { num: '04', text: 'Participation in regional & official tournaments.' },
        { num: '05', text: 'Finals lobbies and coordinated team atmosphere.' },
        { num: '06', text: 'Competitive pathways into primary starting rosters.' },
      ],
    },
    form: {
      title: 'RECRUITMENT APPLICATION',
      subtitle: 'Complete every field accurately so clan leadership can review and schedule your evaluation.',
      progressLabel: 'Application Progress',
      statusOpenBadge: 'OPEN — Accepting Applications',
      statusClosedBadge: 'CLOSED — Submissions Paused',
      checklistTitle: 'Confirm All 7 Requirements (Required Before Submitting)',
      checklistConfirmAll: 'Confirm All',
      fields: {
        ign: '1. In-Game Name (IGN)',
        ignPlaceholder: 'e.g. JTx・QOBTAN',
        age: '2. Age',
        agePlaceholder: '15 or older',
        deviceType: '3. Device Type',
        fps: '4. Frame Rate (FPS)',
        deviceModel: '5. Phone / Device Model',
        deviceModelPlaceholder: 'e.g. iPhone 15 Pro Max / ROG Phone 8',
        applicationType: '6. Application Type',
        position: '7. Desired Position',
        gameId: '8. Game ID',
        gameIdPlaceholder: 'e.g. 5123456789',
        evaluationMethod: '9. Evaluation Method',
        evalTrial: 'In-Game Trial',
        evalVideo: 'Send Gameplay Video',
        contactNumber: '10. Contact Number',
        contactNumberPlaceholder: 'WhatsApp number with country code',
        notes: '11. Additional Info (Player or Roster)',
        notesPlaceholder: 'Share tournament experience, K/D, or full roster member names...',
      },
      optionalTag: 'Optional',
      submitSolo: 'Submit SOLO Application',
      submitRoster: 'Submit ROSTER Application',
      submitting: 'Submitting Application...',
      successTitle: 'Application Recorded in JTx ESPORTS',
      successBody: 'Your application has been saved to the clan management database for review.',
      refCode: 'Reference ID',
      submitAnother: 'Submit Another Application',
      errors: {
        closed: 'Recruitment is currently closed. New submissions are disabled.',
        checklistRequired: 'You must confirm all seven recruitment requirements first.',
        ignRequired: 'Please enter your in-game name (at least 2 characters).',
        ageInvalid: 'Applicant age must be 15 or older.',
        androidFps: 'Android applicants must run at 90 or 120 FPS.',
        deviceModelRequired: 'Please specify your phone or device model.',
        generic: 'Unable to submit application. Please try again.',
      },
    },
    management: {
      title: 'CLAN MANAGEMENT & CONTACT',
      subtitle: 'Direct leadership overseeing scrims, tryouts, and official competitive rosters.',
      leaderTitle: 'LEADER',
      coLeaderTitle: 'CO-LEADER',
      contactLeader: 'Message Leader on WhatsApp',
      contactCoLeader: 'Message Co-Leader on WhatsApp',
      whatsappDirect: 'Management WhatsApp',
      noDirectLinks: 'Reach leadership through the official Organization Group or the application form.',
      ownerPortalBtn: 'Owner Admin Dashboard (QOBTAN GAMING)',
    },
    group: {
      title: 'OFFICIAL CLAN ORGANIZATION GROUP',
      description:
        'Join the official JTx ESPORTS organization group for scrim schedules, team practices, tournament brackets, and key announcements.',
      cta: 'Join JTx ESPORTS Org Group',
      disabledNotice: 'The organization group invite button is currently disabled by clan management.',
    },
    faq: {
      title: 'RECRUITMENT FAQ',
      subtitle: 'Quick answers to common questions before submitting your JTx ESPORTS application.',
      ctaPrompt: 'Ready to prove your skill on the roster?',
      ctaButton: 'Go to Application Form',
      items: [
        {
          num: '01',
          question: 'What are the age, device, and FPS requirements to apply?',
          answer:
            'Applicants must be 15 years or older. Android players must run at 90 or 120 FPS, while iPhone and PC players are eligible at 60–120 FPS depending on hardware. An in-game ID Card is also required upon acceptance.',
        },
        {
          num: '02',
          question: 'Can I apply as a SOLO player, or only as a full ROSTER?',
          answer:
            'Both tracks are open. SOLO players can apply for any available tactical role (IGL, FRAGGER, FREE MAN, or SUPPORTER), and full squads can select the ROSTER application type and list their lineup in the notes field.',
        },
        {
          num: '03',
          question: 'How does the tryout and evaluation process work?',
          answer:
            'In the application form, you choose between a live In-Game Trial with clan coordinators or submitting a Gameplay Video showcasing your mechanics, positioning, and squad communication.',
        },
        {
          num: '04',
          question: 'How long does review take and how will management contact me?',
          answer:
            'Leadership reviews applications regularly. Shortlisted applicants are contacted directly via the WhatsApp number provided in the form or coordinated through the official Organization Group.',
        },
        {
          num: '05',
          question: 'Do I need prior tournament experience or a strict K/D ratio?',
          answer:
            'While scrim and tournament experience is a strong plus, JTx ESPORTS prioritizes game sense, clear comms, discipline, and squad synergy over raw public-match K/D alone.',
        },
        {
          num: '06',
          question: 'What do accepted members receive after passing tryouts?',
          answer:
            'Accepted players gain access to daily and weekly scrims, scheduled coaching and VOD evaluations, finals lobbies, and competitive pathways into official JTx ESPORTS tournament rosters.',
        },
      ],
    },
    footer: {
      tagline: 'Professional Gaming | Teamwork | Competition',
      copyright: 'JTx ESPORTS - ALL RIGHTS RESERVED ©',
      adminLink: 'Owner Admin',
    },
    admin: {
      title: 'OWNER ADMIN DASHBOARD — QOBTAN GAMING',
      subtitle: 'Control recruitment status, review SOLO & ROSTER applications, and manage live WhatsApp links.',
      backToSite: 'Back to Website',
      logout: 'Sign Out',
      claimTitle: 'First-Run Owner Password Setup',
      claimDesc: 'Exclusive to clan owner QOBTAN GAMING. Create a strong password to lock and protect the dashboard.',
      claimHint: 'Your password is cryptographically hashed and stored on the server.',
      passwordLabel: 'Owner Password (min 8 characters)',
      confirmPasswordLabel: 'Confirm Password',
      claimBtn: 'Activate Owner Access',
      loginTitle: 'Owner Authentication',
      loginDesc: 'Enter the QOBTAN GAMING owner password to access protected management controls.',
      loginBtn: 'Sign In to Dashboard',
      tabs: {
        recruitment: 'Recruitment Status',
        applications: 'Applications',
        links: 'WhatsApp & Links',
      },
      recruitmentControl: {
        heading: 'Live Recruitment Switch',
        statusOpen: 'OPEN — Forms Accepting Submissions',
        statusClosed: 'CLOSED — Forms Locked',
        toggleToOpen: 'Open Recruitment',
        toggleToClosed: 'Close Recruitment',
        closedMsgArLabel: 'Closed Recruitment Message (Arabic)',
        closedMsgEnLabel: 'Closed Recruitment Message (English)',
        saveControl: 'Save Recruitment Settings',
        savedNotice: 'Saved to database and reflected live across the public site.',
      },
      apps: {
        heading: 'Submitted Applications (SOLO / ROSTER)',
        filterAll: 'All',
        filterSolo: 'SOLO',
        filterRoster: 'ROSTER',
        searchPlaceholder: 'Search IGN, device model, or ID...',
        statusAll: 'All Statuses',
        statusPending: 'Pending',
        statusAccepted: 'Accepted',
        statusRejected: 'Rejected',
        empty: 'No matching applications found.',
        accept: 'Accept',
        reject: 'Reject',
        resetPending: 'Set Pending',
        delete: 'Delete',
        details: {
          age: 'Age',
          device: 'Device',
          model: 'Model',
          role: 'Position',
          gameId: 'Game ID',
          eval: 'Evaluation',
          contact: 'Contact',
          notes: 'Notes',
          submitted: 'Submitted',
        },
      },
      linksPanel: {
        heading: 'WhatsApp & Management Link Controls',
        groupUrlLabel: 'Official WhatsApp Organization Group Link',
        groupUrlHint: 'Leave empty to automatically hide the group button with zero broken links.',
        groupEnableLabel: 'Enable & show Organization Group button publicly',
        leaderUrlLabel: 'LEADER Contact Link (QOBTAN GAMING)',
        leaderEnableLabel: 'Show Leader WhatsApp button',
        coLeaderUrlLabel: 'CO-LEADER Contact Link (MARVEL)',
        coLeaderEnableLabel: 'Show Co-Leader WhatsApp button',
        previewHeading: 'Live Button Preview Before Saving',
        saveBtn: 'Save Link Settings',
        resetBtn: 'Restore Defaults',
        hiddenPreview: 'Button hidden (disabled or empty URL)',
        invalidUrlError: 'Enter a valid HTTPS URL (e.g. https://chat.whatsapp.com/... or https://wa.me/...).',
      },
    },
  },
};
