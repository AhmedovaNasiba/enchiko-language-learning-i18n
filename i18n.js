// i18n.js - Локализация приложения

const messages = {
    ru: {
        // Общие
        appName: 'EnChiKo',
        loading: 'Загрузка...',
        save: 'Сохранить',
        cancel: 'Отмена',
        back: 'Назад',
        next: 'Далее',
        finish: 'Завершить',
        search: 'Поиск',
        settings: 'Настройки',
        profile: 'Профиль',
        logout: 'Выйти',
        confirm: 'Подтвердить',
        
        // Навигация
        home: 'Главная',
        lessons: 'Уроки',
        dictionary: 'Словарь',
        exercises: 'Упражнения',
        progress: 'Прогресс',
        languages: 'Языки',
        
        // Страница главная
        welcome: 'Добро пожаловать в EnChiKo!',
        selectLanguage: 'Выберите язык для изучения',
        startLearning: 'Начать изучение',
        continueLearning: 'Продолжить изучение',
        yourStats: 'Ваша статистика',
        knowledgePoints: 'Очков знаний',
        completedLessons: 'Завершено уроков',
        learnedWords: 'Изучено слов',
        streakDays: 'Дней подряд',
        
        // Языки
        chinese: 'Китайский',
        english: 'Английский',
        korean: 'Корейский',
        languageDescription: {
            chinese: 'Изучайте иероглифы и тоны',
            english: 'Самый популярный язык в мире',
            korean: 'Хангыль и корейская культура'
        },
        difficulty: 'Сложность',
        beginner: 'Начинающий',
        intermediate: 'Средний',
        advanced: 'Продвинутый',
        expert: 'Эксперт',
        
        // Уроки
        lesson: 'Урок',
        lessons: 'уроки',
        lessonProgress: 'Прогресс урока',
        startLesson: 'Начать урок',
        restartLesson: 'Повторить урок',
        lessonCompleted: 'Урок завершен',
        introduction: 'Введение',
        rules: 'Правила',
        vocabulary: 'Словарь',
        practice: 'Практика',
        examples: 'Примеры',
        checkAnswer: 'Проверить ответ',
        correctAnswer: 'Правильный ответ',
        incorrectAnswer: 'Неправильный ответ',
        tryAgain: 'Попробуйте еще раз',
        excellentWork: 'Отличная работа!',
        
        // Словарь
        word: 'Слово',
        translation: 'Перевод',
        transcription: 'Транскрипция',
        category: 'Категория',
        learned: 'Изучено',
        learning: 'Изучается',
        partOfSpeech: 'Часть речи',
        markAsLearned: 'Отметить как изученное',
        
        // Упражнения
        selectExerciseType: 'Выберите тип упражнения',
        multipleChoice: 'Выбор ответа',
        translationExercise: 'Перевод',
        matching: 'Сопоставление',
        question: 'Вопрос',
        yourAnswer: 'Ваш ответ',
        hint: 'Подсказка',
        explanation: 'Объяснение',
        pointsEarned: 'Очков заработано',
        correctAnswers: 'Правильных ответов',
        accuracy: 'Точность',
        exerciseCompleted: 'Упражнение завершено!',
        restartExercise: 'Повторить упражнение',
        
        // Прогресс
        myProgress: 'Мой прогресс',
        trackProgress: 'Отслеживайте свои успехи',
        languageProgress: 'Прогресс по языкам',
        learningStatistics: 'Статистика обучения',
        achievements: 'Достижения',
        nextGoal: 'Следующая цель',
        overallProgress: 'Общий прогресс',
        studyTime: 'Время обучения',
        answerAccuracy: 'Точность ответов',
        skillGrowth: 'Рост навыков',
        unlocked: 'разблокировано',
        reward: 'Награда',
        points: 'очков',
        hours: 'часов',
        perMonth: 'за месяц',
        lessonsCompleted: 'уроков завершено',
        
        // Достижения для страницы прогресса
        achievementFirstStep: 'Первый шаг',
        achievementFirstStepDesc: 'Завершите ваш первый урок',
        achievementWeek: 'Неделя обучения',
        achievementWeekDesc: 'Занимайтесь 7 дней подряд',
        achievementVocabulary: 'Словарный запас',
        achievementVocabularyDesc: 'Выучите 50 слов',
        achievementPolyglot: 'Полиглот',
        achievementPolyglotDesc: 'Изучите основы всех языков',
        
        // Цели для страницы прогресса
        goalFirstLesson: 'Завершите первый урок',
        goalFirstLessonDesc: 'Сделайте первые шаги в изучении языков',
        goalFiveLessons: 'Завершите 5 уроков',
        goalFiveLessonsDesc: 'Постройте прочный фундамент знаний',
        goalFifteenLessons: 'Завершите 15 уроков',
        goalFifteenLessonsDesc: 'Станьте уверенным учеником',
        goalThirtyLessons: 'Завершите 30 уроков',
        goalThirtyLessonsDesc: 'Достигните продвинутого уровня',
        
        // Профиль
        editProfile: 'Редактировать профиль',
        userName: 'Имя пользователя',
        userEmail: 'Email',
        userBio: 'О себе',
        userLevel: 'Уровень',
        joinDate: 'Дата регистрации',
        joined: 'Присоединился',
        appSettings: 'Настройки приложения',
        notifications: 'Уведомления',
        darkMode: 'Темная тема',
        dailyReminder: 'Ежедневные напоминания',
        accountManagement: 'Управление аккаунтом',
        resetProgress: 'Сбросить прогресс',
        deleteAccount: 'Удалить аккаунт',
        changePhoto: 'Сменить фото',
        removePhoto: 'Удалить фото',
        statistics: 'Статистика',
        saveChanges: 'Сохранить изменения',
        
        // Описания для настроек профиля
        notificationsDesc: 'Получать уведомления о новых уроках',
        darkModeDesc: 'Использовать темную цветовую тему',
        dailyReminderDesc: 'Ежедневные напоминания об уроках',
        resetProgressDesc: 'Начните изучение заново',
        deleteAccountDesc: 'Удалить все данные аккаунта',
        manageAccountAndSettings: 'Управляйте своим аккаунтом и настройками',
        
        // Уведомления
        notification: {
            lessonCompleted: 'Урок завершен! +{points} очков',
            pointsEarned: '+{points} очков!',
            streakUpdated: 'Серия дней обучения: {days}',
            languageSelected: 'Язык выбран',
            loggedOut: 'Вы вышли из системы',
            profileUpdated: 'Профиль успешно обновлен',
            avatarUpdated: 'Фото профиля обновлено',
            avatarRemoved: 'Фото профиля удалено'
        },
        
        // Ошибки и сообщения
        error: {
            selectLanguage: 'Пожалуйста, выберите язык',
            selectExercise: 'Пожалуйста, выберите тип упражнения',
            completeSections: 'Завершите все разделы урока',
            fileTooLarge: 'Файл слишком большой. Максимальный размер: 5MB',
            invalidImage: 'Пожалуйста, выберите изображение',
            nameRequired: 'Имя обязательно',
            nameMinLength: 'Имя должно содержать минимум 2 символа',
            emailRequired: 'Email обязателен',
            emailValid: 'Email должен быть действительным'
        },
        
        // Подтверждения
        confirmLogout: 'Вы уверены, что хотите выйти?',
        confirmReset: 'Вы уверены, что хотите сбросить прогресс? Это действие нельзя отменить.',
        confirmDelete: 'Вы уверены, что хотите удалить аккаунт? Все данные будут удалены.',
        reset: 'Сбросить',
        delete: 'Удалить',
        
        // Сообщения для сброса прогресса
        resetItem1: 'Все завершенные уроки',
        resetItem2: 'Изученные слова',
        resetItem3: 'Заработанные очки',
        resetItem4: 'Текущий streak',
        
        // Сообщения после действий
        progressReset: 'Прогресс сброшен',
        accountDeleted: 'Аккаунт удален',
        
        // Для словаря
        dictionaryDescription: 'Изученные слова по всем языкам',
        searchWord: 'Поиск слова',
        example: 'Пример',
        noWordsFound: 'Слова не найдены. Попробуйте другой поисковый запрос.',
        wordStatusChanged: 'Слово "{word}" отмечено как {status}'
    },
    
    en: {
        // Common
        appName: 'EnChiKo',
        loading: 'Loading...',
        save: 'Save',
        cancel: 'Cancel',
        back: 'Back',
        next: 'Next',
        finish: 'Finish',
        search: 'Search',
        settings: 'Settings',
        profile: 'Profile',
        logout: 'Logout',
        confirm: 'Confirm',
        
        // Navigation
        home: 'Home',
        lessons: 'Lessons',
        dictionary: 'Dictionary',
        exercises: 'Exercises',
        progress: 'Progress',
        languages: 'Languages',
        
        // Home page
        welcome: 'Welcome to EnChiKo!',
        selectLanguage: 'Select a language to learn',
        startLearning: 'Start Learning',
        continueLearning: 'Continue Learning',
        yourStats: 'Your Statistics',
        knowledgePoints: 'Knowledge Points',
        completedLessons: 'Completed Lessons',
        learnedWords: 'Words Learned',
        streakDays: 'Day Streak',
        
        // Languages
        chinese: 'Chinese',
        english: 'English',
        korean: 'Korean',
        languageDescription: {
            chinese: 'Learn characters and tones',
            english: 'The most popular language in the world',
            korean: 'Hangul and Korean culture'
        },
        difficulty: 'Difficulty',
        beginner: 'Beginner',
        intermediate: 'Intermediate',
        advanced: 'Advanced',
        expert: 'Expert',
        
        // Lessons
        lesson: 'Lesson',
        lessons: 'lessons',
        lessonProgress: 'Lesson Progress',
        startLesson: 'Start Lesson',
        restartLesson: 'Restart Lesson',
        lessonCompleted: 'Lesson Completed',
        introduction: 'Introduction',
        rules: 'Rules',
        vocabulary: 'Vocabulary',
        practice: 'Practice',
        examples: 'Examples',
        checkAnswer: 'Check Answer',
        correctAnswer: 'Correct Answer',
        incorrectAnswer: 'Incorrect Answer',
        tryAgain: 'Try Again',
        excellentWork: 'Excellent Work!',
        
        // Dictionary
        word: 'Word',
        translation: 'Translation',
        transcription: 'Transcription',
        category: 'Category',
        learned: 'Learned',
        learning: 'Learning',
        partOfSpeech: 'Part of Speech',
        markAsLearned: 'Mark as Learned',
        
        // Exercises
        selectExerciseType: 'Select Exercise Type',
        multipleChoice: 'Multiple Choice',
        translationExercise: 'Translation',
        matching: 'Matching',
        question: 'Question',
        yourAnswer: 'Your Answer',
        hint: 'Hint',
        explanation: 'Explanation',
        pointsEarned: 'Points Earned',
        correctAnswers: 'Correct Answers',
        accuracy: 'Accuracy',
        exerciseCompleted: 'Exercise Completed!',
        restartExercise: 'Restart Exercise',
        
        // Progress
        myProgress: 'My Progress',
        trackProgress: 'Track your learning progress',
        languageProgress: 'Language Progress',
        learningStatistics: 'Learning Statistics',
        achievements: 'Achievements',
        nextGoal: 'Next Goal',
        overallProgress: 'Overall Progress',
        studyTime: 'Study Time',
        answerAccuracy: 'Answer Accuracy',
        skillGrowth: 'Skill Growth',
        unlocked: 'unlocked',
        reward: 'Reward',
        points: 'points',
        hours: 'hours',
        perMonth: 'per month',
        lessonsCompleted: 'lessons completed',
        
        // Achievements for progress page
        achievementFirstStep: 'First Step',
        achievementFirstStepDesc: 'Complete your first lesson',
        achievementWeek: 'Learning Week',
        achievementWeekDesc: 'Study for 7 days in a row',
        achievementVocabulary: 'Vocabulary',
        achievementVocabularyDesc: 'Learn 50 words',
        achievementPolyglot: 'Polyglot',
        achievementPolyglotDesc: 'Learn basics of all languages',
        
        // Goals for progress page
        goalFirstLesson: 'Complete first lesson',
        goalFirstLessonDesc: 'Take your first steps in language learning',
        goalFiveLessons: 'Complete 5 lessons',
        goalFiveLessonsDesc: 'Build a solid foundation of knowledge',
        goalFifteenLessons: 'Complete 15 lessons',
        goalFifteenLessonsDesc: 'Become a confident learner',
        goalThirtyLessons: 'Complete 30 lessons',
        goalThirtyLessonsDesc: 'Reach advanced level',
        
        // Profile
        editProfile: 'Edit Profile',
        userName: 'Username',
        userEmail: 'Email',
        userBio: 'About Me',
        userLevel: 'Level',
        joinDate: 'Join Date',
        joined: 'Joined',
        appSettings: 'App Settings',
        notifications: 'Notifications',
        darkMode: 'Dark Mode',
        dailyReminder: 'Daily Reminders',
        accountManagement: 'Account Management',
        resetProgress: 'Reset Progress',
        deleteAccount: 'Delete Account',
        changePhoto: 'Change Photo',
        removePhoto: 'Remove Photo',
        statistics: 'Statistics',
        saveChanges: 'Save Changes',
        
        // Descriptions for profile settings
        notificationsDesc: 'Receive notifications about new lessons',
        darkModeDesc: 'Use dark color theme',
        dailyReminderDesc: 'Daily lesson reminders',
        resetProgressDesc: 'Start learning from scratch',
        deleteAccountDesc: 'Delete all account data',
        manageAccountAndSettings: 'Manage your account and settings',
        
        // Notifications
        notification: {
            lessonCompleted: 'Lesson completed! +{points} points',
            pointsEarned: '+{points} points!',
            streakUpdated: 'Learning streak: {days} days',
            languageSelected: 'Language selected',
            loggedOut: 'You have logged out',
            profileUpdated: 'Profile updated successfully',
            avatarUpdated: 'Profile photo updated',
            avatarRemoved: 'Profile photo removed'
        },
        
        // Errors and messages
        error: {
            selectLanguage: 'Please select a language',
            selectExercise: 'Please select an exercise type',
            completeSections: 'Complete all lesson sections',
            fileTooLarge: 'File is too large. Maximum size: 5MB',
            invalidImage: 'Please select an image',
            nameRequired: 'Name is required',
            nameMinLength: 'Name must be at least 2 characters',
            emailRequired: 'Email is required',
            emailValid: 'Email must be valid'
        },
        
        // Confirmations
        confirmLogout: 'Are you sure you want to logout?',
        confirmReset: 'Are you sure you want to reset progress? This action cannot be undone.',
        confirmDelete: 'Are you sure you want to delete account? All data will be removed.',
        reset: 'Reset',
        delete: 'Delete',
        
        // Messages for reset progress
        resetItem1: 'All completed lessons',
        resetItem2: 'Learned words',
        resetItem3: 'Earned points',
        resetItem4: 'Current streak',
        
        // Messages after actions
        progressReset: 'Progress reset',
        accountDeleted: 'Account deleted',
        
        // For dictionary
        dictionaryDescription: 'Learned words in all languages',
        searchWord: 'Search word',
        example: 'Example',
        noWordsFound: 'Words not found. Try another search query.',
        wordStatusChanged: 'Word "{word}" marked as {status}'
    }
};

// Создаем экземпляр VueI18n
const i18n = new VueI18n({
    locale: 'ru', // язык по умолчанию
    fallbackLocale: 'en', // резервный язык
    messages: messages
});

// Функция для переключения языка
function setLocale(lang) {
    i18n.locale = lang;
    localStorage.setItem('enChiKo_locale', lang);
    return lang;
}

// Загружаем сохраненный язык
const savedLocale = localStorage.getItem('enChiKo_locale');
if (savedLocale && messages[savedLocale]) {
    i18n.locale = savedLocale;
}

// Экспортируем для использования
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { i18n, setLocale };
}