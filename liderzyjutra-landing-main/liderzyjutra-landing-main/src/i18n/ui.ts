export type Lang = 'pl' | 'en' | 'ua';

export const langNames: Record<Lang, string> = {
  pl: 'Polski',
  en: 'English',
  ua: 'Українська',
};

export const langFlags: Record<Lang, string> = {
  pl: '🇵🇱',
  en: '🇬🇧',
  ua: '🇺🇦',
};

export const htmlLang: Record<Lang, string> = {
  pl: 'pl',
  en: 'en',
  ua: 'uk',
};

export function langPrefix(lang: Lang): string {
  return lang === 'pl' ? '' : `/${lang}`;
}

export const langs: Lang[] = ['pl', 'en', 'ua'];

/** Open Graph wants a full locale, not the bare language code. */
export const ogLocale: Record<Lang, string> = {
  pl: 'pl_PL',
  en: 'en_GB',
  ua: 'uk_UA',
};

/**
 * Strips the locale prefix off a pathname, giving the shared route that every
 * locale has a copy of — what the hreflang alternates are built from.
 */
export function stripLangPrefix(pathname: string): string {
  const stripped = pathname.replace(/^\/(en|ua)(?=\/|$)/, '');
  return stripped === '' ? '/' : stripped;
}

export const pl = {
  meta: {
    title: 'Liderzy Jutra — Kształtujemy Liderów Jutra w erze AI',
    description:
      'Ogólnopolski projekt edukacyjny łączący kompetencje cyfrowe (AI, Vibe Coding) z umiejętnościami miękkimi.',
    imageAlt: 'Liderzy Jutra — kameleon sięgający po gwiazdę, logo projektu',
  },
  nav: {
    home: 'Home',
    school: 'Dla Szkoły',
    student: 'Dla Ucznia',
    parents: 'Dla Rodziców',
    contact: 'Kontakt',
    themeToggle: 'Przełącz motyw jasny/ciemny',
    accentPicker: 'Wybierz kolor kameleona',
    langPicker: 'Wybierz język',
    menuToggle: 'Otwórz menu',
  },
  hero: {
    title: 'Kształtujemy Liderów Jutra w erze Sztucznej Inteligencji',
    subtitle:
      'Ogólnopolski projekt edukacyjny łączący kompetencje cyfrowe (AI, Vibe Coding) z umiejętnościami miękkimi (pewność siebie, krytyczne myślenie, wystąpienia publiczne).',
    ctaSchool: 'Zgłoś Szkołę na Warsztaty',
    ctaLms: 'Wejdź na Platformę LMS',
    ctaDiscord: 'Dołącz do Discorda',
  },
  audience: {
    teachersTitle: 'Dla Nauczycieli i Dyrektorów',
    teachersText:
      'Chcesz bezpłatnych warsztatów AI i kompetencji przyszłości w swojej szkole?',
    teachersCta: 'Zobacz Ofertę Warsztatów',
    studentsTitle: 'Dla Uczniów',
    studentsText:
      'Chcesz zdobyć certyfikaty i rozwinąć skrzydła w biznesie lub AI?',
    studentsCta: 'Dołącz do Platformy i Społeczności',
    parentsTitle: 'Dla Rodziców',
    parentsText:
      'Chcesz dowiedzieć się, jak wspierać dziecko w cyfrowym świecie?',
    parentsCta: 'Odbierz Dostęp do Platformy Calmsie',
  },
  mission: {
    title: 'Nasza Misja',
    text: 'Stworzenie największego w Polsce projektu edukacyjnego dla uczniów klas 7–8 i szkół średnich, wyposażającego ich w kompetencje twarde (AI, Vibe Coding) oraz miękkie (pewność siebie, krytyczne myślenie).',
  },
  map: {
    title: 'Zespół Liderów w Twoim mieście',
    subtitle: 'Interaktywna mapa miast partnerskich projektu.',
    recruiting: 'Rekrutacja w toku',
    cta: 'Chcesz zostać Liderem Jutra w swoim mieście? Dołącz do nas!',
    cities: {
      trojmiasto: { name: 'Trójmiasto', leaders: 'Greta' },
      warszawa: { name: 'Warszawa', leaders: 'Franek, Filip' },
      bielsko: { name: 'Bielsko-Biała', leaders: 'Tyberiusz' },
      krakow: { name: 'Kraków', leaders: 'Alex, Mikołaj' },
      lodz: { name: 'Łódź', leaders: 'Blanka' },
      poznan: { name: 'Poznań', leaders: '' },
      wroclaw: { name: 'Wrocław', leaders: '' },
    },
  },
  school: {
    title: 'Dla Szkoły — Warsztaty Stacjonarne',
    intro:
      'Przywozimy wiedzę przyszłości do Twojej szkoły. Nasze warsztaty trwają 40 minut, są w pełni dopasowane do realiów lekcyjnych i prowadzone przez przeszkolonych liderów.',
    learnLabel: 'Czego nauczy się uczeń:',
    timeLabel: 'Czas trwania',
    time: '40 minut',
    orderBtn: 'Zamów warsztat',
    workshops: [
      {
        level: 'Szkoły Podstawowe (Klasy 7–8)',
        name: 'AI Quest – Zrozumienie Sztucznej Inteligencji',
        desc: 'Warsztat oparty na materiałach edukacyjnych AI Quest.',
        learn: ['Prompt engineering', 'Zrozumienie AI', 'Poznanie AI'],
      },
      {
        level: 'Licea i Technika',
        name: 'Vibe Coding – Tworzenie aplikacji i stron z AI',
        desc: 'Budowanie działających aplikacji przy użyciu AI.',
        learn: [
          'Vibe Coding',
          'Tworzenie aplikacji',
          'Tworzenie gier',
          'Tworzenie stron internetowych',
          'Praca z AI',
          'Prompt Engineering',
        ],
      },
      {
        level: 'Licea i Technika',
        name: 'Sztuka Wystąpień i Pewność Siebie',
        desc: 'Budowanie pewności siebie na scenie.',
        learn: [
          'Storytelling',
          'Modulacja głosu',
          'Mowa ciała',
          'Opanowanie sceny',
          'Pewność siebie',
        ],
      },
      {
        level: 'Licea i Technika',
        name: 'Krytyczne Myślenie i Analiza Faktów',
        desc: 'Budowanie umiejętności logicznego myślenia.',
        learn: [
          'Weryfikacja źródeł',
          'Analiza raportów od AI',
          'Rozumienie raportów od AI',
        ],
      },
      {
        level: 'Licea i Technika',
        name: 'Innowacyjność Biznesowa',
        desc: 'Nauka innowacyjności i przedsiębiorczości.',
        learn: ['Biznes', 'Początki start-upu', 'Innowacyjność'],
      },
    ],
    form: {
      title: 'Formularz Zamówienia Warsztatu',
      schoolName: 'Nazwa Szkoły',
      city: 'Miasto',
      contactPerson: 'Osoba do kontaktu (Imię i Nazwisko)',
      role: 'Rola w szkole',
      email: 'E-mail',
      phone: 'Telefon',
      workshop: 'Wybrany warsztat',
      students: 'Szacowana liczba uczniów',
      date: 'Proponowany termin',
      submit: 'Wyślij Zgłoszenie Szkoły',
      close: 'Zamknij',
    },
    conferences: {
      title: 'Konferencje',
      details: 'Zobacz agendę i prelegentów',
      dateSoon: 'Termin już wkrótce',
      items: [
        {
          name: 'Konferencja Liderzy Jutra na Uniwersytecie Bielsko-Bialskim',
          date: '16 września, 9:00',
          link: '/konferencje/bielsko-biala',
        },
        {
          name: 'Konferencja Liderzy Jutra w Gdańsku na Uniwersytecie Gdańskim',
          date: '',
          link: '',
        },
        {
          name: 'Konferencja Liderzy Jutra w Warszawie na Uniwersytecie Warszawskim',
          date: '',
          link: '',
        },
      ],
    },
  },
  student: {
    title: 'Dla Ucznia — Platforma i Społeczność',
    lmsTitle: 'Platforma LMS „Liderzy Jutra”',
    lmsDesc:
      'Darmowa platforma e-learningowa z kursami wideo i interaktywnymi testami.',
    whyTitle: 'Dlaczego warto? Korzyści z certyfikatu:',
    benefits: [
      'Certyfikaty sygnowane logotypami Liderów Jutra oraz Partnerów Merytorycznych.',
      'Wzmocnienie CV i profilu na LinkedIn.',
      'Realne punkty przewagi przy rekrutacji na studia i w aplikacjach do projektów.',
    ],
    lmsCta: 'Zarejestruj się bezpłatnie',
    discordTitle: 'Poznaj Ludzi, Którzy Zmieniają Przyszłość',
    discordWhy: 'Co zyskujesz na Discordzie:',
    discordBenefits: [
      'Wymiana doświadczeń i budowanie ogólnopolskich zespołów projektowych.',
      'Zamknięte spotkania, Q&A oraz mentoring ze speakerami.',
    ],
    discordCta: 'Dołącz do Serwera Discord',
  },
  parents: {
    title: 'Dla Rodziców — Strefa Wsparcia i Zdrowia Psychicznego',
    missionQuote:
      'Przyszłość to nie tylko technologia, to przede wszystkim odporność psychiczna i poczucie bezpieczeństwa Waszych dzieci.',
    calmsieTitle: 'Partnerstwo z Calmsie',
    calmsieInfo:
      'Zintegrowany program wsparcia realizowany we współpracy z firmą Calmsie — partnerem merytorycznym dedykowanym mental health.',
    benefit:
      'Kod promocyjny dający 3 miesiące darmowego dostępu do konta Subskrypcja Plus na platformie Calmsie.',
    topics:
      'Tematyka: wychowanie dzieci i młodzieży w cyfrowej rzeczywistości, radzenie sobie z presją rówieśniczą oraz cyberprzemocą.',
    formLabel: 'Podaj e-mail — wyślemy Ci kod aktywacyjny:',
    emailPlaceholder: 'Twój adres e-mail',
    cta: 'Odbierz kod aktywacyjny',
  },
  contact: {
    title: 'Kontakt',
    name: 'Imię i Nazwisko',
    email: 'E-mail',
    message: 'Wiadomość',
    submit: 'Wyślij wiadomość',
    directTitle: 'Dane bezpośrednie',
    socialTitle: 'Social Media',
  },
  form: {
    sending: 'Wysyłanie…',
    success: 'Dziękujemy! Twoje zgłoszenie zostało wysłane.',
    error: 'Ups, coś poszło nie tak. Spróbuj ponownie lub napisz do nas bezpośrednio.',
  },
  footer: {
    tagline: 'Ogólnopolski projekt edukacyjny.',
    rights: 'Wszelkie prawa zastrzeżone.',
  },
  conference: {
    backHome: 'Wróć na stronę główną',
    agendaTitle: 'Agenda wydarzenia',
    speakersTitle: 'Prelegenci',
    speakerTba: 'Prelegent zostanie ogłoszony wkrótce',
    bielsko: {
      title: 'Konferencja Liderzy Jutra',
      subtitle: 'Uniwersytet Bielsko-Bialski · 16 września, 9:00',
      agenda: [
        { time: '9:00', item: 'Rejestracja i powitanie uczestników' },
        { time: '9:30', item: 'Otwarcie konferencji — Liderzy Jutra' },
        { time: '10:00', item: 'AI i przyszłość edukacji — prelekcja główna' },
        { time: '11:00', item: 'Vibe Coding na żywo — pokaz praktyczny' },
        { time: '12:00', item: 'Panel dyskusyjny: kompetencje przyszłości' },
        { time: '13:00', item: 'Networking i zakończenie' },
      ],
    },
  },
} as const;

export type Dict = typeof pl;

export const en: Dict = {
  meta: {
    title: 'Liderzy Jutra — Shaping the Leaders of Tomorrow in the AI era',
    description:
      'A nationwide educational project combining digital skills (AI, Vibe Coding) with soft skills.',
    imageAlt: 'Liderzy Jutra — a chameleon reaching for a star, the project logo',
  },
  nav: {
    home: 'Home',
    school: 'For Schools',
    student: 'For Students',
    parents: 'For Parents',
    contact: 'Contact',
    themeToggle: 'Toggle light/dark mode',
    accentPicker: 'Pick the chameleon color',
    langPicker: 'Choose language',
    menuToggle: 'Open menu',
  },
  hero: {
    title: 'Shaping the Leaders of Tomorrow in the era of Artificial Intelligence',
    subtitle:
      'A nationwide educational project combining digital competencies (AI, Vibe Coding) with soft skills (self-confidence, critical thinking, public speaking).',
    ctaSchool: 'Register Your School for Workshops',
    ctaLms: 'Enter the LMS Platform',
    ctaDiscord: 'Join our Discord',
  },
  audience: {
    teachersTitle: 'For Teachers and Principals',
    teachersText:
      'Want free AI and future-skills workshops at your school?',
    teachersCta: 'See the Workshop Offer',
    studentsTitle: 'For Students',
    studentsText:
      'Want to earn certificates and spread your wings in business or AI?',
    studentsCta: 'Join the Platform and Community',
    parentsTitle: 'For Parents',
    parentsText:
      'Want to learn how to support your child in the digital world?',
    parentsCta: 'Get Access to the Calmsie Platform',
  },
  mission: {
    title: 'Our Mission',
    text: 'To create the largest educational project in Poland for students of grades 7–8 and secondary schools, equipping them with hard skills (AI, Vibe Coding) and soft skills (self-confidence, critical thinking).',
  },
  map: {
    title: 'The Leaders Team in Your City',
    subtitle: 'An interactive map of the project’s partner cities.',
    recruiting: 'Recruitment in progress',
    cta: 'Want to become a Leader of Tomorrow in your city? Join us!',
    cities: {
      trojmiasto: { name: 'Tricity', leaders: 'Greta' },
      warszawa: { name: 'Warsaw', leaders: 'Franek, Filip' },
      bielsko: { name: 'Bielsko-Biała', leaders: 'Tyberiusz' },
      krakow: { name: 'Kraków', leaders: 'Alex, Mikołaj' },
      lodz: { name: 'Łódź', leaders: 'Blanka' },
      poznan: { name: 'Poznań', leaders: '' },
      wroclaw: { name: 'Wrocław', leaders: '' },
    },
  },
  school: {
    title: 'For Schools — On-site Workshops',
    intro:
      'We bring the knowledge of the future to your school. Our workshops last 40 minutes, are fully adapted to classroom realities, and are run by trained leaders.',
    learnLabel: 'What students will learn:',
    timeLabel: 'Duration',
    time: '40 minutes',
    orderBtn: 'Book a workshop',
    workshops: [
      {
        level: 'Primary Schools (Grades 7–8)',
        name: 'AI Quest – Understanding Artificial Intelligence',
        desc: 'A workshop based on the AI Quest educational materials.',
        learn: ['Prompt engineering', 'Understanding AI', 'Getting to know AI'],
      },
      {
        level: 'High & Technical Schools',
        name: 'Vibe Coding – Building Apps and Websites with AI',
        desc: 'Building working applications using AI.',
        learn: [
          'Vibe Coding',
          'Building apps',
          'Building games',
          'Building websites',
          'Working with AI',
          'Prompt Engineering',
        ],
      },
      {
        level: 'High & Technical Schools',
        name: 'The Art of Public Speaking & Self-Confidence',
        desc: 'Building confidence on stage.',
        learn: [
          'Storytelling',
          'Voice modulation',
          'Body language',
          'Stage presence',
          'Self-confidence',
        ],
      },
      {
        level: 'High & Technical Schools',
        name: 'Critical Thinking and Fact Analysis',
        desc: 'Building logical thinking skills.',
        learn: [
          'Source verification',
          'Analyzing AI-generated reports',
          'Understanding AI-generated reports',
        ],
      },
      {
        level: 'High & Technical Schools',
        name: 'Business Innovation',
        desc: 'Learning innovation and entrepreneurship.',
        learn: ['Business', 'Start-up basics', 'Innovation'],
      },
    ],
    form: {
      title: 'Workshop Booking Form',
      schoolName: 'School Name',
      city: 'City',
      contactPerson: 'Contact Person (Full Name)',
      role: 'Role at School',
      email: 'E-mail',
      phone: 'Phone',
      workshop: 'Selected Workshop',
      students: 'Estimated Number of Students',
      date: 'Proposed Date',
      submit: 'Send School Application',
      close: 'Close',
    },
    conferences: {
      title: 'Conferences',
      details: 'See the agenda and speakers',
      dateSoon: 'Date coming soon',
      items: [
        {
          name: 'Liderzy Jutra Conference at the University of Bielsko-Biała',
          date: 'September 16, 9:00 AM',
          link: '/konferencje/bielsko-biala',
        },
        {
          name: 'Liderzy Jutra Conference in Gdańsk at the University of Gdańsk',
          date: '',
          link: '',
        },
        {
          name: 'Liderzy Jutra Conference in Warsaw at the University of Warsaw',
          date: '',
          link: '',
        },
      ],
    },
  },
  student: {
    title: 'For Students — Platform & Community',
    lmsTitle: 'The “Liderzy Jutra” LMS Platform',
    lmsDesc:
      'A free e-learning platform with video courses and interactive quizzes.',
    whyTitle: 'Why is it worth it? Certificate benefits:',
    benefits: [
      'Certificates signed with the logos of Liderzy Jutra and our Content Partners.',
      'A stronger CV and LinkedIn profile.',
      'A real edge in university admissions and project applications.',
    ],
    lmsCta: 'Sign up for free',
    discordTitle: 'Meet the People Changing the Future',
    discordWhy: 'What you get on Discord:',
    discordBenefits: [
      'Exchanging experience and building nationwide project teams.',
      'Closed meetups, Q&A sessions, and mentoring with speakers.',
    ],
    discordCta: 'Join the Discord Server',
  },
  parents: {
    title: 'For Parents — Support & Mental Health Zone',
    missionQuote:
      'The future is not just technology — above all, it is your children’s mental resilience and sense of safety.',
    calmsieTitle: 'Partnership with Calmsie',
    calmsieInfo:
      'An integrated support program run in cooperation with Calmsie — our content partner dedicated to mental health.',
    benefit:
      'A promo code granting 3 months of free access to a Subscription Plus account on the Calmsie platform.',
    topics:
      'Topics: raising children and teenagers in a digital reality, dealing with peer pressure and cyberbullying.',
    formLabel: 'Enter your e-mail — we will send you the activation code:',
    emailPlaceholder: 'Your e-mail address',
    cta: 'Get the activation code',
  },
  contact: {
    title: 'Contact',
    name: 'Full Name',
    email: 'E-mail',
    message: 'Message',
    submit: 'Send message',
    directTitle: 'Direct contact',
    socialTitle: 'Social Media',
  },
  form: {
    sending: 'Sending…',
    success: 'Thank you! Your submission has been sent.',
    error: 'Oops, something went wrong. Please try again or contact us directly.',
  },
  footer: {
    tagline: 'A nationwide educational project.',
    rights: 'All rights reserved.',
  },
  conference: {
    backHome: 'Back to the home page',
    agendaTitle: 'Event agenda',
    speakersTitle: 'Speakers',
    speakerTba: 'Speaker to be announced soon',
    bielsko: {
      title: 'Liderzy Jutra Conference',
      subtitle: 'University of Bielsko-Biała · September 16, 9:00 AM',
      agenda: [
        { time: '9:00', item: 'Registration and welcome' },
        { time: '9:30', item: 'Conference opening — Liderzy Jutra' },
        { time: '10:00', item: 'AI and the future of education — keynote' },
        { time: '11:00', item: 'Live Vibe Coding — practical demo' },
        { time: '12:00', item: 'Panel discussion: skills of the future' },
        { time: '13:00', item: 'Networking and closing' },
      ],
    },
  },
};

export const ua: Dict = {
  meta: {
    title: 'Liderzy Jutra — Формуємо Лідерів Завтрашнього Дня в еру ШІ',
    description:
      'Загальнопольський освітній проєкт, що поєднує цифрові компетенції (ШІ, Vibe Coding) з м’якими навичками.',
    imageAlt: 'Liderzy Jutra — хамелеон, що тягнеться до зірки, логотип проєкту',
  },
  nav: {
    home: 'Головна',
    school: 'Для Школи',
    student: 'Для Учня',
    parents: 'Для Батьків',
    contact: 'Контакт',
    themeToggle: 'Перемкнути світлу/темну тему',
    accentPicker: 'Оберіть колір хамелеона',
    langPicker: 'Оберіть мову',
    menuToggle: 'Відкрити меню',
  },
  hero: {
    title: 'Формуємо Лідерів Завтрашнього Дня в еру Штучного Інтелекту',
    subtitle:
      'Загальнопольський освітній проєкт, що поєднує цифрові компетенції (ШІ, Vibe Coding) з м’якими навичками (впевненість у собі, критичне мислення, публічні виступи).',
    ctaSchool: 'Зареєструйте Школу на Воркшопи',
    ctaLms: 'Увійти на Платформу LMS',
    ctaDiscord: 'Приєднатися до Discord',
  },
  audience: {
    teachersTitle: 'Для Вчителів і Директорів',
    teachersText:
      'Хочете безкоштовні воркшопи зі ШІ та компетенцій майбутнього у вашій школі?',
    teachersCta: 'Переглянути Пропозицію Воркшопів',
    studentsTitle: 'Для Учнів',
    studentsText:
      'Хочете здобути сертифікати та розправити крила в бізнесі чи ШІ?',
    studentsCta: 'Приєднатися до Платформи та Спільноти',
    parentsTitle: 'Для Батьків',
    parentsText:
      'Хочете дізнатися, як підтримати дитину в цифровому світі?',
    parentsCta: 'Отримати Доступ до Платформи Calmsie',
  },
  mission: {
    title: 'Наша Місія',
    text: 'Створити найбільший у Польщі освітній проєкт для учнів 7–8 класів і середніх шкіл, який озброїть їх твердими компетенціями (ШІ, Vibe Coding) та м’якими навичками (впевненість у собі, критичне мислення).',
  },
  map: {
    title: 'Команда Лідерів у Твоєму місті',
    subtitle: 'Інтерактивна мапа міст-партнерів проєкту.',
    recruiting: 'Триває набір',
    cta: 'Хочеш стати Лідером Завтрашнього Дня у своєму місті? Приєднуйся!',
    cities: {
      trojmiasto: { name: 'Труймісто', leaders: 'Greta' },
      warszawa: { name: 'Варшава', leaders: 'Franek, Filip' },
      bielsko: { name: 'Бельсько-Бяла', leaders: 'Tyberiusz' },
      krakow: { name: 'Краків', leaders: 'Alex, Mikołaj' },
      lodz: { name: 'Лодзь', leaders: 'Blanka' },
      poznan: { name: 'Познань', leaders: '' },
      wroclaw: { name: 'Вроцлав', leaders: '' },
    },
  },
  school: {
    title: 'Для Школи — Стаціонарні Воркшопи',
    intro:
      'Ми привозимо знання майбутнього до вашої школи. Наші воркшопи тривають 40 хвилин, повністю адаптовані до шкільних реалій і проводяться підготовленими лідерами.',
    learnLabel: 'Чого навчиться учень:',
    timeLabel: 'Тривалість',
    time: '40 хвилин',
    orderBtn: 'Замовити воркшоп',
    workshops: [
      {
        level: 'Початкові школи (7–8 класи)',
        name: 'AI Quest – Розуміння Штучного Інтелекту',
        desc: 'Воркшоп на основі освітніх матеріалів AI Quest.',
        learn: ['Prompt engineering', 'Розуміння ШІ', 'Знайомство зі ШІ'],
      },
      {
        level: 'Ліцеї та технікуми',
        name: 'Vibe Coding – Створення застосунків і сайтів зі ШІ',
        desc: 'Створення робочих застосунків за допомогою ШІ.',
        learn: [
          'Vibe Coding',
          'Створення застосунків',
          'Створення ігор',
          'Створення вебсайтів',
          'Робота зі ШІ',
          'Prompt Engineering',
        ],
      },
      {
        level: 'Ліцеї та технікуми',
        name: 'Мистецтво Виступів і Впевненість у Собі',
        desc: 'Розвиток впевненості на сцені.',
        learn: [
          'Сторітелінг',
          'Модуляція голосу',
          'Мова тіла',
          'Володіння сценою',
          'Впевненість у собі',
        ],
      },
      {
        level: 'Ліцеї та технікуми',
        name: 'Критичне Мислення та Аналіз Фактів',
        desc: 'Розвиток навичок логічного мислення.',
        learn: [
          'Перевірка джерел',
          'Аналіз звітів від ШІ',
          'Розуміння звітів від ШІ',
        ],
      },
      {
        level: 'Ліцеї та технікуми',
        name: 'Бізнес-Інноваційність',
        desc: 'Навчання інноваційності та підприємництва.',
        learn: ['Бізнес', 'Основи стартапу', 'Інноваційність'],
      },
    ],
    form: {
      title: 'Форма Замовлення Воркшопу',
      schoolName: 'Назва Школи',
      city: 'Місто',
      contactPerson: 'Контактна особа (Ім’я та Прізвище)',
      role: 'Роль у школі',
      email: 'E-mail',
      phone: 'Телефон',
      workshop: 'Обраний воркшоп',
      students: 'Орієнтовна кількість учнів',
      date: 'Пропонована дата',
      submit: 'Надіслати Заявку Школи',
      close: 'Закрити',
    },
    conferences: {
      title: 'Конференції',
      details: 'Переглянути агенду та спікерів',
      dateSoon: 'Дата буде оголошена незабаром',
      items: [
        {
          name: 'Конференція Liderzy Jutra в Університеті Бельсько-Бяли',
          date: '16 вересня, 9:00',
          link: '/konferencje/bielsko-biala',
        },
        {
          name: 'Конференція Liderzy Jutra у Гданську в Гданському Університеті',
          date: '',
          link: '',
        },
        {
          name: 'Конференція Liderzy Jutra у Варшаві у Варшавському Університеті',
          date: '',
          link: '',
        },
      ],
    },
  },
  student: {
    title: 'Для Учня — Платформа та Спільнота',
    lmsTitle: 'Платформа LMS «Liderzy Jutra»',
    lmsDesc:
      'Безкоштовна платформа e-learning з відеокурсами та інтерактивними тестами.',
    whyTitle: 'Чому варто? Переваги сертифіката:',
    benefits: [
      'Сертифікати з логотипами Liderzy Jutra та Партнерів Проєкту.',
      'Сильніше CV та профіль у LinkedIn.',
      'Реальна перевага під час вступу до університетів і в заявках до проєктів.',
    ],
    lmsCta: 'Зареєструйся безкоштовно',
    discordTitle: 'Познайомся з Людьми, Які Змінюють Майбутнє',
    discordWhy: 'Що ти отримуєш у Discord:',
    discordBenefits: [
      'Обмін досвідом і створення загальнопольських проєктних команд.',
      'Закриті зустрічі, Q&A та менторинг зі спікерами.',
    ],
    discordCta: 'Приєднатися до Сервера Discord',
  },
  parents: {
    title: 'Для Батьків — Зона Підтримки та Психічного Здоров’я',
    missionQuote:
      'Майбутнє — це не лише технології, це передусім психічна стійкість і відчуття безпеки ваших дітей.',
    calmsieTitle: 'Партнерство з Calmsie',
    calmsieInfo:
      'Інтегрована програма підтримки у співпраці з компанією Calmsie — партнером, що спеціалізується на mental health.',
    benefit:
      'Промокод, що дає 3 місяці безкоштовного доступу до акаунта Підписка Plus на платформі Calmsie.',
    topics:
      'Тематика: виховання дітей і молоді в цифровій реальності, подолання тиску однолітків та кібербулінгу.',
    formLabel: 'Вкажіть e-mail — ми надішлемо вам код активації:',
    emailPlaceholder: 'Ваша адреса e-mail',
    cta: 'Отримати код активації',
  },
  contact: {
    title: 'Контакт',
    name: 'Ім’я та Прізвище',
    email: 'E-mail',
    message: 'Повідомлення',
    submit: 'Надіслати повідомлення',
    directTitle: 'Прямий контакт',
    socialTitle: 'Соціальні мережі',
  },
  form: {
    sending: 'Надсилання…',
    success: 'Дякуємо! Вашу заявку надіслано.',
    error: 'Ой, щось пішло не так. Спробуйте ще раз або напишіть нам напряму.',
  },
  footer: {
    tagline: 'Загальнопольський освітній проєкт.',
    rights: 'Усі права захищено.',
  },
  conference: {
    backHome: 'Повернутися на головну',
    agendaTitle: 'Агенда події',
    speakersTitle: 'Спікери',
    speakerTba: 'Спікера буде оголошено незабаром',
    bielsko: {
      title: 'Конференція Liderzy Jutra',
      subtitle: 'Університет Бельсько-Бяли · 16 вересня, 9:00',
      agenda: [
        { time: '9:00', item: 'Реєстрація та привітання учасників' },
        { time: '9:30', item: 'Відкриття конференції — Liderzy Jutra' },
        { time: '10:00', item: 'ШІ та майбутнє освіти — головна доповідь' },
        { time: '11:00', item: 'Vibe Coding наживо — практична демонстрація' },
        { time: '12:00', item: 'Панельна дискусія: компетенції майбутнього' },
        { time: '13:00', item: 'Нетворкінг і завершення' },
      ],
    },
  },
};

export const dictionaries: Record<Lang, Dict> = { pl, en, ua };

export function getDict(lang: Lang): Dict {
  return dictionaries[lang];
}
