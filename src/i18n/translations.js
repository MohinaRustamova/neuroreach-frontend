// Each key holds { en, uz, ru }. Mohina: this is the file to review for Uzbek accuracy.
// Structure: translations.<key>.<lang>

export const translations = {
  // ---- Nav / global ----
  navHome: { en: 'Home', uz: 'Bosh sahifa', ru: 'Главная' },
  navAlzheimer: { en: "Alzheimer's", uz: 'Altsgeymer', ru: 'Альцгеймер' },
  navASD: { en: 'ASD Screening', uz: 'ASD skrining', ru: 'Скрининг РАС' },
  navAssistive: { en: 'Assistive Tool', uz: 'Yordamchi vosita', ru: 'Ассистивный инструмент' },
  siteName: { en: 'NeuroReach', uz: 'NeuroReach', ru: 'NeuroReach' },

  // ---- Home page ----
  heroTitle: {
    en: 'Early screening, close to home.',
    uz: "Erta tashxis, uyingizga yaqin.",
    ru: 'Раннее выявление, рядом с домом.'
  },
  heroSubtitle: {
    en: 'AI-powered tools for Alzheimer\'s detection, autism screening, and assistive communication — built for Central Asia.',
    uz: "Altsgeymer aniqlash, autizm skrining va yordamchi muloqot uchun AI vositalari — Markaziy Osiyo uchun yaratilgan.",
    ru: 'ИИ-инструменты для выявления болезни Альцгеймера, скрининга аутизма и ассистивного общения — созданы для Центральной Азии.'
  },
  moduleAlzheimerDesc: {
    en: 'Upload an MRI scan for an early cognitive risk assessment.',
    uz: 'Erta kognitiv xavfni baholash uchun MRI skanerini yuklang.',
    ru: 'Загрузите МРТ для ранней оценки когнитивного риска.'
  },
  moduleASDDesc: {
    en: 'A short behavioral questionnaire for early autism screening.',
    uz: "Erta autizm skrining uchun qisqa xulq-atvor so'rovnomasi.",
    ru: 'Короткий поведенческий опросник для раннего скрининга аутизма.'
  },
  moduleAssistiveDesc: {
    en: 'Turn simple words into full sentences for easier communication.',
    uz: "Oddiy so'zlarni to'liq gaplarga aylantirib, muloqotni osonlashtiring.",
    ru: 'Превращайте простые слова в полные фразы для облегчения общения.'
  },
  startButton: { en: 'Start', uz: 'Boshlash', ru: 'Начать' },

  // ---- Shared ----
  loading: { en: 'Analyzing...', uz: 'Tahlil qilinmoqda...', ru: 'Анализ...' },
  submitButton: { en: 'Submit', uz: 'Yuborish', ru: 'Отправить' },
  tryAgain: { en: 'Try again', uz: "Qayta urinish", ru: 'Попробовать снова' },
  errorGeneric: {
    en: 'Something went wrong. Please try again.',
    uz: "Xatolik yuz berdi. Qayta urinib ko'ring.",
    ru: 'Что-то пошло не так. Попробуйте снова.'
  },
  disclaimer: {
    en: 'This tool supports early screening and does not replace a professional diagnosis.',
    uz: "Bu vosita erta skrining uchun yordam beradi va professional tashxisni almashtirmaydi.",
    ru: 'Этот инструмент помогает с ранним скринингом и не заменяет профессиональный диагноз.'
  },

  // ---- Alzheimer's page ----
  alzTitle: { en: "Alzheimer's Early Detection", uz: 'Altsgeymerni erta aniqlash', ru: 'Раннее выявление Альцгеймера' },
  alzUploadLabel: { en: 'Upload an MRI scan (JPG or PNG)', uz: 'MRI skanerini yuklang (JPG yoki PNG)', ru: 'Загрузите МРТ (JPG или PNG)' },
  alzChooseFile: { en: 'Choose file', uz: 'Faylni tanlang', ru: 'Выбрать файл' },
  alzNoFile: { en: 'No file selected', uz: 'Fayl tanlanmagan', ru: 'Файл не выбран' },
  alzResultTitle: { en: 'Result', uz: 'Natija', ru: 'Результат' },
  alzRecommendation: { en: 'Recommendation', uz: 'Tavsiya', ru: 'Рекомендация' },
  alzConfidence: { en: 'Confidence', uz: 'Ishonch darajasi', ru: 'Уверенность' },

  // Prediction label per class (backend returns raw clinical strings - we translate for display)
  alzLabel_CN: { en: 'Normal (No decline)', uz: "Normal (pasayish yo'q)", ru: 'Норма (без снижения)' },
  alzLabel_MCI: { en: 'MCI (Mild Cognitive Impairment)', uz: 'YKB (Yengil kognitiv buzilish)', ru: 'УКН (Умеренное когнитивное нарушение)' },
  alzLabel_AD: { en: "Alzheimer's Disease", uz: 'Altsgeymer kasalligi', ru: 'Болезнь Альцгеймера' },

  // Summary text per class
  alzSummary_CN: {
    en: 'The scan shows no signs of cognitive decline.',
    uz: 'Skanerlash natijalarida kognitiv pasayish belgilari aniqlanmadi.',
    ru: 'Результаты сканирования не показывают признаков когнитивного снижения.'
  },
  alzSummary_MCI: {
    en: 'The scan shows patterns consistent with mild cognitive impairment.',
    uz: "Skanerlash natijalari yengil kognitiv buzilishga xos o'zgarishlarni ko'rsatmoqda.",
    ru: 'Результаты сканирования показывают изменения, характерные для лёгкого когнитивного нарушения.'
  },
  alzSummary_AD: {
    en: "The scan shows patterns consistent with Alzheimer's disease.",
    uz: "Skanerlash natijalari Altsgeymer kasalligiga xos o'zgarishlarni ko'rsatmoqda.",
    ru: 'Результаты сканирования показывают изменения, характерные для болезни Альцгеймера.'
  },

  // Recommendation text (same regardless of class, matching backend logic)
  alzRecommendationText: {
    en: 'Please consult a neurologist for a full clinical evaluation.',
    uz: "To'liq klinik baholash uchun nevrologga murojaat qiling.",
    ru: 'Пожалуйста, обратитесь к неврологу для полного клинического обследования.'
  },

  // ---- ASD page ----
  asdTitle: { en: 'ASD Behavioral Screening', uz: 'ASD xulq-atvor skrining', ru: 'Поведенческий скрининг РАС' },
  asdAgeLabel: { en: "Child's age (months)", uz: 'Bolaning yoshi (oy)', ru: 'Возраст ребёнка (месяцы)' },
  asdSexLabel: { en: 'Sex', uz: 'Jinsi', ru: 'Пол' },
  asdSexMale: { en: 'Male', uz: 'Erkak', ru: 'Мужской' },
  asdSexFemale: { en: 'Female', uz: 'Ayol', ru: 'Женский' },
  asdEthnicityLabel: { en: 'Ethnicity', uz: 'Etnik kelib chiqishi', ru: 'Этническая принадлежность' },
  asdJaundiceLabel: { en: 'Born with jaundice?', uz: "Sariqlik bilan tug'ilganmi?", ru: 'Родился с желтухой?' },
  asdFamilyLabel: { en: 'Family history of ASD?', uz: 'Oilada ASD tarixi bormi?', ru: 'Есть ли РАС в семье?' },
  asdYes: { en: 'Yes', uz: 'Ha', ru: 'Да' },
  asdNo: { en: 'No', uz: "Yo'q", ru: 'Нет' },
  asdQuestionsTitle: { en: 'Behavioral questions', uz: "Xulq-atvor savollari", ru: 'Поведенческие вопросы' },
  asdResultLikely: { en: 'Likely ASD traits detected', uz: 'ASD alomatlari aniqlandi', ru: 'Обнаружены признаки РАС' },
  asdResultUnlikely: { en: 'No significant ASD traits detected', uz: "Sezilarli ASD alomatlari aniqlanmadi", ru: 'Значимых признаков РАС не обнаружено' },
  asdTopFeatures: { en: 'Most influential answers', uz: "Eng ta'sirli javoblar", ru: 'Наиболее значимые ответы' },

  // A1–A10 question text (Q-CHAT-10 style, plain language for parents)
  asdQ1: { en: 'Does your child look at you when you call their name?', uz: "Farzandingiz ismini aytganingizda sizga qaraydimi?", ru: 'Смотрит ли ваш ребёнок на вас, когда вы зовёте его по имени?' },
  asdQ2: { en: 'How easy is it for you to get eye contact with your child?', uz: "Farzandingiz bilan ko'z aloqasini o'rnatish qanchalik oson?", ru: 'Насколько легко вам установить зрительный контакт с ребёнком?' },
  asdQ3: { en: 'Does your child point to indicate that they want something?', uz: "Farzandingiz biror narsani xohlaganda unga ishora qiladimi?", ru: 'Указывает ли ваш ребёнок на то, что хочет?' },
  asdQ4: { en: 'Does your child point to share interest with you?', uz: "Farzandingiz qiziqishni siz bilan bo'lishish uchun ishora qiladimi?", ru: 'Указывает ли ребёнок, чтобы поделиться интересом с вами?' },
  asdQ5: { en: 'Does your child pretend play (e.g. care for dolls)?', uz: "Bola o'yin davomida biror rolni ijro etadimi (masalan, qo'g'irchoqqa \"g'amxo'rlik\" qiladimi)?", ru: 'Играет ли ребёнок в сюжетно-ролевые игры (например, "заботится" о кукле)?' },
  asdQ6: { en: 'Does your child follow where you are looking?', uz: "Farzandingiz siz qarayotgan tomonga qaraydimi?", ru: 'Следит ли ребёнок за вашим взглядом?' },
  asdQ7: { en: "If someone is upset, does your child try to comfort them?", uz: "Agar kimdir xafa bo'lsa, farzandingiz uni tinchlantirishga harakat qiladimi?", ru: 'Если кто-то расстроен, пытается ли ребёнок его успокоить?' },
  asdQ8: { en: "Would you describe your child's first words as typical?", uz: "Farzandingizning birinchi so'zlarini odatiy deb ta'riflaysizmi?", ru: 'Были ли первые слова ребёнка типичными для его возраста?' },
  asdQ9: { en: 'Does your child use simple gestures (e.g. wave goodbye)?', uz: "Farzandingiz oddiy ishoralardan foydalanadimi (masalan, xayrlashish uchun qo'l silkitish)?", ru: 'Использует ли ребёнок простые жесты (например, машет на прощание)?' },
  asdQ10: { en: 'Does your child stare at nothing with no apparent purpose?', uz: "Farzandingiz sababsiz bir joyga tikilib turadimi?", ru: 'Смотрит ли ребёнок в пустоту без видимой причины?' },

  // ---- Assistive Communication page ----
  assistiveTitle: { en: 'Assistive Communication', uz: 'Yordamchi muloqot', ru: 'Ассистивное общение' },
  assistiveInputLabel: { en: 'Type a word or short phrase', uz: "So'z yoki qisqa iborani kiriting", ru: 'Введите слово или короткую фразу' },
  assistivePlaceholder: { en: 'e.g. water, help, tired...', uz: "masalan: suv, yordam, charchadim...", ru: 'например: вода, помощь, устал...' },
  assistiveIntentLabel: { en: 'Detected intent', uz: 'Aniqlangan maqsad', ru: 'Определённое намерение' },
  assistiveResponseLabel: { en: 'Suggested sentence', uz: "Taklif qilingan gap", ru: 'Предложенная фраза' },
  // The intent model was only trained on English and Uzbek phrases - Russian input
  // isn't supported yet, so we tell the person plainly regardless of UI language.
  assistiveLanguageNote: {
    en: 'This tool currently understands English and Uzbek phrases only.',
    uz: "Ushbu vosita hozircha faqat ingliz va o'zbek tilidagi iboralarni tushunadi.",
    ru: 'Этот инструмент пока понимает только фразы на английском и узбекском языках.'
  },

  // ---- Ethnicity options (ASD form) ----
  ethnicity_hispanic: { en: 'Hispanic', uz: 'Ispan', ru: 'Испаноязычный' },
  ethnicity_latino: { en: 'Latino', uz: 'Lotin amerikalik', ru: 'Латиноамериканец' },
  'ethnicity_native indian': { en: 'Native Indian', uz: 'Amerika tubjoy xalqi', ru: 'Коренной американец' },
  ethnicity_others: { en: 'Others', uz: 'Boshqa', ru: 'Другое' },
  ethnicity_pacifica: { en: 'Pacific Islander', uz: 'Tinch okeani orollari aholisi', ru: 'Житель тихоокеанских островов' },
  'ethnicity_white european': { en: 'White European', uz: 'Yevropalik', ru: 'Европеец' },
  ethnicity_asian: { en: 'Asian', uz: 'Osiyolik', ru: 'Азиат' },
  ethnicity_black: { en: 'Black', uz: 'Afrikalik', ru: 'Афроамериканец' },
  'ethnicity_middle eastern': { en: 'Middle Eastern', uz: "Yaqin Sharqlik", ru: 'Житель Ближнего Востока' },
  ethnicity_mixed: { en: 'Mixed', uz: 'Aralash', ru: 'Смешанный' },
  'ethnicity_south asian': { en: 'South Asian', uz: 'Janubiy Osiyolik', ru: 'Южноазиат' },

  // ---- Intent labels (Assistive page "Detected intent" field) ----
  intent_ask_question: { en: 'Ask question', uz: 'Savol berish', ru: 'Задать вопрос' },
  intent_confirm_deny: { en: 'Confirm / deny', uz: 'Tasdiqlash / rad etish', ru: 'Подтверждение / отрицание' },
  intent_express_emotion: { en: 'Express emotion', uz: 'His-tuyg\'uni bildirish', ru: 'Выразить эмоцию' },
  intent_express_pain: { en: 'Express pain', uz: 'Og\'riqni bildirish', ru: 'Выразить боль' },
  intent_greet_farewell: { en: 'Greeting / farewell', uz: 'Salomlashish / xayrlashish', ru: 'Приветствие / прощание' },
  intent_request_action: { en: 'Request action', uz: 'Harakat so\'rash', ru: 'Запрос действия' },
  intent_request_food: { en: 'Request food or drink', uz: 'Ovqat yoki suv so\'rash', ru: 'Запрос еды или питья' },
  intent_request_help: { en: 'Request help', uz: 'Yordam so\'rash', ru: 'Запрос помощи' },
}

export const supportedLanguages = [
  { code: 'en', label: 'English' },
  { code: 'uz', label: "O'zbekcha" },
  { code: 'ru', label: 'Русский' }
]
