const LANGUAGES = {
  kk: { label: 'Қазақша', short: '🇰🇿' },
  en: { label: 'English', short: '🇬🇧' },
  ru: { label: 'Русский', short: '🇷🇺' },
  ko: { label: '한국어', short: '🇰🇷' },
  tr: { label: 'Türkçe', short: '🇹🇷' },
  uz: { label: 'O‘zbekcha', short: '🇺🇿' },
};

const I18N = {
  kk: {
    brandMessage: 'Сенің семестрің. Сенің жолың. Сенің деңгейің.',
    appName: 'MyStudyQuest',
    universityQuest: 'MyStudy',
    panel: 'Панель',
    semester: 'Семестр',
    learningMap: 'Оқу картасы',
    todayQuests: 'Бүгінгі тапсырмалар',
    subjects: 'Пәндер',
    aiCoach: 'AI Coach',
    progress: 'Прогресс',
    achievements: 'Жетістіктер',
    rewards: 'Марапаттар',
    profile: 'Профиль',
    hello: 'Қайырлы кеш, Dillola 👋',
    ready: 'Бүгінгі тапсырмаң дайын?',
    darkMode: 'Қараңғы режим',
    lightMode: 'Жарық режим',
    startJourney: 'Бүгінгі сапарды бастау',
    level: 'Деңгей',
    currentLevel: 'Ағымдағы деңгей',
    xp: 'XP',
    currentStreak: 'Ағымдағы қатар',
    streakDays: '{count} күн',
    nextLevel: '{count} келесі деңгейге',
    missions: 'Бүгінгі миссиялар',
    bonus: '+50 бонус',
    progressLabel: 'Прогресс',
    semesterProgress: 'Семестр прогрессі',
    studyTime: 'Оқу уақыты',
    tasks: 'Тапсырмалар',
    accuracy: 'Дәлдік',
    xpGained: 'Жиналған XP',
    semesterOverview: 'Семестр шолу',
    aiAnalyzed: 'AI талдады',
    progressMap: 'Прогресс картасы',
    focusMode: 'Фокус режимі',
    session25: '25:00',
    currentMission: 'Ағымдағы миссия: {value}',
    weakTopic: 'Әлсіз тақырып',
    submit: 'Жіберу',
    skip: 'Өткізу',
    pause: 'Кідірту',
    finish: 'Аяқтау',
    subjectRoadmap: 'Пәндер картасы',
    adaptive: 'Адаптивті оқу',
    nextMilestone: 'Келесі кезең',
    aiStudyCoach: 'AI оқу коучы',
    supportive: 'Қолдау көрсетеді',
    dailyInsight: 'Күнделікті анықтама',
    askTutor: "Сұрау: 'SQL JOIN түсіндір'",
    send: 'Жіберу',
    saveReflection: 'Рефлексия сақтау',
    reflectionPlaceholder: 'Бүгінгі сеанс қалай өтті?',
    progressAnalytics: 'Прогресс аналитикасы',
    weeklyStudyTime: 'Апталық оқу уақыты',
    xpGrowth: 'XP өсуі',
    aiSummary: 'AI қорытынды:',
    achievementCollection: 'Жетістіктер жинағы',
    unlocked: 'ашылды',
    virtualRewards: 'Виртуалды марапаттар',
    profileName: 'Dillola',
    digitalApprentice: 'Цифрлық шәкіртақым',
    streak: '🔥 {count} күндік серия',
    achievementsCount: '{count} жетістік',
    semesterProgressNumber: '{count}% Семестр прогрессі',
    seed: '🌱 Тұқым',
    sprout: '🌿 Өсімдік',
    growingTree: '🌳 Өсіп келе жатқан ағаш',
    knowledgeTree: '🌲 Білім ағашы',
    titleBrand: 'Сенің семестрің. Сенің жолың. Сенің деңгейің.',
    languageLabel: 'Қазақша',
    languageSelector: '🌐 Қазақша ▾',
    questLanguage: 'Тапсырма тілі',
    lessonComplete: 'Сабақ аяқталды!',
    welcomeBack: 'Қайта қош келдіңіз! Жалғастырайық.',
    missionReady: 'Тапсырма дайын! 25 минут оқып, +30 XP жина.',
  },
  en: {
    brandMessage: 'Your semester. Your journey. Your level.',
    appName: 'MyStudyQuest',
    universityQuest: 'MyStudy',
    panel: 'Dashboard',
    semester: 'My Semester',
    learningMap: 'Learning Map',
    todayQuests: "Today's Quests",
    subjects: 'Subjects',
    aiCoach: 'AI Coach',
    progress: 'Progress',
    achievements: 'Achievements',
    rewards: 'Rewards',
    profile: 'Profile',
    hello: 'Good evening, Dillola 👋',
    ready: 'Ready for today\'s mission?',
    darkMode: 'Dark mode',
    lightMode: 'Light mode',
    startJourney: "Start today's journey",
    level: 'Level',
    currentLevel: 'Current level',
    xp: 'XP',
    currentStreak: 'Current streak',
    streakDays: '{count} days',
    nextLevel: '{count} to next level',
    missions: "Today's Missions",
    bonus: '+50 bonus',
    progressLabel: 'Progress',
    semesterProgress: 'Semester progress',
    studyTime: 'Study time',
    tasks: 'Tasks',
    accuracy: 'Accuracy',
    xpGained: 'XP gained',
    semesterOverview: 'Semester overview',
    aiAnalyzed: 'AI analyzed',
    progressMap: 'Progress map',
    focusMode: 'Focus mode',
    session25: '25:00',
    currentMission: 'Current mission: {value}',
    weakTopic: 'Weak topic',
    submit: 'Submit',
    skip: 'Skip',
    pause: 'Pause',
    finish: 'Finish',
    subjectRoadmap: 'Subject roadmap',
    adaptive: 'Adaptive study flow',
    nextMilestone: 'Next milestone',
    aiStudyCoach: 'AI Study Coach',
    supportive: 'Supportive',
    dailyInsight: 'Daily insight',
    askTutor: "Ask: 'Explain SQL JOIN'",
    send: 'Send',
    saveReflection: 'Save reflection',
    reflectionPlaceholder: 'How did today\'s session feel?',
    progressAnalytics: 'Progress analytics',
    weeklyStudyTime: 'Weekly study time',
    xpGrowth: 'XP growth',
    aiSummary: 'AI summary:',
    achievementCollection: 'Achievement collection',
    unlocked: 'unlocked',
    virtualRewards: 'Virtual rewards',
    profileName: 'Dillola',
    digitalApprentice: 'Digital Apprentice',
    streak: '🔥 {count} Day Streak',
    achievementsCount: '{count} Achievements',
    semesterProgressNumber: '{count}% Semester Progress',
    seed: '🌱 Seed',
    sprout: '🌿 Sprout',
    growingTree: '🌳 Growing Tree',
    knowledgeTree: '🌲 Knowledge Tree',
    titleBrand: 'Your semester. Your journey. Your level.',
    languageLabel: 'English',
    languageSelector: '🌐 English ▾',
    questLanguage: 'Quest language',
    lessonComplete: 'Lesson complete!',
    welcomeBack: 'Welcome back! Let\'s continue your journey.',
    missionReady: 'Your mission is ready! Study for 25 minutes and earn +30 XP.',
  },
  ru: {
    brandMessage: 'Твой семестр. Твой путь. Твой уровень.',
    appName: 'MyStudyQuest',
    universityQuest: 'MyStudy',
    panel: 'Панель',
    semester: 'Мой семестр',
    learningMap: 'Карта обучения',
    todayQuests: 'Сегодняшние задания',
    subjects: 'Предметы',
    aiCoach: 'AI Coach',
    progress: 'Прогресс',
    achievements: 'Достижения',
    rewards: 'Награды',
    profile: 'Профиль',
    hello: 'Добрый вечер, Dillola 👋',
    ready: 'Готов к сегодняшней миссии?',
    darkMode: 'Тёмная тема',
    lightMode: 'Светлая тема',
    startJourney: 'Начать сегодня\'шний путь',
    level: 'Уровень',
    currentLevel: 'Текущий уровень',
    xp: 'XP',
    currentStreak: 'Текущая серия',
    streakDays: '{count} дней',
    nextLevel: '{count} до следующего уровня',
    missions: 'Сегодняшние миссии',
    bonus: '+50 бонус',
    progressLabel: 'Прогресс',
    semesterProgress: 'Прогресс семестра',
    studyTime: 'Время обучения',
    tasks: 'Задания',
    accuracy: 'Точность',
    xpGained: 'Набрано XP',
    semesterOverview: 'Обзор семестра',
    aiAnalyzed: 'AI проанализировал',
    progressMap: 'Карта прогресса',
    focusMode: 'Режим фокуса',
    session25: '25:00',
    currentMission: 'Текущая миссия: {value}',
    weakTopic: 'Слабая тема',
    submit: 'Отправить',
    skip: 'Пропустить',
    pause: 'Пауза',
    finish: 'Завершить',
    subjectRoadmap: 'План по предметам',
    adaptive: 'Адаптивная учебная траектория',
    nextMilestone: 'Следующий этап',
    aiStudyCoach: 'AI Coach',
    supportive: 'Поддержка',
    dailyInsight: 'Ежедневный вывод',
    askTutor: "Спросить: 'Объясни SQL JOIN'",
    send: 'Отправить',
    saveReflection: 'Сохранить рефлексию',
    reflectionPlaceholder: 'Как прошёл сегодня сеанс?',
    progressAnalytics: 'Аналитика прогресса',
    weeklyStudyTime: 'Еженедельное время обучения',
    xpGrowth: 'Рост XP',
    aiSummary: 'Итог AI:',
    achievementCollection: 'Коллекция достижений',
    unlocked: 'открыто',
    virtualRewards: 'Виртуальные награды',
    profileName: 'Dillola',
    digitalApprentice: 'Цифровой ученик',
    streak: '🔥 {count} дней подряд',
    achievementsCount: '{count} достижений',
    semesterProgressNumber: '{count}% прогресс семестра',
    seed: '🌱 Семя',
    sprout: '🌿 Росток',
    growingTree: '🌳 Растущее дерево',
    knowledgeTree: '🌲 Дерево знаний',
    titleBrand: 'Твой семестр. Твой путь. Твой уровень.',
    languageLabel: 'Русский',
    languageSelector: '🌐 Русский ▾',
    questLanguage: 'Язык задания',
    lessonComplete: 'Урок завершён!',
    welcomeBack: 'С возвращением! Давай продолжим путь.',
    missionReady: 'Твоя миссия готова! Учись 25 минут и получи +30 XP.',
  },
  ko: {
    brandMessage: '나의 학기. 나의 여정. 나의 레벨.',
    appName: 'MyStudyQuest',
    universityQuest: 'MyStudy',
    panel: '대시보드',
    semester: '내 학기',
    learningMap: '학습 지도',
    todayQuests: '오늘의 퀘스트',
    subjects: '과목',
    aiCoach: 'AI 코치',
    progress: '진행률',
    achievements: '업적',
    rewards: '보상',
    profile: '프로필',
    hello: '좋은 저녁입니다, Dillola 👋',
    ready: '오늘의 미션이 준비되었나요?',
    darkMode: '다크 모드',
    lightMode: '라이트 모드',
    startJourney: '오늘의 여정 시작',
    level: '레벨',
    currentLevel: '현재 레벨',
    xp: 'XP',
    currentStreak: '현재 연속',
    streakDays: '{count}일',
    nextLevel: '다음 레벨까지 {count}',
    missions: '오늘의 미션',
    bonus: '+50 보너스',
    progressLabel: '진행률',
    semesterProgress: '학기 진행률',
    studyTime: '학습 시간',
    tasks: '과제',
    accuracy: '정확도',
    xpGained: '획득 XP',
    semesterOverview: '학기 개요',
    aiAnalyzed: 'AI 분석 완료',
    progressMap: '진행 맵',
    focusMode: '집중 모드',
    session25: '25:00',
    currentMission: '현재 미션: {value}',
    weakTopic: '약한 주제',
    submit: '제출',
    skip: '건너뛰기',
    pause: '일시정지',
    finish: '완료',
    subjectRoadmap: '과목 로드맵',
    adaptive: '적응형 학습',
    nextMilestone: '다음 단계',
    aiStudyCoach: 'AI 학습 코치',
    supportive: '응원형',
    dailyInsight: '일일 인사이트',
    askTutor: "질문: 'SQL JOIN 설명해줘'",
    send: '보내기',
    saveReflection: '반성 저장',
    reflectionPlaceholder: '오늘 세션은 어땠나요?',
    progressAnalytics: '진행률 분석',
    weeklyStudyTime: '주간 학습 시간',
    xpGrowth: 'XP 성장',
    aiSummary: 'AI 요약:',
    achievementCollection: '업적 컬렉션',
    unlocked: '해제됨',
    virtualRewards: '가상 보상',
    profileName: 'Dillola',
    digitalApprentice: '디지털 견습생',
    streak: '🔥 {count}일 연속',
    achievementsCount: '{count}개의 업적',
    semesterProgressNumber: '{count}% 학기 진행률',
    seed: '🌱 씨앗',
    sprout: '🌿 새싹',
    growingTree: '🌳 자라는 나무',
    knowledgeTree: '🌲 지식의 나무',
    titleBrand: '나의 학기. 나의 여정. 나의 레벨.',
    languageLabel: '한국어',
    languageSelector: '🌐 한국어 ▾',
    questLanguage: '퀘스트 언어',
    lessonComplete: '수업 완료!',
    welcomeBack: '다시 오신 걸 환영합니다! 계속 진행해볼까요?',
    missionReady: '오늘의 미션이 준비되었습니다! 25분 동안 학습하고 +30 XP를 얻으세요.',
  },
  tr: {
    brandMessage: 'Senin dönemin. Senin yolculuğun. Senin seviyen.',
    appName: 'MyStudyQuest',
    universityQuest: 'MyStudy',
    panel: 'Gösterge',
    semester: 'Dönemim',
    learningMap: 'Öğrenme Haritası',
    todayQuests: 'Bugünün Görevleri',
    subjects: 'Dersler',
    aiCoach: 'AI Koç',
    progress: 'İlerleme',
    achievements: 'Başarılar',
    rewards: 'Ödüller',
    profile: 'Profil',
    hello: 'İyi akşamlar, Dillola 👋',
    ready: 'Bugünün görevi hazır mı?',
    darkMode: 'Koyu mod',
    lightMode: 'Açık mod',
    startJourney: 'Bugünün yolculuğunu başlat',
    level: 'Seviye',
    currentLevel: 'Mevcut seviye',
    xp: 'XP',
    currentStreak: 'Mevcut seri',
    streakDays: '{count} gün',
    nextLevel: 'Sonraki seviyeye {count}',
    missions: 'Bugünün Görevleri',
    bonus: '+50 bonus',
    progressLabel: 'İlerleme',
    semesterProgress: 'Dönem ilerlemesi',
    studyTime: 'Çalışma süresi',
    tasks: 'Görevler',
    accuracy: 'Doğruluk',
    xpGained: 'Kazanılan XP',
    semesterOverview: 'Dönem özeti',
    aiAnalyzed: 'AI analiz etti',
    progressMap: 'İlerleme haritası',
    focusMode: 'Odak modu',
    session25: '25:00',
    currentMission: 'Mevcut görev: {value}',
    weakTopic: 'Zayıf konu',
    submit: 'Gönder',
    skip: 'Atla',
    pause: 'Duraklat',
    finish: 'Bitir',
    subjectRoadmap: 'Ders yol haritası',
    adaptive: 'Uyarlanabilir öğrenme',
    nextMilestone: 'Sonraki aşama',
    aiStudyCoach: 'AI Öğrenme Koçu',
    supportive: 'Destekleyici',
    dailyInsight: 'Günlük özet',
    askTutor: "Sor: 'SQL JOIN nasıl çalışır?'",
    send: 'Gönder',
    saveReflection: 'Yansımayı kaydet',
    reflectionPlaceholder: 'Bugünkü oturum nasıl geçti?',
    progressAnalytics: 'İlerleme analitiği',
    weeklyStudyTime: 'Haftalık çalışma süresi',
    xpGrowth: 'XP büyümesi',
    aiSummary: 'AI özeti:',
    achievementCollection: 'Başarı koleksiyonu',
    unlocked: 'açıldı',
    virtualRewards: 'Sanal ödüller',
    profileName: 'Dillola',
    digitalApprentice: 'Dijital Çırak',
    streak: '🔥 {count} Günlük Seri',
    achievementsCount: '{count} Başarı',
    semesterProgressNumber: '{count}% Dönem İlerlemesi',
    seed: '🌱 Tohum',
    sprout: '🌿 Filiz',
    growingTree: '🌳 Büyüyen Ağaç',
    knowledgeTree: '🌲 Bilgi Ağacı',
    titleBrand: 'Senin dönemin. Senin yolculuğun. Senin seviyen.',
    languageLabel: 'Türkçe',
    languageSelector: '🌐 Türkçe ▾',
    questLanguage: 'Görev dili',
    lessonComplete: 'Ders tamamlandı!',
    welcomeBack: 'Tekrar hoş geldin! Yolculuğumuza devam edelim.',
    missionReady: 'Bugünün görevi hazır! 25 dakika çalış ve +30 XP kazan.',
  },
  uz: {
    brandMessage: 'Sening semestring. Sening yo‘ling. Sening darajang.',
    appName: 'MyStudyQuest',
    universityQuest: 'MyStudy',
    panel: 'Panel',
    semester: 'Semestrim',
    learningMap: 'Ta\'lim xaritasi',
    todayQuests: 'Bugungi vazifalar',
    subjects: 'Fanlar',
    aiCoach: 'AI murabbiy',
    progress: 'Rivojlanish',
    achievements: 'Yutuqlar',
    rewards: 'Mukofotlar',
    profile: 'Profil',
    hello: 'Xayrli kech, Dillola 👋',
    ready: 'Bugungi vazifang tayyormi?',
    darkMode: 'Qora rejim',
    lightMode: 'Yorug\' rejim',
    startJourney: 'Bugungi sayohatni boshlash',
    level: 'Daraja',
    currentLevel: 'Joriy daraja',
    xp: 'XP',
    currentStreak: 'Joriy seriya',
    streakDays: '{count} kun',
    nextLevel: 'Keyingi darajagacha {count}',
    missions: 'Bugungi vazifalar',
    bonus: '+50 bonus',
    progressLabel: 'Rivojlanish',
    semesterProgress: 'Semestr rivojlanishi',
    studyTime: 'Oqish vaqti',
    tasks: 'Vazifalar',
    accuracy: 'Aniqlik',
    xpGained: 'Yig\'ilgan XP',
    semesterOverview: 'Semestr haqida umumiy ma\'lumot',
    aiAnalyzed: 'AI tahlil qildi',
    progressMap: 'Rivojlanish xaritasi',
    focusMode: 'Diqqat rejimi',
    session25: '25:00',
    currentMission: 'Joriy vazifa: {value}',
    weakTopic: 'Zaif mavzu',
    submit: 'Yuborish',
    skip: 'O\'tkazib yuborish',
    pause: 'Pauza',
    finish: 'Tugatish',
    subjectRoadmap: 'Fanlar rejası',
    adaptive: 'Moslashuvchan o\'qitish',
    nextMilestone: 'Keyingi bosqich',
    aiStudyCoach: 'AI o\'quv murabbiyi',
    supportive: 'Qo\'llab-quvvatlovchi',
    dailyInsight: 'Kundalik xulosa',
    askTutor: "So\'rang: 'SQL JOINni tushuntirib bering'",
    send: 'Yuborish',
    saveReflection: 'Refleksiyani saqlash',
    reflectionPlaceholder: 'Bugungi sessiya qanday o\'tdi?',
    progressAnalytics: 'Rivojlanishni tahlil qilish',
    weeklyStudyTime: 'Haftalik o\'qish vaqti',
    xpGrowth: 'XP o\'sishi',
    aiSummary: 'AI xulosasi:',
    achievementCollection: 'Yutuqlar to\'plami',
    unlocked: 'ochildi',
    virtualRewards: 'Virtual mukofotlar',
    profileName: 'Dillola',
    digitalApprentice: 'Raqamli shogird',
    streak: '🔥 {count} kunlik seriya',
    achievementsCount: '{count} ta yutuq',
    semesterProgressNumber: '{count}% semestr rivojlanishi',
    seed: '🌱 Urug\'',
    sprout: '🌿 Kurtak',
    growingTree: '🌳 O\'sayotgan daraxt',
    knowledgeTree: '🌲 Bilim daraxti',
    titleBrand: 'Sening semestring. Sening yo\'ling. Sening darajang.',
    languageLabel: 'O‘zbekcha',
    languageSelector: '🌐 O‘zbekcha ▾',
    questLanguage: 'Vazifa tili',
    lessonComplete: 'Dars tugadi!',
    welcomeBack: 'Qaytganingizdan xursandmiz! Keling, davom ettiramiz.',
    missionReady: 'Bugungi vazifang tayyor! 25 daqiqa o‘qi va +30 XP kazan.',
  },
};

const DOCUMENT_I18N = {
  kk: {
    navUpload: 'Силабус жүктеу', uploadButton: 'Силабустан курс жасау', uploadTitle: 'Силабустан жеке курс жасау',
    uploadIntro: 'Силабустағы апталар мен тақырыптарды жеке оқу миссияларына айналдыру үшін PDF немесе DOCX жүкте.', unreadableDocument: 'Құжаттан оқылатын мәтін табылмады. PDF сканерленген болуы мүмкін.',
    dropTitle: 'Силабусыңды осында сүйреп апар', browse: 'Файлды таңдау', supportedFiles: 'PDF · DOCX · ең көбі 10 МБ',
    invalidType: 'Бұл файл түріне қолдау көрсетілмейді.', tooLarge: 'Файл өлшемі 10 МБ-тан аспауы керек.',
    backendUnavailable: 'Құжат өңдеу қызметіне қосылу мүмкін болмады. Серверді іске қосып көр.',
    llmNotConfigured: 'Миссия генерациялау үшін сервердегі LLM_API_KEY параметрін орнат.',
    reading: 'Оқу', splitting: 'Тақырыптарға бөлу', analyzing: 'Талдау', awaiting_confirmation: 'Растауды күтуде', verifying: 'Тексеру', generating: 'Миссияларды жасау', ready: 'Дайын',
    outlineReview: 'Курс құрылымдығын қарау', outlineIntro: 'Жасалған тақырыптарды қарап, қажет болса өңдеңіз: атауын өзгерту, біріктіру, бөлу, ретін ауыстыру, қиындығын таңдау.',
    confirmOutline: 'Құрылымды растау', moveUp: 'Жоғары', moveDown: 'Төмен', mergeWithNext: 'Келесімен біріктіру', splitTopic: 'Бөлу', splitPartA: 'Бөлік А', splitPartB: 'Бөлік В',
    sourceQuote: 'Дерек', sourcePage: 'бет', verifyFlagged: 'Кейбір сұрақтар мен карточкалар құжатпен расталмады. Жарияламас бұрын оларды өңде немесе қайта жаса.',
    publishToGroup: 'Топқа жариялау', publishIntro: 'Курсты топқа жариялау үшін топты таңдап, мерзім қойыңыз.',
    publishGroup: 'Топ', publishDeadline: 'Мерзім (міндетті емес)', publishConfirm: 'Жариялау', publishClose: 'Жабу', publishNoGroups: 'Жариялау үшін алдымен топ құрыңыз.', publishing: 'Жариялануда…', markCorrect: 'Дұрыс жауап',
    editMission: 'Миссияны өңдеу', missionTitle: 'Миссия атауы', missionDifficulty: 'Қиындық', taskTitle: 'Тапсырма атауы', front: 'Алдыңғы жағы', back: 'Артқы жағы', questionNumber: '{count}-сұрақ', optionNumber: '{count}-жауап нұсқасы', correctAnswer: 'Дұрыс жауап', explanation: 'Түсіндірме', saveMission: 'Өзгерістерді сақтау', regenerateItem: 'Элементті қайта жасау', courseNeedsReview: 'Жарияламас бұрын расталмаған элементтерді өңде немесе қайта жаса.',
    processingTitle: 'Оқу курсы дайындалып жатыр', coursePreview: 'Курсқа шолу', courseTitle: 'Курс атауы',
    topics: 'Тақырыптар', missionsAndQuizzes: '{count} миссия · әрқайсысында 5 сұрақ', rename: 'Атауын өзгерту',
    delete: 'Жою', regenerate: 'Қайта жасау', saveCourse: 'Курсты сақтау', courseSaved: 'Курс сақталды!',
    emptyCourses: 'Құжаттан жасалған курстар әлі жоқ.', uploadedCourses: 'Құжат курстары',
    openCourse: 'Курсты ашу', available: 'Қолжетімді', locked: 'Құлыпталған', completed: 'Аяқталған',
    mission: 'Миссия',             backToCourses: 'Курстарға оралу', summary: 'Қысқаша мазмұны', loadingCourses: 'Курстар жүктелуде…', loadingMission: 'Миссия жүктелуде…', loadingReview: 'Қайталау сұрақтары жүктелуде…', submitting: 'Жіберілуде…',
    flashcards: 'Карточкалар', quiz: 'Тест', quizCount: '{count} сұрақ', practicalTasks: 'Практикалық тапсырмалар',
    submitQuiz: 'Жауаптарды жіберу', missionReward: 'Миссия сыйлығы', correctAnswers: '{count}/{total} дұрыс',
    missionComplete: 'Миссия аяқталды', reviewTitle: 'Қайталау кезегі', reviewEmpty: 'Қазір қайталау керек сұрақ жоқ.',
    reviewDue: 'Қайталауға дайын', uploadAgain: 'Тағы құжат жүктеу', genericError: 'Әрекетті орындау мүмкін болмады. Қайталап көр.',
    courseNameRequired: 'Курс атауы кемінде 2 таңба болуы керек.', quizRequired: 'Жібермес бұрын барлық сұраққа жауап бер.',
    recommendation: 'AI Coach ұсынысы', reviewBefore: 'Келесі тақырыпқа дейін 10 минут қайтала.',
    difficultyEasy: 'Оңай', difficultyMedium: 'Орташа', difficultyHard: 'Қиын', savedCoursesMap: 'Курс тақырыптарының жолы',
    achievementFirstUpload: 'Алғашқы жүктеу', achievementFirstMission: 'Алғашқы миссия',
    achievementStreak: '3 күн қатарынан', achievementPerfect: 'Мінсіз тест',
    achievementCourse: 'Курс аяқталды', achievementFirstUploadDesc: 'Құжаттан алғашқы курсыңды жаса.', achievementFirstMissionDesc: 'Алғашқы оқу миссиясын аяқта.', achievementStreakDesc: 'Үш күн қатарынан миссия орында.', achievementPerfectDesc: 'Тестке бірінші әрекетте дұрыс жауап бер.', achievementCourseDesc: 'Курстың барлық тақырыбын аяқта.', retry: 'Қайталау', tryAgain: 'Тағы байқап көру', reviewCorrect: 'Дұрыс жауап!', reviewWrong: 'Әлі емес. Қайталап көр.', answerExplanations: 'Жауаптарға түсіндірме',
    personalCourse: 'Жеке курс', teacherCourse: 'Апай курсы', missionsDone: 'аяқталған миссиялар',
    treeBranchesTitle: 'Курс тақырыптарының тармақтары', quizTopic: 'Тақырыпты таңда', quizNextTopic: 'Келесі тақырып',
    generatedFromTitle: 'AI тақырып атауынан жасаған', deadline: 'Соңғы мерзім', syllabusTypeError: 'Силабус үшін PDF немесе DOCX таңда.',
  },
  en: {
    navUpload: 'Upload Syllabus', uploadButton: 'Create a course from a syllabus', uploadTitle: 'Create a personal course from a syllabus',
    uploadIntro: 'Upload a PDF or DOCX syllabus to turn its weeks and topics into personal learning missions.', unreadableDocument: 'No readable text was found. The PDF may be scanned or image-only.',
    dropTitle: 'Drag your syllabus here', browse: 'Choose a file', supportedFiles: 'PDF · DOCX · up to 10 MB',
    invalidType: 'This file type is not supported.', tooLarge: 'The file must be no larger than 10 MB.',
    backendUnavailable: 'Could not reach the document service. Make sure the server is running.',
    llmNotConfigured: 'Set LLM_API_KEY on the server to generate missions.',
    reading: 'Reading', splitting: 'Splitting topics', analyzing: 'Analyzing', awaiting_confirmation: 'Waiting for confirmation', verifying: 'Verifying', generating: 'Generating missions', ready: 'Ready',
    outlineReview: 'Review the course outline', outlineIntro: 'Review the generated topics and edit as needed: rename, merge, split, reorder, or change difficulty.',
    confirmOutline: 'Confirm outline', moveUp: 'Move up', moveDown: 'Move down', mergeWithNext: 'Merge with next', splitTopic: 'Split', splitPartA: 'Part A', splitPartB: 'Part B',
    sourceQuote: 'Source', sourcePage: 'page', verifyFlagged: 'Some questions or flashcards could not be verified against the document. Edit or regenerate them before publishing.',
    publishToGroup: 'Publish to group', publishIntro: 'Choose a group and set a deadline to publish this course.',
    publishGroup: 'Group', publishDeadline: 'Deadline (optional)', publishConfirm: 'Publish', publishClose: 'Close', publishNoGroups: 'Create a group first to publish a course.', publishing: 'Publishing…', markCorrect: 'Mark correct',
    editMission: 'Edit mission', missionTitle: 'Mission title', missionDifficulty: 'Difficulty', taskTitle: 'Task title', front: 'Front', back: 'Back', questionNumber: 'Question {count}', optionNumber: 'Option {count}', correctAnswer: 'Correct answer', explanation: 'Explanation', saveMission: 'Save changes', regenerateItem: 'Regenerate item', courseNeedsReview: 'Edit or regenerate unverified items before publishing.',
    processingTitle: 'Preparing your learning course', coursePreview: 'Course preview', courseTitle: 'Course title',
    topics: 'Topics', missionsAndQuizzes: '{count} missions · 5 questions each', rename: 'Rename',
    delete: 'Delete', regenerate: 'Regenerate', saveCourse: 'Save course', courseSaved: 'Course saved!',
    emptyCourses: 'You have no document courses yet.', uploadedCourses: 'Document courses',
    openCourse: 'Open course', available: 'Available', locked: 'Locked', completed: 'Completed',
    mission: 'Mission',             backToCourses: 'Back to courses', summary: 'Summary', loadingCourses: 'Loading courses…', loadingMission: 'Loading mission…', loadingReview: 'Loading review questions…', submitting: 'Submitting…',
    flashcards: 'Flashcards', quiz: 'Quiz', quizCount: '{count} questions', practicalTasks: 'Practical tasks',
    submitQuiz: 'Submit answers', missionReward: 'Mission reward', correctAnswers: '{count}/{total} correct',
    missionComplete: 'Mission complete', reviewTitle: 'Review queue', reviewEmpty: 'No questions are due for review.',
    reviewDue: 'Ready to review', uploadAgain: 'Upload another document', genericError: 'That action failed. Please try again.',
    courseNameRequired: 'Course title must be at least 2 characters.', quizRequired: 'Answer every question before submitting.',
    recommendation: 'AI Coach suggestion', reviewBefore: 'Review for 10 minutes before your next topic.',
    difficultyEasy: 'Easy', difficultyMedium: 'Medium', difficultyHard: 'Hard', savedCoursesMap: 'Course topic path',
    achievementFirstUpload: 'First Upload', achievementFirstMission: 'First Mission',
    achievementStreak: '3-day streak', achievementPerfect: 'Perfect Quiz',
    achievementCourse: 'Course Completed', achievementFirstUploadDesc: 'Create your first course from a document.', achievementFirstMissionDesc: 'Complete your first learning mission.', achievementStreakDesc: 'Complete missions on three consecutive days.', achievementPerfectDesc: 'Get every quiz answer right on your first attempt.', achievementCourseDesc: 'Complete every topic in a course.', retry: 'Review', tryAgain: 'Try again', reviewCorrect: 'Correct!', reviewWrong: 'Not quite. Review it again.', answerExplanations: 'Answer explanations',
    personalCourse: 'Personal course', teacherCourse: 'Teacher course', missionsDone: 'missions done',
    treeBranchesTitle: 'Course topic branches', quizTopic: 'Choose a topic', quizNextTopic: 'Next topic',
    generatedFromTitle: 'AI-generated from topic title', deadline: 'Deadline', syllabusTypeError: 'Choose a PDF or DOCX syllabus.',
  },
  ru: {
    navUpload: 'Загрузить силлабус', uploadButton: 'Создать курс из силлабуса', uploadTitle: 'Создать личный курс из силлабуса',
    uploadIntro: 'Загрузи PDF или DOCX силлабуса, чтобы превратить недели и темы в личные учебные миссии.', unreadableDocument: 'Не удалось прочитать текст. Возможно, PDF отсканирован или содержит только изображения.',
    dropTitle: 'Перетащи силлабус сюда', browse: 'Выбрать файл', supportedFiles: 'PDF · DOCX · до 10 МБ',
    invalidType: 'Этот тип файла не поддерживается.', tooLarge: 'Размер файла не должен превышать 10 МБ.',
    backendUnavailable: 'Не удалось подключиться к обработчику документов. Проверь, запущен ли сервер.',
    llmNotConfigured: 'Для создания миссий укажи LLM_API_KEY на сервере.',
    reading: 'Чтение', splitting: 'Разделение на темы', analyzing: 'Анализ', awaiting_confirmation: 'Ожидание подтверждения', verifying: 'Проверка', generating: 'Создание миссий', ready: 'Готово',
    outlineReview: 'Просмотр структуры курса', outlineIntro: 'Просмотрите сгенерированные темы и при необходимости отредактируйте: переименовать, объединить, разделить, изменить порядок и сложность.',
    confirmOutline: 'Подтвердить структуру', moveUp: 'Выше', moveDown: 'Ниже', mergeWithNext: 'Объединить с следующей', splitTopic: 'Разделить', splitPartA: 'Часть А', splitPartB: 'Часть В',
    sourceQuote: 'Источник', sourcePage: 'стр.', verifyFlagged: 'Некоторые вопросы или карточки не удалось проверить по документу. Отредактируйте или создайте их заново перед публикацией.',
    publishToGroup: 'Опубликовать в группу', publishIntro: 'Выберите группу и укажите срок, чтобы опубликовать курс.',
    publishGroup: 'Группа', publishDeadline: 'Срок (необязательно)', publishConfirm: 'Опубликовать', publishClose: 'Закрыть', publishNoGroups: 'Сначала создайте группу, чтобы опубликовать курс.', publishing: 'Публикуется…', markCorrect: 'Правильный ответ',
    editMission: 'Редактировать миссию', missionTitle: 'Название миссии', missionDifficulty: 'Сложность', taskTitle: 'Название задания', front: 'Лицевая сторона', back: 'Обратная сторона', questionNumber: 'Вопрос {count}', optionNumber: 'Вариант {count}', correctAnswer: 'Правильный ответ', explanation: 'Пояснение', saveMission: 'Сохранить изменения', regenerateItem: 'Создать элемент заново', courseNeedsReview: 'Перед публикацией отредактируйте или создайте заново непроверенные элементы.',
    processingTitle: 'Подготавливаем учебный курс', coursePreview: 'Предпросмотр курса', courseTitle: 'Название курса',
    topics: 'Темы', missionsAndQuizzes: '{count} миссий · по 5 вопросов в каждой', rename: 'Переименовать',
    delete: 'Удалить', regenerate: 'Создать заново', saveCourse: 'Сохранить курс', courseSaved: 'Курс сохранён!',
    emptyCourses: 'Пока нет курсов из документов.', uploadedCourses: 'Курсы из документов',
    openCourse: 'Открыть курс', available: 'Доступно', locked: 'Закрыто', completed: 'Завершено',
    mission: 'Миссия',             backToCourses: 'Назад к курсам', summary: 'Краткое содержание', loadingCourses: 'Загружаем курсы…', loadingMission: 'Загружаем миссию…', loadingReview: 'Загружаем вопросы для повторения…', submitting: 'Отправляем…',
    flashcards: 'Карточки', quiz: 'Тест', quizCount: 'Вопросов: {count}', practicalTasks: 'Практические задания',
    submitQuiz: 'Отправить ответы', missionReward: 'Награда за миссию', correctAnswers: '{count}/{total} верно',
    missionComplete: 'Миссия завершена', reviewTitle: 'Очередь повторения', reviewEmpty: 'Сейчас нет вопросов для повторения.',
    reviewDue: 'Пора повторить', uploadAgain: 'Загрузить ещё документ', genericError: 'Не удалось выполнить действие. Попробуй ещё раз.',
    courseNameRequired: 'Название курса должно содержать не менее 2 символов.', quizRequired: 'Ответь на все вопросы перед отправкой.',
    recommendation: 'Совет AI Coach', reviewBefore: 'Повтори материал 10 минут перед следующей темой.',
    difficultyEasy: 'Лёгкая', difficultyMedium: 'Средняя', difficultyHard: 'Сложная', savedCoursesMap: 'Путь по темам курса',
    achievementFirstUpload: 'Первая загрузка', achievementFirstMission: 'Первая миссия',
    achievementStreak: '3 дня подряд', achievementPerfect: 'Идеальный тест',
    achievementCourse: 'Курс завершён', achievementFirstUploadDesc: 'Создай первый курс из документа.', achievementFirstMissionDesc: 'Заверши первую учебную миссию.', achievementStreakDesc: 'Выполняй миссии три дня подряд.', achievementPerfectDesc: 'Ответь правильно на все вопросы с первой попытки.', achievementCourseDesc: 'Заверши все темы курса.', retry: 'Повторить', tryAgain: 'Попробовать ещё раз', reviewCorrect: 'Верно!', reviewWrong: 'Пока нет. Повтори ещё раз.', answerExplanations: 'Пояснения к ответам',
    personalCourse: 'Личный курс', teacherCourse: 'Курс преподавателя', missionsDone: 'миссий выполнено',
    treeBranchesTitle: 'Ветки тем курса', quizTopic: 'Выбери тему', quizNextTopic: 'Следующая тема',
    generatedFromTitle: 'Создано ИИ по названию темы', deadline: 'Срок', syllabusTypeError: 'Выбери силлабус в формате PDF или DOCX.',
  },
};

const PAGE_DATA = {
  student: {
    name: 'Dillola',
    level: 1,
    xp: 0,
    nextLevelXp: 500,
    streak: 0,
    semesterProgress: 0,
    achievements: 0,
    studyMinutes: 0,
    accuracy: 0,
    completedActivities: 0,
  },
  subjects: [],
  quests: [],
  assignments: [],
  achievements: [
    { name: 'First Step', icon: '🏅', desc: 'Complete your first task.', unlocked: true },
    { name: 'Consistency Master', icon: '🔥', desc: 'Study consistently for 7 days.', unlocked: true },
    { name: 'Knowledge Seeker', icon: '📚', desc: 'Complete 20 learning activities.', unlocked: true },
    { name: 'Code Explorer', icon: '💻', desc: 'Complete 20 programming exercises.', unlocked: false },
    { name: 'Quiz Master', icon: '🧠', desc: 'Achieve 90%+ on multiple quizzes.', unlocked: true },
    { name: 'Goal Hunter', icon: '🎯', desc: 'Complete a major learning goal.', unlocked: false },
    { name: 'Comeback', icon: '🚀', desc: 'Return after missing several days.', unlocked: true },
    { name: 'Semester Master', icon: '🏆', desc: 'Complete the semester journey.', unlocked: false },
  ],
  rewards: [
    { name: 'Profile Theme', cost: 2000, unlocked: true },
    { name: 'Avatar Style', cost: 3000, unlocked: true },
    { name: 'Knowledge Forest', cost: 5000, unlocked: false },
    { name: 'Legendary Badge', cost: 10000, unlocked: false },
  ],
  roadmap: [
    { label: 'Beginner Zone', icon: '🌱', done: true },
    { label: 'Programming Village', icon: '🏕', done: true },
    { label: 'Logic Forest', icon: '🌲', done: true },
    { label: 'Loop Mountains', icon: '⛰', done: true },
    { label: 'OOP Castle', icon: '🏰', done: false },
    { label: 'Final Project', icon: '🌌', done: false },
    { label: 'Semester Master', icon: '🏆', done: false },
  ],
  quiz: [
    {
      type: 'Code Output',
      text: 'What will this C# loop print?\nfor (int i = 0; i < 3; i++) { Console.WriteLine(i); }',
      options: ['0 1 2', '1 2 3', '0 1 2 3', '3 2 1'],
      answer: '0 1 2',
    },
    {
      type: 'Multiple Choice',
      text: 'A SQL JOIN that returns only matching rows from both tables is called:',
      options: ['LEFT JOIN', 'INNER JOIN', 'FULL JOIN', 'CROSS JOIN'],
      answer: 'INNER JOIN',
    },
    {
      type: 'Multiple Choice',
      text: 'A Linux command used to list files in the current directory is:',
      options: ['pwd', 'ls', 'mkdir', 'chmod'],
      answer: 'ls',
    },
  ],
};

const DASHBOARD_I18N = {
  kk: {
    greeting: 'Бүгінгі миссияң дайын.', subtitle: 'Кішкентай қадам. Үлкен прогресс.',
    apprentice: 'Цифрлық шәкірт', xpToNext: '{level}-деңгейге дейін {count} XP', viewProfile: 'Профильді көру',
    streakTitle: '12 КҮН ҚАТАРЫНАН', streakLine: 'Сен 12 күн қатарынан оқып жатырсың!', streakNudge: 'Бүгінгі миссияны орындап, серияны жалғастыр.', streakPaused: 'Серия тоқтады', streakReturn: 'Ештеңе етпейді — бүгін қайта бастайық.', niceWork: 'Жарайсың! ✨',
    days: ['Д', 'С', 'С', 'Б', 'Ж', 'С', 'Ж'], coachTitle: 'AI ОҚУ КӨМЕКШІСІ', coachHello: 'Сәлем! Бүгін сенің C# бойынша 2 тапсырмаң бар.', coachTip: 'Алдымен for циклін 10 минут қайталап алуды ұсынамын.', coachAction: 'AI кеңесін көру', planAction: 'Жоспар құру',
    questEyebrow: 'БҮГІНГІ МИССИЯ', questSubject: 'C# Programming', questName: 'For Loop Challenge', taskOne: '10-нан 1-ге дейін сандарды шығару', taskTwo: '3 практикалық тапсырма', taskThree: '5 сұрақтық AI Quiz', difficulty: 'ҚИЫНДЫҚ', estimated: 'ШАМАЛАНҒАН УАҚЫТ', minutes: '25 мин', startQuest: 'МИССИЯНЫ БАСТАУ',
    treeTitle: 'МЕНІҢ БІЛІМ АҒАШЫМ', treeStage: 'Өсіп келе жатқан білім', treeCopy: 'Әр орындалған тапсырма сенің біліміңді өсіреді.', viewTree: 'Ағашымды көру',
    semesterTitle: 'МЕНІҢ СЕМЕСТРІМ', learningJourney: 'СЕНІҢ ОҚУ САПАРЫҢ', journeyStart: 'БАСТАУ', journeyMap: 'Картаны көру', achievementsTitle: 'СОҢҒЫ ЖЕТІСТІКТЕР', journeyLabels: 'Бастаушы|Бағдарламалау ауылы|Логика орманы|Цикл таулары|OOP қамалы|Қорытынды жоба|Семестр шебері', achievementNames: 'Алғашқы қадам|Тұрақтылық шебері|Білім іздеуші',
    adviceReady: 'AI кеңесі ашылды. Қиын тақырыптарыңды бірге талдайық.', planReady: 'Оқу жоспары дайын. Бүгінгі миссиядан бастайық.',
  },
  en: {
    greeting: "Today's mission is ready.", subtitle: 'Small steps. Big progress.',
    apprentice: 'Digital Apprentice', xpToNext: '{count} XP to Level {level}', viewProfile: 'View profile',
    streakTitle: '12 DAY STREAK', streakLine: "You've studied 12 days in a row!", streakNudge: "Complete today's mission to keep your rhythm going.", streakPaused: 'Your streak paused', streakReturn: "That's okay. Let's start again today.", niceWork: 'Nice work! ✨',
    days: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], coachTitle: 'AI STUDY COACH', coachHello: 'Hi! You have 2 C# tasks on your plan today.', coachTip: 'I recommend a 10-minute review of for loops first.', coachAction: 'Get AI advice', planAction: 'Build a plan',
    questEyebrow: "TODAY'S QUEST", questSubject: 'C# Programming', questName: 'For Loop Challenge', taskOne: 'Count down from 10 to 1', taskTwo: 'Complete 3 practice exercises', taskThree: 'Take a 5-question AI quiz', difficulty: 'DIFFICULTY', estimated: 'ESTIMATED TIME', minutes: '25 min', startQuest: 'START QUEST',
    treeTitle: 'MY KNOWLEDGE TREE', treeStage: 'Growing Knowledge', treeCopy: 'Every completed task helps your knowledge grow.', viewTree: 'View my tree',
    semesterTitle: 'MY SEMESTER', learningJourney: 'YOUR LEARNING JOURNEY', journeyStart: 'START', journeyMap: 'View map', achievementsTitle: 'RECENT ACHIEVEMENTS', journeyLabels: 'Beginner|Programming Village|Logic Forest|Loop Mountains|OOP Castle|Final Project|Semester Master', achievementNames: 'First Step|Consistency Master|Knowledge Seeker',
    adviceReady: "Here's your AI advice. Let's work through your tricky topics together.", planReady: "Your study plan is ready. Let's begin with today's quest.",
  },
  ru: {
    greeting: 'Твоя сегодняшняя миссия готова.', subtitle: 'Маленький шаг. Большой прогресс.',
    apprentice: 'Цифровой ученик', xpToNext: '{count} XP до уровня {level}', viewProfile: 'Профиль',
    streakTitle: '12 ДНЕЙ ПОДРЯД', streakLine: 'Ты учишься уже 12 дней подряд!', streakNudge: 'Выполни сегодняшнюю миссию, чтобы продолжить серию.', streakPaused: 'Серия прервалась', streakReturn: 'Ничего страшного — начнём снова сегодня.', niceWork: 'Отличная работа! ✨',
    days: ['П', 'В', 'С', 'Ч', 'П', 'С', 'В'], coachTitle: 'AI-КОУЧ ПО УЧЁБЕ', coachHello: 'Привет! Сегодня у тебя 2 задания по C#.', coachTip: 'Сначала советую 10 минут повторить циклы for.', coachAction: 'Совет AI', planAction: 'Составить план',
    questEyebrow: 'МИССИЯ НА СЕГОДНЯ', questSubject: 'C# Programming', questName: 'Задание по циклу For', taskOne: 'Вывести числа от 10 до 1', taskTwo: 'Выполнить 3 практических задания', taskThree: 'Пройти AI-тест из 5 вопросов', difficulty: 'СЛОЖНОСТЬ', estimated: 'ПРИМЕРНОЕ ВРЕМЯ', minutes: '25 мин', startQuest: 'НАЧАТЬ МИССИЮ',
    treeTitle: 'МОЁ ДЕРЕВО ЗНАНИЙ', treeStage: 'Растущие знания', treeCopy: 'Каждое выполненное задание помогает твоим знаниям расти.', viewTree: 'Моё дерево',
    semesterTitle: 'МОЙ СЕМЕСТР', learningJourney: 'ТВОЙ УЧЕБНЫЙ ПУТЬ', journeyStart: 'СТАРТ', journeyMap: 'К карте', achievementsTitle: 'ПОСЛЕДНИЕ ДОСТИЖЕНИЯ', journeyLabels: 'Новичок|Деревня программирования|Лес логики|Горы циклов|Замок ООП|Финальный проект|Мастер семестра', achievementNames: 'Первый шаг|Мастер постоянства|Искатель знаний',
    adviceReady: 'Совет AI открыт. Давай вместе разберём сложные темы.', planReady: 'Учебный план готов. Начнём с сегодняшней миссии.',
  },
  ko: {
    greeting: '오늘의 미션이 준비됐어요.', subtitle: '작은 한 걸음, 큰 성장.',
    apprentice: '디지털 수습생', xpToNext: '레벨 {level}까지 {count} XP', viewProfile: '프로필 보기',
    streakTitle: '12일 연속 학습', streakLine: '12일 연속으로 공부하고 있어요!', streakNudge: '오늘의 미션을 완료하고 꾸준함을 이어가세요.', streakPaused: '연속 기록이 멈췄어요', streakReturn: '괜찮아요. 오늘 다시 시작해요.', niceWork: '잘했어요! ✨',
    days: ['월', '화', '수', '목', '금', '토', '일'], coachTitle: 'AI 학습 코치', coachHello: '안녕하세요! 오늘 C# 과제가 2개 있어요.', coachTip: '먼저 for 반복문을 10분 복습해 보세요.', coachAction: 'AI 조언 보기', planAction: '학습 계획 만들기',
    questEyebrow: '오늘의 미션', questSubject: 'C# Programming', questName: 'For 반복문 챌린지', taskOne: '10부터 1까지 출력하기', taskTwo: '실습 문제 3개 풀기', taskThree: 'AI 퀴즈 5문제 풀기', difficulty: '난이도', estimated: '예상 시간', minutes: '25분', startQuest: '미션 시작',
    treeTitle: '나의 지식 나무', treeStage: '자라나는 지식', treeCopy: '완료한 과제마다 지식이 자라납니다.', viewTree: '나무 보기',
    semesterTitle: '나의 학기', learningJourney: '나의 학습 여정', journeyStart: '시작', journeyMap: '지도 보기', achievementsTitle: '최근 업적', journeyLabels: '초보자|프로그래밍 마을|논리의 숲|반복문 산맥|객체지향 성|최종 프로젝트|학기 마스터', achievementNames: '첫걸음|꾸준함의 달인|지식 탐험가',
    adviceReady: 'AI 조언을 확인해 보세요. 어려운 주제를 함께 살펴봐요.', planReady: '학습 계획이 준비됐어요. 오늘의 미션부터 시작해요.',
  },
  tr: {
    greeting: 'Bugünün görevi hazır.', subtitle: 'Küçük adımlar. Büyük ilerleme.',
    apprentice: 'Dijital Çırak', xpToNext: 'Seviye {level} için {count} XP', viewProfile: 'Profili gör',
    streakTitle: '12 GÜNLÜK SERİ', streakLine: '12 gündür aralıksız çalışıyorsun!', streakNudge: 'Serini sürdürmek için bugünkü görevi tamamla.', streakPaused: 'Seri sona erdi', streakReturn: 'Sorun değil, bugün yeniden başlayalım.', niceWork: 'Harika iş! ✨',
    days: ['P', 'S', 'Ç', 'P', 'C', 'C', 'P'], coachTitle: 'AI ÇALIŞMA KOÇU', coachHello: 'Merhaba! Bugün planında 2 C# görevi var.', coachTip: 'Önce for döngülerini 10 dakika gözden geçirmeni öneririm.', coachAction: 'AI tavsiyesini gör', planAction: 'Plan oluştur',
    questEyebrow: 'BUGÜNÜN GÖREVİ', questSubject: 'C# Programming', questName: 'For Döngüsü Görevi', taskOne: '10’dan 1’e kadar sayıları yazdır', taskTwo: '3 alıştırma tamamla', taskThree: '5 soruluk AI testini çöz', difficulty: 'ZORLUK', estimated: 'TAHMİNİ SÜRE', minutes: '25 dk', startQuest: 'GÖREVE BAŞLA',
    treeTitle: 'BİLGİ AĞACIM', treeStage: 'Gelişen Bilgi', treeCopy: 'Tamamladığın her görev bilgini büyütür.', viewTree: 'Ağacımı gör',
    semesterTitle: 'DÖNEMİM', learningJourney: 'ÖĞRENME YOLCULUĞUN', journeyStart: 'BAŞLA', journeyMap: 'Haritayı gör', achievementsTitle: 'SON BAŞARILAR', journeyLabels: 'Başlangıç|Programlama Köyü|Mantık Ormanı|Döngü Dağları|OOP Kalesi|Bitirme Projesi|Dönem Ustası', achievementNames: 'İlk Adım|İstikrar Ustası|Bilgi Kaşifi',
    adviceReady: 'AI tavsiyen hazır. Zorlandığın konuları birlikte inceleyelim.', planReady: 'Çalışma planın hazır. Bugünün göreviyle başlayalım.',
  },
  uz: {
    greeting: 'Bugungi vazifang tayyor.', subtitle: 'Kichik qadam. Katta rivoj.',
    apprentice: 'Raqamli shogird', xpToNext: '{level}-darajagacha {count} XP', viewProfile: 'Profilni ko‘rish',
    streakTitle: '12 KUNLIK SERIYA', streakLine: 'Sen 12 kundan beri muntazam o‘qiyapsan!', streakNudge: 'Seriyani davom ettirish uchun bugungi vazifani bajar.', streakPaused: 'Seriya to‘xtadi', streakReturn: 'Hechqisi yo‘q — bugun yana boshlaymiz.', niceWork: 'Barakalla! ✨',
    days: ['Du', 'Se', 'Cho', 'Pa', 'Ju', 'Sha', 'Ya'], coachTitle: 'AI O‘QUV MURABBIYI', coachHello: 'Salom! Bugun rejangda C# bo‘yicha 2 ta vazifa bor.', coachTip: 'Avval for siklini 10 daqiqa takrorlashni tavsiya qilaman.', coachAction: 'AI maslahatini ko‘rish', planAction: 'Reja tuzish',
    questEyebrow: 'BUGUNGI VAZIFA', questSubject: 'C# Programming', questName: 'For sikli sinovi', taskOne: '10 dan 1 gacha sonlarni chiqarish', taskTwo: '3 ta amaliy mashqni bajarish', taskThree: '5 savolli AI testini yechish', difficulty: 'QIYINLIK', estimated: 'TAXMINIY VAQT', minutes: '25 daq', startQuest: 'VAZIFANI BOSHLASH',
    treeTitle: 'MENING BILIM DARAXTIM', treeStage: 'O‘sib borayotgan bilim', treeCopy: 'Har bir bajarilgan vazifa bilimingni oshiradi.', viewTree: 'Daraxtimni ko‘rish',
    semesterTitle: 'SEMESTRIM', learningJourney: 'SENING O‘QUV SAYOHATING', journeyStart: 'BOSHLASH', journeyMap: 'Xaritani ko‘rish', achievementsTitle: 'SO‘NGGI YUTUQLAR', journeyLabels: 'Boshlovchi|Dasturlash qishlog‘i|Mantiq o‘rmoni|Sikllar tog‘i|OOP qal’asi|Yakuniy loyiha|Semestr ustasi', achievementNames: 'Birinchi qadam|Izchillik ustasi|Bilim izlovchi',
    adviceReady: 'AI maslahati tayyor. Qiyin mavzularni birga ko‘rib chiqamiz.', planReady: 'O‘quv rejang tayyor. Bugungi vazifadan boshlaymiz.',
  },
};

function d(key, params = {}) {
  const copy = DASHBOARD_I18N[state.language] || DASHBOARD_I18N.kk;
  const value = copy[key] || DASHBOARD_I18N.en[key] || key;
  const text = Array.isArray(value) ? value.join(' ') : value;
  return text.replace(/\{(\w+)\}/g, (_, name) => params[name] ?? `{${name}}`);
}

const WORKFLOW_I18N = {
  kk: {
    setupTitle: 'Семестр жоспары', outlineLabel: 'Силлабусты немесе семестр жоспарын енгіз', outlinePlaceholder: 'C# Programming: айнымалылар, циклдер, массивтер\nLab 1: тапсыру күні 2026-10-16', analyze: 'Жоспарды құрастыру', upload: 'Файлды таңдау', fileHint: 'PDF/DOCX файлдарын талдау үшін серверлік AI қызметін қосыңыз. Мәтін мен TXT/CSV жергілікті өңделеді.', subjectName: 'Пән атауы', addSubject: 'Пән қосу', assignmentName: 'Тапсырма атауы', dueDate: 'Тапсыру күні', addAssignment: 'Тапсырма қосу', assignments: 'Алдағы тапсырмалар', noAssignments: 'Әзірге тапсырма жоқ.', tasks: 'Күнделікті тапсырмалар', complete: 'Орындалды деп белгілеу', completed: 'Орындалды', result: '{subjects} пән және {tasks} тапсырма жоспарға қосылды.', emptyOutline: 'Алдымен силлабус мәтінін енгізіңіз.', focusStart: 'Фокусты бастау', focusPause: 'Кідірту', focusFinish: 'Сеансты аяқтау', focusPartial: 'Сеанс сақталды. Бүгінгі уақытың да маңызды.', quizCorrect: 'Дұрыс! +20 XP', quizRetry: 'Әлі емес. Басқа тәсілді байқап көрейік.',
  },
  en: {
    setupTitle: 'Semester plan', outlineLabel: 'Paste your syllabus or semester outline', outlinePlaceholder: 'C# Programming: variables, loops, arrays\nLab 1: due 2026-10-16', analyze: 'Build my plan', upload: 'Choose a file', fileHint: 'PDF/DOCX extraction needs a configured AI backend. Pasted text, TXT, and CSV work locally.', subjectName: 'Subject name', addSubject: 'Add subject', assignmentName: 'Assignment title', dueDate: 'Due date', addAssignment: 'Add assignment', assignments: 'Upcoming assignments', noAssignments: 'No assignments yet.', tasks: 'Daily tasks', complete: 'Mark complete', completed: 'Completed', result: 'Added {subjects} subjects and {tasks} tasks to your plan.', emptyOutline: 'Paste your semester outline first.', focusStart: 'Start focus', focusPause: 'Pause', focusFinish: 'Finish session', focusPartial: 'Session saved. The time you studied still counts.', quizCorrect: 'Correct! +20 XP', quizRetry: 'Not quite yet. Let’s try another approach.',
  },
  ru: {
    setupTitle: 'План семестра', outlineLabel: 'Вставь программу или план семестра', outlinePlaceholder: 'C# Programming: переменные, циклы, массивы\nЛабораторная 1: срок 2026-10-16', analyze: 'Составить план', upload: 'Выбрать файл', fileHint: 'Для PDF/DOCX нужен настроенный AI-бэкенд. Текст, TXT и CSV обрабатываются локально.', subjectName: 'Название предмета', addSubject: 'Добавить предмет', assignmentName: 'Название задания', dueDate: 'Срок сдачи', addAssignment: 'Добавить задание', assignments: 'Ближайшие задания', noAssignments: 'Пока заданий нет.', tasks: 'Задания на сегодня', complete: 'Отметить выполненным', completed: 'Выполнено', result: 'Добавлено предметов: {subjects}, заданий: {tasks}.', emptyOutline: 'Сначала вставь программу семестра.', focusStart: 'Начать фокус', focusPause: 'Пауза', focusFinish: 'Завершить сеанс', focusPartial: 'Сеанс сохранён. Время занятий тоже важно.', quizCorrect: 'Верно! +20 XP', quizRetry: 'Пока нет. Давай попробуем другой подход.',
  },
  ko: {
    setupTitle: '학기 계획', outlineLabel: '강의 계획서 또는 학기 계획 붙여넣기', outlinePlaceholder: 'C# Programming: 변수, 반복문, 배열\n실습 1: 마감일 2026-10-16', analyze: '학습 계획 만들기', upload: '파일 선택', fileHint: 'PDF/DOCX 분석에는 AI 백엔드가 필요합니다. 붙여넣은 텍스트, TXT, CSV는 로컬에서 처리됩니다.', subjectName: '과목명', addSubject: '과목 추가', assignmentName: '과제명', dueDate: '마감일', addAssignment: '과제 추가', assignments: '예정된 과제', noAssignments: '아직 과제가 없어요.', tasks: '오늘의 할 일', complete: '완료로 표시', completed: '완료', result: '과목 {subjects}개와 과제 {tasks}개를 추가했어요.', emptyOutline: '먼저 학기 계획을 붙여넣어 주세요.', focusStart: '집중 시작', focusPause: '일시정지', focusFinish: '세션 종료', focusPartial: '세션을 저장했어요. 공부한 시간도 소중합니다.', quizCorrect: '정답! +20 XP', quizRetry: '아직이에요. 다른 방법으로 다시 살펴봐요.',
  },
  tr: {
    setupTitle: 'Dönem planı', outlineLabel: 'Ders planını veya dönem programını yapıştır', outlinePlaceholder: 'C# Programming: değişkenler, döngüler, diziler\nLab 1: teslim 2026-10-16', analyze: 'Planımı oluştur', upload: 'Dosya seç', fileHint: 'PDF/DOCX için yapılandırılmış bir AI sunucusu gerekir. Yapıştırılan metin, TXT ve CSV yerel işlenir.', subjectName: 'Ders adı', addSubject: 'Ders ekle', assignmentName: 'Ödev adı', dueDate: 'Teslim tarihi', addAssignment: 'Ödev ekle', assignments: 'Yaklaşan ödevler', noAssignments: 'Henüz ödev yok.', tasks: 'Günlük görevler', complete: 'Tamamlandı olarak işaretle', completed: 'Tamamlandı', result: 'Plana {subjects} ders ve {tasks} görev eklendi.', emptyOutline: 'Önce dönem planını yapıştır.', focusStart: 'Odaklanmayı başlat', focusPause: 'Duraklat', focusFinish: 'Oturumu bitir', focusPartial: 'Oturum kaydedildi. Çalıştığın süre de değerlidir.', quizCorrect: 'Doğru! +20 XP', quizRetry: 'Henüz değil. Başka bir yöntem deneyelim.',
  },
  uz: {
    setupTitle: 'Semestr rejasi', outlineLabel: 'O‘quv dasturini yoki semestr rejasini kiriting', outlinePlaceholder: 'C# Programming: o‘zgaruvchilar, sikllar, massivlar\nLab 1: muddat 2026-10-16', analyze: 'Rejamni tuzish', upload: 'Fayl tanlash', fileHint: 'PDF/DOCX uchun sozlangan AI serveri kerak. Matn, TXT va CSV mahalliy qayta ishlanadi.', subjectName: 'Fan nomi', addSubject: 'Fan qo‘shish', assignmentName: 'Vazifa nomi', dueDate: 'Topshirish muddati', addAssignment: 'Vazifa qo‘shish', assignments: 'Yaqin vazifalar', noAssignments: 'Hozircha vazifalar yo‘q.', tasks: 'Kunlik vazifalar', complete: 'Bajarildi deb belgilash', completed: 'Bajarildi', result: 'Rejaga {subjects} fan va {tasks} vazifa qo‘shildi.', emptyOutline: 'Avval semestr rejasini kiriting.', focusStart: 'Diqqatni boshlash', focusPause: 'Pauza', focusFinish: 'Sessiyani tugatish', focusPartial: 'Sessiya saqlandi. O‘qigan vaqting ham muhim.', quizCorrect: 'To‘g‘ri! +20 XP', quizRetry: 'Hali emas. Boshqa usulni sinab ko‘raylik.',
  },
};

const WORKFLOW_EXTRA_I18N = {
  kk: { focusDone: 'Фокус сеансы аяқталды! +25 XP', levelUp: 'ДЕҢГЕЙ ӨСТІ! 🚀', goalLabel: 'Оқу мақсаты', goalPlaceholder: 'Мысалы: C# циклдерін меңгеру', buildPlan: 'Жоспар құру', profileName: 'Атың', saveProfile: 'Профильді сақтау', loadingAI: 'Ойланып жатырмын…', planStep1: '{topic} тақырыбын қайтала', planStep2: 'Екі қысқа жаттығуды орында', planStep3: 'Бір аралық тексеруден өт', planStep4: 'Мақсатты жобада қолдан' },
  en: { focusDone: 'Focus session complete! +25 XP', levelUp: 'LEVEL UP! 🚀', goalLabel: 'Learning goal', goalPlaceholder: 'For example: master C# loops', buildPlan: 'Build my plan', profileName: 'Your name', saveProfile: 'Save profile', loadingAI: 'Thinking it through…', planStep1: 'Review {topic}', planStep2: 'Complete two short practice tasks', planStep3: 'Take a quick knowledge check', planStep4: 'Apply it in a small project' },
  ru: { focusDone: 'Сеанс фокуса завершён! +25 XP', levelUp: 'НОВЫЙ УРОВЕНЬ! 🚀', goalLabel: 'Учебная цель', goalPlaceholder: 'Например: освоить циклы C#', buildPlan: 'Составить план', profileName: 'Твоё имя', saveProfile: 'Сохранить профиль', loadingAI: 'Подбираю ответ…', planStep1: 'Повтори тему «{topic}»', planStep2: 'Выполни два коротких упражнения', planStep3: 'Пройди небольшую проверку', planStep4: 'Примени знания в мини-проекте' },
  ko: { focusDone: '집중 세션 완료! +25 XP', levelUp: '레벨 업! 🚀', goalLabel: '학습 목표', goalPlaceholder: '예: C# 반복문 익히기', buildPlan: '계획 만들기', profileName: '이름', saveProfile: '프로필 저장', loadingAI: '답변을 생각하고 있어요…', planStep1: '{topic} 복습하기', planStep2: '짧은 연습 문제 두 개 풀기', planStep3: '간단한 이해도 확인하기', planStep4: '작은 프로젝트에 적용하기' },
  tr: { focusDone: 'Odak oturumu tamamlandı! +25 XP', levelUp: 'SEVİYE ATLADIN! 🚀', goalLabel: 'Öğrenme hedefi', goalPlaceholder: 'Örnek: C# döngülerini öğrenmek', buildPlan: 'Planımı oluştur', profileName: 'Adın', saveProfile: 'Profili kaydet', loadingAI: 'Yanıtı hazırlıyorum…', planStep1: '{topic} konusunu gözden geçir', planStep2: 'İki kısa alıştırma tamamla', planStep3: 'Kısa bir bilgi kontrolü yap', planStep4: 'Küçük bir projede uygula' },
  uz: { focusDone: 'Diqqat sessiyasi tugadi! +25 XP', levelUp: 'DARAJA OSHDI! 🚀', goalLabel: 'O‘quv maqsadi', goalPlaceholder: 'Masalan: C# sikllarini o‘rganish', buildPlan: 'Reja tuzish', profileName: 'Ismingiz', saveProfile: 'Profilni saqlash', loadingAI: 'Javob tayyorlanmoqda…', planStep1: '{topic} mavzusini takrorla', planStep2: 'Ikkita qisqa mashqni bajar', planStep3: 'Qisqa bilim tekshiruvidan o‘t', planStep4: 'Kichik loyihada qo‘llab ko‘r' },
};

const LEVEL_TITLES = {
  kk: ['Жаңа зерттеуші', 'Ізденімпаз оқушы', 'Дағды қалыптастырушы', 'Мәселе шешуші', 'Код зерттеушісі', 'Білім іздеуші', 'IT саяхатшысы', 'Цифрлық шәкірт', 'IT маманы', 'Семестр шебері'],
  en: ['New Explorer', 'Curious Learner', 'Skill Builder', 'Problem Solver', 'Code Explorer', 'Knowledge Seeker', 'IT Adventurer', 'Digital Apprentice', 'IT Specialist', 'Semester Master'],
  ru: ['Новый исследователь', 'Любознательный ученик', 'Создатель навыков', 'Решатель задач', 'Исследователь кода', 'Искатель знаний', 'IT-путешественник', 'Цифровой ученик', 'IT-специалист', 'Мастер семестра'],
  ko: ['새로운 탐험가', '호기심 많은 학습자', '기술 개발자', '문제 해결사', '코드 탐험가', '지식 탐구자', 'IT 모험가', '디지털 수습생', 'IT 전문가', '학기 마스터'],
  tr: ['Yeni Kaşif', 'Meraklı Öğrenci', 'Beceri Geliştirici', 'Problem Çözücü', 'Kod Kaşifi', 'Bilgi Arayıcısı', 'BT Maceracısı', 'Dijital Çırak', 'BT Uzmanı', 'Dönem Ustası'],
  uz: ['Yangi kashfiyotchi', 'Qiziquvchan o‘quvchi', 'Ko‘nikma yaratuvchi', 'Muammo yechuvchi', 'Kod izlovchi', 'Bilim izlovchi', 'IT sarguzashtchisi', 'Raqamli shogird', 'IT mutaxassisi', 'Semestr ustasi'],
};
const PROGRESS_COPY = {
  kk: 'Сен {tasks} оқу әрекетін орындадың. Дәлдік: {accuracy}%. Келесі қадам: {topic} тақырыбын қайталау.',
  en: 'You have completed {tasks} learning activities at {accuracy}% accuracy. Next step: review {topic}.',
  ru: 'Ты выполнил(а) {tasks} учебных действий с точностью {accuracy}%. Следующий шаг: повторить тему «{topic}».',
  ko: '학습 활동 {tasks}개를 완료했고 정확도는 {accuracy}%예요. 다음 단계: {topic} 복습하기.',
  tr: '{tasks} öğrenme etkinliğini %{accuracy} doğrulukla tamamladın. Sıradaki adım: {topic} konusunu gözden geçir.',
  uz: '{tasks} ta o‘quv faoliyatini {accuracy}% aniqlik bilan bajarding. Keyingi qadam: {topic} mavzusini takrorlash.',
};
const PROGRESS_TITLES = {
  kk: 'Оқу қорытындысы', en: 'Study summary', ru: 'Итог обучения', ko: '학습 요약', tr: 'Çalışma özeti', uz: 'O‘qish xulosasi',
};
const QUIZ_COPY = {
  kk: { title: 'AI жасаған тест', generate: 'Тақырыпқа сай сұрақ' },
  en: { title: 'Adaptive quiz', generate: 'New topic question' },
  ru: { title: 'Адаптивный тест', generate: 'Вопрос по теме' },
  ko: { title: '맞춤 퀴즈', generate: '주제별 문제' },
  tr: { title: 'Uyarlanabilir test', generate: 'Konu sorusu' },
  uz: { title: 'Moslashuvchan test', generate: 'Mavzu savoli' },
};
const ACCESSIBILITY_COPY = {
  kk: 'Қозғалысты азайту', en: 'Reduce motion', ru: 'Уменьшить анимацию', ko: '동작 줄이기', tr: 'Hareketi azalt', uz: 'Harakatni kamaytirish',
};
const NEXT_LEVEL_THRESHOLDS = [100, 250, 500, 900, 1400, 2000, 2700, 4000, 5500, 7200];
const REWARD_COPY = {
  kk: { owned: 'Ашылды', unlock: 'Ашу' }, en: { owned: 'Unlocked', unlock: 'Unlock' }, ru: { owned: 'Открыто', unlock: 'Открыть' },
  ko: { owned: '해제됨', unlock: '해제하기' }, tr: { owned: 'Açıldı', unlock: 'Kilidi aç' }, uz: { owned: 'Ochildi', unlock: 'Ochish' },
};

function w(key, params = {}) {
  const value = WORKFLOW_I18N[state.language]?.[key]
    || WORKFLOW_EXTRA_I18N[state.language]?.[key]
    || QUIZ_COPY[state.language]?.[key]
    || (key === 'progressSummary' ? PROGRESS_COPY[state.language] : null)
    || (key === 'progressSummaryTitle' ? PROGRESS_TITLES[state.language] : null)
    || (key === 'reducedMotion' ? ACCESSIBILITY_COPY[state.language] : null)
    || WORKFLOW_EXTRA_I18N.en[key]
    || WORKFLOW_I18N.en[key]
    || QUIZ_COPY.en[key]
    || ACCESSIBILITY_COPY.en
    || key;
  return value.replace(/\{(\w+)\}/g, (_, name) => params[name] ?? `{${name}}`);
}

function getLevelTitle() {
  return (LEVEL_TITLES[state.language] || LEVEL_TITLES.en)[Math.max(0, Math.min(9, PAGE_DATA.student.level - 1))];
}

function createSampleStudyLog() {
  return [25, 40, 0, 35, 60, 45, 70].map((minutes, offset) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - offset));
    return { date: getLocalDateKey(date), minutes };
  });
}

const state = {
  activeTab: 'Dashboard',
  darkMode: false,
    reducedMotion: false,
  timerMinutes: 25,
  timerProgress: 0,
  currentQuest: 'Practice C# loops',
  xpBurst: 0,
  selectedAnswer: '',
  quizIndex: 0,
  language: loadStoredLanguage(),
  languageMenuOpen: false,
  selectedSubject: '',
  streakActive: true,
  levelUp: false,
  coachMessages: [],
  tutorInput: '',
  reflection: '',
  completedQuestIds: [],
  completedAssignmentIds: [],
  completedSubjectNames: [],
  semesterOutline: '',
  semesterStatus: '',
  weeklyStudyMinutes: 275,
  studyLog: createSampleStudyLog(),
  xpHistory: [],
  quizStats: { correct: 0, total: 0 },
  quizFeedback: '',
  timerSecondsRemaining: 1500,
  timerRunning: false,
  focusElapsedSeconds: 0,
  focusSessions: 0,
  dailyBonusClaimed: false,
  taskDayKey: getLocalDateKey(),
  lastActivityDate: getLocalDateKey(),
  focusMessage: '',
  learningGoal: '',
  goalPlan: [],
  documentCourses: [],
  materialLibrary: { files: [], storage: { usedBytes: 0, quotaBytes: 20 * 1024 ** 3 }, loading: false, error: '', syllabusOutline: null },
  materialUploads: [],
  materialPollTimer: null,
  documentCoursesLoaded: false,
  documentCoursesLoading: false,
  documentCoursesError: '',
  documentCourseDetails: null,
  selectedMissionId: '',
  documentUpload: { status: 'idle', progress: 0, step: 'reading', error: '', documentId: '', courseId: '', draft: null },
  documentPublish: { open: false, loading: false, groups: [], deadlineAt: '' },
  documentReviews: [],
  documentReviewsLoading: false,
  documentRecommendation: null,
  documentMissionResult: null,
  documentMissionAnswers: {},
  documentGamification: null,
  newDocumentAchievements: [],
  documentMissionLoading: false,
  documentMissionSubmitting: false,
  documentMissionError: '',
  aiGenerator: { loading: false, error: '', draft: null, topicId: '', difficulty: 'medium', count: 5, types: ['single_choice', 'short_answer'], language: 'kk' },
  aiTests: [],
  aiTest: null,
  aiTestAnswers: {},
  aiTestSubmitting: false,
  aiTestResult: null,
  focusAwarded: false,
  quizCourseId: '',
  quizTopicId: '',
  // --- Authentication / roles (step 1) ---
  authChecking: false,
  authUser: null,        // { id, email, displayName, role }
  authMode: 'login',     // 'login' | 'register'
  authBusy: false,
  authError: '',
  auth: { email: '', password: '', displayName: '', teacherInviteCode: '' },
  teacherGroups: [],
  teacherGroupsLoading: false,
  teacherGroupsError: '',
  teacherGroupsLoaded: false,
  groupResults: null,
  groupResultsLoading: false,
  groupResultsError: '',
  selectedResultsGroupId: '',
  groupActionMessage: '',
};

const app = document.getElementById('app');
const APP_STORAGE_KEY = 'myStudyQuest.app.v1';

function loadStoredLanguage() {
  const saved = localStorage.getItem('myStudyQuestLanguage');
  if (saved && LANGUAGES[saved]) return saved;
  return 'kk';
}

function saveLanguage(language) {
  localStorage.setItem('myStudyQuestLanguage', language);
}

function persistAppState() {
  try {
    localStorage.setItem(APP_STORAGE_KEY, JSON.stringify({
      student: PAGE_DATA.student,
      subjects: PAGE_DATA.subjects,
      quests: PAGE_DATA.quests,
      assignments: PAGE_DATA.assignments,
      quiz: PAGE_DATA.quiz,
      achievements: PAGE_DATA.achievements,
      rewards: PAGE_DATA.rewards,
      materialMetadata: state.materialLibrary.files.map(({ id, name, size, status }) => ({ id, name, size, status })),
      state: {
        darkMode: state.darkMode,
          reducedMotion: state.reducedMotion,
        reflection: state.reflection,
        completedQuestIds: state.completedQuestIds,
        completedAssignmentIds: state.completedAssignmentIds,
        completedSubjectNames: state.completedSubjectNames,
        dailyBonusClaimed: state.dailyBonusClaimed,
        taskDayKey: state.taskDayKey,
        lastActivityDate: state.lastActivityDate,
        semesterOutline: state.semesterOutline,
        semesterStatus: state.semesterStatus,
        weeklyStudyMinutes: state.weeklyStudyMinutes,
        studyLog: state.studyLog,
        xpHistory: state.xpHistory,
        quizStats: state.quizStats,
        focusSessions: state.focusSessions,
        learningGoal: state.learningGoal,
        goalPlan: state.goalPlan,
        coachMessages: state.coachMessages,
        coachMessages: state.coachMessages,
      },
    }));
  } catch (error) {
    console.warn('MyStudyQuest progress could not be saved.', error);
  }
}

function migrateLegacyStorage() {
  const migrations = [
    ['semesterQuest.app.v1', 'myStudyQuest.app.v1'],
    ['semesterQuestLanguage', 'myStudyQuestLanguage'],
  ];
  migrations.forEach(([legacyKey, newKey]) => {
    const legacyValue = localStorage.getItem(legacyKey);
    if (legacyValue !== null && localStorage.getItem(newKey) === null) {
      localStorage.setItem(newKey, legacyValue);
    }
    if (legacyValue !== null) localStorage.removeItem(legacyKey);
  });
}

function restoreAppState() {
  try {
    const saved = JSON.parse(localStorage.getItem(APP_STORAGE_KEY) || 'null');
    if (!saved) return;
    if (saved.student && typeof saved.student === 'object') Object.assign(PAGE_DATA.student, saved.student);
    if (Array.isArray(saved.materialMetadata)) {
      state.materialLibrary.files = saved.materialMetadata
        .filter((file) => file && typeof file.name === 'string' && Number.isFinite(file.size))
        .map((file) => ({ id: file.id || '', name: file.name, size: file.size, status: file.status || 'uploading' }));
    }
    for (const key of ['subjects', 'assignments', 'quiz', 'achievements', 'rewards']) {
      if (Array.isArray(saved[key])) PAGE_DATA[key] = saved[key];
    }
    if (Array.isArray(saved.quests)) {
      PAGE_DATA.quests = saved.quests.map((quest, index) => ({
        ...(PAGE_DATA.quests[index] || {}),
        ...quest,
        id: quest.id || PAGE_DATA.quests[index]?.id || createId('quest'),
        subject: quest.subject || PAGE_DATA.quests[index]?.subject || PAGE_DATA.subjects[0]?.name || '',
        category: quest.category || PAGE_DATA.quests[index]?.category || 'practice',
      }));
    }
    if (saved.state && typeof saved.state === 'object') {
      Object.assign(state, saved.state);
      state.timerRunning = false;
      state.timerSecondsRemaining = 1500;
      state.focusElapsedSeconds = 0;
      const today = getLocalDateKey();
      if (state.taskDayKey !== today) {
        state.completedQuestIds = [];
        state.dailyBonusClaimed = false;
        state.taskDayKey = today;
      }
      const daysSinceActivity = Math.floor((Date.now() - new Date(`${state.lastActivityDate}T00:00:00`).getTime()) / 86400000);
      if (daysSinceActivity > 1) state.streakActive = false;
      if (!state.studyLog.length) state.studyLog = createSampleStudyLog();
      state.weeklyStudyMinutes = state.studyLog.reduce((total, entry) => total + entry.minutes, 0);
    }
  } catch (error) {
    console.warn('Saved MyStudyQuest progress could not be read.', error);
  }
}

function t(key, params = {}) {
  const lang = I18N[state.language] || I18N.kk;
  const value = key.split('.').reduce((obj, segment) => obj && obj[segment], lang) || key;
  return value.replace(/\{(\w+)\}/g, (_, name) => params[name] ?? `{${name}}`);
}

function docT(key, params = {}) {
  const copy = DOCUMENT_I18N[state.language] || DOCUMENT_I18N.en;
  return (copy[key] || DOCUMENT_I18N.en[key] || key).replace(/\{(\w+)\}/g, (_, name) => params[name] ?? `{${name}}`);
}

function getNavLabels() {
  const student = {
    Dashboard: t('panel'),
    'My Semester': t('semester'),
    'Learning Map': t('learningMap'),
    "Today's Quests": t('todayQuests'),
    'Document Upload': 'Силабус жүктеу',
    'My Materials': 'Менің материалдарым',
    Groups: 'Топтар',
    Subjects: t('subjects'),
    'AI Coach': t('aiCoach'),
    Progress: t('progress'),
    Achievements: t('achievements'),
    Rewards: t('rewards'),
    Profile: t('profile'),
  };
  if (isTeacher()) {
    return student;
  }
  return student;
}

function formatXp(xp) {
  return xp.toLocaleString();
}

function formatStudyTime(minutes) {
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  return `${hours}h ${remaining}m`;
}

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatFocusTimer() {
  const minutes = Math.floor(state.timerSecondsRemaining / 60);
  const seconds = state.timerSecondsRemaining % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function refreshAchievements() {
  const completedCount = state.completedQuestIds.length + state.completedAssignmentIds.length;
  const lifetimeActivities = PAGE_DATA.student.completedActivities || completedCount;
  const unlock = (name, condition) => {
    const achievement = PAGE_DATA.achievements.find((item) => item.name === name);
    if (achievement && condition && !achievement.unlocked) {
      achievement.unlocked = true;
      PAGE_DATA.student.achievements += 1;
    }
  };
  unlock('First Step', completedCount >= 1);
  unlock('Knowledge Seeker', lifetimeActivities >= 20);
  unlock('Code Explorer', (PAGE_DATA.student.programmingExercises || 0) >= 20);
  unlock('Quiz Master', state.quizStats.total >= 5 && state.quizStats.correct / state.quizStats.total >= 0.9);
  unlock('Consistency Master', PAGE_DATA.student.streak >= 7);
  unlock('Semester Master', PAGE_DATA.student.level >= 10);
  unlock('Goal Hunter', state.goalPlan.length >= 4);
}

function recordStudyActivity(minutes) {
  const today = getLocalDateKey();
  if (state.lastActivityDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    state.streakActive = state.lastActivityDate === getLocalDateKey(yesterday);
    const returnedAfterBreak = !state.streakActive && Boolean(state.lastActivityDate);
    PAGE_DATA.student.streak = state.streakActive ? PAGE_DATA.student.streak + 1 : 1;
    state.lastActivityDate = today;
    if (returnedAfterBreak) {
      const comeback = PAGE_DATA.achievements.find((item) => item.name === 'Comeback');
      if (comeback) comeback.unlocked = true;
    }
  }
  state.streakActive = true;
  PAGE_DATA.student.studyMinutes = (PAGE_DATA.student.studyMinutes || 0) + minutes;
  state.weeklyStudyMinutes += minutes;
  const entry = state.studyLog.find((item) => item.date === today);
  if (entry) entry.minutes += minutes;
  else state.studyLog.push({ date: today, minutes });
  state.studyLog = state.studyLog.slice(-14);
  PAGE_DATA.student.completedActivities = (PAGE_DATA.student.completedActivities || 24) + 1;
}

function updateSubjectProgress(subject, amount) {
  if (!subject) return 0;
  subject.xp = subject.xp || 0;
  subject.progress = Math.min(100, (subject.progress || 0) + amount);
  if (subject.progress < 100 || state.completedSubjectNames.includes(subject.name)) return 0;
  state.completedSubjectNames.push(subject.name);
  subject.completed = true;
  PAGE_DATA.student.semesterProgress = Math.min(100, PAGE_DATA.student.semesterProgress + 5);
  return 500;
}

function getLevelProgress() {
  if (state.documentGamification) {
    const levelFloor = PAGE_DATA.student.level > 1
      ? PAGE_DATA.student.level * state.documentGamification.xpPerLevel
      : 0;
    const span = PAGE_DATA.student.nextLevelXp - levelFloor;
    return Math.max(0, Math.min(100, Math.round(((PAGE_DATA.student.xp - levelFloor) / span) * 100)));
  }
  if (PAGE_DATA.student.level === 8) return Math.round((PAGE_DATA.student.xp / PAGE_DATA.student.nextLevelXp) * 100);
  const levelFloor = PAGE_DATA.student.level > 1 ? NEXT_LEVEL_THRESHOLDS[PAGE_DATA.student.level - 2] : 0;
  const span = PAGE_DATA.student.nextLevelXp - levelFloor;
  return Math.max(0, Math.min(100, Math.round(((PAGE_DATA.student.xp - levelFloor) / span) * 100)));
}

function completeQuest(questId) {
  const quest = PAGE_DATA.quests.find((item) => item.id === questId);
  if (!quest || state.completedQuestIds.includes(questId)) return;
  state.completedQuestIds.push(questId);
  const subject = PAGE_DATA.subjects.find((item) => item.name === quest.subject);
  if (quest.category === 'practice' && quest.subject === 'C# Programming') PAGE_DATA.student.programmingExercises = (PAGE_DATA.student.programmingExercises || 0) + 2;
  if (subject) subject.xp = (subject.xp || 0) + quest.xp;
  const subjectBonus = updateSubjectProgress(subject, 2);
  PAGE_DATA.student.semesterProgress = Math.min(100, PAGE_DATA.student.semesterProgress + 1);
  recordStudyActivity(10);
  refreshAchievements();
  addXp(quest.xp + subjectBonus);

  if (state.completedQuestIds.length === PAGE_DATA.quests.length && !state.dailyBonusClaimed) {
    state.dailyBonusClaimed = true;
    addXp(50);
  }
  persistAppState();
  render();
}

function completeAssignment(assignmentId) {
  const assignment = PAGE_DATA.assignments.find((item) => item.id === assignmentId);
  if (!assignment || state.completedAssignmentIds.includes(assignmentId)) return;
  state.completedAssignmentIds.push(assignmentId);
  const subject = PAGE_DATA.subjects.find((item) => item.name === assignment.subject);
  if (subject) subject.xp = (subject.xp || 0) + assignment.xp;
  const subjectBonus = updateSubjectProgress(subject, assignment.kind === 'lab' ? 5 : 3);
  PAGE_DATA.student.semesterProgress = Math.min(100, PAGE_DATA.student.semesterProgress + 2);
  recordStudyActivity(20);
  refreshAchievements();
  addXp(assignment.xp + subjectBonus);
  persistAppState();
  render();
}

async function finishFocusSession() {
  if (!state.timerRunning && state.focusElapsedSeconds === 0) return;
  state.timerRunning = false;
  const minutes = Math.floor(state.focusElapsedSeconds / 60);
  if (minutes >= 25) {
    state.focusSessions += 1;
    recordStudyActivity(25);
    state.focusMessage = w('focusDone');
    state.timerSecondsRemaining = 1500;
    state.focusElapsedSeconds = 0;
    state.timerProgress = 0;
    const awarded = await awardFocusXp(25);
    addXp(awarded);
    return;
  }
  if (minutes > 0) recordStudyActivity(minutes);
  state.focusMessage = w('focusPartial');
  state.timerSecondsRemaining = 1500;
  state.focusElapsedSeconds = 0;
  state.timerProgress = 0;
  persistAppState();
  render();
}

function getCoachReply(query) {
  const q = query.toLowerCase();
  const replies = {
    kk: {
      loop: 'for циклі белгілі бір ретте қайталанатын цикл. Мысалы: for (int i = 0; i < 5; i++) { Console.WriteLine(i); } 0-ден 4-ке дейін басып шығарады.',
      sql: 'JOIN екі кестенің жолдарын біріктіреді. INNER JOIN тек сәйкес келетін жолдарды алып қалады, LEFT JOIN сол жақ кестедегі барлық жолдарды сақтайды.',
      code: 'Алдымен шартты, цикл шектерін және айнымалы инициализациясын тексер. Кішкентай, тексерілетін қадамдар қателерді тез табуға көмектеседі.',
      default: 'Мұны қарапайым мысал арқылы бөліп, кейін кеңес пен практика сұрағын беремін.',
    },
    en: {
      loop: 'A for loop repeats a block of code a set number of times. Example: for (int i = 0; i < 5; i++) { Console.WriteLine(i); } prints 0 through 4.',
      sql: 'A JOIN combines rows from tables. INNER JOIN keeps only matching rows, while LEFT JOIN keeps all rows from the left table.',
      code: 'Check the condition, loop boundaries, and variable initialization first. Small, testable steps usually reveal the bug quickly.',
      default: 'Let\'s break this into a simple example, then I\'ll give you a hint and a practice question so the concept clicks.',
    },
    ru: {
      loop: 'Цикл for выполняет блок кода заданное количество раз. Пример: for (int i = 0; i < 5; i++) { Console.WriteLine(i); } выводит числа от 0 до 4.',
      sql: 'JOIN объединяет строки из таблиц. INNER JOIN возвращает только совпадающие строки, а LEFT JOIN сохраняет все строки из левой таблицы.',
      code: 'Сначала проверь условие, границы цикла и инициализацию переменной. Небольшие проверяемые шаги обычно быстро показывают ошибку.',
      default: 'Разберём это на простом примере, а затем дам подсказку и практический вопрос, чтобы идея стала понятной.',
    },
    ko: {
      loop: 'for 반복문은 지정된 횟수만큼 코드 블록을 반복합니다. 예: for (int i = 0; i < 5; i++) { Console.WriteLine(i); }는 0부터 4까지 출력합니다.',
      sql: 'JOIN은 테이블의 행을 결합합니다. INNER JOIN은 일치하는 행만 반환하고 LEFT JOIN은 왼쪽 테이블의 모든 행을 유지합니다.',
      code: '먼저 조건, 반복문 경계, 변수 초기화를 확인하세요. 작은 단계로 검증하면 버그를 빠르게 찾을 수 있습니다.',
      default: '이 내용을 간단한 예제로 나눈 뒤 힌트와 연습 문제를 통해 이해를 돕겠습니다.',
    },
    tr: {
      loop: 'for döngüsü belirli sayıda kod bloğunu tekrarlar. Örnek: for (int i = 0; i < 5; i++) { Console.WriteLine(i); } 0 ile 4 arasını yazar.',
      sql: 'JOIN tabloların satırlarını birleştirir. INNER JOIN yalnızca eşleşen satırları tutar, LEFT JOIN sol tablodaki tüm satırları korur.',
      code: 'Önce koşulu, döngü sınırlarını ve değişken başlatmayı kontrol et. Küçük, test edilebilir adımlar hatayı hızlıca gösterir.',
      default: 'Bunu basit bir örnekle açıklayıp ardından ipucu ve pratik soru vererek kavramı pekiştireceğiz.',
    },
    uz: {
      loop: 'for sikli kod blokini ma\'lum soniga qadar takrorlaydi. Misol: for (int i = 0; i < 5; i++) { Console.WriteLine(i); } 0 dan 4 gacha chiqazadi.',
      sql: 'JOIN jadval qatorlarini birlashtiradi. INNER JOIN faqat mos keladigan qatorlarni qaytaradi, LEFT JOIN esa chap jadvaldagi barcha qatorlarni saqlaydi.',
      code: 'Avval shartni, sikl chegaralarini va o\'zgaruvchi boshlanishini tekshiring. Kichik, sinab ko\'riladigan qadamlari xatoni tez topishga yordam beradi.',
      default: 'Buni oddiy misol orqali yoritamiz, keyin maslahat va mashq savolini beraman, shunda tushuncha mustahkam bo\'ladi.',
    },
  };

  const langReplies = replies[state.language] || replies.en;
  if (/(for loop|for циклі|for döngüsü|for 반복문|for sikli|for цикле|for цикли)/i.test(q)) return langReplies.loop;
  if (/(sql|join|join \(|join\b|sql join|sql jo\u0131n|sql join)/i.test(q)) return langReplies.sql;
  if (/(c#|code|код|kod|코드|kod|dastur)/i.test(q)) return langReplies.code;
  return langReplies.default;
}

async function requestAiBackend(route, payload) {
  const endpoint = apiBaseUrl();
  if (!endpoint) return null;
  const response = await fetch(`${endpoint}/api/ai/${route}`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, language: state.language, level: PAGE_DATA.student.level }),
  });
  if (!response.ok) throw new Error(`AI service returned ${response.status}`);
  return response.json();
}

async function getTutorResponse(query) {
  try {
    const result = await requestAiBackend('tutor', {
      query,
      messages: state.coachMessages.slice(-8),
      subjects: PAGE_DATA.subjects,
      quizStats: state.quizStats,
    });
    if (typeof result?.reply === 'string') return result.reply;
  } catch (error) {
    console.warn('AI tutor service unavailable; using the local tutor response.', error);
  }
  return getCoachReply(query);
}

async function createGoalPlan(goal) {
  const weakest = [...PAGE_DATA.subjects].sort((left, right) => left.progress - right.progress)[0];
  const topic = weakest?.topics?.[0] || weakest?.name || 'your next topic';
  try {
    const result = await requestAiBackend('goal-plan', { goal, subjects: PAGE_DATA.subjects, quizStats: state.quizStats });
    if (Array.isArray(result?.steps) && result.steps.length) return result.steps.map((step) => typeof step === 'string' ? step : step.title).filter(Boolean);
  } catch (error) {
    console.warn('AI goal planner unavailable; using the local study plan.', error);
  }
  return [w('planStep1', { topic }), w('planStep2'), w('planStep3'), w('planStep4')];
}

async function submitGoalPlan() {
  const goal = document.getElementById('learningGoal')?.value?.trim();
  if (!goal) return;
  state.learningGoal = goal;
  state.goalPlan = await createGoalPlan(goal);
  persistAppState();
  render();
}

async function generateAdaptiveQuiz() {
  // When the student has uploaded courses, the "generate a question" button
  // moves to the next question of the selected (or next-unlocked) topic's quiz.
  const target = quizTargetTopic();
  if (target) {
    const quizLength = target.topic.mission.quiz.length;
    state.quizIndex = (state.quizIndex + 1) % quizLength;
    state.selectedAnswer = '';
    state.quizFeedback = '';
    persistAppState();
    render();
    return;
  }
  const weakest = [...PAGE_DATA.subjects].sort((left, right) => left.progress - right.progress)[0];
  const topic = weakest?.topics?.[0] || weakest?.name || 'programming fundamentals';
  try {
    const result = await requestAiBackend('quiz', {
      subject: weakest?.name,
      topic,
      difficulty: 'adaptive',
      material: state.semesterOutline,
      quizStats: state.quizStats,
    });
    const question = result?.question || result;
    if (question?.text && Array.isArray(question.options) && question.answer) {
      PAGE_DATA.quiz.unshift({ type: question.type || 'AI practice', text: question.text, options: question.options, answer: question.answer });
      state.quizIndex = 0;
      state.quizFeedback = '';
      persistAppState();
      render();
      return;
    }
  } catch (error) {
    console.warn('AI quiz service unavailable; using the local practice set.', error);
  }
  state.quizIndex = (state.quizIndex + 1) % PAGE_DATA.quiz.length;
  state.selectedAnswer = '';
  state.quizFeedback = '';
  render();
}

function renderNav() {
  const items = getNavLabels();
  return `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">MS</div>
        <div>
          <small>${t('universityQuest')}</small>
          <h2>${t('appName')}</h2>
        </div>
      </div>
      <nav class="nav">
        ${Object.keys(items)
          .map(
            (key) => `
              <button class="${key === state.activeTab ? 'active' : ''}" data-tab="${key}">
                ${items[key]}
              </button>
            `,
          )
          .join('')}
      </nav>
      ${state.authUser ? `
        <div class="profile-mini">
          <div>
            <small>${state.authUser.role === 'teacher' ? authT('teacher') : authT('student')}</small>
            <div><strong>${escapeHtml(state.authUser.displayName || state.authUser.email)}</strong></div>
            <small>${t('level')} ${PAGE_DATA.student.level} · ${PAGE_DATA.student.xp} XP</small>
          </div>
          <button class="small-btn" id="logoutBtn">${authT('logout')}</button>
        </div>
      ` : `
        <div class="profile-mini">
          <div>
            <small>${t('currentLevel')}</small>
            <div><strong>${t('level')} ${PAGE_DATA.student.level}</strong></div>
            <small>${PAGE_DATA.student.xp} XP</small>
          </div>
          <div class="brand-mark" style="width: 40px; height: 40px; border-radius: 50%;">D</div>
        </div>
      `}
    </aside>
  `;
}

function renderTopbar() {
  const currentLang = LANGUAGES[state.language];
  return `
    <header class="topbar ${state.activeTab === 'Dashboard' ? 'topbar-compact' : ''}">
      ${state.activeTab === 'Dashboard' ? '<div class="topbar-context">MyStudyQuest</div>' : `
        <div>
          <span class="tagline">${t('brandMessage')}</span>
          <h1>${t('ready')}</h1>
        </div>
      `}
      <div class="actions">
        <div class="lang-menu-wrap">
          <button class="language-selector" id="toggleLanguageMenu" aria-expanded="${state.languageMenuOpen}">
            🌐 ${currentLang.label} ▾
          </button>
          ${state.languageMenuOpen ? `
            <div class="language-menu">
              ${Object.entries(LANGUAGES)
                .map(
                  ([code, item]) => `
                    <button class="language-option ${code === state.language ? 'selected' : ''}" data-language="${code}">
                      ${item.short} ${item.label}
                    </button>
                  `,
                )
                .join('')}
            </div>
          ` : ''}
        </div>
        <button class="secondary-btn" id="toggleTheme">
          ${state.darkMode ? t('lightMode') : t('darkMode')}
        </button>
        <button class="primary-btn" id="startJourney">${t('startJourney')}</button>
      </div>
    </header>
  `;
}

function renderStats() {
  return `
    <section class="stats-grid">
      <div class="stat-card accent">
        <div class="stat-label">${t('level')}</div>
        <div class="stat-value">${String(PAGE_DATA.student.level).padStart(2, '0')}</div>
        <div class="stat-sub">${t('digitalApprentice')}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">${t('xp')}</div>
        <div class="stat-value">${formatXp(PAGE_DATA.student.xp)}</div>
        <div class="stat-sub">${t('nextLevel', { count: formatXp(PAGE_DATA.student.nextLevelXp) })}</div>
        <div class="xp-bar"><span style="width:${(PAGE_DATA.student.xp / PAGE_DATA.student.nextLevelXp) * 100}%"></span></div>
      </div>
      <div class="stat-card">
        <div class="stat-label">${t('currentStreak')}</div>
        <div class="stat-value">🔥 ${t('streakDays', { count: PAGE_DATA.student.streak })}</div>
        <div class="stat-sub">${t('missionReady')}</div>
      </div>
    </section>
    ${renderDocumentCourseMap()}
  `;
}

function treeStageIndex(progress = PAGE_DATA.student.semesterProgress) {
  const milestones = [12, 27, 43, 59, 75, 89, 100];
  let stageIndex = 0;
  milestones.forEach((milestone, index) => {
    if (progress >= milestone) stageIndex = index;
  });
  return stageIndex;
}

function renderDocumentRecommendation() {
  const recommendation = state.documentRecommendation;
  if (!recommendation) return '';
  return `
    <div class="document-recommendation">
      <strong>${docT('recommendation')}</strong>
      <span>${escapeHtml(recommendation.courseTitle)} · ${escapeHtml(recommendation.topicTitle)}</span>
      <small>${docT('reviewBefore')}</small>
      <button class="text-action" data-document-course="${escapeHtml(recommendation.courseId)}" data-document-topic="${escapeHtml(recommendation.topicId)}">${docT('openCourse')} ↗</button>
    </div>
  `;
}

function renderKnowledgeTreeBranches() {
  const branches = knowledgeTreeBranches();
  if (!branches.length) return '';
  return `
    <ul class="tree-branch-list" aria-label="${docT('treeBranchesTitle')}">
      ${branches
        .map(
          (branch) => `
            <li class="tree-branch-item ${escapeHtml(branch.state)}">
              <span class="tree-branch-mark" aria-hidden="true">${branch.state === 'completed' ? '❀' : branch.state === 'available' ? '🌱' : '🔒'}</span>
              <span class="tree-branch-label">${escapeHtml(branch.title)}</span>
              <span class="tree-branch-status">${docT(branch.state)}</span>
            </li>`,
        )
        .join('')}
    </ul>
  `;
}

function renderKnowledgeTreeFrame() {
  const motion = state.reducedMotion ? 'reduce' : 'full';
  const progress = semesterProgressPercent();
  return `<iframe class="knowledge-tree-frame" title="Semester progress knowledge tree" loading="lazy" src="knowledge-tree.html?embed=1&amp;stage=${treeStageIndex(progress)}&amp;motion=${motion}"></iframe>`;
}

function renderDashboard() {
  const xpToNext = PAGE_DATA.student.nextLevelXp - PAGE_DATA.student.xp;
  const levelProgress = getLevelProgress();
  const journey = PAGE_DATA.roadmap;
  const achievements = PAGE_DATA.achievements.filter((item) => item.unlocked).slice(0, 3);
  const todayMission = todayMissionData();
  return `
    <section class="dashboard-hero">
      <div class="hero-orbit" aria-hidden="true"></div>
      <div class="hero-copy">
        <div class="hero-eyebrow">${t('brandMessage')}</div>
        <div class="hero-welcome">${t('hello').replace('Dillola', escapeHtml(PAGE_DATA.student.name))}</div>
        <h1>${d('greeting')}</h1>
        <p>${d('subtitle')}</p>
        <button class="primary-btn document-dashboard-button" data-dashboard-action="upload">${docT('uploadButton')}</button>
      </div>
      <div class="hero-spark" aria-hidden="true">✦</div>
    </section>

    <section class="identity-grid">
      <article class="level-card">
        <div class="level-avatar" aria-hidden="true"><span>✦</span><strong>${escapeHtml((PAGE_DATA.student.name || 'D').slice(0, 1).toUpperCase())}</strong></div>
        <div class="level-content">
          <div class="level-kicker">⭐ ${t('level').toUpperCase()} ${String(PAGE_DATA.student.level).padStart(2, '0')}</div>
          <h2>${getLevelTitle()}</h2>
          <div class="level-xp">${formatXp(PAGE_DATA.student.xp)} <span>XP</span></div>
          <div class="level-progress-meta"><span>${d('xpToNext', { count: formatXp(xpToNext), level: String(Math.min(10, PAGE_DATA.student.level + 1)).padStart(2, '0') })}</span><strong>${levelProgress}%</strong></div>
          <div class="level-progress"><span style="width:${levelProgress}%"></span></div>
          <button class="text-action" data-dashboard-action="profile">${d('viewProfile')} <span>↗</span></button>
        </div>
      </article>

      <article class="streak-card">
        <div class="streak-top"><div class="streak-flame">🔥</div><div><div class="streak-kicker">${state.streakActive ? d('streakTitle') : d('streakPaused')}</div><h2>${state.streakActive ? d('streakLine') : d('streakReturn')}</h2></div></div>
        <p>${state.streakActive ? d('streakNudge') : d('streakReturn')}</p>
        <div class="streak-week">
          ${d('days').split(' ').map((day, index) => {
            const activity = state.documentGamification?.weeklyActivity?.[index];
            const isDone = activity ? activity.completed : index < 6;
            const isToday = activity ? activity.isToday : index === 6;
            return `<div class="streak-day"><span>${day}</span><b class="${isDone ? 'done' : isToday ? 'today' : ''}">${isDone ? '✓' : isToday ? '○' : '·'}</b></div>`;
          }).join('')}
        </div>
      </article>
    </section>

    <section class="coach-feature">
      <div class="coach-avatar" aria-hidden="true"><span>AI</span><i></i></div>
      <div class="coach-feature-copy">
        <div class="coach-feature-kicker">🤖 ${d('coachTitle')}</div>
        <h2>${d('coachHello')}</h2>
        <p>${d('coachTip')}</p>
        ${renderDocumentRecommendation()}
      </div>
      <div class="coach-feature-actions">
        <button class="secondary-btn" data-dashboard-action="advice">${d('coachAction')}</button>
        <button class="primary-btn" data-dashboard-action="plan">${d('planAction')}</button>
      </div>
    </section>

    <section class="quest-feature">
      <div class="quest-glow" aria-hidden="true"></div>
      <div class="quest-main">
        <div class="quest-feature-kicker">⚔️ ${d('questEyebrow')} <span>+${todayMission ? todayMission.xpReward : 75} XP</span></div>
        <div class="quest-subject">${todayMission ? escapeHtml(todayMission.courseTitle) : d('questSubject')}</div>
        <h2>${todayMission ? escapeHtml(todayMission.topicTitle) : d('questName')}</h2>
        <ul class="quest-objectives">
          ${(todayMission ? todayMission.objectives : [d('taskOne'), d('taskTwo'), d('taskThree')]).map((objective) => `<li><span>○</span>${escapeHtml(objective)}</li>`).join('')}
        </ul>
        <button class="quest-start" data-dashboard-action="quest" ${todayMission ? `data-mission-course="${escapeHtml(todayMission.courseId)}" data-mission-topic="${escapeHtml(todayMission.topicId)}"` : ''}>${d('startQuest')} <span>→</span></button>
      </div>
      <div class="quest-side">
        <div class="quest-emblem" aria-hidden="true"><span>⌘</span></div>
        <div class="quest-facts"><div><small>${d('difficulty')}</small><strong>${todayMission ? { easy: '⭐', medium: '⭐⭐', hard: '⭐⭐⭐' }[todayMission.difficulty] || '⭐⭐' : '⭐⭐'}</strong></div><div><small>${d('estimated')}</small><strong>${d('minutes')}</strong></div></div>
      </div>
    </section>

    <section class="dashboard-lower-grid">
      <article class="tree-card">
        <div class="section-kicker">${d('treeTitle')}</div>
        ${renderKnowledgeTreeFrame()}
        <h2>${d('treeStage')}</h2>
        <p>${d('treeCopy')}</p>
        ${renderKnowledgeTreeBranches()}
        <button class="text-action" data-dashboard-action="tree">${d('viewTree')} <span>↗</span></button>
      </article>
      <article class="semester-card">
        <div class="section-heading"><h2>🎓 ${d('semesterTitle')}</h2><span>${semesterProgressPercent()}%</span></div>
        <div class="semester-subjects">
          ${state.documentCourses.length
            ? state.documentCourses.filter((course) => course.status !== 'draft').slice(0, 5).map((course) => {
                const progress = courseProgress(course);
                return `
                  <button class="semester-subject" data-subject="${escapeHtml(course.title)}">
                    <span>${escapeHtml(course.title)}</span><div class="semester-bar"><i style="width:${progress}%"></i></div><strong>${progress}%</strong>
                  </button>
                `;
              }).join('')
            : PAGE_DATA.subjects.slice(0, 5).map((subject) => `
            <button class="semester-subject" data-subject="${subject.name}">
              <span>${subject.name}</span><div class="semester-bar"><i style="width:${subject.progress}%"></i></div><strong>${subject.progress}%</strong>
            </button>
          `).join('')}
        </div>
      </article>
    </section>

    <section class="journey-card">
      <div class="section-heading"><h2>🗺️ ${d('learningJourney')}</h2><button class="text-action" data-dashboard-action="map">${d('journeyMap')} <span>↗</span></button></div>
      <div class="journey-path">
        <div class="journey-start">${d('journeyStart')}</div>
        ${journey.map((step, index) => `<div class="journey-stop ${index <= treeStageIndex() ? 'unlocked' : 'locked'}"><span>${step.icon}</span><b>${d('journeyLabels').split('|')[index]}</b>${index < journey.length - 1 ? '<i></i>' : ''}</div>`).join('')}
      </div>
    </section>

    <section class="dashboard-achievements">
      <div class="section-heading"><h2>🏅 ${d('achievementsTitle')}</h2><button class="text-action" data-dashboard-action="achievements">${t('achievements')} <span>↗</span></button></div>
      <div class="achievement-preview">${achievements.map((achievement, index) => `<div class="achievement-preview-item"><span>${achievement.icon}</span><b>${d('achievementNames').split('|')[index]}</b></div>`).join('')}</div>
    </section>
  `;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function createId(prefix) {
  return `${prefix}-${globalThis.crypto?.randomUUID?.() || Date.now().toString(36)}`;
}

function apiBaseUrl() {
  const configured = String(window.MYSTUDYQUEST_CONFIG?.apiBaseUrl || window.SEMESTER_QUEST_CONFIG?.apiBaseUrl || '').trim();
  if (configured) return configured.replace(/\/$/, '');
  return ['http:', 'https:'].includes(window.location.protocol) ? window.location.origin : '';
}

// --- Course data derived from the backend (replaces hardcoded demo data) ---
function hasDocumentCourses() {
  return Boolean(state.documentCoursesLoaded && state.documentCourses.length);
}

function readyCourses() {
  return state.documentCourses.filter((course) => course.status !== 'draft');
}

function activeCourseId() {
  if (state.activeCourseId && readyCourses().some((course) => course.id === state.activeCourseId)) {
    return state.activeCourseId;
  }
  const recommendation = state.documentRecommendation?.courseId;
  if (recommendation && readyCourses().some((course) => course.id === recommendation)) return recommendation;
  return readyCourses()[0]?.id || '';
}

function activeCourse() {
  const id = activeCourseId();
  return readyCourses().find((course) => course.id === id) || null;
}

function courseProgress(course) {
  const total = course?.topics?.length || 0;
  const completed = course?.topics?.filter((topic) => topic.status === 'completed').length || 0;
  return total ? Math.round((completed / total) * 100) : 0;
}

function semesterProgressPercent() {
  if (hasDocumentCourses()) return courseProgress(activeCourse());
  return PAGE_DATA.student.semesterProgress || 0;
}

// Next unlocked mission (topic) of the active course: the first 'available' topic.
function nextMission() {
  const course = activeCourse();
  if (!course) return null;
  const topic = course.topics.find((item) => item.status === 'available')
    || course.topics.find((item) => item.status !== 'locked');
  return topic ? { course, topic } : null;
}

// One branch per topic of the active course for the Knowledge Tree.
function knowledgeTreeBranches() {
  const course = activeCourse();
  if (!course || !course.topics.length) return [];
  return course.topics.map((topic, index) => ({
    index,
    title: topic.title,
    state: topic.status, // 'completed' | 'available' | 'locked'
  }));
}

function currentFocusMission() {
  if (hasDocumentCourses()) {
    const mission = nextMission();
    return mission ? `${mission.course.title} · ${mission.topic.title}` : null;
  }
  return state.currentQuest;
}

// "Today's Mission" card content: the next unlocked mission from the active
// course, with a per-topic XP reward and the course's topic list as objectives.
function todayMissionData() {
  const mission = nextMission();
  if (!mission) return null;
  const missionData = mission.topic.mission;
  const xpReward = missionData?.xpReward || { easy: 25, medium: 50, hard: 75 }[missionData?.difficulty || 'medium'];
  const objectives = mission.course.topics
    .filter((topic) => topic.status !== 'locked')
    .slice(0, 3)
    .map((topic) => topic.title);
  return {
    courseId: mission.course.id,
    topicId: mission.topic.id,
    courseTitle: mission.course.title,
    topicTitle: mission.topic.title,
    difficulty: missionData?.difficulty || 'medium',
    xpReward,
    objectives,
  };
}

// The topic the AI-test card currently targets. Prefers the explicit selection,
// otherwise the active course's next unlocked topic. Returns {course, topic} or null.
function quizTargetTopic() {
  const courses = readyCourses();
  if (!courses.length) return null;
  if (state.quizTopicId) {
    for (const course of courses) {
      const topic = course.topics.find((item) => item.id === state.quizTopicId && item.mission);
      if (topic) return { course, topic };
    }
  }
  const mission = nextMission();
  if (mission) return mission;
  const first = courses[0];
  const fallback = first.topics.find((item) => item.mission);
  return fallback ? { course: first, topic: fallback } : null;
}

// Maps a generated quiz question to the existing demo question shape so the
// unmodified quiz UI renders it. Returns null when no generated question exists.
function currentQuizQuestion() {
  const target = quizTargetTopic();
  if (!target) return null;
  const quiz = target.topic.mission.quiz;
  const question = quiz[state.quizIndex % quiz.length];
  const isCode = /(code|output|консол|консоль|console|printf|stdout|cout|write)/i.test(question.question + ' ' + target.course.title);
  return {
    courseId: target.course.id,
    topicId: target.topic.id,
    courseTitle: target.course.title,
    topicTitle: target.topic.title,
    quizLength: quiz.length,
    type: isCode ? 'AI · Code output' : 'AI · ' + (target.course.title || 'Course'),
    text: question.question,
    options: question.options,
    answer: String(question.correctIndex),
    index: state.quizIndex % quiz.length,
  };
}

async function documentApi(path, options = {}) {
  const response = await fetch(`${apiBaseUrl()}/api/${path}`, {
    credentials: 'same-origin',
    ...options,
  });
  let payload = {};
  try {
    payload = await response.json();
  } catch {
    payload = {};
  }
  if (!response.ok) {
    const error = new Error(payload.error || 'REQUEST_FAILED');
    error.code = payload.error || 'REQUEST_FAILED';
    throw error;
  }
  return payload;
}

function formatMaterialSize(bytes) {
  if (bytes >= 1024 ** 3) return `${(bytes / 1024 ** 3).toFixed(1)} ГБ`;
  if (bytes >= 1024 ** 2) return `${(bytes / 1024 ** 2).toFixed(1)} МБ`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} КБ`;
  return `${bytes} Б`;
}

async function loadMaterialLibrary() {
  state.materialLibrary.loading = true;
  state.materialLibrary.error = '';
  render();
  try {
    const result = await documentApi('materials');
    state.materialLibrary.files = result.files || [];
    state.materialLibrary.storage = result.storage || state.materialLibrary.storage;
    persistAppState();
  } catch (error) {
    state.materialLibrary.error = error.code || 'MATERIALS_LOAD_FAILED';
  } finally {
    state.materialLibrary.loading = false;
    render();
    const pending = state.materialLibrary.files.some((file) => ['uploaded', 'processing'].includes(file.status));
    if (pending && !state.materialPollTimer) {
      state.materialPollTimer = setTimeout(() => {
        state.materialPollTimer = null;
        void loadMaterialLibrary();
      }, 4000);
    }
  }
}

function updateMaterialUpload(item, values) {
  const metadataChanged = Object.prototype.hasOwnProperty.call(values, 'status')
    || Object.prototype.hasOwnProperty.call(values, 'id');
  Object.assign(item, values);
  const index = state.materialLibrary.files.findIndex((file) => file.id === item.id);
  const meta = { id: item.id || '', name: item.name, size: item.size, status: item.status };
  if (index >= 0) state.materialLibrary.files[index] = { ...state.materialLibrary.files[index], ...meta };
  else state.materialLibrary.files.unshift(meta);
  if (metadataChanged) persistAppState();
  render();
}

function tusUploadId(upload) {
  const parts = String(upload?.url || '').split('/');
  return decodeURIComponent(parts[parts.length - 1] || '');
}

async function startMaterialUpload(item, resume = false) {
  if (!window.tus?.Upload) {
    updateMaterialUpload(item, { status: 'error', error: 'TUS_CLIENT_UNAVAILABLE' });
    return;
  }
  item.status = 'uploading';
  item.error = '';
  updateMaterialUpload(item, { status: 'uploading' });
  item.startedAt = Date.now() - (item.bytesUploaded || 0) / (item.speed || 1) * 1000;
  const upload = item.upload || new window.tus.Upload(item.file, {
    endpoint: `${apiBaseUrl()}/api/material-uploads`,
    chunkSize: 8 * 1024 * 1024,
    retryDelays: [0, 1000, 3000, 5000, 10000],
    storeFingerprintForResuming: true,
    removeFingerprintOnSuccess: true,
    withCredentials: true,
    metadata: {
      name: item.name,
      filetype: item.file.type || 'application/octet-stream',
      syllabus: String(Boolean(item.isSyllabus)),
    },
    onError(error) {
      const message = error?.originalResponse?.getBody?.() || error?.message || 'UPLOAD_FAILED';
      const status = error?.originalResponse?.getStatus?.();
      const proxyHint = [408, 413, 502, 503, 504].includes(status)
        ? ' Егер сайт nginx/reverse proxy артында болса, client_max_body_size пен proxy timeout мәндерін тексеріңіз.'
        : '';
      updateMaterialUpload(item, { status: 'error', error: `${String(message).slice(0, 300)}${proxyHint}` });
      void loadMaterialLibrary();
    },
    onProgress(bytesUploaded, bytesTotal) {
      item.id = item.id || tusUploadId(upload);
      const elapsedSeconds = Math.max(1, (Date.now() - item.startedAt) / 1000);
      const speed = bytesUploaded / elapsedSeconds;
      updateMaterialUpload(item, {
        bytesUploaded,
        speed,
        progress: bytesTotal ? Math.round((bytesUploaded / bytesTotal) * 100) : 0,
        remainingSeconds: speed > 0 ? Math.ceil((bytesTotal - bytesUploaded) / speed) : null,
      });
    },
    onSuccess() {
      item.id = tusUploadId(upload);
      updateMaterialUpload(item, { id: item.id, status: 'uploaded', progress: 100, bytesUploaded: item.size });
      void loadMaterialLibrary();
    },
  });
  item.upload = upload;
  if (resume) {
    try {
      const previous = await upload.findPreviousUploads();
      if (previous.length) upload.resumeFromPreviousUpload(previous[0]);
    } catch (error) {
      updateMaterialUpload(item, { status: 'error', error: error.message || 'UPLOAD_RESUME_FAILED' });
      return;
    }
  }
  upload.start();
}

function addMaterialFiles(fileList, isSyllabus) {
  const files = [...(fileList || [])];
  if (!files.length) return;
  files.forEach((file) => {
    const item = {
      localId: createId('material-upload'),
      id: '',
      name: file.name,
      size: file.size,
      status: 'queued',
      progress: 0,
      bytesUploaded: 0,
      speed: 0,
      remainingSeconds: null,
      file,
      upload: null,
      isSyllabus,
    };
    state.materialUploads.unshift(item);
    void startMaterialUpload(item, true);
  });
  render();
}

async function pauseMaterialUpload(item) {
  if (item.upload) await item.upload.abort(false);
  updateMaterialUpload(item, { status: 'paused' });
}

async function cancelMaterialUpload(item) {
  try {
    if (item.upload) await item.upload.abort(true);
  } catch (error) {
    updateMaterialUpload(item, { status: 'error', error: error.message || 'Жүктеуді тоқтату мүмкін болмады.' });
    return;
  }
  const uploadId = item.id || tusUploadId(item.upload);
  if (uploadId) {
    try {
      await documentApi(`materials/${encodeURIComponent(uploadId)}`, { method: 'DELETE' });
    } catch (error) {
      updateMaterialUpload(item, { status: 'error', error: error.message || 'Файлды жою мүмкін болмады.' });
      return;
    }
  }
  state.materialUploads = state.materialUploads.filter((upload) => upload !== item);
  state.materialLibrary.files = state.materialLibrary.files.filter((file) => file.id !== uploadId);
  persistAppState();
  await loadMaterialLibrary();
}

async function deleteMaterial(fileId) {
  try {
    await documentApi(`materials/${encodeURIComponent(fileId)}`, { method: 'DELETE' });
    state.materialLibrary.files = state.materialLibrary.files.filter((file) => file.id !== fileId);
    await loadMaterialLibrary();
  } catch (error) {
    state.materialLibrary.error = error.code || 'MATERIAL_DELETE_FAILED';
    render();
  }
}

async function reprocessMaterial(fileId) {
  try {
    await documentApi(`materials/${encodeURIComponent(fileId)}/reprocess`, { method: 'POST' });
    await loadMaterialLibrary();
  } catch (error) {
    state.materialLibrary.error = error.code || 'MATERIAL_REPROCESS_FAILED';
    render();
  }
}

async function assignMaterial(fileId, topicId) {
  try {
    await documentApi(`materials/${encodeURIComponent(fileId)}/assign`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topicId: topicId || null }),
    });
    await loadMaterialLibrary();
  } catch (error) {
    state.materialLibrary.error = error.code || 'MATERIAL_ASSIGN_FAILED';
    render();
  }
}

async function analyzeMaterialSyllabus(fileId) {
  state.materialLibrary.loading = true;
  render();
  try {
    const result = await documentApi('analyze-syllabus', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileId }),
    });
    state.materialLibrary.syllabusOutline = result.outline;
    state.materialLibrary.error = '';
  } catch (error) {
    state.materialLibrary.error = error.code || 'SYLLABUS_ANALYSIS_FAILED';
  } finally {
    state.materialLibrary.loading = false;
    render();
  }
}

async function generateAiDraft() {
  if (!state.aiGenerator.topicId) {
    state.aiGenerator.error = 'ТАҚЫРЫПТЫ ТАҢДАҢЫЗ';
    render();
    return;
  }
  state.aiGenerator.loading = true;
  state.aiGenerator.error = '';
  render();
  try {
    const result = await documentApi('generate/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        topicId: state.aiGenerator.topicId,
        difficulty: state.aiGenerator.difficulty,
        count: state.aiGenerator.count,
        types: state.aiGenerator.types,
        language: state.aiGenerator.language,
      }),
    });
    state.aiGenerator.draft = await documentApi(`drafts/${encodeURIComponent(result.draftId)}`);
  } catch (error) {
    state.aiGenerator.error = error.code || 'AI_GENERATION_FAILED';
  } finally {
    state.aiGenerator.loading = false;
    render();
  }
}

async function editAiQuestion(questionId) {
  if (!state.aiGenerator.draft) return;
  const row = state.aiGenerator.draft.questions.find((item) => item.id === questionId);
  if (!row) return;
  const question = window.prompt('Сұрақ мәтіні', row.question);
  if (question === null) return;
  const explanation = window.prompt('Түсіндірме', row.explanation);
  if (explanation === null) return;
  state.aiGenerator.draft = await documentApi(
    `drafts/${encodeURIComponent(state.aiGenerator.draft.id)}/questions/${encodeURIComponent(questionId)}`,
    { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question, explanation }) },
  );
  render();
}

async function deleteAiQuestion(questionId) {
  if (!state.aiGenerator.draft) return;
  await documentApi(`drafts/${encodeURIComponent(state.aiGenerator.draft.id)}/questions/${encodeURIComponent(questionId)}`, { method: 'DELETE' });
  state.aiGenerator.draft = await documentApi(`drafts/${encodeURIComponent(state.aiGenerator.draft.id)}`);
  render();
}

async function regenerateAiQuestion(questionId) {
  if (!state.aiGenerator.draft) return;
  state.aiGenerator.loading = true;
  render();
  try {
    state.aiGenerator.draft = await documentApi(
      `drafts/${encodeURIComponent(state.aiGenerator.draft.id)}/questions/${encodeURIComponent(questionId)}/regenerate`,
      { method: 'POST' },
    );
  } finally {
    state.aiGenerator.loading = false;
    render();
  }
}

async function publishAiDraft() {
  if (!state.aiGenerator.draft) return;
  state.aiGenerator.loading = true;
  render();
  try {
    await documentApi(`drafts/${encodeURIComponent(state.aiGenerator.draft.id)}/publish`, { method: 'POST' });
    state.aiGenerator.draft.status = 'published';
  } catch (error) {
    state.aiGenerator.error = error.code || 'PUBLISH_FAILED';
  } finally {
    state.aiGenerator.loading = false;
    render();
  }
}

async function loadAiTests() {
  try {
    state.aiTests = await documentApi('tests');
  } catch {
    state.aiTests = [];
  }
  render();
}

async function openAiTest(testId) {
  state.aiTest = await documentApi(`tests/${encodeURIComponent(testId)}`);
  state.aiTestAnswers = {};
  state.aiTestResult = null;
  render();
}

async function submitAiTest() {
  if (!state.aiTest) return;
  state.aiTestSubmitting = true;
  render();
  try {
    const answers = state.aiTest.questions.map((question) => ({
      questionId: question.id,
      answer: state.aiTestAnswers[question.id] ?? '',
    }));
    state.aiTestResult = await documentApi(`tests/${encodeURIComponent(state.aiTest.testId)}/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answers }),
    });
  } catch (error) {
    state.aiTestResult = { error: error.code || 'TEST_SUBMIT_FAILED' };
  } finally {
    state.aiTestSubmitting = false;
    render();
  }
}

function documentErrorMessage(code) {
  if (code === 'BACKEND_UNAVAILABLE' || code === 'Failed to fetch') return docT('backendUnavailable');
  if (code === 'LLM_NOT_CONFIGURED') return docT('llmNotConfigured');
  if (code === 'USER_QUOTA_EXCEEDED') return 'Сақтау орны жеткіліксіз. Артық файлдарды өшіріп, қайта көріңіз.';
  if (code === 'MAX_FILE_SIZE' || code === 'FILE_TOO_LARGE') return 'Файл көлемі серверде рұқсат етілген шектен асты.';
  if (code === 'EMBEDDING_NOT_CONFIGURED') return 'Материалды іздеу үшін серверде LLM_API_KEY орнату қажет.';
  if (code === 'SYLLABUS_NOT_READY') return 'Силабусты талдаудан бұрын өңдеу аяқталғанын күтіңіз.';
  if (code === 'SYLLABUS_FILE_NOT_FOUND') return 'Талдауға белгіленген силабус файлы табылмады.';
  if (code === 'MATERIAL_PROCESSING_CANNOT_DELETE') return 'Файл өңделіп жатыр. Өңдеу аяқталған соң жоюға болады.';
  if (code === 'OCR_DEPENDENCY_MISSING') return 'OCR өңдеуге Tesseract орнатыңыз; PDF өңдеуге Poppler қажет.';
  if (code === 'PROCESSOR_DEPENDENCY_MISSING') return 'Файл өңдеу құралы серверде орнатылмаған.';
  if (code === 'TRANSCRIPTION_FAILED' || code === 'LLM_NOT_CONFIGURED') return 'Аудионы мәтінге айналдыру мүмкін болмады. AI қызметінің баптауын тексеріңіз.';
  if (code === 'COURSE_NEEDS_REVIEW') return docT('courseNeedsReview');
  if (code === 'UNSUPPORTED_FILE_TYPE' || code === 'INVALID_FILE_CONTENT') return docT('invalidType');
  if (code === 'UNSUPPORTED_SYLLABUS_TYPE') return docT('syllabusTypeError');
  if (code === 'FILE_TOO_LARGE') return docT('tooLarge');
  if (code === 'PDF_NO_TEXT' || code === 'DOCUMENT_NO_TEXT') return docT('unreadableDocument');
  return docT('genericError');
}

const AUTH_I18N = {
  kk: {
    loginTitle: 'Кіру', registerTitle: 'Тіркелу',
    email: 'Эл. пошта', password: 'Құпия сөз', displayName: 'Аты-жөніңіз',
    teacherInvite: 'Мұғалім коды (міндетті емес)',
    login: 'Кіру', register: 'Тіркелу',
    haveAccount: 'Аккаунтың бар ма? Кіру', noAccount: 'Аккаунт жоқ па? Тіркелу',
    logout: 'Шығу',
    teacher: 'Мұғалім', student: 'Оқушы',
    loading: 'Жүктелуде…',
    errInvalid: 'Бұл мәліметтер дұрыс емес.',
    errCredentials: 'Пошта немесе құпия сөз қате.',
    errEmailTaken: 'Бұл пошта бұрын тіркелген.',
    errInvite: 'Мұғалім коды қате немесе мұғалім рөлі қолжетімсіз.',
    errAuth: 'Авторизация қажет.',
  },
  en: {
    loginTitle: 'Sign in', registerTitle: 'Create account',
    email: 'Email', password: 'Password', displayName: 'Your name',
    teacherInvite: 'Teacher invite code (optional)',
    login: 'Sign in', register: 'Create account',
    haveAccount: 'Have an account? Sign in', noAccount: 'No account? Create one',
    logout: 'Sign out',
    teacher: 'Teacher', student: 'Student',
    loading: 'Loading…',
    errInvalid: 'That information is invalid.',
    errCredentials: 'Email or password is incorrect.',
    errEmailTaken: 'This email is already registered.',
    errInvite: 'Invalid teacher code, or the teacher role is unavailable.',
    errAuth: 'Authentication required.',
  },
  ru: {
    loginTitle: 'Войти', registerTitle: 'Создать аккаунт',
    email: 'Эл. почта', password: 'Пароль', displayName: 'Ваше имя',
    teacherInvite: 'Код преподавателя (необязательно)',
    login: 'Войти', register: 'Создать аккаунт',
    haveAccount: 'Уже есть аккаунт? Войти', noAccount: 'Нет аккаунта? Создать',
    logout: 'Выйти',
    teacher: 'Преподаватель', student: 'Студент',
    loading: 'Загрузка…',
    errInvalid: 'Некорректные данные.',
    errCredentials: 'Неверная почта или пароль.',
    errEmailTaken: 'Эта почта уже зарегистрирована.',
    errInvite: 'Неверный код преподавателя, либо роль недоступна.',
    errAuth: 'Требуется авторизация.',
  },
};

const TEACHER_I18N = {
  kk: {
    uploadMaterial: 'Материал жүктеу', myCourses: 'Менің курстарым', groups: 'Топтар', studentResults: 'Оқушы нәтижелері',
    teacherWorkspace: 'Мұғалім кеңістігі',
    uploadTitle: 'Материал жүктеу', uploadEmpty: 'Курсты жасау үшін PDF, DOCX, PPTX немесе TXT файлын жүктеңіз.',
    uploadComingSoon: 'Материалды өңдеу келесі қадамда қосылады.',
    coursesTitle: 'Менің курстарым', coursesEmpty: 'Әзірге курстар жоқ. Алдымен материал жүктеңіз.',
    groupsTitle: 'Топтар', groupsEmpty: 'Топ әлі құрылмаған. Топ құрып, оқушыларға қосу кодын беріңіз.',
    resultsTitle: 'Оқушы нәтижелері', resultsEmpty: 'Оқушы нәтижелері әлі жоқ. Топқа курс жариялағанда олардың прогресі осында көрінеді.',
    loadingGroups: 'Топтар жүктелуде…',
    createGroup: 'Топ құру', groupName: 'Топ атауы', create: 'Құру', joinCode: 'Қосылу коды', joinGroup: 'Топқа қосылу',
    codePlaceholder: 'Мұғалім берген код', groupJoined: 'Топқа қосылдыңыз.', groupCreated: 'Топ құрылды.',
    leaderboard: 'Топ рейтингі', leaderboardOn: 'Қосулы', leaderboardOff: 'Өшірулі', students: 'Оқушылар',
    publish: 'Топқа жариялау', selectGroup: 'Топты таңда', saveMission: 'Өзгерістерді сақтау',
    editCourse: 'Курсты өңдеу', deleteCourse: 'Курсты жою', draft: 'Жоба', published: 'Жарияланған',
    noGroupsForPublish: 'Алдымен топ құрыңыз.', noCoursesForResults: 'Бұл топта жарияланған курстар жоқ.',
    selectResultsGroup: 'Нәтижесін көру үшін топты таңдаңыз.', averageXp: 'Орташа XP', xpEarned: 'Жиналған XP',
    completion: 'Орындалуы', quizScore: 'Тест ұпайы', weakestTopics: 'Әлсіз тақырыптар', noAttempts: 'Әзірге жауап жоқ.',
    groupError: 'Топ әрекеті орындалмады.', courseError: 'Курс әрекеті орындалмады.',
  },
  en: {
    uploadMaterial: 'Upload material', myCourses: 'My courses', groups: 'Groups', studentResults: 'Student results',
    teacherWorkspace: 'Teacher workspace',
    uploadTitle: 'Upload material', uploadEmpty: 'Upload a PDF, DOCX, PPTX or TXT file to build a course.',
    uploadComingSoon: 'Material processing is coming in the next step.',
    coursesTitle: 'My courses', coursesEmpty: 'No courses yet. Upload a material first.',
    groupsTitle: 'Groups', groupsEmpty: 'No groups yet. Create a group and share its join code with your students.',
    resultsTitle: 'Student results', resultsEmpty: 'No student results yet. Once you publish a course to a group, student progress shows up here.',
    loadingGroups: 'Loading groups…',
    createGroup: 'Create group', groupName: 'Group name', create: 'Create', joinCode: 'Join code', joinGroup: 'Join a group',
    codePlaceholder: 'Code from your teacher', groupJoined: 'You joined the group.', groupCreated: 'Group created.',
    leaderboard: 'Group leaderboard', leaderboardOn: 'On', leaderboardOff: 'Off', students: 'Students',
    publish: 'Publish to group', selectGroup: 'Choose a group', saveMission: 'Save changes',
    editCourse: 'Edit course', deleteCourse: 'Delete course', draft: 'Draft', published: 'Published',
    noGroupsForPublish: 'Create a group first.', noCoursesForResults: 'This group has no published courses.',
    selectResultsGroup: 'Choose a group to view results.', averageXp: 'Average XP', xpEarned: 'XP earned',
    completion: 'Completion', quizScore: 'Quiz score', weakestTopics: 'Weakest topics', noAttempts: 'No answers yet.',
    groupError: 'The group action failed.', courseError: 'The course action failed.',
  },
  ru: {
    uploadMaterial: 'Загрузить материал', myCourses: 'Мои курсы', groups: 'Группы', studentResults: 'Результаты студентов',
    teacherWorkspace: 'Кабинет преподавателя',
    uploadTitle: 'Загрузить материал', uploadEmpty: 'Загрузите PDF, DOCX, PPTX или TXT, чтобы создать курс.',
    uploadComingSoon: 'Обработка материала появится на следующем шаге.',
    coursesTitle: 'Мои курсы', coursesEmpty: 'Курсов пока нет. Сначала загрузите материал.',
    groupsTitle: 'Группы', groupsEmpty: 'Групп пока нет. Создайте группу и отправьте код присоединения студентам.',
    resultsTitle: 'Результаты студентов', resultsEmpty: 'Результатов пока нет. После публикации курса группе здесь появится прогресс студентов.',
    loadingGroups: 'Загрузка групп…',
    createGroup: 'Создать группу', groupName: 'Название группы', create: 'Создать', joinCode: 'Код группы', joinGroup: 'Присоединиться к группе',
    codePlaceholder: 'Код от преподавателя', groupJoined: 'Вы присоединились к группе.', groupCreated: 'Группа создана.',
    leaderboard: 'Таблица лидеров', leaderboardOn: 'Включена', leaderboardOff: 'Выключена', students: 'Студенты',
    publish: 'Опубликовать для группы', selectGroup: 'Выберите группу', saveMission: 'Сохранить изменения',
    editCourse: 'Изменить курс', deleteCourse: 'Удалить курс', draft: 'Черновик', published: 'Опубликован',
    noGroupsForPublish: 'Сначала создайте группу.', noCoursesForResults: 'В этой группе нет опубликованных курсов.',
    selectResultsGroup: 'Выберите группу, чтобы увидеть результаты.', averageXp: 'Средний XP', xpEarned: 'Заработано XP',
    completion: 'Прогресс', quizScore: 'Результат теста', weakestTopics: 'Слабые темы', noAttempts: 'Ответов пока нет.',
    groupError: 'Не удалось выполнить действие с группой.', courseError: 'Не удалось выполнить действие с курсом.',
  },
};

const TEACHER_TABS = ['Document Upload', 'Groups', 'Subjects', 'Progress', 'Profile'];

function authT(key) {
  const copy = AUTH_I18N[state.language] || AUTH_I18N.en;
  return copy[key] || AUTH_I18N.en[key] || key;
}

function teacherT(key) {
  const copy = TEACHER_I18N[state.language] || TEACHER_I18N.en;
  return copy[key] || TEACHER_I18N.en[key] || key;
}

function isTeacher() {
  return state.authUser?.role === 'teacher';
}

function authErrorMessage(code) {
  if (code === 'INVALID_CREDENTIALS') return authT('errCredentials');
  if (code === 'EMAIL_ALREADY_REGISTERED') return authT('errEmailTaken');
  if (code === 'TEACHER_INVITE_INVALID' || code === 'TEACHER_INVITE_REQUIRED' || code === 'TEACHER_REGISTRATION_DISABLED' || code === 'INVALID_TEACHER_INVITE_CODE') return authT('errInvite');
  if (code === 'INVALID_REGISTRATION') return authT('errInvalid');
  if (code === 'AUTHENTICATION_REQUIRED') return authT('errAuth');
  if (code === 'BACKEND_UNAVAILABLE' || code === 'Failed to fetch') return docT('backendUnavailable');
  return authT('errInvalid');
}

async function authApi(path, body, method = 'POST') {
  const endpoint = apiBaseUrl();
  if (!endpoint) throw Object.assign(new Error('BACKEND_UNAVAILABLE'), { code: 'BACKEND_UNAVAILABLE' });
  const response = await fetch(`${endpoint}/api/auth/${path}`, {
    method,
    credentials: 'same-origin',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  let payload = {};
  try { payload = await response.json(); } catch { payload = {}; }
  if (!response.ok) {
    const error = new Error(payload.error || 'REQUEST_FAILED');
    error.code = payload.error || 'REQUEST_FAILED';
    throw error;
  }
  return payload;
}

async function checkAuth() {
  const endpoint = apiBaseUrl();
  if (!endpoint) { state.authChecking = false; return; }
  state.authChecking = true;
  render();
  try {
    const { user } = await authApi('me', null, 'GET');
    state.authUser = user;
    if (user?.role === 'teacher') state.activeTab = 'Document Upload';
  } catch (error) {
    state.authUser = null;
  } finally {
    state.authChecking = false;
    render();
  }
}

async function submitAuth() {
  const form = state.auth;
  if (!form.email || !form.password || state.authBusy) return;
  if (state.authMode === 'register' && form.displayName.length < 2) {
    state.authError = authT('errInvalid');
    render();
    return;
  }
  state.authBusy = true;
  state.authError = '';
  render();
  try {
    let result;
    if (state.authMode === 'login') {
      result = await authApi('login', { email: form.email, password: form.password });
    } else {
      const payload = { email: form.email, password: form.password, displayName: form.displayName };
      if (form.teacherInviteCode.trim()) {
        payload.teacherInviteCode = form.teacherInviteCode.trim();
        payload.role = 'teacher';
      }
      result = await authApi('register', payload);
    }
    state.authUser = result.user;
    state.auth = { email: '', password: '', displayName: '', teacherInviteCode: '' };
    state.authMode = 'login';
    if (state.authUser?.role === 'teacher') state.activeTab = 'Document Upload';
    persistAppState();
    await checkAuth();
  } catch (error) {
    state.authError = authErrorMessage(error.code);
  } finally {
    state.authBusy = false;
    render();
  }
}

async function logout() {
  try { await authApi('logout', {}); } catch { /* session already gone */ }
  state.authUser = null;
  state.activeTab = 'Dashboard';
  render();
}

async function loadTeacherGroups(force = false) {
  if (!state.authUser || (!force && (state.teacherGroupsLoading || state.teacherGroupsLoaded))) return;
  if (window.location.protocol === 'file:' || !apiBaseUrl()) return;
  state.teacherGroupsLoading = true;
  state.teacherGroupsError = '';
  render();
  try {
    state.teacherGroups = await documentApi('groups');
    state.teacherGroupsLoaded = true;
  } catch (error) {
    state.teacherGroupsError = error.code || 'BACKEND_UNAVAILABLE';
    state.teacherGroupsLoaded = true;
  } finally {
    state.teacherGroupsLoading = false;
    render();
  }
}

async function createTeacherGroup() {
  const name = document.getElementById('newGroupName')?.value?.trim();
  if (!name || name.length < 2) return;
  state.groupActionMessage = '';
  try {
    await documentApi('groups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name,
        leaderboardEnabled: Boolean(document.getElementById('groupLeaderboard')?.checked),
      }),
    });
    state.groupActionMessage = teacherT('groupCreated');
    await loadTeacherGroups(true);
  } catch (error) {
    state.teacherGroupsError = error.code || 'REQUEST_FAILED';
    render();
  }
}

async function joinStudentGroup() {
  const joinCode = document.getElementById('studentJoinCode')?.value?.trim();
  if (!joinCode) return;
  state.groupActionMessage = '';
  state.teacherGroupsError = '';
  try {
    await documentApi('groups/join', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ joinCode }),
    });
    state.groupActionMessage = teacherT('groupJoined');
    await Promise.all([loadTeacherGroups(true), loadDocumentCourses(true)]);
  } catch (error) {
    state.teacherGroupsError = error.code || 'REQUEST_FAILED';
    render();
  }
}

async function toggleGroupLeaderboard(group) {
  try {
    await documentApi(`groups/${encodeURIComponent(group.id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ leaderboardEnabled: !group.leaderboardEnabled }),
    });
    await loadTeacherGroups(true);
  } catch (error) {
    state.teacherGroupsError = error.code || 'REQUEST_FAILED';
    render();
  }
}

async function loadGroupResults(groupId = state.selectedResultsGroupId) {
  if (!isTeacher() || !groupId) {
    state.groupResults = null;
    state.selectedResultsGroupId = groupId || '';
    render();
    return;
  }
  state.selectedResultsGroupId = groupId;
  state.groupResultsLoading = true;
  state.groupResultsError = '';
  render();
  try {
    state.groupResults = await documentApi(`groups/${encodeURIComponent(groupId)}/results`);
  } catch (error) {
    state.groupResults = null;
    state.groupResultsError = error.code || 'REQUEST_FAILED';
  } finally {
    state.groupResultsLoading = false;
    render();
  }
}

async function openTeacherCourse(courseId) {
  try {
    const draft = await documentApi(`courses/${encodeURIComponent(courseId)}`);
    state.documentUpload = {
      status: 'preview',
      progress: 100,
      step: 'ready',
      error: '',
      documentId: '',
      courseId,
      draft,
    };
    state.activeTab = 'Document Upload';
    render();
  } catch (error) {
    state.documentUpload.error = error.code || 'REQUEST_FAILED';
    state.activeTab = 'My Courses';
    render();
  }
}

async function deleteDocumentCourse(courseId) {
  if (!window.confirm(teacherT('confirmDelete'))) return;
  try {
    await documentApi(`courses/${encodeURIComponent(courseId)}`, { method: 'DELETE' });
    await loadDocumentCourses(true);
  } catch (error) {
    state.documentCoursesError = error.code || 'REQUEST_FAILED';
    render();
  }
}

// Awards a completed focus session via the server (authoritative XP). Returns the
// awarded XP so the client can show the correct burst; falls back to local 25 XP
// when no backend is connected (file:// demo mode).
async function awardFocusXp(minutes) {
  const endpoint = apiBaseUrl();
  if (!endpoint) return 25;
  try {
    const result = await documentApi('focus/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ minutes: Math.max(1, minutes) }),
    });
    const profile = await documentApi('gamification');
    applyDocumentGamification(profile);
    return result.awardedXp;
  } catch (error) {
    console.warn('Focus XP service unavailable; awarding locally.', error);
    return 25;
  }
}

async function loadDocumentCourses(force = false) {
  if ((state.documentCoursesLoading && !force) || (state.documentCoursesLoaded && !force) || window.location.protocol === 'file:') return;
  state.documentCoursesLoading = true;
  state.documentCoursesError = '';
  if (['Subjects', 'Learning Map'].includes(state.activeTab)) render();
  try {
    state.documentCourses = await documentApi('courses');
    state.documentCoursesLoaded = true;
    state.documentCoursesError = '';
    const profile = await documentApi('gamification');
    applyDocumentGamification(profile);
    state.documentReviewsLoading = true;
    try {
      state.documentReviews = await documentApi('reviews');
    } catch {
      state.documentReviews = [];
    } finally {
      state.documentReviewsLoading = false;
    }
    try {
      state.documentRecommendation = await documentApi('coach/recommendation');
    } catch {
      state.documentRecommendation = null;
    }
  } catch (error) {
    state.documentCoursesError = error.code || 'BACKEND_UNAVAILABLE';
    state.documentCoursesLoaded = true;
  } finally {
    state.documentCoursesLoading = false;
    if (['Subjects', 'Learning Map', 'Dashboard', 'AI Coach', 'Document Upload'].includes(state.activeTab)) render();
  }
}

function applyDocumentGamification(profile) {
  const hasDocumentProgress = state.documentCourses.length > 0 || profile.totalXp > 0 || profile.achievements.length > 0;
  state.documentGamification = hasDocumentProgress ? profile : null;
  if (!hasDocumentProgress) return;
  PAGE_DATA.student.xp = profile.totalXp;
  PAGE_DATA.student.level = profile.level;
  PAGE_DATA.student.nextLevelXp = (profile.level + 1) * profile.xpPerLevel;
  PAGE_DATA.student.streak = profile.streak;
  PAGE_DATA.student.achievements = PAGE_DATA.achievements.filter((item) => item.unlocked).length + profile.achievements.length;
  state.streakActive = profile.streak > 0;
  persistAppState();
}

function validateDocumentFile(file) {
  const extension = file?.name?.split('.').pop()?.toLowerCase();
  const allowed = isTeacher() ? ['pdf', 'docx', 'pptx', 'txt'] : ['pdf', 'docx'];
  if (!allowed.includes(extension)) return isTeacher() ? 'UNSUPPORTED_FILE_TYPE' : 'UNSUPPORTED_SYLLABUS_TYPE';
  if (file.size > 10 * 1024 * 1024) return 'FILE_TOO_LARGE';
  if (file.size === 0) return 'INVALID_FILE_CONTENT';
  return '';
}

async function uploadDocument(file) {
  const validationError = validateDocumentFile(file);
  if (validationError) {
    state.documentUpload = { ...state.documentUpload, status: 'error', error: validationError };
    render();
    return;
  }

  state.documentUpload = {
    status: 'uploading', progress: 0, step: 'reading', error: '', documentId: '', courseId: '', draft: null,
  };
  render();
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('mode', isTeacher() ? 'material' : 'syllabus');
    const started = await documentApi('documents/upload', { method: 'POST', body: formData });
    state.documentUpload.documentId = started.documentId;
    state.documentUpload.courseId = started.courseId;
    state.documentUpload.status = 'processing';
    await pollDocumentProcessing();
  } catch (error) {
    state.documentUpload.status = 'error';
    state.documentUpload.error = error.code || 'BACKEND_UNAVAILABLE';
    render();
  }
}

function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function pollDocumentProcessing() {
  const startedAt = Date.now();
  while (Date.now() - startedAt < 10 * 60 * 1000) {
    const result = await documentApi(`documents/${encodeURIComponent(state.documentUpload.documentId)}`);
    state.documentUpload.progress = result.progress;
    state.documentUpload.step = result.progress_step;
    render();
    if (result.status === 'failed') {
      state.documentUpload.status = 'error';
      state.documentUpload.error = result.error_code || 'PROCESSING_FAILED';
      render();
      return;
    }
    if (result.progress_step === 'awaiting_confirmation' && result.outline) {
      state.documentUpload.status = 'awaiting_confirmation';
      state.documentUpload.outline = result.outline;
      state.documentUpload.progress = 50;
      render();
      return;
    }
    if (result.status === 'ready') {
      state.documentUpload.draft = await documentApi(`courses/${encodeURIComponent(state.documentUpload.courseId)}`);
      state.documentUpload.status = 'preview';
      render();
      return;
    }
    await wait(800);
  }
  state.documentUpload.status = 'error';
  state.documentUpload.error = 'PROCESSING_TIMEOUT';
  render();
}

async function renameDraftTopic(topicId) {
  const input = document.getElementById(`topic-title-${topicId}`);
  const title = input?.value?.trim();
  if (!title || title.length < 2) {
    state.documentUpload.error = 'INVALID_TOPIC_TITLE';
    render();
    return;
  }
  try {
    const body = { title };
    if (isTeacher()) {
      const deadline = document.getElementById(`topic-deadline-${topicId}`)?.value || '';
      body.deadlineAt = deadline;
    }
    await documentApi(`courses/${encodeURIComponent(state.documentUpload.courseId)}/topics/${encodeURIComponent(topicId)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    await refreshDraftCourse();
  } catch (error) {
    state.documentUpload.error = error.code || 'REQUEST_FAILED';
    render();
  }
}

async function refreshDraftCourse() {
  state.documentUpload.draft = await documentApi(`courses/${encodeURIComponent(state.documentUpload.courseId)}`);
  state.documentUpload.error = '';
  render();
}

async function deleteDraftTopic(topicId) {
  try {
    await documentApi(`courses/${encodeURIComponent(state.documentUpload.courseId)}/topics/${encodeURIComponent(topicId)}`, { method: 'DELETE' });
    await refreshDraftCourse();
  } catch (error) {
    state.documentUpload.error = error.code || 'REQUEST_FAILED';
    render();
  }
}

async function regenerateDraftTopic(topicId) {
  state.documentUpload.regeneratingTopicId = topicId;
  render();
  try {
    await documentApi(`courses/${encodeURIComponent(state.documentUpload.courseId)}/topics/${encodeURIComponent(topicId)}/regenerate`, { method: 'POST' });
    state.documentUpload.regeneratingTopicId = '';
    await refreshDraftCourse();
  } catch (error) {
    state.documentUpload.error = error.code || 'REQUEST_FAILED';
    state.documentUpload.regeneratingTopicId = '';
    render();
  }
}

async function applyOutlineOperation(operations) {
  const documentId = encodeURIComponent(state.documentUpload.documentId);
  try {
    const result = await documentApi(`documents/${documentId}/outline`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ operations }),
    });
    state.documentUpload.outline = result.outline;
    state.documentUpload.outlineError = '';
    render();
  } catch (error) {
    state.documentUpload.outlineError = error.code || 'REQUEST_FAILED';
    render();
  }
}

function outlineMove(topicId, direction) {
  const topics = state.documentUpload.outline?.topics || [];
  const index = topics.findIndex((topic) => topic.id === topicId);
  const to = index + direction;
  if (index < 0 || to < 0 || to >= topics.length) return;
  void applyOutlineOperation([{ op: 'move', id: topicId, to }]);
}

function outlineMerge(topicId) {
  const b = nextTopicId(topicId);
  if (b === topicId) return;
  void applyOutlineOperation([{ op: 'merge', a: topicId, b }]);
}

function nextTopicId(topicId) {
  const topics = state.documentUpload.outline?.topics || [];
  const index = topics.findIndex((topic) => topic.id === topicId);
  return topics[index + 1]?.id || topicId;
}

function outlineSplit(topicId) {
  const topic = (state.documentUpload.outline?.topics || []).find((item) => item.id === topicId);
  if (!topic) return;
  const titleA = window.prompt(docT('splitPartA'), `${topic.title} ${docT('splitPartA')}`)?.trim();
  if (!titleA) return;
  const titleB = window.prompt(docT('splitPartB'), `${topic.title} ${docT('splitPartB')}`)?.trim();
  if (!titleB) return;
  void applyOutlineOperation([{ op: 'split', id: topicId, parts: [
    { title: titleA, summary: topic.summary, keyConcepts: topic.keyConcepts, definitions: topic.definitions, sourcePages: topic.sourcePages, difficulty: topic.difficulty },
    { title: titleB, summary: topic.summary, keyConcepts: [], definitions: [], sourcePages: topic.sourcePages, difficulty: topic.difficulty },
  ] }]);
}

async function confirmOutline() {
  const upload = state.documentUpload;
  const title = document.getElementById('outlineCourseTitle')?.value?.trim();
  if (!title || title.length < 2) { upload.outlineError = 'INVALID_COURSE_TITLE'; render(); return; }
  upload.confirmingOutline = true;
  render();
  try {
    await documentApi(`courses/${encodeURIComponent(upload.courseId)}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title }) });
    await documentApi(`courses/${encodeURIComponent(upload.courseId)}/confirm`, { method: 'POST' });
    upload.status = 'processing';
    upload.progress = 55;
    upload.step = 'generating';
    await pollDocumentProcessing();
  } catch (error) {
    upload.status = 'error';
    upload.error = error.code || 'REQUEST_FAILED';
  } finally {
    upload.confirmingOutline = false;
    render();
  }
}

async function setCorrectAnswer(topicId, questionIndex, optionIndex) {
  const draft = state.documentUpload.draft;
  const topic = draft?.topics?.find((item) => item.id === topicId);
  if (!topic?.mission) return;
  const mission = topic.mission;
  mission.quiz[questionIndex].correctIndex = optionIndex;
  render();
  try {
    await documentApi(`courses/${encodeURIComponent(draft.id)}/topics/${encodeURIComponent(topicId)}/mission`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: topic.title,
        summary: mission.summary,
        difficulty: mission.difficulty,
        flashcards: mission.flashcards,
        quiz: mission.quiz,
        tasks: mission.tasks,
      }),
    });
    await refreshDraftCourse();
  } catch (error) {
    state.documentUpload.error = error.code || 'REQUEST_FAILED';
    render();
  }
}

let publishPoll = null;
async function publishCourse(groupId, deadlineAt) {
  const upload = state.documentUpload;
  const course = upload.draft;
  if (!course) return;
  upload.documentPublishing = true;
  render();
  try {
    await documentApi(`courses/${encodeURIComponent(course.id)}/publish`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ groupId, deadlineAt: deadlineAt || null }),
    });
    upload.status = 'saved';
    upload.progress = 100;
    upload.step = 'ready';
    upload.error = '';
    await loadDocumentCourses(true);
    if (state.activeTab === 'Document Upload') state.activeTab = 'Subjects';
  } catch (error) {
    upload.error = error.code || 'REQUEST_FAILED';
  } finally {
    upload.documentPublishing = false;
    render();
  }
}

async function saveTeacherMission(topicId) {
  const editor = document.getElementById(`mission-editor-${topicId}`);
  if (!editor) return;
  const topic = state.documentUpload.draft?.topics?.find((item) => item.id === topicId);
  if (!topic?.mission) return;
  const value = (selector) => editor.querySelector(selector)?.value?.trim() || '';
  const flashcards = [...editor.querySelectorAll('[data-flashcard-index]')].map((card) => ({
    front: card.querySelector('[data-flashcard-front]')?.value?.trim() || '',
    back: card.querySelector('[data-flashcard-back]')?.value?.trim() || '',
    sourcePage: Number(card.querySelector('[data-flashcard-source-page]')?.value),
    sourceQuote: card.querySelector('[data-flashcard-source-quote]')?.value?.trim() || '',
  }));
  const quiz = [...editor.querySelectorAll('[data-quiz-index]')].map((question) => ({
    question: question.querySelector('[data-quiz-question]')?.value?.trim() || '',
    options: [...question.querySelectorAll('[data-quiz-option]')].map((option) => option.value.trim()),
    correctIndex: Number(question.querySelector('[data-quiz-correct]')?.value || 0),
    explanation: question.querySelector('[data-quiz-explanation]')?.value?.trim() || '',
    sourcePage: Number(question.querySelector('[data-quiz-source-page]')?.value),
    sourceQuote: question.querySelector('[data-quiz-source-quote]')?.value?.trim() || '',
  }));
  const tasks = [...editor.querySelectorAll('[data-task-index]')].map((task) => ({
    title: task.querySelector('[data-task-title]')?.value?.trim() || '',
    description: task.querySelector('[data-task-description]')?.value?.trim() || '',
  }));
  const mission = {
    title: value('[data-mission-title]'),
    summary: value('[data-mission-summary]'),
    difficulty: value('[data-mission-difficulty]'),
    flashcards,
    quiz,
    tasks,
  };
  try {
    await documentApi(`courses/${encodeURIComponent(state.documentUpload.courseId)}/topics/${encodeURIComponent(topicId)}/mission`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(mission),
    });
    await refreshDraftCourse();
  } catch (error) {
    state.documentUpload.error = error.code || 'REQUEST_FAILED';
    render();
  }
}

async function regenerateMissionItem(topicId, kind, index = 0) {
  const actionKey = `${topicId}:${kind}:${index}`;
  state.documentUpload.regeneratingItem = actionKey;
  render();
  try {
    await documentApi(`courses/${encodeURIComponent(state.documentUpload.courseId)}/topics/${encodeURIComponent(topicId)}/regenerate-item`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ kind, index }),
    });
    state.documentUpload.regeneratingItem = '';
    await refreshDraftCourse();
  } catch (error) {
    state.documentUpload.error = error.code || 'REQUEST_FAILED';
    state.documentUpload.regeneratingItem = '';
    render();
  }
}

async function deleteMissionItem(topicId, kind, index) {
  try {
    await documentApi(`courses/${encodeURIComponent(state.documentUpload.courseId)}/topics/${encodeURIComponent(topicId)}/mission-items/${kind}/${index}`, {
      method: 'DELETE',
    });
    await refreshDraftCourse();
  } catch (error) {
    state.documentUpload.error = error.code || 'REQUEST_FAILED';
    render();
  }
}

async function saveDraftCourse() {
  const title = document.getElementById('draftCourseTitle')?.value?.trim();
  if (!title || title.length < 2) {
    state.documentUpload.error = 'INVALID_COURSE_TITLE';
    render();
    return;
  }
  const button = document.getElementById('saveDocumentCourse');
  if (button) button.disabled = true;
  try {
    const courseId = encodeURIComponent(state.documentUpload.courseId);
    if (isTeacher() && !document.getElementById('publishGroupSelect')?.value) {
      state.documentUpload.error = 'GROUP_REQUIRED';
      render();
      return;
    }
    await documentApi(`courses/${courseId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    });
    if (state.documentUpload.draft?.status === 'draft') {
      const saved = await documentApi(`courses/${courseId}/save`, { method: 'POST' });
      state.newDocumentAchievements = saved.achievements || [];
    }
    if (isTeacher()) {
      await documentApi(`courses/${courseId}/publish`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ groupId: document.getElementById('publishGroupSelect').value }),
      });
    }
    state.documentUpload = { status: 'saved', progress: 100, step: 'ready', error: '', documentId: '', courseId: '', draft: null };
    state.activeTab = isTeacher() ? 'My Courses' : 'Subjects';
    await loadDocumentCourses(true);
    if (isTeacher()) await loadTeacherGroups(true);
    render();
    if (state.newDocumentAchievements.length) {
      setTimeout(() => {
        state.newDocumentAchievements = [];
        render();
      }, 2400);
    }
  } catch (error) {
    state.documentUpload.error = error.code || 'REQUEST_FAILED';
    render();
  }
}

async function openDocumentMission(courseId, topicId) {
  state.documentMissionLoading = true;
  state.documentMissionError = '';
  state.selectedMissionId = '';
  state.documentCourseDetails = null;
  state.activeTab = 'Document Upload';
  render();
  try {
    const course = await documentApi(`courses/${encodeURIComponent(courseId)}`);
    state.documentCourseDetails = course;
    state.selectedMissionId = topicId;
    state.documentMissionResult = null;
    state.documentMissionAnswers = {};
    try {
      state.documentReviews = await documentApi('reviews');
    } catch {
      state.documentReviews = [];
    }
    render();
  } catch (error) {
    state.documentMissionError = error.code || 'REQUEST_FAILED';
  } finally {
    state.documentMissionLoading = false;
    render();
  }
}

async function completeDocumentMission() {
  const topic = state.documentCourseDetails?.topics?.find((item) => item.id === state.selectedMissionId);
  if (!topic?.mission) return;
  const previousLevel = PAGE_DATA.student.level;
  const answers = topic.mission.quiz.map((_, index) => state.documentMissionAnswers?.[index]);
  if (answers.some((answer) => !Number.isInteger(answer))) {
    state.documentMissionResult = { error: 'QUIZ_REQUIRED' };
    render();
    return;
  }
  const button = document.getElementById('submitDocumentMission');
  if (button) button.disabled = true;
  state.documentMissionSubmitting = true;
  render();
  try {
    state.documentMissionResult = await documentApi(
      `courses/${encodeURIComponent(state.documentCourseDetails.id)}/missions/${encodeURIComponent(topic.mission.id)}/complete`,
      { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers }) },
    );
    state.newDocumentAchievements = state.documentMissionResult.achievements || [];
    state.documentCourseDetails = await documentApi(`courses/${encodeURIComponent(state.documentCourseDetails.id)}`);
    await loadDocumentCourses(true);
    state.documentReviews = await documentApi('reviews');
    if (state.documentMissionResult.xp_awarded > 0) {
      state.xpBurst = state.documentMissionResult.xp_awarded;
    state.levelUp = state.documentMissionResult.level > previousLevel;
    }
  } catch (error) {
    state.documentMissionResult = { error: error.code || 'REQUEST_FAILED' };
  }
  state.documentMissionSubmitting = false;
  render();
  if (state.newDocumentAchievements.length || state.xpBurst) {
    setTimeout(() => {
      state.newDocumentAchievements = [];
      state.xpBurst = 0;
      state.levelUp = false;
      render();
    }, 2400);
  }
}

async function requestSemesterAnalysis(text) {
  const endpoint = apiBaseUrl();
  if (!endpoint) return null;
  const response = await fetch(`${endpoint}/api/semester/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, language: state.language }),
  });
  if (!response.ok) throw new Error(`Analysis service returned ${response.status}`);
  return response.json();
}

function analyzeOutlineLocally(text) {
  let currentSubject = null;
  let subjectsAdded = 0;
  let tasksAdded = 0;
  const lines = text.split(/[\r\n;]+/).map((line) => line.trim()).filter(Boolean);

  for (const rawLine of lines) {
    const line = rawLine.replace(/^[-*•\d.)\s]+/, '').trim();
    if (!line) continue;

    if (/\b(lab|homework|assignment|project|quiz|deadline|due)\b/i.test(line)) {
      const dueMatch = line.match(/\b(20\d{2}-\d{2}-\d{2})\b/);
      PAGE_DATA.assignments.push({
        id: createId('imported'),
        title: line,
        subject: currentSubject?.name || PAGE_DATA.subjects[0]?.name || '',
        kind: /lab/i.test(line) ? 'lab' : 'homework',
        dueDate: dueMatch?.[1] || new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10),
        xp: /lab/i.test(line) ? 50 : 30,
      });
      tasksAdded += 1;
      continue;
    }

    const divider = line.indexOf(':');
    if (divider > 1) {
      const name = line.slice(0, divider).trim();
      const topics = line.slice(divider + 1).split(/[,|]/).map((topic) => topic.trim()).filter(Boolean);
      currentSubject = PAGE_DATA.subjects.find((subject) => subject.name.toLowerCase() === name.toLowerCase());
      if (!currentSubject) {
        currentSubject = { name, world: `${name} World`, progress: 0, xp: 0, level: 1, color: 'blue', topics: [] };
        PAGE_DATA.subjects.push(currentSubject);
        subjectsAdded += 1;
      }
      currentSubject.topics = [...new Set([...(currentSubject.topics || []), ...topics])];
      continue;
    }

    const matchedSubject = PAGE_DATA.subjects.find((subject) => subject.name.toLowerCase() === line.toLowerCase());
    if (matchedSubject) {
      currentSubject = matchedSubject;
    } else if (currentSubject && rawLine.match(/^\s*[-*•]/)) {
      currentSubject.topics = [...new Set([...(currentSubject.topics || []), line])];
    } else if (!currentSubject && line.length < 72) {
      currentSubject = { name: line, world: `${line} World`, progress: 0, xp: 0, level: 1, color: 'blue', topics: [] };
      PAGE_DATA.subjects.push(currentSubject);
      subjectsAdded += 1;
    } else if (currentSubject) {
      currentSubject.topics = [...new Set([...(currentSubject.topics || []), line])];
    }
  }

  return { subjectsAdded, tasksAdded };
}

async function analyzeSemesterOutline() {
  const text = document.getElementById('semesterOutline')?.value?.trim() || '';
  if (!text) {
    state.semesterStatus = w('emptyOutline');
    render();
    return;
  }

  state.semesterOutline = text;
  try {
    const result = await requestSemesterAnalysis(text);
    let counts;
    if (result && Array.isArray(result.subjects)) {
      const knownNames = new Set(PAGE_DATA.subjects.map((subject) => subject.name.toLowerCase()));
      for (const subject of result.subjects) {
        if (!subject?.name) continue;
        if (!knownNames.has(subject.name.toLowerCase())) PAGE_DATA.subjects.push({ progress: 0, xp: 0, level: 1, color: 'blue', topics: [], ...subject });
      }
      if (Array.isArray(result.assignments)) PAGE_DATA.assignments.push(...result.assignments.map((task) => ({ id: task.id || createId('ai-task'), xp: 30, ...task })));
      counts = { subjectsAdded: result.subjects.length, tasksAdded: result.assignments?.length || 0 };
    } else {
      counts = analyzeOutlineLocally(text);
    }
    state.semesterStatus = w('result', { subjects: counts.subjectsAdded, tasks: counts.tasksAdded });
  } catch (error) {
    state.semesterStatus = error.message;
  }

  persistAppState();
  render();
}

async function importSemesterFile(file) {
  if (!file) return;
  const extension = file.name.split('.').pop().toLowerCase();
  if (['txt', 'md', 'csv'].includes(extension)) {
    document.getElementById('semesterOutline').value = await file.text();
    state.semesterOutline = document.getElementById('semesterOutline').value;
    persistAppState();
    return;
  }
  if (!['pdf', 'docx'].includes(extension) || !apiBaseUrl()) {
    state.semesterStatus = w('fileHint');
    render();
    return;
  }

  const body = new FormData();
  body.append('file', file);
  body.append('language', state.language);
  try {
    const response = await fetch(`${apiBaseUrl()}/api/semester/analyze-file`, { method: 'POST', body });
    if (!response.ok) throw new Error(`File analysis returned ${response.status}`);
    const result = await response.json();
    if (Array.isArray(result.subjects)) PAGE_DATA.subjects.push(...result.subjects);
    if (Array.isArray(result.assignments)) PAGE_DATA.assignments.push(...result.assignments);
    state.semesterStatus = w('result', { subjects: result.subjects?.length || 0, tasks: result.assignments?.length || 0 });
    persistAppState();
    render();
  } catch (error) {
    state.semesterStatus = error.message;
    render();
  }
}

function renderSemester() {
  return `
    <section class="semester-tools panel">
      <div class="panel-head">
        <h3>${w('setupTitle')}</h3>
        <span class="chip">${state.semesterStatus ? escapeHtml(state.semesterStatus) : t('adaptive')}</span>
      </div>
      <label class="field-label" for="semesterOutline">${w('outlineLabel')}</label>
      <textarea id="semesterOutline" placeholder="${w('outlinePlaceholder')}">${escapeHtml(state.semesterOutline)}</textarea>
      <div class="semester-tool-actions">
        <label class="file-picker">${w('upload')}<input id="semesterFile" type="file" accept=".txt,.md,.csv,.pdf,.docx"></label>
        <button class="primary-btn" id="analyzeSemester">${w('analyze')}</button>
      </div>
      <p class="form-hint">${w('fileHint')}</p>
      <form class="inline-form" id="addSubjectForm">
        <input id="newSubjectName" required maxlength="70" placeholder="${w('subjectName')}" aria-label="${w('subjectName')}">
        <button class="secondary-btn" type="submit">${w('addSubject')}</button>
      </form>
      <div class="assignment-manager">
        <h4>${w('assignments')}</h4>
        <form class="inline-form" id="addAssignmentForm">
          <input id="newAssignmentName" required maxlength="100" placeholder="${w('assignmentName')}" aria-label="${w('assignmentName')}">
          <input id="newAssignmentDue" type="date" aria-label="${w('dueDate')}">
          <button class="secondary-btn" type="submit">${w('addAssignment')}</button>
        </form>
        ${PAGE_DATA.assignments.length ? `<div class="assignment-list">
          ${PAGE_DATA.assignments.map((assignment) => {
            const done = state.completedAssignmentIds.includes(assignment.id);
            return `<div class="assignment-row ${done ? 'completed' : ''}"><div><strong>${escapeHtml(assignment.title)}</strong><span>${escapeHtml(assignment.subject || '')} · ${escapeHtml(assignment.dueDate || '')}</span></div><button class="small-btn" data-complete-assignment="${escapeHtml(assignment.id)}" ${done ? 'disabled' : ''}>${done ? w('completed') : `+${assignment.xp || 30} XP · ${w('complete')}`}</button></div>`;
          }).join('')}
        </div>` : `<p class="form-hint">${w('noAssignments')}</p>`}
      </div>
    </section>
    <section class="panel">
      <div class="panel-head">
        <h3>${t('semesterOverview')}</h3>
        <span class="chip success">${t('adaptive')}</span>
      </div>
      ${state.documentCoursesLoading ? `
        <p class="muted">${docT('loadingCourses')}</p>
      ` : state.documentCoursesError ? `
        <p class="document-error" role="alert">${documentErrorMessage(state.documentCoursesError)}</p>
      ` : state.documentCourses.length ? `
        <div class="subject-grid">
          ${state.documentCourses
            .filter((course) => course.status !== 'draft')
            .map((course) => {
              const progress = courseProgress(course);
              const completed = course.topics.filter((topic) => topic.status === 'completed').length;
              const total = course.topics.length;
              return `
                <div class="subject-card ${course.id === activeCourseId() ? 'blue' : 'mint'}">
                  <div class="subject-top">
                    <div>
                      <div class="subject-world">${docT('personalCourse')}</div>
                      <h4>${escapeHtml(course.title)}</h4>
                    </div>
                    <div class="level-badge">Lv ${Math.max(1, Math.round(progress / 12))}</div>
                  </div>
                  <div class="progress-strip"><span style="width:${progress}%"></span></div>
                  ${course.topics.length ? `<ul class="topic-list">${course.topics.map((topic) => `<li>${topic.status === 'completed' ? '✓ ' : topic.status === 'locked' ? '🔒 ' : '○ '}${escapeHtml(topic.title)}</li>`).join('')}</ul>` : ''}
                  <div class="subject-meta">
                    <span>${progress}% ${t('progress')}</span>
                    <span>${completed}/${total} ${docT('missionsDone')}</span>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      ` : `
        <div class="subject-grid">
          ${PAGE_DATA.subjects
            .map(
              (subject) => `
                <div class="subject-card ${subject.color}">
                  <div class="subject-top">
                    <div>
                      <div class="subject-world">${escapeHtml(subject.world)}</div>
                      <h4>${escapeHtml(subject.name)}</h4>
                    </div>
                    <div class="level-badge">Lv ${subject.level}</div>
                  </div>
                  <div class="progress-strip"><span style="width:${subject.progress}%"></span></div>
                  ${subject.topics?.length ? `<ul class="topic-list">${subject.topics.map((topic) => `<li>${escapeHtml(topic)}</li>`).join('')}</ul>` : ''}
                  <div class="subject-meta">
                    <span>${subject.progress}% ${t('progress')}</span>
                    <span>${subject.xp} XP</span>
                  </div>
                </div>
              `,
            )
            .join('')}
        </div>
      `}
    </section>
  `;
}

function renderMap() {
  return `
    <section class="panel">
      <div class="panel-head">
        <h3>${t('brandMessage')}</h3>
        <span class="chip">${t('progressMap')}</span>
      </div>
      <div class="roadmap">
        ${PAGE_DATA.roadmap
          .map(
            (step, index) => `
              <div class="road-node ${index <= treeStageIndex() ? 'done' : ''}">
                <div class="road-icon">${step.icon}</div>
                <div>${step.label}</div>
                ${index < PAGE_DATA.roadmap.length - 1 ? '<div class="road-line"></div>' : ''}
              </div>
            `,
          )
          .join('')}
      </div>
    </section>
    ${renderDocumentCourseCards()}
  `;
}

function renderDocumentCourseCards() {
  const contents = state.documentCoursesLoading
    ? `<p class="muted">${docT('loadingCourses')}</p>`
    : state.documentCoursesError
      ? `<p class="document-error" role="alert">${documentErrorMessage(state.documentCoursesError)}</p>`
      : state.documentCourses.length
        ? `<div class="subject-grid">${state.documentCourses.map((course) => `
            <article class="subject-card blue document-course-card">
              <div class="subject-top"><div><div class="subject-world">${docT('uploadedCourses')}</div><h4>${escapeHtml(course.title)}</h4></div><div class="level-badge">${course.topics.length}</div></div>
              <p class="document-course-meta">${docT('missionsAndQuizzes', { count: course.topics.length })}</p>
              <div class="document-topic-list">${course.topics.map((topic) => `
                <button class="document-topic-link ${escapeHtml(topic.status)}" data-document-course="${escapeHtml(course.id)}" data-document-topic="${escapeHtml(topic.id)}" ${topic.status === 'locked' ? 'disabled' : ''}>
                  <span>${topic.status === 'completed' ? '✓' : topic.status === 'locked' ? '🔒' : '○'}</span>
                  <span>${escapeHtml(topic.title)}</span>
                  <small>${docT(topic.status)}</small>
                </button>
              `).join('')}</div>
            </article>
          `).join('')}</div>`
        : `<p class="muted">${docT('emptyCourses')}</p>`;
  return `
    <section class="panel document-courses-panel">
      <div class="panel-head"><h3>${docT('uploadedCourses')}</h3><button class="primary-btn" data-open-document-upload>${docT('uploadButton')}</button></div>
      ${contents}
    </section>
  `;
}

function renderDocumentCourseMap() {
  if (state.documentCoursesLoading) {
    return `<section class="panel document-courses-panel"><div class="panel-head"><h3>${docT('savedCoursesMap')}</h3></div><p class="muted">${docT('loadingCourses')}</p></section>`;
  }
  if (state.documentCoursesError) {
    return `<section class="panel document-courses-panel"><div class="panel-head"><h3>${docT('savedCoursesMap')}</h3></div><p class="document-error" role="alert">${documentErrorMessage(state.documentCoursesError)}</p></section>`;
  }
  if (!state.documentCourses.length) {
    return `<section class="panel document-courses-panel"><div class="panel-head"><h3>${docT('savedCoursesMap')}</h3></div><p class="muted">${docT('emptyCourses')}</p><button class="primary-btn" data-open-document-upload>${docT('uploadButton')}</button></section>`;
  }
  return `
    <section class="panel document-courses-panel">
      <div class="panel-head"><h3>${docT('savedCoursesMap')}</h3></div>
      ${state.documentCourses.map((course) => `
        <div class="document-map-course">
          <h4>${escapeHtml(course.title)}</h4>
          <div class="document-map-path">
            ${course.topics.map((topic, index) => `
              <button class="document-map-node ${escapeHtml(topic.status)}" data-document-course="${escapeHtml(course.id)}" data-document-topic="${escapeHtml(topic.id)}" ${topic.status === 'locked' ? 'disabled' : ''} aria-label="${escapeHtml(topic.title)} · ${docT(topic.status)}">
                <span>${topic.status === 'completed' ? '✓' : topic.status === 'locked' ? '🔒' : index + 1}</span><strong>${escapeHtml(topic.title)}</strong><small>${docT(topic.status)}</small>
              </button>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </section>
  `;
}

function renderOutlineConfirmation(upload) {
  const outline = upload.outline;
  const topics = outline.topics || [];
  return `
    <div class="document-outline-confirm">
      <div class="document-preview-heading">
        <div><span class="section-kicker">${docT('outlineReview')}</span><strong>${docT('missionsAndQuizzes', { count: topics.length })}</strong></div>
      </div>
      <p class="muted document-outline-intro">${docT('outlineIntro')}</p>
      <label class="document-course-title">${docT('courseTitle')}<input id="outlineCourseTitle" maxlength="120" value="${escapeHtml(outline.title)}"></label>
      <div class="document-draft-topics">${topics.map((topic, index) => `
        <article class="document-draft-topic">
          <label for="outline-title-${escapeHtml(topic.id)}">${docT('topics')} ${index + 1} <span class="document-difficulty">${docT(`difficulty${(topic.difficulty || 'medium').charAt(0).toUpperCase()}${(topic.difficulty || 'medium').slice(1)}`)}</span></label>
          <input id="outline-title-${escapeHtml(topic.id)}" value="${escapeHtml(topic.title)}" maxlength="140">
          <p class="document-outline-summary">${escapeHtml(topic.summary || '')}</p>
          ${(topic.keyConcepts && topic.keyConcepts.length) ? `<p class="document-outline-concepts">${topic.keyConcepts.map((concept) => `<span class="chip">${escapeHtml(concept)}</span>`).join('')}</p>` : ''}
          <select class="document-difficulty-select" data-outline-difficulty="${escapeHtml(topic.id)}">
            <option value="easy" ${topic.difficulty === 'easy' ? 'selected' : ''}>${docT('difficultyEasy')}</option>
            <option value="medium" ${topic.difficulty === 'medium' ? 'selected' : ''}>${docT('difficultyMedium')}</option>
            <option value="hard" ${topic.difficulty === 'hard' ? 'selected' : ''}>${docT('difficultyHard')}</option>
          </select>
          <div class="document-topic-actions">
            <button class="secondary-btn" data-outline-rename="${escapeHtml(topic.id)}">${docT('rename')}</button>
            ${index > 0 ? `<button class="secondary-btn" data-outline-move="${escapeHtml(topic.id)}:-1">${docT('moveUp')}</button>` : ''}
            ${index < topics.length - 1 ? `<button class="secondary-btn" data-outline-move="${escapeHtml(topic.id)}:1">${docT('moveDown')}</button>` : ''}
            ${index < topics.length - 1 ? `<button class="secondary-btn" data-outline-merge="${escapeHtml(topic.id)}">${docT('mergeWithNext')}</button>` : ''}
            <button class="secondary-btn" data-outline-split="${escapeHtml(topic.id)}">${docT('splitTopic')}</button>
            <button class="secondary-btn document-danger-button" data-outline-delete="${escapeHtml(topic.id)}" ${topics.length <= 1 ? 'disabled' : ''}>${docT('delete')}</button>
          </div>
        </article>
      `).join('')}</div>
      ${upload.outlineError ? `<p class="document-error" role="alert">${documentErrorMessage(upload.outlineError)}</p>` : ''}
      <div class="document-topic-actions">
        <button class="primary-btn" id="confirmOutline" ${upload.confirmingOutline ? 'disabled' : ''}>${upload.confirmingOutline ? docT('generating') : docT('confirmOutline')}</button>
      </div>
    </div>
  `;
}

function renderDraftMissionItems(topic, isTeacher) {
  if (!topic.mission) return '';
  const mission = topic.mission;
  const quiz = mission.quiz.map((item, index) => `
    <div class="document-mission-item">
      <strong>${index + 1}. ${escapeHtml(item.question)}</strong>
      <div class="document-quiz-options">${item.options.map((option) => `<span class="document-quiz-option">${escapeHtml(option)}</span>`).join('')}</div>
      ${isTeacher && item.sourceQuote ? `<p class="document-source-quote">${docT('sourceQuote')}: “${escapeHtml(item.sourceQuote)}” · ${docT('sourcePage')} ${item.sourcePage}</p>` : ''}
    </div>`).join('');
  const flashcards = mission.flashcards.map((card) => `
    <div class="document-mission-item document-flashcard">
      <strong>${escapeHtml(card.front)}</strong>
      <p>${escapeHtml(card.back)}</p>
      ${isTeacher && card.sourceQuote ? `<p class="document-source-quote">${docT('sourceQuote')}: “${escapeHtml(card.sourceQuote)}”${card.sourcePage ? ` · ${docT('sourcePage')} ${card.sourcePage}` : ''}</p>` : ''}
    </div>`).join('');
  const tasks = mission.tasks.map((task, index) => `<div class="document-mission-item"><strong>${index + 1}. ${escapeHtml(task.title)}</strong><p>${escapeHtml(task.description)}</p></div>`).join('');
  const teacherEditor = isTeacher ? `
    <div class="document-mission-editor" id="mission-editor-${escapeHtml(topic.id)}">
      <label>${docT('missionTitle')}<input data-mission-title value="${escapeHtml(mission.title || topic.title)}" maxlength="120"></label>
      <label>${docT('summary')}<textarea data-mission-summary rows="3">${escapeHtml(mission.summary || '')}</textarea></label>
      <label>${docT('missionDifficulty')}
        <select data-mission-difficulty>
          ${['easy', 'medium', 'hard'].map((difficulty) => `<option value="${difficulty}" ${mission.difficulty === difficulty ? 'selected' : ''}>${docT(`difficulty${difficulty[0].toUpperCase()}${difficulty.slice(1)}`)}</option>`).join('')}
        </select>
      </label>
      <h5>${docT('quizCount', { count: mission.quiz.length })}</h5>
      ${mission.quiz.map((item, index) => `
        <div class="document-mission-item" data-quiz-index="${index}">
          <label>${docT('questionNumber', { count: index + 1 })}<textarea data-quiz-question rows="2">${escapeHtml(item.question)}</textarea></label>
          <div class="document-quiz-options">${item.options.map((option, optionIndex) => `
            <label>${docT('optionNumber', { count: optionIndex + 1 })}<input data-quiz-option value="${escapeHtml(option)}" maxlength="300"></label>
          `).join('')}</div>
          <label>${docT('correctAnswer')}
            <select data-quiz-correct>${item.options.map((option, optionIndex) => `<option value="${optionIndex}" ${optionIndex === item.correctIndex ? 'selected' : ''}>${escapeHtml(option)}</option>`).join('')}</select>
          </label>
          <label>${docT('explanation')}<textarea data-quiz-explanation rows="2">${escapeHtml(item.explanation)}</textarea></label>
          <label>${docT('sourceQuote')}<input data-quiz-source-quote value="${escapeHtml(item.sourceQuote || '')}" maxlength="240"></label>
          <label>${docT('sourcePage')}<input type="number" data-quiz-source-page min="1" value="${escapeHtml(item.sourcePage || '')}"></label>
          <div class="document-topic-actions">
            <button type="button" class="secondary-btn" data-regenerate-mission-item="${escapeHtml(topic.id)}:quiz:${index}">${docT('regenerateItem')}</button>
            <button type="button" class="secondary-btn document-danger-button" data-delete-mission-item="${escapeHtml(topic.id)}:quiz:${index}" ${mission.quiz.length <= 1 ? 'disabled' : ''}>${docT('delete')}</button>
          </div>
        </div>
      `).join('')}
      <h5>${docT('flashcards')}</h5>
      ${mission.flashcards.map((card, index) => `
        <div class="document-mission-item" data-flashcard-index="${index}">
          <label>${docT('front')}<input data-flashcard-front value="${escapeHtml(card.front)}" maxlength="300"></label>
          <label>${docT('back')}<textarea data-flashcard-back rows="2">${escapeHtml(card.back)}</textarea></label>
          <label>${docT('sourceQuote')}<input data-flashcard-source-quote value="${escapeHtml(card.sourceQuote || '')}" maxlength="240"></label>
          <label>${docT('sourcePage')}<input type="number" data-flashcard-source-page min="1" value="${escapeHtml(card.sourcePage || '')}"></label>
          <div class="document-topic-actions">
            <button type="button" class="secondary-btn" data-regenerate-mission-item="${escapeHtml(topic.id)}:flashcard:${index}">${docT('regenerateItem')}</button>
            <button type="button" class="secondary-btn document-danger-button" data-delete-mission-item="${escapeHtml(topic.id)}:flashcard:${index}" ${mission.flashcards.length <= 1 ? 'disabled' : ''}>${docT('delete')}</button>
          </div>
        </div>
      `).join('')}
      <h5>${docT('practicalTasks')}</h5>
      ${mission.tasks.map((task, index) => `
        <div class="document-mission-item" data-task-index="${index}">
          <label>${docT('taskTitle')}<input data-task-title value="${escapeHtml(task.title)}" maxlength="120"></label>
          <label>${docT('practicalTasks')}<textarea data-task-description rows="2">${escapeHtml(task.description)}</textarea></label>
          <div class="document-topic-actions">
            <button type="button" class="secondary-btn" data-regenerate-mission-item="${escapeHtml(topic.id)}:task:${index}">${docT('regenerateItem')}</button>
            <button type="button" class="secondary-btn document-danger-button" data-delete-mission-item="${escapeHtml(topic.id)}:task:${index}" ${mission.tasks.length <= 2 ? 'disabled' : ''}>${docT('delete')}</button>
          </div>
        </div>
      `).join('')}
      <div class="document-topic-actions"><button type="button" class="primary-btn" data-save-mission="${escapeHtml(topic.id)}">${docT('saveMission')}</button></div>
    </div>
  ` : '';
  return `
    <details class="document-mission-details" ${isTeacher ? 'open' : ''}>
      <summary>${docT('missionsAndQuizzes')} · ${docT('difficulty' + (mission.difficulty || 'medium').charAt(0).toUpperCase() + (mission.difficulty || 'medium').slice(1))}</summary>
      ${isTeacher ? teacherEditor : `
        <p class="document-outline-summary">${escapeHtml(mission.summary || '')}</p>
        ${quiz}${flashcards}${tasks}
      `}
    </details>
  `;
}

function renderPublishDialog() {
  const publish = state.documentPublish;
  if (!publish.open) return '';
  const groups = publish.groups;
  return `
    <div class="document-publish-backdrop" data-publish-backdrop>
      <div class="panel document-publish-dialog" role="dialog" aria-modal="true" aria-labelledby="publishDialogTitle">
        <div class="panel-head"><div><h3 id="publishDialogTitle">${docT('publishToGroup')}</h3><p class="muted">${docT('publishIntro')}</p></div><button class="secondary-btn" data-publish-close aria-label="${docT('publishClose')}">×</button></div>
        ${publish.loading ? `<p class="muted">${docT('loadingCourses')}</p>` : ''}
        ${!publish.loading && !groups.length ? `<p class="muted">${docT('publishNoGroups')}</p>` : ''}
        ${!publish.loading && groups.length ? `
          <label class="document-course-title">${docT('publishGroup')}
            <select id="publishGroupSelect">${groups.map((group) => `<option value="${escapeHtml(group.id)}" ${state.documentPublish.selectedGroupId === group.id ? 'selected' : ''}>${escapeHtml(group.name)}</option>`).join('')}</select>
          </label>
          <label class="document-course-title">${docT('publishDeadline')}
            <input type="date" id="publishDeadline" value="${escapeHtml(publish.deadlineAt || '')}">
          </label>
        ` : ''}
        ${publish.error ? `<p class="document-error" role="alert">${documentErrorMessage(publish.error)}</p>` : ''}
        ${!publish.loading && groups.length ? `<div class="document-topic-actions"><button class="secondary-btn" data-publish-close>${docT('publishClose')}</button><button class="primary-btn" id="confirmPublish">${docT('publishConfirm')}</button></div>` : ''}
      </div>
    </div>
  `;
}

async function openPublishDialog() {
  const upload = state.documentUpload;
  const publish = state.documentPublish;
  publish.open = true;
  publish.loading = true;
  publish.error = '';
  render();
  try {
    const groups = await documentApi(`courses/${encodeURIComponent(upload.courseId)}/groups`);
    publish.groups = groups;
    if (!publish.selectedGroupId && groups.length) publish.selectedGroupId = groups[0].id;
  } catch (error) {
    publish.error = error.code || 'REQUEST_FAILED';
  } finally {
    publish.loading = false;
    render();
  }
}

function materialStatusLabel(status) {
  const labels = {
    uploading: '⏫ Жүктелуде',
    uploaded: '📥 Кезекте',
    processing: '⚙️ Өңделуде',
    ready: '✅ Дайын',
    error: '⚠️ Қате',
    paused: '⏸️ Тоқтатылды',
    queued: '⏳ Кезекте',
  };
  return labels[status] || status;
}

function renderMaterialUploader(isSyllabus = false) {
  const inputId = isSyllabus ? 'syllabusMaterialInput' : 'libraryMaterialInput';
  const uploads = state.materialUploads.filter((item) => item.isSyllabus === isSyllabus);
  return `
    <section class="panel material-upload-panel">
      <div class="panel-head">
        <div><h3>${isSyllabus ? 'Силабусты бөліктеп жүктеу' : 'Жаңа материал жүктеу'}</h3>
          <p class="muted">PDF, DOCX, PPTX, EPUB, TXT, MD, CSV, MP3, MP4, JPG, PNG · 8 МБ бөліктер · файлдар браузерде сақталмайды</p>
        </div>
      </div>
      <label class="material-dropzone" data-material-dropzone="${inputId}" for="${inputId}">
        <span class="syllabus-empty-icon" aria-hidden="true">☁️</span>
        <strong>Файлдарды осында сүйреңіз немесе таңдау үшін басыңыз</strong>
        <span class="muted">Бірнеше файл таңдауға болады · ең көбі 5 ГБ/файл</span>
        <input id="${inputId}" type="file" multiple accept=".pdf,.docx,.pptx,.txt,.md,.epub,.csv,.mp3,.mp4,.jpg,.jpeg,.png" hidden>
      </label>
      ${uploads.length ? `<div class="material-upload-list">
        ${uploads.map((item) => `
          <article class="material-upload-row">
            <div class="material-row-heading"><strong>${escapeHtml(item.name)}</strong><span>${materialStatusLabel(item.status)} · ${formatMaterialSize(item.size)}</span></div>
            <div class="document-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${item.progress || 0}">
              <span style="width:${item.progress || 0}%"></span>
            </div>
            <div class="material-row-heading muted">
              <span>${item.progress || 0}%${item.speed > 0 ? ` · ${formatMaterialSize(item.speed)}/с` : ''}</span>
              <span>${item.remainingSeconds > 0 ? `Қалды: ${Math.floor(item.remainingSeconds / 60)} мин ${item.remainingSeconds % 60} сек` : ''}</span>
            </div>
            ${item.error ? `<p class="document-error">${escapeHtml(item.error)}</p>` : ''}
            <div class="document-actions">
              ${item.status === 'uploading' ? `<button class="secondary-btn" data-material-pause="${escapeHtml(item.localId)}">Тоқтату</button>` : ''}
              ${item.status === 'paused' || item.status === 'error' ? `<button class="secondary-btn" data-material-resume="${escapeHtml(item.localId)}">Жалғастыру</button>` : ''}
              ${!['uploaded', 'ready'].includes(item.status) ? `<button class="danger-btn" data-material-cancel="${escapeHtml(item.localId)}">Бас тарту</button>` : ''}
            </div>
          </article>
        `).join('')}
      </div>` : ''}
    </section>
  `;
}

function materialErrorStageLabel(stage) {
  const labels = {
    file_validation: 'Файлды тексеру',
    text_extraction: 'Мәтінді оқу',
    chunking: 'Мәтінді бөлу',
    embedding: 'Embedding',
    llm: 'ИИ өңдеуі',
    validation: 'Нәтижені тексеру',
  };
  return labels[stage] || 'Өңдеу';
}

function renderSyllabusMaterials() {
  const syllabi = state.materialLibrary.files.filter((file) => file.isSyllabus);
  if (!syllabi.length) return '';
  return `
    <section class="panel">
      <div class="panel-head"><h3>Жүктелген силабустар</h3></div>
      <div class="daily-task-list">
        ${syllabi.map((file) => `
          <div class="daily-task-row">
            <div><strong>${escapeHtml(file.name)}</strong><span>${materialStatusLabel(file.status)} · ${formatMaterialSize(file.size)}</span></div>
            ${file.status === 'ready' ? `<button class="small-btn" data-analyze-syllabus="${escapeHtml(file.id)}">Қайта талдау</button>` : ''}
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function renderMaterialLibrary() {
  const storage = state.materialLibrary.storage;
  const files = state.materialLibrary.files;
  const usedPercent = storage.quotaBytes ? Math.min(100, storage.usedBytes / storage.quotaBytes * 100) : 0;
  const topics = (state.documentCourses || []).flatMap((course) => (course.topics || []).map((topic) => ({
    id: topic.id, title: topic.title, course: course.title,
  })));
  const statusIcon = { uploading: '⏫', uploaded: '📥', processing: '⚙️', ready: '✅', error: '⚠️' };
  return `
    ${renderMaterialUploader(false)}
    <section class="panel material-library-panel">
      <div class="panel-head"><div><h3>Менің материалдарым</h3><p class="muted">Материалдарыңыз тек жеке аккаунтыңызға қолжетімді.</p></div>
        <button class="secondary-btn" id="refreshMaterialLibrary">Жаңарту</button>
      </div>
      <div class="material-storage">
        <div class="material-row-heading"><strong>Сақтау орны</strong><span>${formatMaterialSize(storage.usedBytes)} / ${formatMaterialSize(storage.quotaBytes)}</span></div>
        <div class="document-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(usedPercent)}"><span style="width:${usedPercent}%"></span></div>
      </div>
      ${state.materialLibrary.error ? `<p class="document-error" role="alert">${escapeHtml(state.materialLibrary.error)}</p>` : ''}
      ${state.materialLibrary.loading && !files.length ? '<p class="muted">Материалдар жүктелуде…</p>' : ''}
      ${files.length ? `<div class="material-file-list">
        ${files.map((file) => `
          <article class="material-file-row">
            <div class="material-row-heading">
              <div><strong>${statusIcon[file.status] || '📄'} ${escapeHtml(file.name)}</strong>
                <span>${escapeHtml(file.type.toUpperCase())} · ${formatMaterialSize(file.size)} · ${materialStatusLabel(file.status)}${file.status === 'error' && file.error ? ` · <span class="document-error material-error-inline">${materialErrorStageLabel(file.errorStage)}: ${escapeHtml(file.error)}</span>` : ''}${file.isSyllabus ? ' · Силабус' : ''}</span>
                ${file.courseTitle || file.topicTitle ? `<span>📚 ${escapeHtml(file.courseTitle || '')}${file.topicTitle ? ` · ${escapeHtml(file.topicTitle)}` : ''}</span>` : ''}
              </div>
              <div class="document-actions">
                ${file.isSyllabus && file.status === 'ready' ? `<button class="secondary-btn" data-analyze-syllabus="${escapeHtml(file.id)}">Силабусты талдау</button>` : ''}
                ${file.status === 'error' ? `<button class="secondary-btn" data-material-reprocess="${escapeHtml(file.id)}">Қайта өңдеу</button>` : ''}
                <button class="danger-btn" data-material-delete="${escapeHtml(file.id)}" ${file.status === 'processing' ? 'disabled' : ''}>Жою</button>
              </div>
            </div>
            <label class="field-label material-assign">Пән/тақырыпқа бекіту
              <select data-material-assign="${escapeHtml(file.id)}">
                <option value="">Бекітпеу</option>
                ${topics.map((topic) => `<option value="${escapeHtml(topic.id)}" ${file.topicId === topic.id ? 'selected' : ''}>${escapeHtml(topic.course)} · ${escapeHtml(topic.title)}</option>`).join('')}
              </select>
            </label>
          </article>
        `).join('')}
      </div>` : `<div class="material-library-empty"><span aria-hidden="true">📚</span><p>Дәріс, кітап немесе слайд жүкте, ИИ сол материалдан тапсырма жасайды</p></div>`}
    </section>
    ${state.materialLibrary.syllabusOutline ? `
      <section class="panel">
        <div class="panel-head"><h3>Силабус талдауы</h3><span class="chip">${state.materialLibrary.syllabusOutline.topics.length} тақырып</span></div>
        <h4>${escapeHtml(state.materialLibrary.syllabusOutline.title)}</h4>
        <div class="daily-task-list">${state.materialLibrary.syllabusOutline.topics.map((topic) => `
          <div class="daily-task-row"><div><strong>${escapeHtml(topic.title)}</strong><span>${escapeHtml((topic.keyConcepts || []).join(' · '))}</span></div><span class="chip">${escapeHtml(topic.difficulty)}</span></div>
        `).join('')}</div>
      </section>
    ` : ''}
  `;
}

function renderDocumentUploadPage() {
  if (state.documentMissionLoading) {
    return `<section class="panel document-mission-panel" role="status" aria-live="polite"><p class="muted">${docT('loadingMission')}</p></section>`;
  }
  if (state.documentMissionError && !state.documentCourseDetails) {
    return `<section class="panel document-mission-panel"><p class="document-error" role="alert">${documentErrorMessage(state.documentMissionError)}</p><button class="secondary-btn" data-back-document-courses>${docT('backToCourses')}</button></section>`;
  }
  if (state.selectedMissionId && state.documentCourseDetails) return renderDocumentMissionPage();
  const upload = state.documentUpload;
  const isTeacher = state.authUser?.role === 'teacher';
  const uploading = upload.status === 'uploading' || upload.status === 'processing';
  const draft = upload.draft;
  const steps = isTeacher
    ? ['reading', 'analyzing', 'awaiting_confirmation', 'generating', 'verifying', 'ready']
    : ['reading', 'splitting', 'generating', 'ready'];
  const stepClass = (step) => (step === upload.step ? 'current' : steps.indexOf(step) < steps.indexOf(upload.step) ? 'done' : '');
  return `
    ${renderMaterialUploader(true)}
    ${renderSyllabusMaterials()}
    <section class="panel document-upload-panel">
      <div class="panel-head"><div><h3>${docT('uploadTitle')}</h3><p class="muted">${docT('uploadIntro')}</p></div></div>
      ${uploading ? `
        <div class="document-processing" role="status" aria-live="polite">
          <h4>${docT('processingTitle')}</h4>
          <div class="document-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${upload.progress}"><span style="width:${upload.progress}%"></span></div>
          <strong>${upload.progress}%</strong>
          <ol class="document-processing-steps">
            ${steps.map((step) => `<li class="${stepClass(step)}">${docT(step)}</li>`).join('')}
          </ol>
        </div>
      ` : ''}
      ${upload.status === 'error' ? `<p class="document-error" role="alert">${documentErrorMessage(upload.error)}</p><button class="secondary-btn" data-reset-document-upload>${docT('tryAgain')}</button>` : ''}
      ${isTeacher && upload.status === 'awaiting_confirmation' && upload.outline ? renderOutlineConfirmation(upload) : ''}
      ${draft ? `
        <div class="document-preview">
          <div class="document-preview-heading"><div><span class="section-kicker">${docT('coursePreview')}</span><strong>${docT('missionsAndQuizzes', { count: draft.topics.length })}</strong></div></div>
          <label class="document-course-title">${docT('courseTitle')}<input id="draftCourseTitle" maxlength="120" value="${escapeHtml(draft.title)}"></label>
          <h4>${docT('topics')}</h4>
          <div class="document-draft-topics">${draft.topics.map((topic) => `
            <article class="document-draft-topic">
              <label for="topic-title-${escapeHtml(topic.id)}">${docT('topics')} ${topic.ordinal + 1}</label>
              <input id="topic-title-${escapeHtml(topic.id)}" value="${escapeHtml(topic.title)}" maxlength="120">
              ${topic.flagged ? `<p class="document-flag-note" role="status">${docT('verifyFlagged')}</p>` : ''}
              ${renderDraftMissionItems(topic, isTeacher)}
              <div class="document-topic-actions">
                <button class="secondary-btn" data-rename-topic="${escapeHtml(topic.id)}">${docT('rename')}</button>
                <button class="secondary-btn" data-regenerate-topic="${escapeHtml(topic.id)}" ${upload.regeneratingTopicId === topic.id ? 'disabled' : ''}>${upload.regeneratingTopicId === topic.id ? docT('generating') : docT('regenerate')}</button>
                <button class="secondary-btn document-danger-button" data-delete-topic="${escapeHtml(topic.id)}" ${draft.topics.length <= 1 ? 'disabled' : ''}>${docT('delete')}</button>
              </div>
            </article>
          `).join('')}</div>
          ${upload.error ? `<p class="document-error" role="alert">${upload.error === 'INVALID_COURSE_TITLE' ? docT('courseNameRequired') : documentErrorMessage(upload.error)}</p>` : ''}
          ${isTeacher
            ? `<div class="document-publish-actions">
                ${upload.documentPublishing ? `<p class="muted">${docT('publishing')}</p>` : ''}
                <button class="secondary-btn" id="openPublishDialog">${docT('publishToGroup')}</button>
              </div>`
            : `<button class="primary-btn" id="saveDocumentCourse">${docT('saveCourse')}</button>`}
        </div>
      ` : ''}
      ${!uploading && upload.status !== 'error' && !draft && !upload.outline ? `
        <label class="document-dropzone" for="documentFileInput">
          <span class="document-drop-icon" aria-hidden="true">↑</span>
          <strong>${docT('dropTitle')}</strong>
          <span>${docT('supportedFiles')}</span>
          <span class="primary-btn">${docT('browse')}</span>
          <input id="documentFileInput" type="file" accept=".pdf,.docx,.pptx,.txt,application/pdf,text/plain" aria-label="${docT('browse')}">
        </label>
        ${upload.error ? `<p class="document-error" role="alert">${upload.error === 'UNSUPPORTED_FILE_TYPE' ? docT('invalidType') : upload.error === 'FILE_TOO_LARGE' ? docT('tooLarge') : documentErrorMessage(upload.error)}</p>` : ''}
      ` : ''}
    </section>
    ${renderPublishDialog()}
    ${!draft && !uploading && !upload.outline ? renderDocumentCourseCards() : ''}
    ${renderDocumentReviewQueue()}
  `;
}

function renderDocumentMissionPage() {
  const course = state.documentCourseDetails;
  const topic = course.topics.find((item) => item.id === state.selectedMissionId);
  if (!topic?.mission) return `<section class="panel"><p class="document-error" role="alert">${docT('genericError')}</p></section>`;
  const mission = topic.mission;
  const xpReward = mission.xpReward || { easy: 25, medium: 50, hard: 75 }[mission.difficulty];
  const result = state.documentMissionResult;
  return `
    <section class="panel document-mission-panel">
      <div class="panel-head"><div><button class="text-action" data-back-document-courses>${docT('backToCourses')} ↗</button><h3>${escapeHtml(course.title)} · ${escapeHtml(topic.title)}</h3></div><span class="chip">${docT(`difficulty${mission.difficulty[0].toUpperCase()}${mission.difficulty.slice(1)}`)}</span></div>
      ${result?.error ? `<p class="document-error" role="alert">${result.error === 'QUIZ_REQUIRED' ? docT('quizRequired') : documentErrorMessage(result.error)}</p>` : ''}
      ${result && !result.error ? `<div class="document-mission-result" role="status"><strong>${docT('correctAnswers', { count: result.correct_count, total: result.total_questions })}</strong><span>+${result.xp_awarded} XP</span>${result.achievements?.length ? `<span>${result.achievements.map((key) => docT(({ first_upload: 'achievementFirstUpload', first_mission: 'achievementFirstMission', three_day_streak: 'achievementStreak', perfect_quiz: 'achievementPerfect', course_completed: 'achievementCourse' })[key] || 'achievementFirstMission')).join(' · ')}</span>` : ''}</div>` : ''}
      ${result?.questionResults?.length ? `<section class="document-answer-explanations"><h4>${docT('answerExplanations')}</h4>${result.questionResults.map((item, index) => `<p><strong>${index + 1}. ${item.correct ? '✓' : '×'}</strong> ${escapeHtml(item.explanation)}</p>`).join('')}</section>` : ''}
      <div class="document-mission-reward"><span>${docT('missionReward')}</span><strong>+${xpReward} XP</strong></div>
      <section><h4>${docT('summary')}</h4><p>${escapeHtml(mission.summary)}</p></section>
      <section><h4>${docT('flashcards')}</h4><div class="document-flashcards">${mission.flashcards.map((card) => `<details><summary>${escapeHtml(card.front)}</summary><p>${escapeHtml(card.back)}</p></details>`).join('')}</div></section>
      <section><h4>${docT('practicalTasks')}</h4><ol class="document-task-list">${mission.tasks.map((task) => `<li><strong>${escapeHtml(task.title)}</strong><p>${escapeHtml(task.description)}</p></li>`).join('')}</ol></section>
      <form class="document-quiz" id="documentMissionForm">
        <h4>${docT('quizCount', { count: mission.quiz.length })}</h4>
        ${mission.quiz.map((question, questionIndex) => `
          <fieldset class="document-question"><legend>${questionIndex + 1}. ${escapeHtml(question.question)}</legend>
            ${question.options.map((option, optionIndex) => `
              <label><input type="radio" name="mission-question-${questionIndex}" value="${optionIndex}" data-mission-answer="${questionIndex}" ${state.documentMissionAnswers?.[questionIndex] === optionIndex ? 'checked' : ''}>${escapeHtml(option)}</label>
            `).join('')}
          </fieldset>
        `).join('')}
        <button class="primary-btn" id="submitDocumentMission" type="submit" ${state.documentMissionSubmitting ? 'disabled' : ''}>${state.documentMissionSubmitting ? docT('submitting') : docT('submitQuiz')}</button>
      </form>
    </section>
    ${renderDocumentReviewQueue()}
  `;
}

function renderDocumentReviewQueue() {
  const reviews = state.documentReviews || [];
  return `
    <section class="panel document-review-panel">
      <div class="panel-head"><h3>${docT('reviewTitle')}</h3><span class="chip">${reviews.length}</span></div>
      ${state.documentReviewFeedback ? `<p class="document-review-status" role="status">${state.documentReviewFeedback.text}</p>` : ''}
      ${state.documentReviewsLoading ? `<p class="muted">${docT('loadingReview')}</p>` : reviews.length ? reviews.map((review) => `
        <article class="document-review-item">
          <strong>${escapeHtml(review.topicTitle)}</strong>
          <p>${escapeHtml(review.question)}</p>
          <div>${review.options.map((option, index) => `<label class="document-review-option"><input type="radio" name="review-${escapeHtml(review.id)}" value="${index}" data-review-answer="${escapeHtml(review.id)}">${escapeHtml(option)}</label>`).join('')}</div>
          <button class="secondary-btn" data-submit-review="${escapeHtml(review.id)}">${docT('retry')}</button>
          <span class="document-review-feedback" id="review-feedback-${escapeHtml(review.id)}">${state.documentReviewFeedback?.id === review.id ? state.documentReviewFeedback.text : ''}</span>
        </article>
      `).join('') : `<p class="muted">${docT('reviewEmpty')}</p>`}
    </section>
  `;
}

function renderQuests() {
  const question = currentQuizQuestion() || PAGE_DATA.quiz[state.quizIndex];
  const focusMission = currentFocusMission() || state.currentQuest;
  const target = quizTargetTopic();
  const quizCourses = readyCourses();
  const topicOptions = quizCourses
    .filter((course) => course.topics.some((topic) => topic.mission))
    .map((course) => `
      <optgroup label="${escapeHtml(course.title)}">
        ${course.topics
          .filter((topic) => topic.mission)
          .map((topic) => `<option value="${escapeHtml(topic.id)}" ${target?.topic.id === topic.id ? 'selected' : ''}>${escapeHtml(topic.title)}</option>`)
          .join('')}
      </optgroup>
    `)
    .join('');
  return `
    <section class="two-col">
      <div class="panel">
        <div class="panel-head">
          <h3>${t('focusMode')}</h3>
          <span class="chip success">${t('session25')}</span>
        </div>
        <div class="session-box">
          <div class="time-value">${formatFocusTimer()}</div>
          <div class="timer-sub">${t('currentMission', { value: escapeHtml(focusMission) })}</div>
          <div class="progress-line"><span style="width:${state.timerProgress}%"></span></div>
          ${state.focusMessage ? `<p class="focus-feedback">${escapeHtml(state.focusMessage)}</p>` : ''}
          <div class="button-row">
            <button class="secondary-btn" id="toggleFocus">${state.timerRunning ? w('focusPause') : w('focusStart')}</button>
            <button class="primary-btn" id="finishSession">${w('focusFinish')}</button>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h3>${w('title')}</h3>
          <span class="chip">${LANGUAGES[state.language].label}</span>
        </div>
        ${topicOptions ? `
          <div class="quiz-topic-row">
            <label class="field-label" for="quizTopicSelect">${docT('quizTopic')}</label>
            <select id="quizTopicSelect" class="quiz-topic-select" aria-label="${docT('quizTopic')}">
              <option value="">${docT('quizNextTopic')}</option>
              ${topicOptions}
            </select>
            <button class="small-btn quiz-generate" id="generateQuiz">${w('generate')}</button>
          </div>
        ` : `<button class="small-btn quiz-generate" id="generateQuiz">${w('generate')}</button>`}
        <div class="quiz-box">
          <span class="chip" style="margin-bottom: 12px;">${escapeHtml(question.type)}</span>
          <h4>${escapeHtml(question.text)}</h4>
          ${state.quizFeedback ? `<p class="quiz-feedback">${escapeHtml(state.quizFeedback)}</p>` : ''}
          <div class="answer-grid">
            ${question.options
              .map(
                (option) => `
                  <button class="choice ${state.selectedAnswer === option ? 'selected' : ''}" data-option="${option}">
                    ${escapeHtml(option)}
                  </button>
                `,
              )
              .join('')}
          </div>
          <div class="button-row">
            <button class="secondary-btn" id="skipQuestion">${t('skip')}</button>
            <button class="primary-btn" id="submitQuiz" ${state.selectedAnswer ? '' : 'disabled'}>${t('submit')}</button>
          </div>
        </div>
      </div>
    </section>
    ${state.aiTest ? renderAiTest() : `
      <section class="panel ai-test-list">
        <div class="panel-head"><h3>AI тесттері</h3><span class="chip">${state.aiTests.length}</span></div>
        ${state.aiTests.length ? state.aiTests.map((test) => `
          <div class="daily-task-row">
            <div><strong>${escapeHtml(test.title)}</strong><span>${escapeHtml(test.difficulty)} · ${escapeHtml(test.published_at || '')}</span></div>
            <button class="small-btn" data-open-ai-test="${escapeHtml(test.id)}">Ашу</button>
          </div>
        `).join('') : '<p class="muted">Апай жариялаған тест жоқ.</p>'}
      </section>
    `}
    <section class="panel task-panel">
      <div class="panel-head"><h3>${w('tasks')}</h3><span class="chip">${state.completedQuestIds.length}/${PAGE_DATA.quests.length}</span></div>
      <div class="daily-task-list">
        ${PAGE_DATA.quests.map((quest) => {
          const done = state.completedQuestIds.includes(quest.id);
          return `<div class="daily-task-row ${done ? 'completed' : ''}"><div><strong>${escapeHtml(quest.title)}</strong><span>${escapeHtml(quest.subject)} · ${quest.xp} XP</span></div><button class="small-btn" data-complete-quest="${escapeHtml(quest.id)}" ${done ? 'disabled' : ''}>${done ? w('completed') : w('complete')}</button></div>`;
        }).join('')}
      </div>
    </section>
  `;
}

function renderSubjects() {
  const subjects = state.selectedSubject
    ? PAGE_DATA.subjects.filter((subject) => subject.name === state.selectedSubject)
    : PAGE_DATA.subjects;
  return `
    <section class="panel">
      <div class="panel-head">
        <h3>${state.selectedSubject ? `${state.selectedSubject} · ` : ''}${t('subjectRoadmap')}</h3>
        <span class="chip">${t('adaptive')}</span>
      </div>
      <div class="subject-grid">
        ${subjects
          .map(
            (subject) => `
              <div class="subject-card ${subject.color}">
                <div class="subject-top">
                  <div>
                    <div class="subject-world">${subject.world}</div>
                    <h4>${subject.name}</h4>
                  </div>
                  <div class="level-badge">Lv ${subject.level}</div>
                </div>
                <div class="progress-strip"><span style="width:${subject.progress}%"></span></div>
                ${subject.topics?.length ? `<ul class="topic-list">${subject.topics.map((topic) => `<li>${escapeHtml(topic)}</li>`).join('')}</ul>` : ''}
                <div class="subject-meta">
                  <span>${subject.progress}% ${t('progress')}</span>
                  <span>${subject.xp} XP</span>
                </div>
              </div>
            `,
          )
          .join('')}
      </div>
    </section>
  `;
}

function renderCoach() {
  const messages = state.coachMessages.length ? state.coachMessages : [
    { role: 'coach', text: d('coachHello') },
    { role: 'coach', text: d('coachTip') },
  ];
  return `
    <section class="two-col">
      <div class="panel">
        <div class="panel-head">
          <h3>${t('aiStudyCoach')}</h3>
          <span class="chip success">${t('supportive')}</span>
        </div>
        <div class="coach-box">
          ${messages
            .map(
              (message) => `
                <div class="bubble ${message.role}">${escapeHtml(message.text)}</div>
              `,
            )
            .join('')}
        </div>
        ${renderDocumentRecommendation()}
        <div class="chat-input-row" style="margin-top: 16px;">
          <input id="tutorInput" placeholder="${t('askTutor')}" value="${escapeHtml(state.tutorInput)}" />
          <button class="primary-btn" id="sendTutor">${t('send')}</button>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h3>${t('dailyInsight')}</h3>
          <span class="chip">${t('aiStudyCoach')}</span>
        </div>
        <textarea id="reflectionInput" placeholder="${t('reflectionPlaceholder')}">${escapeHtml(state.reflection)}</textarea>
        <div style="margin-top: 12px;">
          <button class="primary-btn" id="saveReflection">${t('saveReflection')}</button>
        </div>
      </div>
    </section>
    <section class="goal-planner panel">
      <div class="panel-head"><h3>${w('goalLabel')}</h3><span class="chip">${t('adaptive')}</span></div>
      <form class="inline-form" id="goalPlannerForm">
        <input id="learningGoal" required maxlength="120" value="${escapeHtml(state.learningGoal)}" placeholder="${w('goalPlaceholder')}" aria-label="${w('goalLabel')}">
        <button class="primary-btn" type="submit">${w('buildPlan')}</button>
      </form>
      ${state.goalPlan.length ? `<ol class="goal-plan-list">${state.goalPlan.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>` : ''}
    </section>
  `;
}

function renderProgress() {
  const today = new Date();
  const week = Array.from({ length: 7 }, (_, offset) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - offset));
    const key = getLocalDateKey(date);
    return {
      date: key,
      label: date.toLocaleDateString(state.language, { weekday: 'short' }),
      minutes: state.studyLog.find((entry) => entry.date === key)?.minutes || 0,
    };
  });
  const highestMinutes = Math.max(30, ...week.map((day) => day.minutes));
  const quizAccuracy = state.quizStats.total ? Math.round((state.quizStats.correct / state.quizStats.total) * 100) : PAGE_DATA.student.accuracy;
  const completedTasks = state.completedQuestIds.length + state.completedAssignmentIds.length;
  const weakestSubject = [...PAGE_DATA.subjects].sort((left, right) => left.progress - right.progress)[0];
  const xpStart = state.xpHistory[0]?.total ?? PAGE_DATA.student.xp;
  const xpEnd = state.xpHistory[state.xpHistory.length - 1]?.total ?? PAGE_DATA.student.xp;
  return `
    <section class="panel">
      <div class="panel-head">
        <h3>${t('progressAnalytics')}</h3>
        <span class="chip">${w('progressSummaryTitle')}</span>
      </div>
      <div class="analytics-grid">
        <div class="chart-card">
          <div class="metric-label">${t('weeklyStudyTime')}</div>
          <div class="bars">
            ${week.map((day) => `<span title="${day.label}: ${day.minutes} min" style="height:${Math.max(5, (day.minutes / highestMinutes) * 100)}%"></span>`).join('')}
          </div>
          <div class="chart-labels">${week.map((day) => `<span>${day.label}</span>`).join('')}</div>
        </div>
        <div class="chart-card">
          <div class="metric-label">${t('xpGrowth')}</div>
          <div class="line-chart"><strong>${formatXp(PAGE_DATA.student.xp)} XP</strong><span>+${formatXp(Math.max(0, xpEnd - xpStart))} XP logged</span></div>
        </div>
      </div>
      <div class="metric-grid progress-metrics">
        <div class="metric-card blue"><div class="metric-label">${t('tasks')}</div><div class="metric-value">${PAGE_DATA.student.completedActivities || completedTasks}</div></div>
        <div class="metric-card mint"><div class="metric-label">${t('accuracy')}</div><div class="metric-value">${quizAccuracy}%</div></div>
        <div class="metric-card amber"><div class="metric-label">${t('studyTime')}</div><div class="metric-value">${formatStudyTime(PAGE_DATA.student.studyMinutes || 0)}</div></div>
        <div class="metric-card purple"><div class="metric-label">${t('semesterProgress')}</div><div class="metric-value">${PAGE_DATA.student.semesterProgress}%</div></div>
      </div>
      <div class="chart-card subject-completion">
        <div class="metric-label">${t('semesterOverview')}</div>
        ${PAGE_DATA.subjects.map((subject) => `<div class="completion-row"><span>${escapeHtml(subject.name)}</span><div class="semester-bar"><i style="width:${subject.progress}%"></i></div><strong>${subject.progress}%</strong></div>`).join('')}
      </div>
      <div class="insight-box">
          <div class="insight-text">
            <strong>${w('progressSummaryTitle')}:</strong> ${w('progressSummary', { tasks: PAGE_DATA.student.completedActivities || completedTasks, accuracy: quizAccuracy, topic: weakestSubject?.name || 'your next topic' })}
        </div>
      </div>
    </section>
  `;
}

function renderAchievements() {
  const documentAchievementNames = {
    first_upload: 'achievementFirstUpload',
    first_mission: 'achievementFirstMission',
    three_day_streak: 'achievementStreak',
    perfect_quiz: 'achievementPerfect',
    course_completed: 'achievementCourse',
  };
  const documentAchievements = state.documentGamification?.achievements || [];
  return `
    <section class="panel">
      <div class="panel-head">
        <h3>${t('achievementCollection')}</h3>
        <span class="chip">${t('achievementsCount', { count: PAGE_DATA.student.achievements })}</span>
      </div>
      <div class="achievement-grid">
        ${PAGE_DATA.achievements
          .map(
            (achievement) => `
              <div class="achievement-card ${achievement.unlocked ? 'unlocked' : ''}">
                <div class="achievement-icon">${achievement.icon}</div>
                <h4>${achievement.name}</h4>
                <p>${achievement.desc}</p>
              </div>
            `,
          )
          .join('')}
        ${Object.entries(documentAchievementNames).map(([key, titleKey]) => `
          <div class="achievement-card ${documentAchievements.some((achievement) => achievement.achievement_key === key) ? 'unlocked' : ''}">
           <div class="achievement-icon">${({ first_upload: '📄', first_mission: '⚔️', three_day_streak: '🔥', perfect_quiz: '🧠', course_completed: '🏆' })[key]}</div>
           <h4>${docT(titleKey)}</h4>
           <p>${docT(`${titleKey}Desc`)}</p>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function renderRewards() {
  return `
    <section class="panel">
      <div class="panel-head">
        <h3>${t('virtualRewards')}</h3>
        <span class="chip">${formatXp(PAGE_DATA.student.xp)} XP</span>
      </div>
      <div class="reward-grid">
        ${PAGE_DATA.rewards
          .map(
            (reward) => {
              const labels = REWARD_COPY[state.language] || REWARD_COPY.en;
              const canUnlock = PAGE_DATA.student.xp >= reward.cost;
              return `
              <div class="reward-card ${reward.unlocked ? 'unlocked' : ''}">
                <h4>${reward.name}</h4>
                <div class="reward-cost">${reward.cost} XP</div>
                <p>${reward.unlocked ? t('unlocked') : `${Math.max(0, reward.cost - PAGE_DATA.student.xp)} XP`}</p>
                <button class="secondary-btn" data-unlock-reward="${escapeHtml(reward.name)}" ${reward.unlocked || !canUnlock ? 'disabled' : ''}>${reward.unlocked ? labels.owned : labels.unlock}</button>
              </div>
            `;
            },
          )
          .join('')}
      </div>
    </section>
  `;
}

function renderProfile() {
  return `
    <section class="panel profile-panel">
      <div class="profile-header">
        <div class="brand-mark" style="width: 68px; height: 68px; border-radius: 20px; font-size: 24px;">${escapeHtml((PAGE_DATA.student.name || 'D').slice(0, 1).toUpperCase())}</div>
        <div>
          <div class="profile-name">${escapeHtml(PAGE_DATA.student.name)}</div>
          <div class="profile-role">${t('level')} ${PAGE_DATA.student.level} · ${getLevelTitle()}</div>
        </div>
      </div>
      <div class="profile-stats">
        <div><strong>${t('streak', { count: PAGE_DATA.student.streak })}</strong></div>
        <div><strong>${formatXp(PAGE_DATA.student.xp)} XP</strong></div>
        <div><strong>${t('semesterProgressNumber', { count: PAGE_DATA.student.semesterProgress })}</strong></div>
        <div><strong>${t('achievementsCount', { count: PAGE_DATA.student.achievements })}</strong></div>
      </div>
      <form class="inline-form profile-name-form" id="profileNameForm">
        <input id="studentNameInput" maxlength="40" required value="${escapeHtml(PAGE_DATA.student.name)}" aria-label="${w('profileName')}">
        <button class="secondary-btn" type="submit">${w('saveProfile')}</button>
      </form>
      <label class="reduced-motion-toggle"><input id="reducedMotionToggle" type="checkbox" ${state.reducedMotion ? 'checked' : ''}> ${w('reducedMotion')}</label>
      <div class="profile-tree">
        <h3>${d('treeTitle')}</h3>
        ${renderKnowledgeTreeFrame()}
      </div>
    </section>
  `;
}

function teacherEmptyPage(icon, title, body) {
  return `
    <section class="panel">
      <div class="panel-head"><h3>${title}</h3><span class="chip">${teacherT('teacherWorkspace')}</span></div>
      <div class="teacher-empty" role="status"><span class="empty-icon" aria-hidden="true">${icon}</span>${body}</div>
    </section>
  `;
}

function renderTeacherUpload() {
  // Reuse the full document pipeline UI (dropzone, progress, outline confirm,
  // draft preview, publish) — no new design, same components and styles.
  if (state.documentCoursesLoading && !state.documentUpload.draft && state.documentUpload.status === 'idle') {
    return `<section class="panel"><div class="panel-head"><h3>${teacherT('uploadTitle')}</h3></div><p class="muted">${docT('loadingCourses')}</p></section>`;
  }
  return renderDocumentUploadPage();
}

function renderMaterialsPage() {
  return renderMaterialLibrary();
}

function renderAiAssessmentGenerator() {
  const topics = (state.documentCourses || []).flatMap((course) => (course.topics || []).map((topic) => ({ id: topic.id, title: topic.title })));
  const draft = state.aiGenerator.draft;
  return `
    <section class="panel ai-assessment-panel">
      <div class="panel-head"><h3>AI тапсырма және тест генераторы</h3><span class="chip">Мұғалім</span></div>
      <div class="document-actions" style="align-items:end">
        <label class="field-label">Тақырып
          <select id="aiTopicId">
            <option value="">Тақырыпты таңдаңыз</option>
            ${topics.map((topic) => `<option value="${escapeHtml(topic.id)}" ${state.aiGenerator.topicId === topic.id ? 'selected' : ''}>${escapeHtml(topic.title)}</option>`).join('')}
          </select>
        </label>
        <label class="field-label">Деңгей
          <select id="aiDifficulty">
            ${['easy', 'medium', 'hard'].map((value) => `<option value="${value}" ${state.aiGenerator.difficulty === value ? 'selected' : ''}>${value}</option>`).join('')}
          </select>
        </label>
        <label class="field-label">Сұрақ саны
          <input id="aiCount" type="number" min="1" max="50" value="${state.aiGenerator.count}" />
        </label>
        <label class="field-label">Тіл
          <input id="aiLanguage" maxlength="20" value="${escapeHtml(state.aiGenerator.language)}" />
        </label>
        <fieldset class="field-label" style="border:0;margin:0">
          <legend>Сұрақ түрлері</legend>
          ${['single_choice', 'multi_choice', 'code_output', 'short_answer', 'practical'].map((type) =>
            `<label style="display:inline-block;margin-right:8px"><input type="checkbox" data-ai-type="${type}" ${state.aiGenerator.types.includes(type) ? 'checked' : ''} /> ${type}</label>`
          ).join('')}
        </fieldset>
        <button id="generateAiTest" class="primary-btn" ${state.aiGenerator.loading ? 'disabled' : ''}>${state.aiGenerator.loading ? 'Жүктелуде…' : 'Генерациялау'}</button>
      </div>
      ${state.aiGenerator.error ? `<p class="document-error" role="alert">${escapeHtml(state.aiGenerator.error)}</p>` : ''}
      ${draft ? `
        <div class="panel-head" style="margin-top:20px"><h4>Черновик · ${draft.status === 'published' ? 'Жарияланды' : 'Апай тексеруінде'}</h4><span class="chip">${draft.questions.length} сұрақ</span></div>
        <div class="mission-items">
          ${draft.questions.map((question, index) => `
            <article class="mission-item">
              <div class="mission-item-head"><strong>${index + 1}. ${escapeHtml(question.question)}</strong><span class="chip">${escapeHtml(question.type)}</span></div>
              ${question.code ? `<pre>${escapeHtml(question.code)}</pre>` : ''}
              ${question.options ? `<ul>${question.options.map((option) => `<li>${escapeHtml(option)}</li>`).join('')}</ul>` : ''}
              <p class="muted">${escapeHtml(question.explanation)}</p>
              <div class="document-actions">
                <button class="secondary-btn" data-ai-edit="${escapeHtml(question.id)}" ${draft.status === 'published' ? 'disabled' : ''}>Өңдеу</button>
                <button class="secondary-btn" data-ai-regenerate="${escapeHtml(question.id)}" ${draft.status === 'published' ? 'disabled' : ''}>Қайта жасау</button>
                <button class="danger-btn" data-ai-delete="${escapeHtml(question.id)}" ${draft.status === 'published' ? 'disabled' : ''}>Жою</button>
              </div>
            </article>
          `).join('')}
        </div>
        ${draft.status !== 'published' ? '<button id="publishAiDraft" class="primary-btn" style="margin-top:16px">Жариялау</button>' : ''}
      ` : ''}
    </section>
  `;
}

function renderAiTest() {
  if (!state.aiTest) return '';
  if (state.aiTestResult) {
    if (state.aiTestResult.error) return `<section class="panel"><p class="document-error">${escapeHtml(state.aiTestResult.error)}</p></section>`;
    return `
      <section class="panel">
        <div class="panel-head"><h3>Нәтиже</h3><span class="chip">${state.aiTestResult.percentage}%</span></div>
        <p>${state.aiTestResult.correctCount}/${state.aiTestResult.totalQuestions} дұрыс · ${state.aiTestResult.xpAwarded} XP</p>
        ${state.aiTestResult.status === 'pending_review' ? '<p>Практикалық тапсырма апай тексеруін күтуде.</p>' : ''}
        ${state.aiTestResult.results.map((result) => `<article class="mission-item"><strong>${result.correct ? 'Дұрыс' : 'Қате'}</strong><p>${escapeHtml(result.explanation)}</p>${result.feedback ? `<p>${escapeHtml(result.feedback)}</p>` : ''}</article>`).join('')}
      </section>
    `;
  }
  return `
    <section class="panel">
      <div class="panel-head"><h3>${escapeHtml(state.aiTest.title)}</h3><span class="chip">${state.aiTest.questions.length} сұрақ</span></div>
      ${state.aiTest.questions.map((question, index) => `
        <article class="mission-item">
          <div class="mission-item-head"><strong>${index + 1}. ${escapeHtml(question.question)}</strong><span class="chip">${escapeHtml(question.difficulty)}</span></div>
          ${question.code ? `<pre>${escapeHtml(question.code)}</pre>` : ''}
          ${question.options ? question.options.map((option, optionIndex) => `
            <label class="answer-option"><input type="radio" name="ai-${question.id}" value="${optionIndex}" ${String(state.aiTestAnswers[question.id] ?? '') === String(optionIndex) ? 'checked' : ''} /> ${escapeHtml(option)}</label>
          `).join('') : `
            ${question.type === 'practical' ? `<textarea class="text-input" data-ai-answer="${escapeHtml(question.id)}" rows="6"></textarea>` : `<input class="text-input" data-ai-answer="${escapeHtml(question.id)}" value="${escapeHtml(state.aiTestAnswers[question.id] || '')}" />`}
          `}
        </article>
      `).join('')}
      <button id="submitAiTest" class="primary-btn" ${state.aiTestSubmitting ? 'disabled' : ''}>${state.aiTestSubmitting ? 'Жіберілуде…' : 'Жіберу'}</button>
    </section>
  `;
}

function renderTeacherCourses() {
  const courses = (state.documentCourses || []).filter((course) => course.status !== 'draft');
  const generator = renderAiAssessmentGenerator();
  if (state.documentCoursesLoading) {
    return `${generator}<section class="panel"><div class="panel-head"><h3>${teacherT('coursesTitle')}</h3></div><p class="muted">${docT('loadingCourses')}</p></section>`;
  }
  if (!courses.length) return `${generator}${teacherEmptyPage('📚', teacherT('coursesTitle'), teacherT('coursesEmpty'))}`;
  return `
    ${generator}
    <section class="panel">
      <div class="panel-head"><h3>${teacherT('coursesTitle')}</h3><span class="chip">${courses.length}</span></div>
      <div class="subject-grid">${courses.map((course) => `
        <article class="subject-card blue">
          <div class="subject-top"><div><div class="subject-world">${docT('uploadedCourses')}</div><h4>${escapeHtml(course.title)}</h4></div><div class="level-badge">${course.topics.length}</div></div>
          <p class="document-course-meta">${docT('missionsAndQuizzes', { count: course.topics.length })}</p>
        </article>
      `).join('')}</div>
    </section>
  `;
}

function renderTeacherGroups() {
  if (state.teacherGroupsLoading) {
    return `<section class="panel"><div class="panel-head"><h3>${teacherT('groupsTitle')}</h3></div><p class="muted">${teacherT('loadingGroups')}</p></section>`;
  }
  const groups = state.teacherGroups || [];
  if (state.teacherGroupsError) {
    return `<section class="panel"><div class="panel-head"><h3>${teacherT('groupsTitle')}</h3></div><p class="document-error" role="alert">${documentErrorMessage(state.teacherGroupsError)}</p></section>`;
  }
  if (!groups.length) return teacherEmptyPage('👥', teacherT('groupsTitle'), teacherT('groupsEmpty'));
  return `
    <section class="panel">
      <div class="panel-head"><h3>${teacherT('groupsTitle')}</h3><span class="chip">${groups.length}</span></div>
      <div class="daily-task-list">${groups.map((group) => `
        <div class="daily-task-row"><div><strong>${escapeHtml(group.name)}</strong><span>${docT('navUpload')} · ${group.leaderboardEnabled ? '🏆' : '—'}</span></div><span class="chip">${escapeHtml(group.joinCode || '')}</span></div>
      `).join('')}</div>
    </section>
  `;
}

function renderTeacherResults() {
  return teacherEmptyPage('📊', teacherT('resultsTitle'), teacherT('resultsEmpty'));
}

function renderPanels() {
  const sectionEmpty = (title, icon = '🌱', body = 'Силабусты жүкте, оқу деректері және бұл бөлім пайда болады.') => `
    <section class="panel syllabus-empty-panel">
      <div class="syllabus-empty-icon" aria-hidden="true">${icon}</div>
      <h3>${title}</h3>
      <p>${body}</p>
      <button class="primary-btn" data-open-syllabus>Силабус жүктеу</button>
    </section>
  `;
  const hasSyllabus = (state.documentCourses || []).length > 0;
  if (!hasSyllabus) {
    switch (state.activeTab) {
      case 'Dashboard':
        return sectionEmpty('Силабусты жүкте, ағашың өсе бастайды', '🌱', 'Силабус жүктелген соң бүгінгі миссия, XP, серия, AI Coach және білім ағашы пайда болады.');
      case 'My Semester':
        return sectionEmpty('Семестр жоспары', '📅');
      case 'Learning Map':
        return sectionEmpty('Оқу картасы', '🗺️');
      case "Today's Quests":
        return sectionEmpty('Бүгінгі тапсырмалар', '✅');
      case 'Subjects':
        return sectionEmpty('Пәндер', '📚');
      case 'AI Coach':
        return sectionEmpty('AI Coach', '🤖');
      case 'Progress':
        return sectionEmpty('Прогресс', '📈');
      case 'Achievements':
        return sectionEmpty('Жетістіктер', '🏅');
      case 'Rewards':
        return sectionEmpty('Марапаттар', '🎁');
      case 'Profile':
        return sectionEmpty('Профиль', '👤');
    }
  }
  switch (state.activeTab) {
    case 'Teacher Upload':
      return renderTeacherUpload();
    case 'My Courses':
      return renderTeacherCourses();
    case 'Groups':
      return renderTeacherGroups();
    case 'Student Results':
      return renderTeacherResults();
    case 'Dashboard':
      return renderDashboard();
    case 'My Semester':
      return renderSemester();
    case 'Learning Map':
      return renderMap();
    case "Today's Quests":
      return renderQuests();
    case 'Document Upload':
      return renderDocumentUploadPage();
    case 'My Materials':
      return renderMaterialsPage();
    case 'Subjects':
      return renderSubjects();
    case 'AI Coach':
      return renderCoach();
    case 'Progress':
      return renderProgress();
    case 'Achievements':
      return renderAchievements();
    case 'Rewards':
      return renderRewards();
    case 'Profile':
      return renderProfile();
    default:
      return renderDashboard();
  }
}

function renderAuthGate() {
  const mode = state.authMode;
  return `
    <div class="app-shell light">
      <aside class="sidebar">
        <div class="brand">
          <div class="brand-mark">MS</div>
          <div><small>${t('universityQuest')}</small><h2>${t('appName')}</h2></div>
        </div>
      </aside>
      <main class="main">
        <section class="auth-gate">
          <div class="auth-card panel">
            <div class="auth-brand"><div class="brand-mark">MS</div><strong>${t('appName')}</strong></div>
            <h2 class="auth-title">${mode === 'login' ? authT('loginTitle') : authT('registerTitle')}</h2>
            ${state.authError ? `<p class="auth-error" role="alert">${escapeHtml(state.authError)}</p>` : ''}
            <form id="authForm" class="auth-form">
              ${mode === 'register' ? `<label class="field-label" for="authName">${authT('displayName')}</label>
                <input id="authName" required minlength="2" maxlength="60" autocomplete="name" value="${escapeHtml(state.auth.displayName)}" />` : ''}
              <label class="field-label" for="authEmail">${authT('email')}</label>
              <input id="authEmail" required type="email" maxlength="254" autocomplete="email" value="${escapeHtml(state.auth.email)}" />
              <label class="field-label" for="authPassword">${authT('password')}</label>
              <input id="authPassword" required type="password" minlength="${mode === 'register' ? 8 : 1}" autocomplete="current-password" value="${escapeHtml(state.auth.password)}" />
              ${mode === 'register' ? `<label class="field-label" for="authInvite">${authT('teacherInvite')}</label>
                <input id="authInvite" maxlength="200" autocomplete="off" value="${escapeHtml(state.auth.teacherInviteCode)}" />` : ''}
              <button class="primary-btn" type="submit" ${state.authBusy ? 'disabled' : ''}>${state.authBusy ? authT('loading') : (mode === 'login' ? authT('login') : authT('register'))}</button>
            </form>
            <button class="text-action" id="authSwitch">${mode === 'login' ? authT('noAccount') : authT('haveAccount')}</button>
          </div>
        </section>
      </main>
    </div>
  `;
}

function attachAuthEvents() {
  document.getElementById('authSwitch')?.addEventListener('click', () => {
    state.authMode = state.authMode === 'login' ? 'register' : 'login';
    state.authError = '';
    render();
  });
  document.getElementById('authForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    state.auth.email = document.getElementById('authEmail')?.value?.trim() || '';
    state.auth.password = document.getElementById('authPassword')?.value || '';
    state.auth.displayName = document.getElementById('authName')?.value?.trim() || '';
    state.auth.teacherInviteCode = document.getElementById('authInvite')?.value?.trim() || '';
    void submitAuth();
  });
}

function render() {
  document.documentElement.lang = state.language;
  const showAuthGate = !state.authUser && !!apiBaseUrl();
  if (showAuthGate) {
    app.innerHTML = renderAuthGate();
    attachAuthEvents();
    return;
  }
  app.innerHTML = `
    <div class="app-shell ${state.darkMode ? 'dark' : 'light'} ${state.reducedMotion ? 'reduced-motion' : ''}">
      ${renderNav()}
      <main class="main">
        ${renderTopbar()}
        ${renderPanels()}
      </main>
    </div>
    ${state.xpBurst ? `<div class="xp-burst"><strong>+${state.xpBurst} XP</strong><span>${d('niceWork')}${state.levelUp ? ` ${w('levelUp')}` : ''}</span></div>` : ''}
    ${state.newDocumentAchievements.length ? `<div class="document-achievement-toast" role="status">${state.newDocumentAchievements.map((key) => docT(({ first_upload: 'achievementFirstUpload', first_mission: 'achievementFirstMission', three_day_streak: 'achievementStreak', perfect_quiz: 'achievementPerfect', course_completed: 'achievementCourse' })[key] || 'achievementFirstMission')).join(' · ')}</div>` : ''}
  `;

  attachEvents();
}

function attachEvents() {
  document.querySelectorAll('[data-open-syllabus]').forEach((button) => {
    button.addEventListener('click', () => {
      state.activeTab = 'Document Upload';
      render();
    });
  });
  document.querySelectorAll('[data-tab]').forEach((button) => {
    button.addEventListener('click', () => {
      state.activeTab = button.dataset.tab;
      render();
      if (['Subjects', 'Learning Map', 'Dashboard', 'AI Coach'].includes(state.activeTab)) void loadDocumentCourses();
      if (['Groups', 'My Courses'].includes(state.activeTab)) void loadTeacherGroups();
      if (state.activeTab === "Today's Quests") void loadAiTests();
      if (['Document Upload', 'My Materials'].includes(state.activeTab)) {
        void loadMaterialLibrary();
        void loadDocumentCourses();
      }
    });
  });

  document.getElementById('logoutBtn')?.addEventListener('click', () => void logout());

  const toggleThemeBtn = document.getElementById('toggleTheme');
  if (toggleThemeBtn) {
    toggleThemeBtn.addEventListener('click', () => {
      state.darkMode = !state.darkMode;
      document.body.classList.toggle('light', !state.darkMode);
      persistAppState();
      render();
    });
  }

  const toggleLanguage = document.getElementById('toggleLanguageMenu');
  if (toggleLanguage) {
    toggleLanguage.addEventListener('click', () => {
      state.languageMenuOpen = !state.languageMenuOpen;
      render();
    });
  }

  document.querySelectorAll('.language-option').forEach((option) => {
    option.addEventListener('click', () => {
      const lang = option.dataset.language;
      state.language = lang;
      state.languageMenuOpen = false;
      saveLanguage(lang);
      render();
    });
  });

  const semesterOutline = document.getElementById('semesterOutline');
  if (semesterOutline) {
    semesterOutline.addEventListener('input', (event) => {
      state.semesterOutline = event.target.value;
      persistAppState();
    });
  }

  document.getElementById('analyzeSemester')?.addEventListener('click', analyzeSemesterOutline);
  document.getElementById('semesterFile')?.addEventListener('change', (event) => {
    importSemesterFile(event.target.files?.[0]);
  });

  document.getElementById('documentFileInput')?.addEventListener('change', (event) => {
    void uploadDocument(event.target.files?.[0]);
  });
  document.getElementById('syllabusMaterialInput')?.addEventListener('change', (event) => {
    addMaterialFiles(event.target.files, true);
    event.target.value = '';
  });
  document.getElementById('libraryMaterialInput')?.addEventListener('change', (event) => {
    addMaterialFiles(event.target.files, false);
    event.target.value = '';
  });
  document.querySelectorAll('[data-material-dropzone]').forEach((dropzone) => {
    dropzone.addEventListener('dragover', (event) => {
      event.preventDefault();
      dropzone.classList.add('drag-over');
    });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('drag-over'));
    dropzone.addEventListener('drop', (event) => {
      event.preventDefault();
      dropzone.classList.remove('drag-over');
      addMaterialFiles(event.dataTransfer?.files, dropzone.dataset.materialDropzone === 'syllabusMaterialInput');
    });
  });
  document.querySelectorAll('[data-material-pause]').forEach((button) => {
    button.addEventListener('click', () => {
      const item = state.materialUploads.find((upload) => upload.localId === button.dataset.materialPause);
      if (item) void pauseMaterialUpload(item);
    });
  });
  document.querySelectorAll('[data-material-resume]').forEach((button) => {
    button.addEventListener('click', () => {
      const item = state.materialUploads.find((upload) => upload.localId === button.dataset.materialResume);
      if (item) void startMaterialUpload(item, true);
    });
  });
  document.querySelectorAll('[data-material-cancel]').forEach((button) => {
    button.addEventListener('click', () => {
      const item = state.materialUploads.find((upload) => upload.localId === button.dataset.materialCancel);
      if (item) void cancelMaterialUpload(item);
    });
  });
  document.getElementById('refreshMaterialLibrary')?.addEventListener('click', () => void loadMaterialLibrary());
  document.querySelectorAll('[data-material-delete]').forEach((button) => {
    button.addEventListener('click', () => void deleteMaterial(button.dataset.materialDelete));
  });
  document.querySelectorAll('[data-material-reprocess]').forEach((button) => {
    button.addEventListener('click', () => void reprocessMaterial(button.dataset.materialReprocess));
  });
  document.querySelectorAll('[data-analyze-syllabus]').forEach((button) => {
    button.addEventListener('click', () => void analyzeMaterialSyllabus(button.dataset.analyzeSyllabus));
  });
  document.querySelectorAll('[data-material-assign]').forEach((select) => {
    select.addEventListener('change', () => void assignMaterial(select.dataset.materialAssign, select.value));
  });
  const documentDropzone = document.querySelector('.document-dropzone');
  if (documentDropzone) {
    documentDropzone.addEventListener('dragover', (event) => {
      event.preventDefault();
      documentDropzone.classList.add('drag-over');
    });
    documentDropzone.addEventListener('dragleave', () => documentDropzone.classList.remove('drag-over'));
    documentDropzone.addEventListener('drop', (event) => {
      event.preventDefault();
      documentDropzone.classList.remove('drag-over');
      void uploadDocument(event.dataTransfer?.files?.[0]);
    });
  }
  document.getElementById('saveDocumentCourse')?.addEventListener('click', () => void saveDraftCourse());
  document.querySelectorAll('[data-save-mission]').forEach((button) => {
    button.addEventListener('click', () => void saveTeacherMission(button.dataset.saveMission));
  });
  document.querySelectorAll('[data-regenerate-mission-item]').forEach((button) => {
    button.addEventListener('click', () => {
      const [topicId, kind, index] = button.dataset.regenerateMissionItem.split(':');
      void regenerateMissionItem(topicId, kind, Number.parseInt(index, 10));
    });
  });
  document.querySelectorAll('[data-delete-mission-item]').forEach((button) => {
    button.addEventListener('click', () => {
      const [topicId, kind, index] = button.dataset.deleteMissionItem.split(':');
      void deleteMissionItem(topicId, kind, Number.parseInt(index, 10));
    });
  });
  document.querySelectorAll('[data-rename-topic]').forEach((button) => {
    button.addEventListener('click', () => void renameDraftTopic(button.dataset.renameTopic));
  });
  document.querySelectorAll('[data-delete-topic]').forEach((button) => {
    button.addEventListener('click', () => void deleteDraftTopic(button.dataset.deleteTopic));
  });
  document.querySelectorAll('[data-regenerate-topic]').forEach((button) => {
    button.addEventListener('click', () => void regenerateDraftTopic(button.dataset.regenerateTopic));
  });
  document.querySelectorAll('[data-reset-document-upload]').forEach((button) => {
    button.addEventListener('click', () => {
      state.documentUpload = { status: 'idle', progress: 0, step: 'reading', error: '', documentId: '', courseId: '', draft: null };
      render();
    });
  });

  document.getElementById('confirmOutline')?.addEventListener('click', () => void confirmOutline());
  document.querySelectorAll('[data-outline-rename]').forEach((button) => {
    button.addEventListener('click', () => {
      const topicId = button.dataset.outlineRename;
      const input = document.getElementById(`outline-title-${topicId}`);
      const title = input?.value?.trim();
      if (!title || title.length < 2) return;
      void applyOutlineOperation([{ op: 'rename', id: topicId, title }]);
    });
  });
  document.querySelectorAll('[data-outline-move]').forEach((button) => {
    button.addEventListener('click', () => {
      const [topicId, direction] = button.dataset.outlineMove.split(':');
      outlineMove(topicId, Number.parseInt(direction, 10));
    });
  });
  document.querySelectorAll('[data-outline-merge]').forEach((button) => {
    button.addEventListener('click', () => outlineMerge(button.dataset.outlineMerge));
  });
  document.querySelectorAll('[data-outline-split]').forEach((button) => {
    button.addEventListener('click', () => outlineSplit(button.dataset.outlineSplit));
  });
  document.querySelectorAll('[data-outline-delete]').forEach((button) => {
    button.addEventListener('click', () => void applyOutlineOperation([{ op: 'delete', id: button.dataset.outlineDelete }]));
  });
  document.querySelectorAll('[data-outline-difficulty]').forEach((select) => {
    select.addEventListener('change', () => void applyOutlineOperation([{ op: 'difficulty', id: select.dataset.outlineDifficulty, difficulty: select.value }]));
  });

  document.getElementById('openPublishDialog')?.addEventListener('click', () => void openPublishDialog());
  document.querySelectorAll('[data-publish-close]').forEach((button) => {
    button.addEventListener('click', () => { state.documentPublish.open = false; render(); });
  });
  document.querySelector('[data-publish-backdrop]')?.addEventListener('click', (event) => {
    if (event.target.dataset && event.target.dataset.publishBackdrop !== undefined) { state.documentPublish.open = false; render(); }
  });
  document.getElementById('publishGroupSelect')?.addEventListener('change', (event) => { state.documentPublish.selectedGroupId = event.target.value; });
  document.getElementById('publishDeadline')?.addEventListener('change', (event) => { state.documentPublish.deadlineAt = event.target.value; });
  document.getElementById('confirmPublish')?.addEventListener('click', () => {
    const groupId = state.documentPublish.selectedGroupId || (state.documentPublish.groups[0]?.id || '');
    if (!groupId) return;
    state.documentPublish.open = false;
    void publishCourse(groupId, state.documentPublish.deadlineAt);
  });

  document.querySelectorAll('[data-correct-answer]').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      const [topicId, questionIndex, optionIndex] = button.dataset.correctAnswer.split(':');
      void setCorrectAnswer(topicId, Number.parseInt(questionIndex, 10), Number.parseInt(optionIndex, 10));
    });
  });

  document.querySelectorAll('[data-open-document-upload]').forEach((button) => {
    button.addEventListener('click', () => {
      state.activeTab = 'Document Upload';
      state.selectedMissionId = '';
      state.documentCourseDetails = null;
      render();
    });
  });

  document.getElementById('addSubjectForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('newSubjectName')?.value?.trim();
    if (!name || PAGE_DATA.subjects.some((subject) => subject.name.toLowerCase() === name.toLowerCase())) return;
    PAGE_DATA.subjects.push({ name, world: `${name} World`, progress: 0, xp: 0, level: 1, color: 'blue', topics: [] });
    state.semesterStatus = w('result', { subjects: 1, tasks: 0 });
    persistAppState();
    render();
  });

  document.getElementById('addAssignmentForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const title = document.getElementById('newAssignmentName')?.value?.trim();
    if (!title) return;
    const dueDate = document.getElementById('newAssignmentDue')?.value || new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
    PAGE_DATA.assignments.push({ id: createId('assignment'), title, subject: state.selectedSubject || PAGE_DATA.subjects[0]?.name || '', kind: 'homework', dueDate, xp: 30 });
    persistAppState();
    render();
  });

  document.getElementById('profileNameForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('studentNameInput')?.value?.trim();
    if (!name) return;
    PAGE_DATA.student.name = name;
    persistAppState();
    render();
  });

  document.getElementById('reducedMotionToggle')?.addEventListener('change', (event) => {
    state.reducedMotion = event.target.checked;
    persistAppState();
    render();
  });

  document.getElementById('goalPlannerForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    submitGoalPlan();
  });

  document.querySelectorAll('[data-complete-quest]').forEach((button) => {
    button.addEventListener('click', () => completeQuest(button.dataset.completeQuest));
  });

  document.querySelectorAll('[data-complete-assignment]').forEach((button) => {
    button.addEventListener('click', () => completeAssignment(button.dataset.completeAssignment));
  });

  document.querySelectorAll('[data-unlock-reward]').forEach((button) => {
    button.addEventListener('click', () => {
      const reward = PAGE_DATA.rewards.find((item) => item.name === button.dataset.unlockReward);
      if (!reward || reward.unlocked || PAGE_DATA.student.xp < reward.cost) return;
      reward.unlocked = true;
      persistAppState();
      render();
    });
  });

  const startJourneyBtn = document.getElementById('startJourney');
  if (startJourneyBtn) {
    startJourneyBtn.addEventListener('click', () => {
      state.activeTab = "Today's Quests";
      state.currentQuest = d('questName');
      render();
    });
  }

  document.querySelectorAll('[data-gain]').forEach((button) => {
    button.addEventListener('click', () => {
      addXp(Number(button.dataset.gain));
    });
  });

  document.querySelectorAll('[data-dashboard-action]').forEach((button) => {
    button.addEventListener('click', () => {
      const action = button.dataset.dashboardAction;
      if (action === 'quest') {
        if (button.dataset.missionCourse && button.dataset.missionTopic) {
          void openDocumentMission(button.dataset.missionCourse, button.dataset.missionTopic);
          return;
        }
        state.activeTab = "Today's Quests";
      }
      if (action === 'upload') {
        state.activeTab = 'Document Upload';
        state.selectedMissionId = '';
        state.documentCourseDetails = null;
      }
      if (action === 'profile') state.activeTab = 'Profile';
      if (action === 'tree') state.activeTab = 'Profile';
      if (action === 'map') state.activeTab = 'Learning Map';
      if (action === 'achievements') state.activeTab = 'Achievements';
      if (action === 'advice') {
        state.activeTab = 'AI Coach';
        state.coachMessages.push({ role: 'coach', text: d('adviceReady') });
      }
      if (action === 'plan') {
        state.activeTab = "Today's Quests";
        state.currentQuest = d('questName');
      }
      render();
    });
  });

  document.querySelectorAll('[data-subject]').forEach((button) => {
    button.addEventListener('click', () => {
      state.activeTab = 'Subjects';
      state.selectedSubject = button.dataset.subject;
      render();
    });

    document.querySelectorAll('[data-document-course][data-document-topic]').forEach((button) => {
      button.addEventListener('click', () => {
        if (button.disabled) return;
        void openDocumentMission(button.dataset.documentCourse, button.dataset.documentTopic);
      });
    });
    document.querySelectorAll('[data-back-document-courses]').forEach((button) => {
      button.addEventListener('click', () => {
        state.selectedMissionId = '';
        state.documentCourseDetails = null;
        state.activeTab = 'Subjects';
        render();
      });
    });
    document.querySelectorAll('[data-mission-answer]').forEach((input) => {
      input.addEventListener('change', () => {
        state.documentMissionAnswers[input.dataset.missionAnswer] = Number(input.value);
      });
    });
    document.getElementById('documentMissionForm')?.addEventListener('submit', (event) => {
      event.preventDefault();
      void completeDocumentMission();
    });
    document.querySelectorAll('[data-submit-review]').forEach((button) => {
      button.addEventListener('click', async () => {
        const reviewId = button.dataset.submitReview;
        const answer = [...document.querySelectorAll('[data-review-answer]')].find((item) => item.dataset.reviewAnswer === reviewId && item.checked);
        if (!answer) return;
        try {
          const result = await documentApi(`reviews/${encodeURIComponent(reviewId)}/answer`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ answer: Number(answer.value) }),
          });
          state.documentReviewFeedback = { id: reviewId, text: result.correct ? docT('reviewCorrect') : docT('reviewWrong') };
          state.documentReviews = await documentApi('reviews');
        } catch {
          state.documentReviewFeedback = { id: reviewId, text: docT('genericError') };
        }
        render();
      });
    });
  });

  document.querySelectorAll('.choice').forEach((button) => {
    button.addEventListener('click', () => {
      state.selectedAnswer = button.dataset.option;
      state.quizFeedback = '';
      render();
    });
  });

  document.getElementById('generateQuiz')?.addEventListener('click', generateAdaptiveQuiz);

  const submitQuizBtn = document.getElementById('submitQuiz');
  if (submitQuizBtn) {
    submitQuizBtn.addEventListener('click', () => {
      if (!state.selectedAnswer) return;
      const question = currentQuizQuestion() || PAGE_DATA.quiz[state.quizIndex];
      const correct = String(state.selectedAnswer) === String(question.answer);
      state.quizStats.total += 1;
      recordStudyActivity(5);
      if (correct) {
        state.quizStats.correct += 1;
        state.quizFeedback = w('quizCorrect');
        addXp(20);
      } else {
        state.quizFeedback = w('quizRetry');
      }
      PAGE_DATA.student.accuracy = state.quizStats.total ? Math.round((state.quizStats.correct / state.quizStats.total) * 100) : 0;
      refreshAchievements();
      const quizLength = question.quizLength || PAGE_DATA.quiz.length;
      state.quizIndex = (state.quizIndex + 1) % quizLength;
      state.selectedAnswer = '';
      persistAppState();
      render();
    });
  }

  const skipQuestionBtn = document.getElementById('skipQuestion');
  if (skipQuestionBtn) {
    skipQuestionBtn.addEventListener('click', () => {
      const question = currentQuizQuestion();
      const quizLength = question ? question.quizLength || 5 : PAGE_DATA.quiz.length;
      state.quizIndex = (state.quizIndex + 1) % quizLength;
      state.selectedAnswer = '';
      render();
    });
  }

  const quizTopicSelect = document.getElementById('quizTopicSelect');
  if (quizTopicSelect) {
    quizTopicSelect.addEventListener('change', (event) => {
      state.quizTopicId = event.target.value;
      state.quizIndex = 0;
      state.selectedAnswer = '';
      state.quizFeedback = '';
      render();
    });
  }

  const finishSessionBtn = document.getElementById('finishSession');
  if (finishSessionBtn) {
    finishSessionBtn.addEventListener('click', finishFocusSession);
  }

  document.getElementById('toggleFocus')?.addEventListener('click', () => {
    if (state.timerSecondsRemaining <= 0) {
      state.timerSecondsRemaining = 1500;
      state.focusElapsedSeconds = 0;
      state.timerProgress = 0;
    }
    state.timerRunning = !state.timerRunning;
    if (state.timerRunning) state.focusMessage = '';
    render();
  });

  const sendTutorBtn = document.getElementById('sendTutor');
  if (sendTutorBtn) {
    sendTutorBtn.addEventListener('click', async () => {
      const query = document.getElementById('tutorInput')?.value?.trim();
      if (!query) return;
      state.coachMessages.push({ role: 'student', text: query });
      const answerIndex = state.coachMessages.length;
      state.coachMessages.push({ role: 'coach', text: w('loadingAI') });
      state.tutorInput = '';
      render();
      state.coachMessages[answerIndex] = { role: 'coach', text: await getTutorResponse(query) };
      persistAppState();
      render();
    });
  }

  const saveReflectionBtn = document.getElementById('saveReflection');
  if (saveReflectionBtn) {
    saveReflectionBtn.addEventListener('click', () => {
      const value = document.getElementById('reflectionInput')?.value?.trim();
      if (!value) return;
      state.reflection = value;
      addXp(10);
      persistAppState();
      render();
    });
  }

  const tutorInput = document.getElementById('tutorInput');
  if (tutorInput) {
    tutorInput.addEventListener('input', (event) => {
      state.tutorInput = event.target.value;
    });
  }

  document.getElementById('aiTopicId')?.addEventListener('change', (event) => { state.aiGenerator.topicId = event.target.value; });
  document.getElementById('aiDifficulty')?.addEventListener('change', (event) => { state.aiGenerator.difficulty = event.target.value; });
  document.getElementById('aiCount')?.addEventListener('input', (event) => { state.aiGenerator.count = Number.parseInt(event.target.value, 10) || 1; });
  document.getElementById('aiLanguage')?.addEventListener('input', (event) => { state.aiGenerator.language = event.target.value || 'kk'; });
  document.getElementById('generateAiTest')?.addEventListener('click', () => void generateAiDraft());
  document.getElementById('publishAiDraft')?.addEventListener('click', () => void publishAiDraft());
  document.querySelectorAll('[data-ai-type]').forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      state.aiGenerator.types = [...document.querySelectorAll('[data-ai-type]:checked')].map((item) => item.dataset.aiType);
      if (!state.aiGenerator.types.length) state.aiGenerator.types = ['single_choice'];
    });
  });
  document.querySelectorAll('[data-ai-edit]').forEach((button) => {
    button.addEventListener('click', () => void editAiQuestion(button.dataset.aiEdit));
  });
  document.querySelectorAll('[data-ai-delete]').forEach((button) => {
    button.addEventListener('click', () => void deleteAiQuestion(button.dataset.aiDelete));
  });
  document.querySelectorAll('[data-ai-regenerate]').forEach((button) => {
    button.addEventListener('click', () => void regenerateAiQuestion(button.dataset.aiRegenerate));
  });
  document.querySelectorAll('[data-open-ai-test]').forEach((button) => {
    button.addEventListener('click', () => void openAiTest(button.dataset.openAiTest));
  });
  document.querySelectorAll('[data-ai-answer]').forEach((input) => {
    input.addEventListener('input', () => { state.aiTestAnswers[input.dataset.aiAnswer] = input.value; });
  });
  document.querySelectorAll(`input[name^="ai-"]`).forEach((input) => {
    input.addEventListener('change', () => {
      const questionId = input.name.slice(3);
      state.aiTestAnswers[questionId] = Number(input.value);
    });
  });
  document.getElementById('submitAiTest')?.addEventListener('click', () => void submitAiTest());

  const reflectionInput = document.getElementById('reflectionInput');
  if (reflectionInput) {
    reflectionInput.addEventListener('input', (event) => {
      state.reflection = event.target.value;
      persistAppState();
    });
  }
}

function addXp(amount) {
  const previousLevel = PAGE_DATA.student.level;
  PAGE_DATA.student.xp += amount;
  while (PAGE_DATA.student.level < 10 && PAGE_DATA.student.xp >= PAGE_DATA.student.nextLevelXp) {
    PAGE_DATA.student.level += 1;
    PAGE_DATA.student.nextLevelXp = NEXT_LEVEL_THRESHOLDS[PAGE_DATA.student.level - 1];
  }
  state.levelUp = PAGE_DATA.student.level > previousLevel;
  state.xpHistory.push({ date: getLocalDateKey(), total: PAGE_DATA.student.xp });
  state.xpHistory = state.xpHistory.slice(-30);
  state.xpBurst = amount;
  refreshAchievements();
  persistAppState();
  render();
  setTimeout(() => {
    state.xpBurst = 0;
    state.levelUp = false;
    render();
  }, 900);
}

function startTimers() {
  setInterval(() => {
    if (!state.timerRunning) return;
    state.timerSecondsRemaining = Math.max(0, state.timerSecondsRemaining - 1);
    state.focusElapsedSeconds += 1;
    state.timerProgress = Math.min(((1500 - state.timerSecondsRemaining) / 1500) * 100, 100);
    if (state.timerSecondsRemaining === 0) {
      state.timerRunning = false;
      state.timerProgress = 100;
      state.focusSessions += 1;
      recordStudyActivity(25);
      state.focusMessage = w('focusDone');
      persistAppState();
      void awardFocusXp(25).then((awarded) => {
        addXp(awarded);
      });
    }
    if (state.activeTab === "Today's Quests") render();
  }, 1000);
}

migrateLegacyStorage();
restoreAppState();
document.body.classList.toggle('light', !state.darkMode);
render();
startTimers();
// Connect to the backend for roles/groups/auth; without a backend the app
// stays in the original local demo mode (no auth gate).
if (apiBaseUrl()) {
  void (async () => {
    await checkAuth();
    if (state.authUser) {
      void loadDocumentCourses();
      if (isTeacher()) void loadTeacherGroups();
    }
  })();
} else {
  void loadDocumentCourses();
}
