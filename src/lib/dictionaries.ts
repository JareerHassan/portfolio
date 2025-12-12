type Dictionary = {
  [key: string]: {
    direction: 'ltr' | 'rtl';
    header: {
      home: string;
      about: string;
      skills: string;
      projects: string;
    };
    hero: {
      greeting: string;
      name: string;
      title: string;
      subtitle: string;
      contactBtn: string;
    };
    about: {
      title: string;
      p1: string;
      p2: string;
      p3: string;
    };
    skills: {
      title: string;
    };
    projects: {
      title: string;
      loadMore: string;
    };
    projectCards: {
      [key: string]: string;
    };
    footer: {
      copy: string;
    };
  };
};

export const dictionaries: Dictionary = {
  en: {
    direction: 'ltr',
    header: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
    },
    hero: {
      greeting: 'Hello, I am',
      name: 'John Doe',
      title: 'MERN Stack Developer',
      subtitle: 'I build immersive 3D web experiences.',
      contactBtn: 'Contact Me',
    },
    about: {
      title: 'About Me',
      p1: 'I am a passionate MERN stack developer with a strong focus on creating beautiful, functional, and user-friendly web applications. With a background in both design and development, I bring a unique perspective to every project.',
      p2: 'My expertise lies in building full-stack applications with React, Node.js, Express, and MongoDB. I am also proficient in modern technologies like Three.js for 3D graphics and Tailwind CSS for rapid UI development.',
      p3: 'I am always eager to learn new things and take on challenging projects that push my skills to the limit. I believe in the power of collaboration and am always open to new opportunities.',
    },
    skills: {
      title: 'Skills',
    },
    projects: {
      title: 'Projects',
      loadMore: 'Load More',
    },
    projectCards: {
      projectOneTitle: 'E-commerce Platform',
      projectOneDesc: 'A full-featured e-commerce site with product listings, cart, and checkout.',
      projectTwoTitle: 'Portfolio Website',
      projectTwoDesc: 'A personal portfolio to showcase projects and skills.',
      projectThreeTitle: '3D Product Visualizer',
      projectThreeDesc: 'An interactive 3D model viewer for e-commerce products.',
      projectFourTitle: 'Real-time Chat App',
      projectFourDesc: 'A chat application using WebSockets for real-time communication.',
      projectFiveTitle: 'Task Management App',
      projectFiveDesc: 'A collaborative task manager with boards and lists.',
      projectSixTitle: 'Blog Platform',
      projectSixDesc: 'A modern blogging platform with a rich text editor.',
    },
    footer: {
      copy: '© 2024 John Doe. All rights reserved.',
    },
  },
  de: {
    direction: 'ltr',
    header: {
      home: 'Start',
      about: 'Über Mich',
      skills: 'Fähigkeiten',
      projects: 'Projekte',
    },
    hero: {
      greeting: 'Hallo, ich bin',
      name: 'John Doe',
      title: 'MERN Stack Entwickler',
      subtitle: 'Ich erstelle immersive 3D-Weberlebnisse.',
      contactBtn: 'Kontakt',
    },
    about: {
      title: 'Über Mich',
      p1: 'Ich bin ein leidenschaftlicher MERN-Stack-Entwickler mit einem starken Fokus auf die Erstellung schöner, funktionaler und benutzerfreundlicher Webanwendungen. Mit einem Hintergrund in Design und Entwicklung bringe ich eine einzigartige Perspektive in jedes Projekt ein.',
      p2: 'Meine Expertise liegt in der Erstellung von Full-Stack-Anwendungen mit React, Node.js, Express und MongoDB. Ich bin auch in modernen Technologien wie Three.js für 3D-Grafiken und Tailwind CSS für die schnelle UI-Entwicklung versiert.',
      p3: 'Ich bin immer bestrebt, neue Dinge zu lernen und herausfordernde Projekte anzunehmen, die meine Fähigkeiten an ihre Grenzen bringen. Ich glaube an die Kraft der Zusammenarbeit und bin immer offen für neue Möglichkeiten.',
    },
    skills: {
      title: 'Fähigkeiten',
    },
    projects: {
      title: 'Projekte',
      loadMore: 'Mehr laden',
    },
    projectCards: {
      projectOneTitle: 'E-Commerce-Plattform',
      projectOneDesc: 'Eine voll funktionsfähige E-Commerce-Website mit Produktlisten, Warenkorb und Kasse.',
      projectTwoTitle: 'Portfolio-Website',
      projectTwoDesc: 'Ein persönliches Portfolio zur Präsentation von Projekten und Fähigkeiten.',
      projectThreeTitle: '3D-Produktvisualisierer',
      projectThreeDesc: 'Ein interaktiver 3D-Modellbetrachter für E-Commerce-Produkte.',
      projectFourTitle: 'Echtzeit-Chat-App',
      projectFourDesc: 'Eine Chat-Anwendung, die WebSockets für die Echtzeitkommunikation verwendet.',
      projectFiveTitle: 'Aufgabenverwaltungs-App',
      projectFiveDesc: 'Ein kollaborativer Aufgabenmanager mit Boards und Listen.',
      projectSixTitle: 'Blog-Plattform',
      projectSixDesc: 'Eine moderne Blogging-Plattform mit einem Rich-Text-Editor.',
    },
    footer: {
      copy: '© 2024 John Doe. Alle Rechte vorbehalten.',
    },
  },
  ar: {
    direction: 'rtl',
    header: {
      home: 'الرئيسية',
      about: 'عني',
      skills: 'المهارات',
      projects: 'المشاريع',
    },
    hero: {
      greeting: 'مرحباً، أنا',
      name: 'جون دو',
      title: 'مطور MERN Stack',
      subtitle: 'أبني تجارب ويب ثلاثية الأبعاد غامرة.',
      contactBtn: 'اتصل بي',
    },
    about: {
      title: 'عني',
      p1: 'أنا مطور MERN stack شغوف ولدي تركيز قوي على إنشاء تطبيقات ويب جميلة وعملية وسهلة الاستخدام. بخلفية في كل من التصميم والتطوير، أقدم منظورًا فريدًا لكل مشروع.',
      p2: 'تكمن خبرتي في بناء تطبيقات full-stack باستخدام React و Node.js و Express و MongoDB. أنا أيضًا بارع في التقنيات الحديثة مثل Three.js للرسومات ثلاثية الأبعاد و Tailwind CSS لتطوير واجهة المستخدم بسرعة.',
      p3: 'أنا حريص دائمًا على تعلم أشياء جديدة وخوض مشاريع صعبة تدفع مهاراتي إلى أقصى الحدود. أؤمن بقوة التعاون ومستعد دائمًا لفرص جديدة.',
    },
    skills: {
      title: 'المهارات',
    },
    projects: {
      title: 'المشاريع',
      loadMore: 'تحميل المزيد',
    },
    projectCards: {
      projectOneTitle: 'منصة تجارة إلكترونية',
      projectOneDesc: 'موقع تجارة إلكترونية كامل الميزات مع قوائم المنتجات وعربة التسوق والدفع.',
      projectTwoTitle: 'موقع محفظة أعمال',
      projectTwoDesc: 'محفظة شخصية لعرض المشاريع والمهارات.',
      projectThreeTitle: 'متخيل منتج ثلاثي الأبعاد',
      projectThreeDesc: 'عارض نماذج ثلاثي الأبعاد تفاعلي لمنتجات التجارة الإلكترونية.',
      projectFourTitle: 'تطبيق دردشة في الوقت الحقيقي',
      projectFourDesc: 'تطبيق دردشة يستخدم WebSockets للتواصل في الوقت الفعلي.',
      projectFiveTitle: 'تطبيق إدارة المهام',
      projectFiveDesc: 'مدير مهام تعاوني مع لوحات وقوائم.',
      projectSixTitle: 'منصة تدوين',
      projectSixDesc: 'منصة تدوين حديثة مع محرر نصوص غني.',
    },
    footer: {
      copy: '© 2024 جون دو. جميع الحقوق محفوظة.',
    },
  },
  ur: {
    direction: 'rtl',
    header: {
      home: 'گھر',
      about: 'میرے بارے میں',
      skills: 'مہارتیں',
      projects: 'پروجیکٹس',
    },
    hero: {
      greeting: 'ہیلو، میں ہوں',
      name: 'جان ڈو',
      title: 'MERN اسٹیک ڈویلپر',
      subtitle: 'میں عمیق 3D ویب تجربات بناتا ہوں۔',
      contactBtn: 'مجھ سے رابطہ کریں',
    },
    about: {
      title: 'میرے بارے میں',
      p1: 'میں ایک پرجوش MERN اسٹیک ڈویلپر ہوں جس کی توجہ خوبصورت، فعال، اور صارف دوست ویب ایپلیکیشنز بنانے پر ہے۔ ڈیزائن اور ڈویلپمنٹ دونوں میں پس منظر کے ساتھ، میں ہر پروجیکٹ میں ایک منفرد نقطہ نظر لاتا ہوں۔',
      p2: 'میری مہارت React, Node.js, Express, اور MongoDB کے ساتھ فل اسٹیک ایپلیکیشنز بنانے میں ہے۔ میں 3D گرافکس کے لیے Three.js اور تیز UI ڈویلپمنٹ کے لیے Tailwind CSS جیسی جدید ٹیکنالوجیز میں بھی ماہر ہوں۔',
      p3: 'میں ہمیشہ نئی چیزیں سیکھنے اور چیلنجنگ پروجیکٹس لینے کا خواہشمند رہتا ہوں جو میری صلاحیتوں کو حد تک پہنچاتے ہیں۔ میں تعاون کی طاقت پر یقین رکھتا ہوں اور ہمیشہ نئے مواقع کے لیے کھلا رہتا ہوں۔',
    },
    skills: {
      title: 'مہارتیں',
    },
    projects: {
      title: 'پروجیکٹس',
      loadMore: 'مزید لوڈ کریں',
    },
    projectCards: {
      projectOneTitle: 'ای کامرس پلیٹ فارم',
      projectOneDesc: 'مصنوعات کی فہرستوں، کارٹ، اور چیک آؤٹ کے ساتھ ایک مکمل خصوصیات والی ای کامرس سائٹ۔',
      projectTwoTitle: 'پورٹ فولیو ویب سائٹ',
      projectTwoDesc: 'پروجیکٹس اور مہارتوں کی نمائش کے لیے ایک ذاتی پورٹ فولیو۔',
      projectThreeTitle: '3D پروڈکٹ ویژولائزر',
      projectThreeDesc: 'ای کامرس مصنوعات کے لیے ایک انٹرایکٹو 3D ماڈل ویور۔',
      projectFourTitle: 'ریئل ٹائم چیٹ ایپ',
      projectFourDesc: 'ریئل ٹائم مواصلات کے لیے WebSockets کا استعمال کرتے ہوئے ایک چیٹ ایپلیکیشن۔',
      projectFiveTitle: 'ٹاسک مینجمنٹ ایپ',
      projectFiveDesc: 'بورڈز اور فہرستوں کے ساتھ ایک باہمی تعاون پر مبنی ٹاسک مینیجر۔',
      projectSixTitle: 'بلاگ پلیٹ فارم',
      projectSixDesc: 'ایک جدید بلاگنگ پلیٹ فارم جس میں ایک بھرپور ٹیکسٹ ایڈیٹر ہے۔',
    },
    footer: {
      copy: '© 2024 جان ڈو. جملہ حقوق محفوظ ہیں.',
    },
  },
};

export type Language = keyof typeof dictionaries;
