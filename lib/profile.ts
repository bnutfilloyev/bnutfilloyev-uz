import { EMAIL, NAME } from './site'

type Link = { text: string; href: string }
export type Item = { title: string; meta?: string; text: string; links?: Link[] }
export type Row = { when: string; what: string; where: string }

export type Profile = {
  lang: 'en' | 'uz' | 'ru'
  path: '/about' | '/uz' | '/ru'
  title: string
  description: string
  name: string
  /** Self-contained sentences: each one still makes sense when it is quoted alone. */
  lead: string[]
  facts: [string, string][]
  updated: string
  work: { heading: string; items: Item[] }
  more: { heading: string; intro: string }
  career: { heading: string; rows: Row[] }
  education: { heading: string; rows: Row[] }
  awards: { heading: string; items: { text: string; href?: string }[] }
  talks: { heading: string; items: Item[] }
  questions: { heading: string; items: { q: string; a: string }[] }
  bio: { heading: string; intro: string; text: string }
  contact: { heading: string; text: string }
  otherLangs: string
}

const MYID = 'https://myid.uz/en/'
const REPO = 'https://github.com/bnutfilloyev'
const INHA = 'https://inha.uz/student/iut-students-took-1st-and-2nd-place-in-the-computer-vision-ai-challenge-hackathon/'
const GDG = 'https://gdg.community.dev/events/details/google-gdg-tashkent-presents-io-extended-tashkent-web-edition-22/'
const MLC = 'https://t.me/mlc_uz/203'
const TECHSTARS = 'https://week.techstarsuzbekistan.uz/en'

export const en: Profile = {
  lang: 'en',
  path: '/about',
  title: 'Bekhruz Nutfilloev (Bexruz Nutfilloyev), Lead AI Engineer',
  description:
    'Who is Bekhruz Nutfilloev? Lead AI Engineer at AI Implementation Group in Tashkent, before that a core engineer on MyID and PalmID. Work, career, talks.',
  name: NAME.en,
  lead: [
    'Bekhruz Nutfilloev is Lead AI Engineer at AI Implementation Group (AIIG) in Tashkent, Uzbekistan. His name is also written Bexruz Nutfilloyev in Uzbek and Бехруз Нутфиллоев in Russian.',
    'From November 2021 to January 2025 Bekhruz Nutfilloev worked at UZINFOCOM as a machine learning engineer and researcher. He was a core engineer on MyID, the face verification service used by banks and payment services in Uzbekistan, and on PalmID, a palm vein recognition SDK.',
    'His subject is what happens to face and palm recognition after it leaves the lab: liveness detection, thresholds, edge devices and the people the system locks out by mistake.',
  ],
  facts: [
    ['Name', 'Bekhruz Nutfilloev, Bexruz Nutfilloyev, Бехруз Нутфиллоев'],
    ['Role', 'Lead AI Engineer, AI Implementation Group (AIIG), since January 2025'],
    ['Based in', 'Tashkent, Uzbekistan'],
    ['Works on', 'Face and palm recognition, liveness detection, computer vision, edge AI, semantic search'],
    ['Before', 'UZINFOCOM (MyID, PalmID), Proxora Global, Robocontest.uz, TASS Vision, TTSUzbekistan'],
    ['Studied', 'Software engineering at TUIT, artificial intelligence at Innopolis University'],
  ],
  updated: 'Updated 30 December 2026',
  work: {
    heading: 'Work',
    items: [
      {
        title: 'MyID, face verification',
        meta: 'UZINFOCOM, 2021 to 2025, core engineer',
        text: 'MyID is a biometric identification service developed by UZINFOCOM. According to myid.uz it has more than 19 million users and connects 31 commercial banks and 31 payment systems. Bekhruz Nutfilloev worked on its face recognition pipeline and on liveness detection. In that period the load grew to more than 10 million verifications a month, with 99.7% accuracy, answers in under 200 ms and 98.5% anti-spoofing accuracy. Tools: PyTorch, ArcFace, ONNX, C/C++, TensorRT, FAISS.',
        links: [{ text: 'myid.uz', href: MYID }],
      },
      {
        title: 'PalmID, palm vein recognition',
        meta: 'UZINFOCOM, 2022 to 2024, core engineer',
        text: 'PalmID recognises a person by the veins under the skin of the palm, which only near-infrared light can show. The work was a C/C++ SDK for small devices, with inference 60% faster after moving to ONNX and TensorRT and with models kept AES-256 encrypted on the device.',
      },
      {
        title: 'Candidate matching',
        meta: 'AI Implementation Group, 2025 to 2026',
        text: 'A search system that finds people by meaning in a database of 1.6 million students and answers in 3 to 5 seconds. Built with LaBSE multilingual embeddings, LangGraph and Qdrant.',
      },
      {
        title: 'Bitta dubl, a 3D film for the browser',
        meta: 'Personal project, December 2026',
        text: '“Bitta dubl” is Uzbek for “one take”. It is a 3D film that plays in the browser as you scroll, in one unbroken camera move through twelve sets. Bekhruz Nutfilloev made it as a gift for the Uzbek film director Sarvar Karimov. The sets were modelled and lit in Blender; the browser part uses Three.js, GLSL and Web Audio.',
        links: [
          { text: 'Watch the film', href: 'https://sk.bnutfilloyev.uz' },
          { text: 'Source code', href: `${REPO}/bitta-dubl` },
        ],
      },
      {
        title: 'Robocontest.uz',
        meta: 'Lead AI Engineer, January to September 2025',
        text: 'Computer vision for a robotics competition with more than 500 participants: real-time object detection and tracking on embedded hardware.',
        links: [{ text: 'robocontest.uz', href: 'https://robocontest.uz' }],
      },
      {
        title: 'Open source',
        text: 'crt-c100-python is a Python library for the CRT C100-B11 bill acceptor that speaks the CCNet protocol directly over serial, without the vendor’s closed driver. Chest X-ray pneumonia detection is an EfficientNetB0 model exported to ONNX, with a FastAPI backend and a React front end.',
        links: [
          { text: 'crt-c100-python', href: `${REPO}/crt-c100-python` },
          { text: 'Chest X-ray detection', href: `${REPO}/chest-xray-pneumonia-detection` },
        ],
      },
    ],
  },
  more: { heading: 'Products and sites he has shipped', intro: 'All of these are live.' },
  career: {
    heading: 'Career',
    rows: [
      { when: 'January 2025 to now', what: 'Lead AI Engineer', where: 'AI Implementation Group, Tashkent' },
      { when: 'January to September 2025', what: 'Lead AI Engineer', where: 'Robocontest.uz' },
      { when: 'September 2024 to November 2025', what: 'CEO and founder', where: 'Proxora Global LLC' },
      { when: 'November 2021 to January 2025', what: 'Machine Learning Engineer and Researcher', where: 'UZINFOCOM' },
      { when: 'May to August 2021', what: 'Computer Vision Engineer', where: 'TASS Vision' },
      { when: 'January to July 2021', what: 'Machine Learning Engineer Intern', where: 'TTSUzbekistan' },
    ],
  },
  education: {
    heading: 'Education',
    rows: [
      { when: '2020 to 2024', what: 'B.Sc. Software Engineering', where: 'Tashkent University of Information Technologies (TUIT)' },
      { when: '2022 to 2023', what: 'B.Eng. Artificial Intelligence', where: 'Innopolis University' },
    ],
  },
  awards: {
    heading: 'Competitions',
    items: [
      { text: 'Winner, World AI & Data Challenge' },
      { text: 'Winner, Open Data Challenge Uzbekistan' },
      { text: 'Winner, Voice AI Challenge 2021' },
      { text: 'Second prize, Computer Vision AI Challenge at TUIT, 2022, team Neural Hardwork', href: INHA },
    ],
  },
  talks: {
    heading: 'Talks',
    items: [
      {
        title: '99.9% in the Lab. 19 Million in Real Life.',
        meta: 'ML Gap, Techstars Startup Week Tashkent, 24 November 2026',
        text: 'How biometric systems are built, tested and defended, and why a good metric is not a good product.',
        links: [{ text: 'Slides and text', href: '/mlgap' }, { text: 'Event page', href: TECHSTARS }],
      },
      {
        title: 'Optimization in Machine Learning',
        meta: 'ML Community Uzbekistan, 4 March 2023',
        text: 'A lecture on faster inference and training with ONNX Runtime, Elasticsearch and TorchServe.',
        links: [{ text: 'Post about the lecture', href: MLC }],
      },
      {
        title: 'I/O Extended Tashkent',
        meta: 'GDG Tashkent, 2022',
        text: 'Speaker at the web edition.',
        links: [{ text: 'Event page', href: GDG }],
      },
    ],
  },
  questions: {
    heading: 'Questions',
    items: [
      {
        q: 'Did Bekhruz Nutfilloev create MyID?',
        a: 'MyID is a product of UZINFOCOM. Bekhruz Nutfilloev was one of the core engineers on its face recognition pipeline and liveness detection between 2021 and 2025.',
      },
      {
        q: 'Is it Bekhruz Nutfilloev or Bexruz Nutfilloyev?',
        a: 'Both are the same person. Bexruz Nutfilloyev is the Uzbek spelling, Bekhruz Nutfilloev is the one he uses in English, and Бехруз Нутфиллоев is the Russian one. On every platform his handle is bnutfilloyev.',
      },
      {
        q: 'Can I hire him or invite him to speak?',
        a: `Yes. Bekhruz Nutfilloev is open to new projects, collaborations and full-time roles, and he speaks about biometrics and machine learning in production. Write to ${EMAIL} or to @bnutfilloyev on Telegram.`,
      },
    ],
  },
  bio: {
    heading: 'Short bio for organisers',
    intro: 'Copy it as it is.',
    text: 'Bekhruz Nutfilloev is Lead AI Engineer at AI Implementation Group in Tashkent. Before that he was a core engineer on MyID and PalmID at UZINFOCOM, where he worked on face recognition, liveness detection and palm vein recognition. He talks about the gap between a good metric and a system that millions of people have to live with.',
  },
  contact: { heading: 'Contact', text: 'Email is best for work. Telegram is fastest.' },
  otherLangs: 'This page in other languages',
}

export const uz: Profile = {
  lang: 'uz',
  path: '/uz',
  title: 'Bexruz Nutfilloyev, yetakchi AI muhandisi, Toshkent',
  description:
    'Bexruz Nutfilloyev kim? AI Implementation Group kompaniyasining yetakchi AI muhandisi, avval UZINFOCOMda MyID va PalmID ustida ishlagan. Ishlari va aloqa.',
  name: NAME.uz,
  lead: [
    'Bexruz Nutfilloyev Toshkentdagi AI Implementation Group (AIIG) kompaniyasida yetakchi AI muhandisi (Lead AI Engineer) boʻlib ishlaydi. Ismi inglizcha Bekhruz Nutfilloev, ruscha Бехруз Нутфиллоев deb yoziladi.',
    'Bexruz Nutfilloyev 2021-yil noyabrdan 2025-yil yanvargacha UZINFOCOMda mashinaviy oʻrganish muhandisi va tadqiqotchi boʻlib ishlagan. U Oʻzbekistondagi banklar va toʻlov xizmatlari foydalanadigan MyID (shaxsni yuz orqali tasdiqlash tizimi) hamda kaft tomirlari orqali tanish tizimi PalmID ustida ishlagan asosiy muhandislardan biri.',
    'Uning asosiy mavzusi — yuz va kaftni tanish tizimlari laboratoriyadan chiqqandan keyin qanday ishlashi: hayotiylikni tekshirish (liveness), chegara qiymati (threshold), kichik qurilmalar va tizim adashib oʻtkazmay qoʻygan odamlar.',
  ],
  facts: [
    ['Ismi', 'Bexruz Nutfilloyev, Bekhruz Nutfilloev, Бехруз Нутфиллоев'],
    ['Lavozimi', 'Yetakchi AI muhandisi, AI Implementation Group (AIIG), 2025-yil yanvardan beri'],
    ['Shahri', 'Toshkent, Oʻzbekiston'],
    ['Sohasi', 'Yuz va kaftni tanish, liveness, kompyuter koʻrishi, edge AI, semantik qidiruv'],
    ['Avvalgi ish joylari', 'UZINFOCOM (MyID, PalmID), Proxora Global, Robocontest.uz, TASS Vision, TTSUzbekistan'],
    ['Taʼlimi', 'TATU: dasturiy injiniring; Innopolis universiteti: sunʼiy intellekt'],
  ],
  updated: '2026-yil 30-dekabrda yangilangan',
  work: {
    heading: 'Ishlari',
    items: [
      {
        title: 'MyID, shaxsni yuz orqali tasdiqlash',
        meta: 'UZINFOCOM, 2021–2025, asosiy muhandislardan biri',
        text: 'MyID — UZINFOCOM ishlab chiqqan biometrik identifikatsiya xizmati. myid.uz maʼlumotiga koʻra, uning 19 milliondan ortiq foydalanuvchisi bor, unga 31 ta tijorat banki va 31 ta toʻlov tizimi ulangan. Bexruz Nutfilloyev yuzni tanish va hayotiylikni tekshirish qismida ishlagan. Oʻsha davrda tekshiruvlar soni oyiga 10 milliondan oshgan: aniqlik 99,7%, javob vaqti 200 millisekunddan kam, soxta yuzlarni aniqlash darajasi 98,5%. Vositalar: PyTorch, ArcFace, ONNX, C/C++, TensorRT, FAISS.',
        links: [{ text: 'myid.uz', href: 'https://myid.uz/uz/' }],
      },
      {
        title: 'PalmID, kaft tomirlari orqali tanish',
        meta: 'UZINFOCOM, 2022–2024, asosiy muhandislardan biri',
        text: 'PalmID odamni kaft terisi ostidagi tomirlardan taniydi. Ularni faqat yaqin infraqizil nurda koʻrish mumkin. Bu kichik qurilmalar uchun C/C++ SDK boʻlib, ONNX va TensorRT yordamida 60% ga tezlashtirilgan, modellar esa qurilmada AES-256 bilan shifrlangan holda saqlanadi.',
      },
      {
        title: 'Nomzodlarni qidirish tizimi',
        meta: 'AI Implementation Group, 2025–2026',
        text: '1,6 million talabadan iborat bazadan odamni kalit soʻz emas, maʼno boʻyicha topadigan tizim. Javob 3–5 soniyada chiqadi. Koʻp tilli LaBSE embeddinglari, LangGraph va Qdrant ishlatilgan.',
      },
      {
        title: 'Bitta dubl, brauzerdagi 3D film',
        meta: 'Shaxsiy loyiha, 2026-yil dekabr',
        text: '“Bitta dubl” — sahifani pastga aylantirganingiz sari davom etadigan 3D film. Kamera oʻn ikkita sahnadan bitta uzluksiz kadrda oʻtadi. Bexruz Nutfilloyev uni rejissyor Sarvar Karimovga sovgʻa qilib yasagan. Sahnalar Blenderda yasalgan, brauzer qismi Three.js, GLSL va Web Audio bilan yozilgan.',
        links: [
          { text: 'Filmni koʻrish', href: 'https://sk.bnutfilloyev.uz' },
          { text: 'Kodi', href: `${REPO}/bitta-dubl` },
        ],
      },
      {
        title: 'Robocontest.uz',
        meta: 'Yetakchi AI muhandisi, 2025-yil yanvar–sentabr',
        text: '500 dan ortiq ishtirokchi qatnashgan robototexnika musobaqasi uchun kompyuter koʻrishi: kichik qurilmada real vaqtda obyektlarni aniqlash va kuzatish.',
        links: [{ text: 'robocontest.uz', href: 'https://robocontest.uz' }],
      },
      {
        title: 'Ochiq kodli loyihalar',
        text: 'crt-c100-python — CRT C100-B11 kupyura qabul qilgichi uchun Python kutubxonasi. U qurilma bilan CCNet protokoli orqali toʻgʻridan-toʻgʻri ishlaydi, ishlab chiqaruvchining yopiq drayveri kerak emas. Koʻkrak qafasi rentgenida pnevmoniyani aniqlash loyihasi ONNX formatidagi EfficientNetB0 modeli, FastAPI va React asosida yozilgan.',
        links: [
          { text: 'crt-c100-python', href: `${REPO}/crt-c100-python` },
          { text: 'Rentgen loyihasi', href: `${REPO}/chest-xray-pneumonia-detection` },
        ],
      },
    ],
  },
  more: { heading: 'Ishga tushirgan mahsulotlari va saytlari', intro: 'Hammasi hozir ishlab turibdi.' },
  career: {
    heading: 'Ish tajribasi',
    rows: [
      { when: '2025-yil yanvardan hozirgacha', what: 'Yetakchi AI muhandisi', where: 'AI Implementation Group, Toshkent' },
      { when: '2025-yil yanvar–sentabr', what: 'Yetakchi AI muhandisi', where: 'Robocontest.uz' },
      { when: '2024-yil sentabr – 2025-yil noyabr', what: 'Asoschi va direktor', where: 'Proxora Global LLC' },
      { when: '2021-yil noyabr – 2025-yil yanvar', what: 'Mashinaviy oʻrganish muhandisi va tadqiqotchi', where: 'UZINFOCOM' },
      { when: '2021-yil may–avgust', what: 'Kompyuter koʻrishi muhandisi', where: 'TASS Vision' },
      { when: '2021-yil yanvar–iyul', what: 'Mashinaviy oʻrganish boʻyicha amaliyotchi', where: 'TTSUzbekistan' },
    ],
  },
  education: {
    heading: 'Taʼlim',
    rows: [
      { when: '2020–2024', what: 'Dasturiy injiniring, bakalavr', where: 'Toshkent axborot texnologiyalari universiteti (TATU)' },
      { when: '2022–2023', what: 'Sunʼiy intellekt, bakalavr', where: 'Innopolis universiteti' },
    ],
  },
  awards: {
    heading: 'Tanlovlar',
    items: [
      { text: 'World AI & Data Challenge gʻolibi' },
      { text: 'Open Data Challenge Uzbekistan gʻolibi' },
      { text: 'Voice AI Challenge 2021 gʻolibi' },
      { text: 'Computer Vision AI Challenge, TATU, 2022, ikkinchi oʻrin, Neural Hardwork jamoasi', href: INHA },
    ],
  },
  talks: {
    heading: 'Maʼruzalari',
    items: [
      {
        title: '99.9% in the Lab. 19 Million in Real Life.',
        meta: 'ML Gap, Techstars Startup Week Tashkent, 2026-yil 24-noyabr',
        text: 'Biometrik tizimlar qanday quriladi, sinaladi va himoya qilinadi, nega yaxshi koʻrsatkich hali yaxshi mahsulot degani emas.',
        links: [{ text: 'Slaydlar va matn (inglizcha)', href: '/mlgap' }, { text: 'Tadbir sahifasi', href: TECHSTARS }],
      },
      {
        title: 'Mashinaviy oʻrganishda optimallashtirish',
        meta: 'ML Community Uzbekistan, 2023-yil 4-mart',
        text: 'ONNX Runtime, Elasticsearch va TorchServe yordamida modellarni tezlashtirish haqida maʼruza.',
        links: [{ text: 'Maʼruza haqida post', href: MLC }],
      },
      {
        title: 'I/O Extended Tashkent',
        meta: 'GDG Tashkent, 2022-yil',
        text: 'Web Edition tadbirida maʼruzachi.',
        links: [{ text: 'Tadbir sahifasi', href: GDG }],
      },
    ],
  },
  questions: {
    heading: 'Savol-javob',
    items: [
      {
        q: 'MyID tizimini Bexruz Nutfilloyev yaratganmi?',
        a: 'MyID — UZINFOCOM mahsuloti. Bexruz Nutfilloyev 2021–2025-yillarda uning yuzni tanish va hayotiylikni tekshirish qismida ishlagan asosiy muhandislardan biri.',
      },
      {
        q: 'Bexruz Nutfilloyev va Bekhruz Nutfilloev bitta odammi?',
        a: 'Ha. Bexruz Nutfilloyev — oʻzbekcha yozilishi, Bekhruz Nutfilloev — inglizcha matnlarda ishlatadigan shakli, Бехруз Нутфиллоев — ruschasi. Barcha ijtimoiy tarmoqlarda uning foydalanuvchi nomi bir xil: bnutfilloyev.',
      },
      {
        q: 'Uni loyihaga yoki maʼruzaga taklif qilsa boʻladimi?',
        a: `Ha. Bexruz Nutfilloyev yangi loyihalar, hamkorlik va doimiy ish takliflarini koʻrib chiqadi, biometriya va real mahsulotlardagi mashinaviy oʻrganish haqida maʼruza qiladi. ${EMAIL} manziliga yoki Telegramda @bnutfilloyev ga yozing.`,
      },
    ],
  },
  bio: {
    heading: 'Tashkilotchilar uchun qisqa maʼlumot',
    intro: 'Shu holicha nusxa olsangiz boʻladi.',
    text: 'Bexruz Nutfilloyev — Toshkentdagi AI Implementation Group kompaniyasida yetakchi AI muhandisi. Avval UZINFOCOMda MyID va PalmID ustida ishlagan asosiy muhandislardan biri boʻlgan: yuzni tanish, hayotiylikni tekshirish va kaft tomirlari orqali tanish bilan shugʻullangan. U yaxshi koʻrsatkich bilan millionlab odam foydalanadigan tizim orasidagi farq haqida gapiradi.',
  },
  contact: { heading: 'Aloqa', text: 'Ish boʻyicha emailga, tez javob kerak boʻlsa Telegramga yozing.' },
  otherLangs: 'Bu sahifa boshqa tillarda',
}

export const ru: Profile = {
  lang: 'ru',
  path: '/ru',
  title: 'Бехруз Нутфиллоев, ведущий AI-инженер, Ташкент',
  description:
    'Кто такой Бехруз Нутфиллоев? Ведущий AI-инженер в AI Implementation Group, раньше один из ключевых инженеров MyID и PalmID в UZINFOCOM. Проекты, контакты.',
  name: NAME.ru,
  lead: [
    'Бехруз Нутфиллоев работает ведущим AI-инженером (Lead AI Engineer) в компании AI Implementation Group (AIIG) в Ташкенте. По-английски его имя пишут Bekhruz Nutfilloev, по-узбекски Bexruz Nutfilloyev.',
    'С ноября 2021 по январь 2025 года Бехруз Нутфиллоев работал в UZINFOCOM инженером и исследователем по машинному обучению. Он был одним из ключевых инженеров MyID, сервиса подтверждения личности по лицу, которым пользуются банки и платёжные сервисы Узбекистана, и PalmID, системы распознавания по венам ладони.',
    'Его тема — что происходит с распознаванием лица и ладони за пределами лаборатории: проверка живости (liveness), порог принятия решения, работа на небольших устройствах и люди, которых система по ошибке не пустила.',
  ],
  facts: [
    ['Имя', 'Бехруз Нутфиллоев, Bekhruz Nutfilloev, Bexruz Nutfilloyev'],
    ['Должность', 'Ведущий AI-инженер, AI Implementation Group (AIIG), с января 2025 года'],
    ['Город', 'Ташкент, Узбекистан'],
    ['Чем занимается', 'Распознавание лица и ладони, liveness, компьютерное зрение, edge AI, семантический поиск'],
    ['Раньше', 'UZINFOCOM (MyID, PalmID), Proxora Global, Robocontest.uz, TASS Vision, TTSUzbekistan'],
    ['Образование', 'Программная инженерия в ТУИТ, искусственный интеллект в Университете Иннополис'],
  ],
  updated: 'Обновлено 30 декабря 2026 года',
  work: {
    heading: 'Проекты',
    items: [
      {
        title: 'MyID, подтверждение личности по лицу',
        meta: 'UZINFOCOM, 2021–2025, один из ключевых инженеров',
        text: 'MyID — сервис биометрической идентификации, разработанный UZINFOCOM. По данным myid.uz, у него более 19 миллионов пользователей, к нему подключены 31 коммерческий банк и 31 платёжная система. Бехруз Нутфиллоев занимался распознаванием лиц и проверкой живости. В те годы число проверок превысило 10 миллионов в месяц: точность 99,7%, время ответа менее 200 мс, точность распознавания подделок 98,5%. Инструменты: PyTorch, ArcFace, ONNX, C/C++, TensorRT, FAISS.',
        links: [{ text: 'myid.uz', href: 'https://myid.uz/' }],
      },
      {
        title: 'PalmID, распознавание по венам ладони',
        meta: 'UZINFOCOM, 2022–2024, один из ключевых инженеров',
        text: 'PalmID узнаёт человека по венам под кожей ладони: их видно только в ближнем инфракрасном свете. Это C/C++ SDK для небольших устройств. После перехода на ONNX и TensorRT модели стали работать на 60% быстрее, на устройстве они хранятся в зашифрованном виде (AES-256).',
      },
      {
        title: 'Поиск кандидатов',
        meta: 'AI Implementation Group, 2025–2026',
        text: 'Система ищет людей по смыслу запроса, а не по ключевым словам, в базе из 1,6 миллиона студентов и отвечает за 3–5 секунд. Сделана на LangGraph и Qdrant, с многоязычными эмбеддингами LaBSE.',
      },
      {
        title: 'Bitta dubl, 3D-фильм в браузере',
        meta: 'Личный проект, декабрь 2026 года',
        text: '«Bitta dubl» по-узбекски значит «один дубль». Это 3D-фильм, который идёт, пока вы прокручиваете страницу: камера без единой склейки проходит через двенадцать декораций. Бехруз Нутфиллоев сделал его в подарок режиссёру Сарвару Каримову. Декорации созданы в Blender, браузерная часть написана на Three.js, GLSL и Web Audio.',
        links: [
          { text: 'Смотреть фильм', href: 'https://sk.bnutfilloyev.uz' },
          { text: 'Исходный код', href: `${REPO}/bitta-dubl` },
        ],
      },
      {
        title: 'Robocontest.uz',
        meta: 'Ведущий AI-инженер, январь–сентябрь 2025 года',
        text: 'Компьютерное зрение для соревнований по робототехнике, где участвовало более 500 человек: обнаружение и отслеживание объектов в реальном времени на встраиваемых устройствах.',
        links: [{ text: 'robocontest.uz', href: 'https://robocontest.uz' }],
      },
      {
        title: 'Открытый код',
        text: 'crt-c100-python — библиотека на Python для купюроприёмника CRT C100-B11. Она работает с устройством напрямую по протоколу CCNet, закрытый драйвер производителя не нужен. Ещё один проект находит признаки пневмонии на рентгене грудной клетки: модель EfficientNetB0 в формате ONNX, FastAPI и React.',
        links: [
          { text: 'crt-c100-python', href: `${REPO}/crt-c100-python` },
          { text: 'Проект по рентгену', href: `${REPO}/chest-xray-pneumonia-detection` },
        ],
      },
    ],
  },
  more: { heading: 'Запущенные продукты и сайты', intro: 'Все они сейчас работают.' },
  career: {
    heading: 'Опыт работы',
    rows: [
      { when: 'С января 2025 года', what: 'Ведущий AI-инженер', where: 'AI Implementation Group, Ташкент' },
      { when: 'Январь–сентябрь 2025', what: 'Ведущий AI-инженер', where: 'Robocontest.uz' },
      { when: 'Сентябрь 2024 – ноябрь 2025', what: 'Основатель и директор', where: 'Proxora Global LLC' },
      { when: 'Ноябрь 2021 – январь 2025', what: 'Инженер и исследователь по машинному обучению', where: 'UZINFOCOM' },
      { when: 'Май–август 2021', what: 'Инженер по компьютерному зрению', where: 'TASS Vision' },
      { when: 'Январь–июль 2021', what: 'Стажёр по машинному обучению', where: 'TTSUzbekistan' },
    ],
  },
  education: {
    heading: 'Образование',
    rows: [
      { when: '2020–2024', what: 'Программная инженерия, бакалавр', where: 'Ташкентский университет информационных технологий (ТУИТ)' },
      { when: '2022–2023', what: 'Искусственный интеллект, бакалавр', where: 'Университет Иннополис' },
    ],
  },
  awards: {
    heading: 'Конкурсы',
    items: [
      { text: 'Победитель World AI & Data Challenge' },
      { text: 'Победитель Open Data Challenge Uzbekistan' },
      { text: 'Победитель Voice AI Challenge 2021' },
      { text: 'Второе место, Computer Vision AI Challenge в ТУИТ, 2022, команда Neural Hardwork', href: INHA },
    ],
  },
  talks: {
    heading: 'Выступления',
    items: [
      {
        title: '99.9% in the Lab. 19 Million in Real Life.',
        meta: 'ML Gap, Techstars Startup Week Tashkent, 24 ноября 2026 года',
        text: 'Как создают, проверяют и защищают биометрические системы и почему хорошая метрика ещё не хороший продукт.',
        links: [{ text: 'Слайды и текст (на английском)', href: '/mlgap' }, { text: 'Страница события', href: TECHSTARS }],
      },
      {
        title: 'Оптимизация в машинном обучении',
        meta: 'ML Community Uzbekistan, 4 марта 2023 года',
        text: 'Лекция о том, как ускорить модели с помощью ONNX Runtime, Elasticsearch и TorchServe.',
        links: [{ text: 'Пост о лекции', href: MLC }],
      },
      {
        title: 'I/O Extended Tashkent',
        meta: 'GDG Tashkent, 2022 год',
        text: 'Спикер на Web Edition.',
        links: [{ text: 'Страница события', href: GDG }],
      },
    ],
  },
  questions: {
    heading: 'Вопросы и ответы',
    items: [
      {
        q: 'Бехруз Нутфиллоев создал MyID?',
        a: 'MyID — продукт UZINFOCOM. С 2021 по 2025 год Бехруз Нутфиллоев был одним из ключевых инженеров, которые занимались в нём распознаванием лиц и проверкой живости.',
      },
      {
        q: 'Бехруз Нутфиллоев, Bekhruz Nutfilloev и Bexruz Nutfilloyev — это один человек?',
        a: 'Да. Это русское, английское и узбекское написание одного имени. Во всех социальных сетях у него один ник: bnutfilloyev.',
      },
      {
        q: 'Можно ли пригласить его в проект или на конференцию?',
        a: `Да. Бехруз Нутфиллоев рассматривает новые проекты, предложения о сотрудничестве и постоянной работе, а также выступает с докладами о биометрии и машинном обучении в реальных продуктах. Пишите на ${EMAIL} или в Telegram: @bnutfilloyev.`,
      },
    ],
  },
  bio: {
    heading: 'Короткая справка для организаторов',
    intro: 'Можно копировать как есть.',
    text: 'Бехруз Нутфиллоев — ведущий AI-инженер в AI Implementation Group, Ташкент. Раньше в UZINFOCOM он был одним из ключевых инженеров MyID и PalmID: занимался распознаванием лиц, проверкой живости и распознаванием по венам ладони. Рассказывает о том, чем хорошая метрика отличается от системы, которой пользуются миллионы людей.',
  },
  contact: { heading: 'Контакты', text: 'По работе лучше писать на почту, быстрее всего — в Telegram.' },
  otherLangs: 'Эта страница на других языках',
}

export const profiles = { en, uz, ru }
