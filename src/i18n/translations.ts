// Multi-language translations for Scout Profile
export type Language = 'pt' | 'es' | 'en' | 'ar' | 'fr' | 'de';

export interface Translations {
  // Auth & Login
  login: string;
  createAccount: string;
  email: string;
  password: string;
  name: string;
  yourName: string;
  enterButton: string;
  alreadyHaveAccount: string;
  dontHaveAccount: string;
  loginPrompt: string;
  signupPrompt: string;
  close: string;
  demoMode: string;
  checkEmailConfirm: string;

  // Landing Page
  taglineYouth: string;
  taglineAdult: string;
  descriptionFootball: string;
  descriptionWeb3: string;
  loginToStart: string;

  // Role Selection
  selectCategory: string;
  categoryPrompt: string;
  player: string;
  technicalStaff: string;
  onFieldPositions: string;
  coachingRoles: string;
  selectPosition: string;
  selectRole: string;
  choosePlayingPosition: string;
  chooseTechnicalRole: string;
  back: string;

  // Age Selection
  whatsYourAge: string;
  ageHelpText: string;
  youthCategory: string;
  youthDescription: string;
  seniorCategory: string;
  seniorDescription: string;

  // Assessment
  question: string;
  of: string;

  // Results
  synthesizing: string;
  processingVectors: string;
  downloadCard: string;
  downloadPDF: string;
  shareToX: string;
  backToTerminal: string;
  profileValidated: string;
  egoIndexVerified: string;

  // Report Sections
  strategicReport: string;
  coreStrengths: string;
  potentialRisks: string;
  developmentAreas: string;

  // PDF Email Capture
  downloadPDFTitle: string;
  enterEmailForReport: string;
  emailAddress: string;
  yourEmail: string;
  downloadPDFButton: string;
  cancel: string;

  // Status & System
  aiStatus: string;
  dbStatus: string;
  demoModeLabel: string;
  online: string;
  offline: string;
  connected: string;
  checking: string;
  error: string;

  // Action Buttons
  downloadPDFReport: string;
  blastToX: string;
  backToHome: string;

  // Position Descriptions
  positions: {
    goalkeeper: string;
    centreBack: string;
    fullBack: string;
    defensiveMidfielder: string;
    centralMidfielder: string;
    attackingMidfielder: string;
    winger: string;
    striker: string;
  };

  // Staff Descriptions
  staff: {
    headCoach: string;
    scout: string;
    analyst: string;
    sportingDirector: string;
    goalkeeperCoach: string;
    physiotherapist: string;
    physiologist: string;
  };

  // Steps
  step: string;
  stepOf: string;

  // Assessment options (Likert scale)
  veryInaccurate: string;
  moderatelyInaccurate: string;
  neutral: string;
  moderatelyAccurate: string;
  veryAccurate: string;
}

export const translations: Record<Language, Translations> = {
  pt: {
    // Auth & Login
    login: 'Login',
    createAccount: 'Criar Conta',
    email: 'Email',
    password: 'Password',
    name: 'Nome',
    yourName: 'O teu nome',
    enterButton: 'Entrar',
    alreadyHaveAccount: 'Já tens conta? Login',
    dontHaveAccount: 'Não tens conta? Criar Conta',
    loginPrompt: 'Acede à tua conta',
    signupPrompt: 'Cria uma nova conta',
    close: 'Fechar',
    demoMode: 'Demo Mode',
    checkEmailConfirm: 'Verifica o teu email para confirmar a conta!',

    // Landing Page
    taglineYouth: 'CONHECE O JOGADOR',
    taglineAdult: 'PARA ALÉM DAS ESTATÍSTICAS',
    descriptionFootball: 'Avaliação científica de personalidade para profissionais de futebol. Descobre as tuas forças cognitivas, estilo de jogo e áreas de desenvolvimento usando IA.',
    descriptionWeb3: 'Estratégia cognitiva com respaldo científico para a era descentralizada. Calcula o teu perfil de risco e arquétipo estratégico usando IA.',
    loginToStart: 'Faz login ou cria uma conta para começar',

    // Role Selection
    selectCategory: 'SELECIONA A TUA CATEGORIA',
    categoryPrompt: 'És jogador ou fazes parte do staff técnico?',
    player: 'Jogador',
    technicalStaff: 'Staff Técnico',
    onFieldPositions: 'Posições em campo',
    coachingRoles: 'Funções de treino e análise',
    selectPosition: 'SELECIONA A TUA POSIÇÃO',
    selectRole: 'SELECIONA A TUA FUNÇÃO',
    choosePlayingPosition: 'Escolhe a tua posição em campo',
    chooseTechnicalRole: 'Escolhe a tua função no staff técnico',
    back: '← Voltar',

    // Age Selection
    whatsYourAge: 'QUAL É A TUA IDADE?',
    ageHelpText: 'Isto ajuda-nos a personalizar as questões para o teu nível de desenvolvimento',
    youthCategory: 'Formação (13-18 anos)',
    youthDescription: 'Jogadores em desenvolvimento e categorias jovens',
    seniorCategory: 'Sénior (19+ anos)',
    seniorDescription: 'Jogadores profissionais e futebol sénior',

    // Assessment
    question: 'Questão',
    of: 'de',

    // Results
    synthesizing: 'A Sintetizar Arquétipo...',
    processingVectors: 'A processar vetores cognitivos com Claude Haiku 3.5',
    downloadCard: 'Download Card',
    downloadPDF: 'Download Relatório PDF',
    shareToX: 'Partilhar no X',
    backToTerminal: 'Voltar ao Início',
    profileValidated: 'Perfil Validado',
    egoIndexVerified: 'Ego Index Verificado',

    // Report Sections
    strategicReport: 'Relatório Estratégico',
    coreStrengths: 'Pontos Fortes',
    potentialRisks: 'Riscos Potenciais',
    developmentAreas: 'Áreas de Desenvolvimento',

    // PDF Email Capture
    downloadPDFTitle: 'Download PDF',
    enterEmailForReport: 'Insere o teu email para receber o relatório',
    emailAddress: 'Endereço de Email',
    yourEmail: 'o.teu@email.com',
    downloadPDFButton: 'Download PDF',
    cancel: 'Cancelar',

    // Status & System
    aiStatus: 'IA',
    dbStatus: 'BD',
    demoModeLabel: 'MODO DEMO',
    online: 'online',
    offline: 'offline',
    connected: 'ligada',
    checking: 'a verificar',
    error: 'erro',

    // Action Buttons
    downloadPDFReport: 'Download Relatório PDF',
    blastToX: 'Partilhar no X',
    backToHome: 'Voltar ao Início',

    // Position Descriptions
    positions: {
      goalkeeper: 'Defesas & comando',
      centreBack: 'Defesa & organização',
      fullBack: 'Ataque & defesa',
      defensiveMidfielder: 'Corte de jogo',
      centralMidfielder: 'Jogo box-to-box',
      attackingMidfielder: 'Criatividade & visão',
      winger: 'Velocidade & drible',
      striker: 'Finalização',
    },

    // Staff Descriptions
    staff: {
      headCoach: 'Gestão de equipa',
      scout: 'Recrutamento de jogadores',
      analyst: 'Dados & análise',
      sportingDirector: 'Planeamento estratégico',
      goalkeeperCoach: 'Desenvolvimento GR',
      physiotherapist: 'Reabilitação de lesões',
      physiologist: 'Condicionamento físico',
    },

    // Steps
    step: 'Passo',
    stepOf: 'de',

    // Assessment options (Likert scale)
    veryInaccurate: 'Muito Impreciso',
    moderatelyInaccurate: 'Moderadamente Impreciso',
    neutral: 'Neutro',
    moderatelyAccurate: 'Moderadamente Preciso',
    veryAccurate: 'Muito Preciso',
  },

  es: {
    // Auth & Login
    login: 'Iniciar Sesión',
    createAccount: 'Crear Cuenta',
    email: 'Email',
    password: 'Contraseña',
    name: 'Nombre',
    yourName: 'Tu nombre',
    enterButton: 'Entrar',
    alreadyHaveAccount: '¿Ya tienes cuenta? Iniciar sesión',
    dontHaveAccount: '¿No tienes cuenta? Crear cuenta',
    loginPrompt: 'Accede a tu cuenta',
    signupPrompt: 'Crea una nueva cuenta',
    close: 'Cerrar',
    demoMode: 'Modo Demo',
    checkEmailConfirm: '¡Verifica tu email para confirmar la cuenta!',

    // Landing Page
    taglineYouth: 'CONOCE AL JUGADOR',
    taglineAdult: 'MÁS ALLÁ DE LAS ESTADÍSTICAS',
    descriptionFootball: 'Evaluación científica de personalidad para profesionales del fútbol. Descubre tus fortalezas cognitivas, estilo de juego y áreas de desarrollo usando IA.',
    descriptionWeb3: 'Estrategia cognitiva con respaldo científico para la era descentralizada. Calcula tu perfil de riesgo y arquetipo estratégico usando IA.',
    loginToStart: 'Inicia sesión o crea una cuenta para comenzar',

    // Role Selection
    selectCategory: 'SELECCIONA TU CATEGORÍA',
    categoryPrompt: '¿Eres jugador o formas parte del cuerpo técnico?',
    player: 'Jugador',
    technicalStaff: 'Cuerpo Técnico',
    onFieldPositions: 'Posiciones en campo',
    coachingRoles: 'Funciones técnicas y análisis',
    selectPosition: 'SELECCIONA TU POSICIÓN',
    selectRole: 'SELECCIONA TU FUNCIÓN',
    choosePlayingPosition: 'Elige tu posición en campo',
    chooseTechnicalRole: 'Elige tu función en el cuerpo técnico',
    back: '← Volver',

    // Age Selection
    whatsYourAge: '¿CUÁL ES TU EDAD?',
    ageHelpText: 'Esto nos ayuda a personalizar las preguntas según tu nivel de desarrollo',
    youthCategory: 'Formación (13-18 años)',
    youthDescription: 'Jugadores en desarrollo y categorías juveniles',
    seniorCategory: 'Sénior (19+ años)',
    seniorDescription: 'Jugadores profesionales y fútbol sénior',

    // Assessment
    question: 'Pregunta',
    of: 'de',

    // Results
    synthesizing: 'Sintetizando Arquetipo...',
    processingVectors: 'Procesando vectores cognitivos con Claude Haiku 3.5',
    downloadCard: 'Descargar Tarjeta',
    downloadPDF: 'Descargar Informe PDF',
    shareToX: 'Compartir en X',
    backToTerminal: 'Volver al Inicio',
    profileValidated: 'Perfil Validado',
    egoIndexVerified: 'Índice Ego Verificado',

    // Report Sections
    strategicReport: 'Informe Estratégico',
    coreStrengths: 'Fortalezas Principales',
    potentialRisks: 'Riesgos Potenciales',
    developmentAreas: 'Áreas de Desarrollo',

    // PDF Email Capture
    downloadPDFTitle: 'Descargar PDF',
    enterEmailForReport: 'Ingresa tu email para recibir el informe',
    emailAddress: 'Dirección de Email',
    yourEmail: 'tu@email.com',
    downloadPDFButton: 'Descargar PDF',
    cancel: 'Cancelar',

    // Status & System
    aiStatus: 'IA',
    dbStatus: 'BD',
    demoModeLabel: 'MODO DEMO',
    online: 'en línea',
    offline: 'fuera de línea',
    connected: 'conectada',
    checking: 'verificando',
    error: 'error',

    // Action Buttons
    downloadPDFReport: 'Descargar Informe PDF',
    blastToX: 'Compartir en X',
    backToHome: 'Volver al Inicio',

    // Position Descriptions
    positions: {
      goalkeeper: 'Paradas & mando',
      centreBack: 'Defensa & organización',
      fullBack: 'Ataque & defensa',
      defensiveMidfielder: 'Corte de juego',
      centralMidfielder: 'Juego box-to-box',
      attackingMidfielder: 'Creatividad & visión',
      winger: 'Velocidad & regate',
      striker: 'Finalización',
    },

    // Staff Descriptions
    staff: {
      headCoach: 'Gestión de equipo',
      scout: 'Reclutamiento',
      analyst: 'Datos & análisis',
      sportingDirector: 'Planificación estratégica',
      goalkeeperCoach: 'Desarrollo porteros',
      physiotherapist: 'Rehabilitación',
      physiologist: 'Condicionamiento físico',
    },

    // Steps
    step: 'Paso',
    stepOf: 'de',

    // Assessment options (Likert scale)
    veryInaccurate: 'Muy Impreciso',
    moderatelyInaccurate: 'Moderadamente Impreciso',
    neutral: 'Neutro',
    moderatelyAccurate: 'Moderadamente Preciso',
    veryAccurate: 'Muy Preciso',
  },

  en: {
    // Auth & Login
    login: 'Login',
    createAccount: 'Create Account',
    email: 'Email',
    password: 'Password',
    name: 'Name',
    yourName: 'Your name',
    enterButton: 'Enter',
    alreadyHaveAccount: 'Already have an account? Login',
    dontHaveAccount: "Don't have an account? Sign up",
    loginPrompt: 'Access your account',
    signupPrompt: 'Create a new account',
    close: 'Close',
    demoMode: 'Demo Mode',
    checkEmailConfirm: 'Check your email to confirm your account!',

    // Landing Page
    taglineYouth: 'KNOW THE PLAYER',
    taglineAdult: 'BEYOND THE STATS',
    descriptionFootball: 'Scientific personality assessment for football professionals. Discover your cognitive strengths, playing style, and development areas using AI.',
    descriptionWeb3: 'Cognitive strategy with scientific backing for the decentralized era. Calculate your risk profile and strategic archetype using AI.',
    loginToStart: 'Login or create an account to begin',

    // Role Selection
    selectCategory: 'SELECT YOUR CATEGORY',
    categoryPrompt: 'Are you a player or part of the technical staff?',
    player: 'Player',
    technicalStaff: 'Technical Staff',
    onFieldPositions: 'On-field positions',
    coachingRoles: 'Coaching & analysis roles',
    selectPosition: 'SELECT YOUR POSITION',
    selectRole: 'SELECT YOUR ROLE',
    choosePlayingPosition: 'Choose your playing position',
    chooseTechnicalRole: 'Choose your technical staff role',
    back: '← Back',

    // Age Selection
    whatsYourAge: "WHAT'S YOUR AGE?",
    ageHelpText: 'This helps us personalize questions for your development level',
    youthCategory: 'Youth (13-18 years)',
    youthDescription: 'Developing players and academy level',
    seniorCategory: 'Senior (19+ years)',
    seniorDescription: 'Professional players and senior football',

    // Assessment
    question: 'Question',
    of: 'of',

    // Results
    synthesizing: 'Synthesizing Archetype...',
    processingVectors: 'Processing cognitive vectors with Claude Haiku 3.5',
    downloadCard: 'Download Card',
    downloadPDF: 'Download PDF Report',
    shareToX: 'Share to X',
    backToTerminal: 'Back to Home',
    profileValidated: 'Profile Validated',
    egoIndexVerified: 'Ego Index Verified',

    // Report Sections
    strategicReport: 'Strategic Report',
    coreStrengths: 'Core Strengths',
    potentialRisks: 'Potential Risks',
    developmentAreas: 'Development Areas',

    // PDF Email Capture
    downloadPDFTitle: 'Download PDF',
    enterEmailForReport: 'Enter your email to receive your report',
    emailAddress: 'Email Address',
    yourEmail: 'your@email.com',
    downloadPDFButton: 'Download PDF',
    cancel: 'Cancel',

    // Status & System
    aiStatus: 'AI',
    dbStatus: 'DB',
    demoModeLabel: 'DEMO MODE',
    online: 'online',
    offline: 'offline',
    connected: 'connected',
    checking: 'checking',
    error: 'error',

    // Action Buttons
    downloadPDFReport: 'Download PDF Report',
    blastToX: 'Blast to X',
    backToHome: 'Back to Home',

    // Position Descriptions
    positions: {
      goalkeeper: 'Shot-stopping & command',
      centreBack: 'Defense & organization',
      fullBack: 'Attack & defense',
      defensiveMidfielder: 'Breaking up play',
      centralMidfielder: 'Box-to-box play',
      attackingMidfielder: 'Creativity & vision',
      winger: 'Pace & dribbling',
      striker: 'Goal-scoring',
    },

    // Staff Descriptions
    staff: {
      headCoach: 'Team management',
      scout: 'Player recruitment',
      analyst: 'Data & analytics',
      sportingDirector: 'Strategic planning',
      goalkeeperCoach: 'GK development',
      physiotherapist: 'Injury rehabilitation',
      physiologist: 'Physical conditioning',
    },

    // Steps
    step: 'Step',
    stepOf: 'of',

    // Assessment options (Likert scale)
    veryInaccurate: 'Very Inaccurate',
    moderatelyInaccurate: 'Moderately Inaccurate',
    neutral: 'Neutral',
    moderatelyAccurate: 'Moderately Accurate',
    veryAccurate: 'Very Accurate',
  },

  ar: {
    // Auth & Login
    login: 'تسجيل الدخول',
    createAccount: 'إنشاء حساب',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    name: 'الاسم',
    yourName: 'اسمك',
    enterButton: 'دخول',
    alreadyHaveAccount: 'لديك حساب بالفعل؟ تسجيل الدخول',
    dontHaveAccount: 'ليس لديك حساب؟ إنشاء حساب',
    loginPrompt: 'الوصول إلى حسابك',
    signupPrompt: 'إنشاء حساب جديد',
    close: 'إغلاق',
    demoMode: 'الوضع التجريبي',
    checkEmailConfirm: 'تحقق من بريدك الإلكتروني لتأكيد حسابك!',

    // Landing Page
    taglineYouth: 'اعرف اللاعب',
    taglineAdult: 'أبعد من الإحصائيات',
    descriptionFootball: 'تقييم علمي للشخصية لمحترفي كرة القدم. اكتشف نقاط قوتك المعرفية وأسلوب لعبك ومجالات التطوير باستخدام الذكاء الاصطناعي.',
    descriptionWeb3: 'استراتيجية معرفية مدعومة علمياً للعصر اللامركزي. احسب ملف المخاطر والنموذج الاستراتيجي باستخدام الذكاء الاصطناعي.',
    loginToStart: 'سجل الدخول أو أنشئ حساباً للبدء',

    // Role Selection
    selectCategory: 'اختر فئتك',
    categoryPrompt: 'هل أنت لاعب أم جزء من الطاقم الفني؟',
    player: 'لاعب',
    technicalStaff: 'الطاقم الفني',
    onFieldPositions: 'مراكز الملعب',
    coachingRoles: 'أدوار التدريب والتحليل',
    selectPosition: 'اختر مركزك',
    selectRole: 'اختر دورك',
    choosePlayingPosition: 'اختر مركز لعبك',
    chooseTechnicalRole: 'اختر دورك في الطاقم الفني',
    back: '→ رجوع',

    // Age Selection
    whatsYourAge: 'ما هو عمرك؟',
    ageHelpText: 'يساعدنا هذا في تخصيص الأسئلة لمستوى تطورك',
    youthCategory: 'الناشئون (13-18 سنة)',
    youthDescription: 'لاعبون في التطوير ومستوى الأكاديمية',
    seniorCategory: 'الكبار (19+ سنة)',
    seniorDescription: 'لاعبون محترفون وكرة قدم الكبار',

    // Assessment
    question: 'سؤال',
    of: 'من',

    // Results
    synthesizing: 'جاري تصنيف النموذج...',
    processingVectors: 'معالجة المتجهات المعرفية مع Claude Haiku 3.5',
    downloadCard: 'تنزيل البطاقة',
    downloadPDF: 'تنزيل تقرير PDF',
    shareToX: 'مشاركة على X',
    backToTerminal: 'العودة للرئيسية',
    profileValidated: 'تم التحقق من الملف',
    egoIndexVerified: 'تم التحقق من مؤشر الذات',

    // Report Sections
    strategicReport: 'التقرير الاستراتيجي',
    coreStrengths: 'نقاط القوة الأساسية',
    potentialRisks: 'المخاطر المحتملة',
    developmentAreas: 'مجالات التطوير',

    // PDF Email Capture
    downloadPDFTitle: 'تنزيل PDF',
    enterEmailForReport: 'أدخل بريدك الإلكتروني للحصول على التقرير',
    emailAddress: 'عنوان البريد الإلكتروني',
    yourEmail: 'بريدك@الإلكتروني.com',
    downloadPDFButton: 'تنزيل PDF',
    cancel: 'إلغاء',

    // Status & System
    aiStatus: 'الذكاء الاصطناعي',
    dbStatus: 'قاعدة البيانات',
    demoModeLabel: 'وضع التجريبي',
    online: 'متصل',
    offline: 'غير متصل',
    connected: 'متصل',
    checking: 'جاري التحقق',
    error: 'خطأ',

    // Action Buttons
    downloadPDFReport: 'تنزيل تقرير PDF',
    blastToX: 'مشاركة على X',
    backToHome: 'العودة للرئيسية',

    // Position Descriptions
    positions: {
      goalkeeper: 'صد التسديدات والقيادة',
      centreBack: 'الدفاع والتنظيم',
      fullBack: 'الهجوم والدفاع',
      defensiveMidfielder: 'قطع اللعب',
      centralMidfielder: 'اللعب الشامل',
      attackingMidfielder: 'الإبداع والرؤية',
      winger: 'السرعة والمراوغة',
      striker: 'التهديف',
    },

    // Staff Descriptions
    staff: {
      headCoach: 'إدارة الفريق',
      scout: 'التعاقدات',
      analyst: 'البيانات والتحليلات',
      sportingDirector: 'التخطيط الاستراتيجي',
      goalkeeperCoach: 'تطوير حراس المرمى',
      physiotherapist: 'إعادة التأهيل',
      physiologist: 'اللياقة البدنية',
    },

    // Steps
    step: 'خطوة',
    stepOf: 'من',

    // Assessment options (Likert scale)
    veryInaccurate: 'غير دقيق جداً',
    moderatelyInaccurate: 'غير دقيق إلى حد ما',
    neutral: 'محايد',
    moderatelyAccurate: 'دقيق إلى حد ما',
    veryAccurate: 'دقيق جداً',
  },

  fr: {
    // Auth & Login
    login: 'Connexion',
    createAccount: 'Créer un compte',
    email: 'Email',
    password: 'Mot de passe',
    name: 'Nom',
    yourName: 'Votre nom',
    enterButton: 'Entrer',
    alreadyHaveAccount: 'Déjà un compte? Connexion',
    dontHaveAccount: 'Pas de compte? Créer un compte',
    loginPrompt: 'Accédez à votre compte',
    signupPrompt: 'Créer un nouveau compte',
    close: 'Fermer',
    demoMode: 'Mode Démo',
    checkEmailConfirm: 'Vérifiez votre email pour confirmer votre compte!',

    // Landing Page
    taglineYouth: 'CONNAÎTRE LE JOUEUR',
    taglineAdult: 'AU-DELÀ DES STATISTIQUES',
    descriptionFootball: 'Évaluation scientifique de la personnalité pour les professionnels du football. Découvrez vos forces cognitives, votre style de jeu et vos axes de développement grâce à l\'IA.',
    descriptionWeb3: 'Stratégie cognitive scientifiquement fondée pour l\'ère décentralisée. Calculez votre profil de risque et archétype stratégique avec l\'IA.',
    loginToStart: 'Connectez-vous ou créez un compte pour commencer',

    // Role Selection
    selectCategory: 'SÉLECTIONNEZ VOTRE CATÉGORIE',
    categoryPrompt: 'Êtes-vous joueur ou membre du staff technique?',
    player: 'Joueur',
    technicalStaff: 'Staff Technique',
    onFieldPositions: 'Postes sur le terrain',
    coachingRoles: 'Rôles d\'entraînement et d\'analyse',
    selectPosition: 'SÉLECTIONNEZ VOTRE POSTE',
    selectRole: 'SÉLECTIONNEZ VOTRE RÔLE',
    choosePlayingPosition: 'Choisissez votre poste de jeu',
    chooseTechnicalRole: 'Choisissez votre rôle dans le staff',
    back: '← Retour',

    // Age Selection
    whatsYourAge: 'QUEL EST VOTRE ÂGE?',
    ageHelpText: 'Cela nous aide à personnaliser les questions selon votre niveau de développement',
    youthCategory: 'Formation (13-18 ans)',
    youthDescription: 'Joueurs en développement et niveau académie',
    seniorCategory: 'Sénior (19+ ans)',
    seniorDescription: 'Joueurs professionnels et football sénior',

    // Assessment
    question: 'Question',
    of: 'de',

    // Results
    synthesizing: 'Synthèse de l\'archétype...',
    processingVectors: 'Traitement des vecteurs cognitifs avec Claude Haiku 3.5',
    downloadCard: 'Télécharger la carte',
    downloadPDF: 'Télécharger le rapport PDF',
    shareToX: 'Partager sur X',
    backToTerminal: 'Retour à l\'accueil',
    profileValidated: 'Profil Validé',
    egoIndexVerified: 'Indice Ego Vérifié',

    // Report Sections
    strategicReport: 'Rapport Stratégique',
    coreStrengths: 'Forces Principales',
    potentialRisks: 'Risques Potentiels',
    developmentAreas: 'Axes de Développement',

    // PDF Email Capture
    downloadPDFTitle: 'Télécharger PDF',
    enterEmailForReport: 'Entrez votre email pour recevoir le rapport',
    emailAddress: 'Adresse e-mail',
    yourEmail: 'votre@email.com',
    downloadPDFButton: 'Télécharger PDF',
    cancel: 'Annuler',

    // Status & System
    aiStatus: 'IA',
    dbStatus: 'BD',
    demoModeLabel: 'MODE DÉMO',
    online: 'en ligne',
    offline: 'hors ligne',
    connected: 'connectée',
    checking: 'vérification',
    error: 'erreur',

    // Action Buttons
    downloadPDFReport: 'Télécharger le rapport PDF',
    blastToX: 'Partager sur X',
    backToHome: 'Retour à l\'accueil',

    // Position Descriptions
    positions: {
      goalkeeper: 'Arrêts & commandement',
      centreBack: 'Défense & organisation',
      fullBack: 'Attaque & défense',
      defensiveMidfielder: 'Récupération',
      centralMidfielder: 'Jeu box-to-box',
      attackingMidfielder: 'Créativité & vision',
      winger: 'Vitesse & dribble',
      striker: 'Finition',
    },

    // Staff Descriptions
    staff: {
      headCoach: 'Gestion d\'équipe',
      scout: 'Recrutement',
      analyst: 'Données & analyses',
      sportingDirector: 'Planification stratégique',
      goalkeeperCoach: 'Développement gardiens',
      physiotherapist: 'Rééducation',
      physiologist: 'Préparation physique',
    },

    // Steps
    step: 'Étape',
    stepOf: 'de',

    // Assessment options (Likert scale)
    veryInaccurate: 'Très Inexact',
    moderatelyInaccurate: 'Modérément Inexact',
    neutral: 'Neutre',
    moderatelyAccurate: 'Modérément Exact',
    veryAccurate: 'Très Exact',
  },

  de: {
    // Auth & Login
    login: 'Anmelden',
    createAccount: 'Konto erstellen',
    email: 'E-Mail',
    password: 'Passwort',
    name: 'Name',
    yourName: 'Dein Name',
    enterButton: 'Eingeben',
    alreadyHaveAccount: 'Bereits ein Konto? Anmelden',
    dontHaveAccount: 'Kein Konto? Registrieren',
    loginPrompt: 'Auf dein Konto zugreifen',
    signupPrompt: 'Neues Konto erstellen',
    close: 'Schließen',
    demoMode: 'Demo-Modus',
    checkEmailConfirm: 'Überprüfe deine E-Mail, um dein Konto zu bestätigen!',

    // Landing Page
    taglineYouth: 'KENNE DEN SPIELER',
    taglineAdult: 'JENSEITS DER STATISTIKEN',
    descriptionFootball: 'Wissenschaftliche Persönlichkeitsbewertung für Fußballprofis. Entdecke deine kognitiven Stärken, deinen Spielstil und Entwicklungsbereiche mit KI.',
    descriptionWeb3: 'Wissenschaftlich fundierte kognitive Strategie für das dezentrale Zeitalter. Berechne dein Risikoprofil und strategischen Archetyp mit KI.',
    loginToStart: 'Melde dich an oder erstelle ein Konto zum Starten',

    // Role Selection
    selectCategory: 'WÄHLE DEINE KATEGORIE',
    categoryPrompt: 'Bist du Spieler oder Teil des Trainerstabs?',
    player: 'Spieler',
    technicalStaff: 'Trainerstab',
    onFieldPositions: 'Positionen auf dem Feld',
    coachingRoles: 'Trainer- und Analyserollen',
    selectPosition: 'WÄHLE DEINE POSITION',
    selectRole: 'WÄHLE DEINE ROLLE',
    choosePlayingPosition: 'Wähle deine Spielposition',
    chooseTechnicalRole: 'Wähle deine Rolle im Trainerstab',
    back: '← Zurück',

    // Age Selection
    whatsYourAge: 'WIE ALT BIST DU?',
    ageHelpText: 'Dies hilft uns, die Fragen auf dein Entwicklungsniveau anzupassen',
    youthCategory: 'Jugend (13-18 Jahre)',
    youthDescription: 'Spieler in Entwicklung und Akademieniveau',
    seniorCategory: 'Senior (19+ Jahre)',
    seniorDescription: 'Profispieler und Seniorenfußball',

    // Assessment
    question: 'Frage',
    of: 'von',

    // Results
    synthesizing: 'Archetyp wird synthetisiert...',
    processingVectors: 'Verarbeite kognitive Vektoren mit Claude Haiku 3.5',
    downloadCard: 'Karte herunterladen',
    downloadPDF: 'PDF-Bericht herunterladen',
    shareToX: 'Auf X teilen',
    backToTerminal: 'Zurück zur Startseite',
    profileValidated: 'Profil Validiert',
    egoIndexVerified: 'Ego-Index Verifiziert',

    // Report Sections
    strategicReport: 'Strategischer Bericht',
    coreStrengths: 'Kernstärken',
    potentialRisks: 'Potenzielle Risiken',
    developmentAreas: 'Entwicklungsbereiche',

    // PDF Email Capture
    downloadPDFTitle: 'PDF herunterladen',
    enterEmailForReport: 'Gib deine E-Mail ein, um den Bericht zu erhalten',
    emailAddress: 'E-Mail-Adresse',
    yourEmail: 'deine@email.com',
    downloadPDFButton: 'PDF herunterladen',
    cancel: 'Abbrechen',

    // Status & System
    aiStatus: 'KI',
    dbStatus: 'DB',
    demoModeLabel: 'DEMO-MODUS',
    online: 'online',
    offline: 'offline',
    connected: 'verbunden',
    checking: 'überprüfung',
    error: 'Fehler',

    // Action Buttons
    downloadPDFReport: 'PDF-Bericht herunterladen',
    blastToX: 'Auf X teilen',
    backToHome: 'Zurück zur Startseite',

    // Position Descriptions
    positions: {
      goalkeeper: 'Paraden & Kommando',
      centreBack: 'Verteidigung & Organisation',
      fullBack: 'Angriff & Verteidigung',
      defensiveMidfielder: 'Spielunterbrechung',
      centralMidfielder: 'Box-to-Box-Spiel',
      attackingMidfielder: 'Kreativität & Vision',
      winger: 'Tempo & Dribbling',
      striker: 'Torschuss',
    },

    // Staff Descriptions
    staff: {
      headCoach: 'Teammanagement',
      scout: 'Spielerrekrutierung',
      analyst: 'Daten & Analysen',
      sportingDirector: 'Strategische Planung',
      goalkeeperCoach: 'TW-Entwicklung',
      physiotherapist: 'Verletzungsrehabilitation',
      physiologist: 'Körperliche Konditionierung',
    },

    // Steps
    step: 'Schritt',
    stepOf: 'von',

    // Assessment options (Likert scale)
    veryInaccurate: 'Sehr Ungenau',
    moderatelyInaccurate: 'Mäßig Ungenau',
    neutral: 'Neutral',
    moderatelyAccurate: 'Mäßig Genau',
    veryAccurate: 'Sehr Genau',
  },
};

// Language names for the selector
export const languageNames: Record<Language, string> = {
  pt: 'Português',
  es: 'Español',
  en: 'English',
  ar: 'العربية',
  fr: 'Français',
  de: 'Deutsch',
};
