
import React, { useState, useEffect, useRef } from 'react';
import {
  X, Star, Crown, ChevronRight, Download, CheckCircle2, Loader2,
  Twitter, Zap, ArrowRight, Target, Coins, RefreshCw, Lock,
  AlertCircle, Scan, History, QrCode, ExternalLink, CloudCheck,
  Plus, BarChart, Users, TrendingUp, Radio, Copy, Check, Info, Settings,
  ShieldCheck, Database, Cpu, Terminal, MailWarning, Brain, Activity, Waves,
  FileText, CircleDot, Radar, Sparkles, Shield, Wind, Clipboard, Search, Briefcase
} from 'lucide-react';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';
import { createClient } from '@supabase/supabase-js';
import * as solanaWeb3 from '@solana/web3.js';
import { ASSESSMENTS } from './constants';
import { UserProfile, AIReport, CategoryAnalysis } from './types';
import { generatePersonaReport, verifyAIService, validateDemoAccess } from './services/claude';
import { APP_CONFIG } from './src/config/app-config';
import { useLanguage } from './src/i18n/LanguageContext';
import LanguageSelector from './src/components/LanguageSelector';

// --- PRODUCTION CONFIG ---
// Note: Vite requires environment variables to be prefixed with VITE_ for client-side access
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://zplyvqbegtwdoiskypvo.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwbHl2cWJlZ3R3ZG9pc2t5cHZvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjkwMDA2NDcsImV4cCI6MjA4NDU3NjY0N30.g1wnIOi0bqAkSpVD75DclhD4TtY-sgBlBHL7G6YbMMM';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Icon mapping for dynamic role icons
const iconMap: Record<string, any> = {
  Terminal, ShieldCheck, Cpu, Target, Users, TrendingUp, FileText, BarChart, Radio, Sparkles,
  Shield, Zap, Lock, Activity, Wind, Clipboard, Scan, Brain, Waves, CircleDot, Radar, Search, Briefcase
};

// Dynamic color system based on APP_CONFIG.version
// Web3: Purple/Indigo + Emerald/Green
// Football: Red + Green
const getColors = () => {
  const isFootball = APP_CONFIG.version === 'football';
  return {
    // Primary gradient (from color)
    gradientFrom: isFootball ? 'from-red-600' : 'from-purple-500',
    gradientFromLight: isFootball ? 'from-red-500/20' : 'from-purple-500/20',
    gradientFromMedium: isFootball ? 'from-red-500/30' : 'from-purple-500/30',

    // Secondary gradient (to color)
    gradientTo: isFootball ? 'to-green-600' : 'to-green-400',
    gradientToLight: isFootball ? 'to-green-400/20' : 'to-green-400/20',
    gradientToMedium: isFootball ? 'to-green-400/30' : 'to-green-400/30',

    // Border colors
    borderPrimary: isFootball ? 'border-red-500/40' : 'border-purple-500/40',
    borderPrimaryLight: isFootball ? 'border-red-500/20' : 'border-purple-500/20',
    hoverBorderPrimary: isFootball ? 'hover:border-red-500/50' : 'hover:border-purple-500/50',

    // Text colors
    textPrimary: isFootball ? 'text-red-400' : 'text-purple-400',
    textPrimaryLight: isFootball ? 'text-red-300' : 'text-purple-300',
    hoverTextPrimary: isFootball ? 'group-hover:text-red-300' : 'group-hover:text-purple-300',

    // Background colors
    bgPrimary: isFootball ? 'bg-red-600' : 'bg-purple-600',
    bgPrimaryLight: isFootball ? 'bg-red-500/10' : 'bg-purple-500/10',

    // Shadow colors
    shadowPrimary: isFootball ? 'shadow-red-500/50' : 'shadow-purple-500/50',

    // Via colors for 3-color gradients
    gradientVia: isFootball ? 'via-red-500' : 'via-purple-500',

    // Hover gradient backgrounds
    hoverGradientFrom: isFootball ? 'group-hover:from-red-500/30' : 'group-hover:from-purple-500/30',
    hoverGradientTo: isFootball ? 'group-hover:to-green-400/30' : 'group-hover:to-green-400/30',
  };
};

// Position name translations
const positionNameTranslations: Record<string, Record<string, string>> = {
  pt: {
    'Goalkeeper': 'Guarda-Redes',
    'Centre Back': 'Defesa Central',
    'Full Back': 'Defesa Lateral',
    'Defensive Midfielder': 'Médio Defensivo',
    'Central Midfielder': 'Médio Centro',
    'Attacking Midfielder': 'Médio Ofensivo',
    'Winger': 'Extremo',
    'Striker': 'Avançado',
    'Head Coach': 'Treinador Principal',
    'Scout': 'Observador',
    'Analyst': 'Analista',
    'Sporting Director': 'Diretor Desportivo',
    'Goalkeeper Coach': 'Treinador de Guarda-Redes',
    'Physiotherapist': 'Fisioterapeuta',
    'Physiologist': 'Fisiologista',
  },
  es: {
    'Goalkeeper': 'Portero',
    'Centre Back': 'Defensa Central',
    'Full Back': 'Lateral',
    'Defensive Midfielder': 'Mediocentro Defensivo',
    'Central Midfielder': 'Centrocampista',
    'Attacking Midfielder': 'Mediapunta',
    'Winger': 'Extremo',
    'Striker': 'Delantero',
    'Head Coach': 'Entrenador Principal',
    'Scout': 'Ojeador',
    'Analyst': 'Analista',
    'Sporting Director': 'Director Deportivo',
    'Goalkeeper Coach': 'Entrenador de Porteros',
    'Physiotherapist': 'Fisioterapeuta',
    'Physiologist': 'Fisiólogo',
  },
};

const App = () => {
  const colors = getColors();
  const isScoutProfile = APP_CONFIG.version === 'football';
  const { t: translationHook, language } = useLanguage();

  // Helper to translate position names
  const translatePositionName = (name: string): string => {
    const translations = positionNameTranslations[language];
    return translations?.[name] || name;
  };

  // Helper to translate role/position descriptions
  const translateRoleDescription = (roleName: string): string => {
    const descriptionKeyMap: Record<string, { type: 'positions' | 'staff'; key: string }> = {
      'Goalkeeper': { type: 'positions', key: 'goalkeeper' },
      'Centre Back': { type: 'positions', key: 'centreBack' },
      'Full Back': { type: 'positions', key: 'fullBack' },
      'Defensive Midfielder': { type: 'positions', key: 'defensiveMidfielder' },
      'Central Midfielder': { type: 'positions', key: 'centralMidfielder' },
      'Attacking Midfielder': { type: 'positions', key: 'attackingMidfielder' },
      'Winger': { type: 'positions', key: 'winger' },
      'Striker': { type: 'positions', key: 'striker' },
      'Head Coach': { type: 'staff', key: 'headCoach' },
      'Scout': { type: 'staff', key: 'scout' },
      'Analyst': { type: 'staff', key: 'analyst' },
      'Sporting Director': { type: 'staff', key: 'sportingDirector' },
      'Goalkeeper Coach': { type: 'staff', key: 'goalkeeperCoach' },
      'Physiotherapist': { type: 'staff', key: 'physiotherapist' },
      'Physiologist': { type: 'staff', key: 'physiologist' },
    };
    const mapping = descriptionKeyMap[roleName];
    if (mapping) {
      const section = t[mapping.type] as Record<string, string>;
      return section?.[mapping.key] || roleName;
    }
    return roleName;
  };

  // Helper to get question text in current language
  const getQuestionText = (question: any): string => {
    if (language === 'pt' && question.text_pt) return question.text_pt;
    if (language === 'es' && question.text_es) return question.text_es;
    return question.text;
  };

  // Helper to get option text in current language
  const getOptionText = (option: any): string => {
    if (language === 'pt' && option.text_pt) return option.text_pt;
    if (language === 'es' && option.text_es) return option.text_es;
    return option.text;
  };

  // Only use translations for Scout Profile (football), use English defaults for Protocol Persona
  const t = isScoutProfile ? translationHook : {
    login: 'Login',
    createAccount: 'Create Account',
    email: 'Email',
    password: 'Password',
    name: 'Name',
    yourName: 'Your Name',
    enterButton: 'Enter',
    alreadyHaveAccount: 'Already have an account?',
    dontHaveAccount: "Don't have an account?",
    loginPrompt: 'Sign in to your account',
    signupPrompt: 'Create a new account',
    close: 'Close',
    demoMode: 'Continue in Demo Mode',
    checkEmailConfirm: 'Check your email to confirm your account',
    loginToStart: 'Login to start your assessment',
    downloadPDFTitle: 'Download PDF',
    enterEmailForReport: 'Enter your email to receive your report',
    emailAddress: 'Email Address',
    yourEmail: 'your@email.com',
    downloadPDFButton: 'Download PDF',
    cancel: 'Cancel',
    aiStatus: 'AI',
    dbStatus: 'DB',
    demoModeLabel: 'DEMO MODE',
    online: 'online',
    offline: 'offline',
    connected: 'connected',
    checking: 'checking',
    error: 'error',
    downloadPDFReport: 'Download PDF Report',
    blastToX: 'Blast to X',
    backToHome: 'Back to Terminal',
  } as any;
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentStep, setCurrentStep] = useState<'landing' | 'scanning' | 'roleSelection' | 'ageSelection' | 'assessment' | 'results'>('landing');
  const [selectedCategory, setSelectedCategory] = useState<'player' | 'staff' | null>(null);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [playerAge, setPlayerAge] = useState<number | null>(null);
  const [ageCategory, setAgeCategory] = useState<'youth' | 'senior' | null>(null);
  const [activeAssessmentIndex, setActiveAssessmentIndex] = useState(0);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isGenerating, setIsGenerating] = useState(false);
  const [report, setReport] = useState<AIReport | null>(null);
  const [pastReports, setPastReports] = useState<any[]>([]);
  const [currentReportNumber, setCurrentReportNumber] = useState(0);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [showRepairProtocol, setShowRepairProtocol] = useState(false);
  const [repairType, setRepairType] = useState<'provider' | 'email'>('provider');
  const [scanProgress, setScanProgress] = useState(0);
  const [aiStatus, setAiStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [dbStatus, setDbStatus] = useState<'checking' | 'connected' | 'error'>('checking');
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [randomizedAssessments, setRandomizedAssessments] = useState(ASSESSMENTS);
  const cardRef = useRef<HTMLDivElement>(null);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginName, setLoginName] = useState('');
  const [showEmailCapture, setShowEmailCapture] = useState(false);
  const [pdfEmail, setPdfEmail] = useState('');
  const [emailCaptureError, setEmailCaptureError] = useState<string | null>(null);

  // Update page title and meta tags based on version
  useEffect(() => {
    const isFootball = APP_CONFIG.version === 'football';
    const title = isFootball ? 'Scout Profile | Football Intelligence' : 'Protocol Persona | Web3 Intelligence';
    const description = isFootball
      ? 'Scientific personality assessment for football professionals. Know the player beyond the stats.'
      : 'Decode your team\'s cognitive protocol. Web3 personality intelligence standard.';

    document.title = title;

    // Update meta tags
    const metaTitle = document.querySelector('meta[name="title"]');
    const metaDescription = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const twitterTitle = document.querySelector('meta[property="twitter:title"]');
    const twitterDescription = document.querySelector('meta[property="twitter:description"]');

    if (metaTitle) metaTitle.setAttribute('content', title);
    if (metaDescription) metaDescription.setAttribute('content', description);
    if (ogTitle) ogTitle.setAttribute('content', title);
    if (ogDescription) ogDescription.setAttribute('content', description);
    if (twitterTitle) twitterTitle.setAttribute('content', title);
    if (twitterDescription) twitterDescription.setAttribute('content', description);
  }, []);

  // Shuffle array function (Fisher-Yates algorithm)
  const shuffleArray = <T,>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  useEffect(() => {
    // Check for Auth Errors in URL
    const params = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const errorDesc = params.get('error_description') || hashParams.get('error_description');
    
    if (errorDesc) {
      if (errorDesc.toLowerCase().includes('email')) {
        setRepairType('email');
        setShowRepairProtocol(true);
      } else {
        setPaymentError(`Auth Error: ${errorDesc}`);
      }
    }

    const checkSystems = async () => {
      const isAiOnline = await verifyAIService();
      setAiStatus(isAiOnline ? 'online' : 'offline');
      try {
        const { error } = await supabase.from('reports').select('id').limit(1);
        setDbStatus(error ? 'error' : 'connected');
      } catch {
        setDbStatus('error');
      }
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) syncUserProfile(session.user);
    };

    checkSystems();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) syncUserProfile(session.user);
      else if (!isDemoMode) setUser(null);
    });

    return () => subscription.unsubscribe();
  }, [isDemoMode]);

  const syncUserProfile = async (sessionUser: any) => {
    const metadata = sessionUser.user_metadata;
    const email = sessionUser.email || 'anon@example.com';

    // Generate avatar from email or use random
    let avatarUrl = metadata.avatar_url || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(metadata.full_name || email)}`;

    // Try to get higher resolution Twitter/X avatar (if OAuth was used)
    if (avatarUrl && avatarUrl.includes('pbs.twimg.com')) {
      avatarUrl = avatarUrl.replace('_normal', '_400x400').replace('_bigger', '_400x400');
    }

    // Extract username from email (before @)
    const usernameFromEmail = email.split('@')[0];

    const { data: reports } = await supabase.from('reports').select('*').eq('user_id', sessionUser.id).order('created_at', { ascending: false });
    if (reports) setPastReports(reports.map(r => ({ ...r, data: typeof r.data === 'string' ? JSON.parse(r.data) : r.data })));

    // FREE TIER: 1 test per assessment (free trial)
    const freeTestsUsed = reports ? reports.length : 0;
    const hasFreeTrial = freeTestsUsed === 0;

    setUser({
      username: metadata.user_name || usernameFromEmail,
      name: metadata.full_name || usernameFromEmail,
      handle: metadata.user_name || usernameFromEmail,
      pfp: avatarUrl,
      isPro: hasFreeTrial // Only first test is free
    });
  };

  const handleLogin = async (email: string, password: string) => {
    setPaymentError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setPaymentError(error.message);
    }
  };

  const handleSignUp = async (email: string, password: string, name: string) => {
    setPaymentError(null);

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        }
      }
    });

    if (error) {
      setPaymentError(error.message);
    } else {
      setPaymentError(t.checkEmailConfirm);
    }
  };

  const handleTwitterLogin = async () => {
    setPaymentError(null);

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'twitter',
      options: {
        redirectTo: window.location.origin,
      }
    });

    if (error) {
      setPaymentError(error.message);
    }
  };

  const enterDemoMode = async () => {
    // Validate demo access before allowing entry
    try {
      const demoValidation = await validateDemoAccess();

      if (!demoValidation.allowed) {
        // Demo limit reached - force account creation
        setPaymentError(demoValidation.message);
        setShowLoginForm(true);
        return;
      }

      // Demo mode allowed - limit to 1 test
      setIsDemoMode(true);
      setUser({
        username: 'demo_user',
        name: 'Demo Pilot',
        handle: 'demodev',
        pfp: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?auto=format&fit=crop&q=95&w=800&h=800',
        isPro: false // Demo users are NOT pro (limited to 1 test)
      });
      setCurrentStep('landing');
    } catch (error) {
      console.error('Failed to validate demo access:', error);
      setPaymentError('Erro ao validar demo mode. Por favor, cria uma conta.');
      setShowLoginForm(true);
    }
  };

  const handleAnswer = (questionId: string, value: string) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    // Auto-advance to next question or finish assessment after a brief delay
    setTimeout(() => {
      const currentAssessment = randomizedAssessments[activeAssessmentIndex];
      const totalQuestions = randomizedAssessments.reduce((acc, a) => acc + a.questions.length, 0);
      const completedQuestions = Object.keys(newAnswers).length;
      const isLastQuestion = activeQuestionIndex === currentAssessment.questions.length - 1 &&
                            activeAssessmentIndex === randomizedAssessments.length - 1;

      if (isLastQuestion && completedQuestions === totalQuestions) {
        // All questions answered, finish assessment
        finishAssessment();
      } else if (activeQuestionIndex < currentAssessment.questions.length - 1) {
        // Move to next question in current assessment
        setActiveQuestionIndex(prev => prev + 1);
      } else if (activeAssessmentIndex < randomizedAssessments.length - 1) {
        // Move to next assessment
        setActiveAssessmentIndex(prev => prev + 1);
        setActiveQuestionIndex(0);
      }
    }, 300);
  };

  const startScanning = async () => {
    if (!user) {
      setShowLoginForm(true);
      return;
    }

    // If demo mode, validate again before starting (extra security)
    if (isDemoMode) {
      try {
        const demoValidation = await validateDemoAccess();
        if (!demoValidation.allowed) {
          setPaymentError(demoValidation.message);
          setShowLoginForm(true);
          return;
        }
      } catch (error) {
        setPaymentError('Erro ao validar demo mode. Por favor, cria uma conta.');
        setShowLoginForm(true);
        return;
      }
    }

    // Check if user has free trial available (non-demo users)
    if (!isDemoMode && !user.isPro) {
      // User has already used their free trial
      setPaymentError('Você já utilizou o seu teste gratuito. Entre em contacto para acesso adicional.');
      return;
    }

    // Go to role selection instead of directly to scanning
    setCurrentStep('roleSelection');
  };

  const handleRoleSelection = async (role: string) => {
    setSelectedRole(role);

    // For football players, ask for age before continuing
    if (APP_CONFIG.version === 'football' && selectedCategory === 'player') {
      setCurrentStep('ageSelection');
      return;
    }

    // For staff or non-football, proceed directly
    await loadQuestionsAndStartAssessment(role);
  };

  const handleAgeSelection = async (age: number) => {
    setPlayerAge(age);
    // Determine age category
    const category = age >= 13 && age <= 18 ? 'youth' : 'senior';
    setAgeCategory(category);

    // Continue to assessment
    if (selectedRole) {
      await loadQuestionsAndStartAssessment(selectedRole);
    }
  };

  const loadQuestionsAndStartAssessment = async (role: string) => {
    try {
      // Map role names to JSON filenames from APP_CONFIG
      const roleFileMap: Record<string, string> = {};
      APP_CONFIG.roles.forEach(r => {
        roleFileMap[r.name] = r.questionBank;
      });

      const filename = roleFileMap[role];
      if (!filename) {
        throw new Error(`Question bank not found for role: ${role}`);
      }

      // Load the question bank JSON file
      const response = await fetch(`/questions/${filename}`);
      if (!response.ok) {
        throw new Error(`Failed to load question bank: ${filename}`);
      }
      const questionBank = await response.json();

      // Create assessments array with 5 random questions per assessment
      const assessmentConfigs = [
        { id: 'personality', name: 'Personalidade', fullName: 'Perfil de Personalidade', icon: 'Brain', color: 'from-violet-600 to-purple-700' },
        { id: 'mindset', name: 'Mentalidade', fullName: 'Mentalidade & Disciplina', icon: 'Target', color: 'from-amber-600 to-orange-700' },
        { id: 'tactical', name: 'Tática', fullName: 'Inteligência Tática', icon: 'Radar', color: 'from-blue-600 to-cyan-700' },
        { id: 'leadership', name: 'Liderança', fullName: 'Liderança & Influência', icon: 'Shield', color: 'from-red-600 to-rose-700' },
        { id: 'resilience', name: 'Resiliência', fullName: 'Resiliência & Adaptação', icon: 'Activity', color: 'from-emerald-600 to-teal-700' }
      ];

      const assessments = assessmentConfigs.map(config => {
        const assessmentQuestions = questionBank.assessments[config.id].questions;
        // Select 5 random questions from the 10 available
        const selectedQuestions = shuffleArray(assessmentQuestions).slice(0, 5);

        return {
          id: config.id,
          name: config.name,
          fullName: config.fullName,
          icon: config.icon,
          color: config.color,
          description: questionBank.assessments[config.id].name,
          questions: selectedQuestions
        };
      });

      setRandomizedAssessments(assessments);
      setAnswers({}); // Reset answers
      setActiveAssessmentIndex(0); // Reset to first assessment
      setActiveQuestionIndex(0); // Reset to first question

      setCurrentStep('scanning');
      setScanProgress(0);
      const interval = setInterval(() => { setScanProgress(p => p >= 100 ? (clearInterval(interval), 100) : p + 4); }, 100);
      setTimeout(() => setCurrentStep('assessment'), 2500);
    } catch (error) {
      console.error('Failed to load question bank:', error);
      setPaymentError('Failed to load questions. Please try again.');
      setCurrentStep('landing');
    }
  };

  // Calculate scores for all assessments from answers
  const calculateScores = () => {
    const results: Record<string, Record<string, number>> = {};

    // Initialize results dynamically from actual assessments
    randomizedAssessments.forEach(assessment => {
      results[assessment.id] = {};
    });

    // Group questions by assessment and dimension
    randomizedAssessments.forEach(assessment => {
      const dimensionScores: Record<string, number[]> = {};

      assessment.questions.forEach(question => {
        const answer = answers[question.id];
        if (answer && question.dimension) {
          const score = parseInt(answer);

          if (!dimensionScores[question.dimension]) {
            dimensionScores[question.dimension] = [];
          }
          dimensionScores[question.dimension].push(score);
        }
      });

      // Calculate average score for each dimension (normalized to 0-100)
      Object.entries(dimensionScores).forEach(([dimension, scores]) => {
        const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
        // Normalize from 1-5 scale to 0-100 scale
        results[assessment.id][dimension] = ((avgScore - 1) / 4) * 100;
      });
    });

    return results;
  };

  // Get predominant trait across all assessments
  const getPredominantTrait = () => {
    if (Object.keys(answers).length === 0) return null;

    const scores = calculateScores();

    // Collect all traits from all assessments
    const allTraits: { name: string; value: number }[] = [];
    Object.values(scores).forEach(assessmentScores => {
      if (assessmentScores && typeof assessmentScores === 'object') {
        Object.entries(assessmentScores).forEach(([dimension, value]) => {
          allTraits.push({
            name: dimension.charAt(0).toUpperCase() + dimension.slice(1).replace(/_/g, ' '),
            value: value as number
          });
        });
      }
    });

    if (allTraits.length === 0) return null;

    const predominant = allTraits.reduce((max, trait) => trait.value > max.value ? trait : max, allTraits[0]);
    return predominant;
  };

  const finishAssessment = async () => {
    setIsGenerating(true);
    setCurrentStep('results');

    // Capture report number before insertion
    setCurrentReportNumber(pastReports.length);

    try {
      const scores = calculateScores();

      // Get user ID if authenticated
      let userId: string | undefined;
      if (!isDemoMode && user) {
        const { data: { session } } = await supabase.auth.getSession();
        userId = session?.user?.id;
      }

      // Call new secure backend API
      const res = await generatePersonaReport(
        scores,
        true, // isPro
        ageCategory,
        isDemoMode, // Pass demo mode status
        userId // Pass user ID for authentication
      );

      setReport(res);

      // Save to database only if authenticated
      if (!isDemoMode && user && userId) {
        await supabase.from('reports').insert({ user_id: userId, data: res });

        // Refetch reports to update the count for next scan
        const { data: reports } = await supabase.from('reports').select('*').eq('user_id', userId).order('created_at', { ascending: false });
        if (reports) setPastReports(reports.map(r => ({ ...r, data: typeof r.data === 'string' ? JSON.parse(r.data) : r.data })));
      }
    } catch (err: any) {
      setPaymentError(err.message || "Erro ao gerar relatório. Por favor, tenta novamente.");
    } finally {
      setIsGenerating(false);
    }
  };

  const shareToX = () => {
    if (!report) return;
    const hashtag = '#ScoutProfile #Football';
    const personaText = (report as any).footballPersona || report.cryptoPersona;
    const text = `${APP_CONFIG.name} complete. Archetype: ${report.title}. "${personaText}"\n\nAnalyze your edge: ${window.location.origin} ${hashtag}`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank');
  };

  const downloadPDF = () => {
    if (!report) return;

    // Check if we already have user email or if email was already captured
    if (!user?.email && !pdfEmail) {
      // Show email capture modal
      setShowEmailCapture(true);
      return;
    }

    // Proceed with PDF generation
    generatePDF();
  };

  const generatePDF = () => {
    if (!report) return;
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    const isFootball = APP_CONFIG.version === 'football';

    // Add gradient header bar with dynamic colors (simulated with rectangles)
    if (isFootball) {
      doc.setFillColor(220, 38, 38); // Red for football
    } else {
      doc.setFillColor(147, 51, 234); // Purple for web3
    }
    doc.rect(0, 0, pageWidth * 0.7, 12, 'F');
    doc.setFillColor(34, 197, 94); // Green (same for both)
    doc.rect(pageWidth * 0.7, 0, pageWidth * 0.3, 12, 'F');

    let yPos = 25;

    // Title
    doc.setFontSize(26);
    doc.setFont('helvetica', 'bold');
    if (isFootball) {
      doc.setTextColor(220, 38, 38); // Red for football
    } else {
      doc.setTextColor(147, 51, 234); // Purple for web3
    }
    doc.text(APP_CONFIG.name.toUpperCase(), margin, yPos);
    yPos += 8;
    doc.setFontSize(14);
    doc.setTextColor(100, 100, 100);
    doc.setFont('helvetica', 'normal');
    const subtitle = APP_CONFIG.version === 'football'
      ? 'Football Personality Intelligence Report'
      : 'Web3 Personality Intelligence Report';
    doc.text(subtitle, margin, yPos);
    yPos += 15;

    // Archetype with background
    if (isFootball) {
      doc.setFillColor(220, 38, 38, 0.1); // Light red background
    } else {
      doc.setFillColor(147, 51, 234, 0.1); // Light purple background
    }
    doc.roundedRect(margin - 5, yPos - 8, pageWidth - 2 * margin + 10, 18, 3, 3, 'F');
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    if (isFootball) {
      doc.setTextColor(220, 38, 38); // Red
    } else {
      doc.setTextColor(147, 51, 234); // Purple
    }
    doc.text(`ARCHETYPE: ${report.title.toUpperCase()}`, margin, yPos);
    yPos += 15;

    // Summary
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.setFont('helvetica', 'italic');
    const summaryLines = doc.splitTextToSize(report.summary, pageWidth - 2 * margin);
    doc.text(summaryLines, margin, yPos);
    yPos += summaryLines.length * 7 + 10;

    // Persona (Football or Crypto)
    doc.setFont('helvetica', 'bold');
    const personaLabel = isFootball ? `${t.strategicReport}:` : 'Crypto Persona:';
    const personaText = (report as any).footballPersona || report.cryptoPersona;
    doc.text(personaLabel, margin, yPos);
    yPos += 7;
    doc.setFont('helvetica', 'italic');
    const personaLines = doc.splitTextToSize(`"${personaText}"`, pageWidth - 2 * margin);
    doc.text(personaLines, margin, yPos);
    yPos += personaLines.length * 7 + 10;

    // Strengths
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(34, 197, 94); // Green
    doc.text(`${t.coreStrengths}:`, margin, yPos);
    yPos += 8;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    report.strengths.forEach(s => {
      const lines = doc.splitTextToSize(`• ${s}`, pageWidth - 2 * margin - 5);
      doc.text(lines, margin + 5, yPos);
      yPos += lines.length * 6 + 2;
    });
    yPos += 5;

    // Risks
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    if (isFootball) {
      doc.setTextColor(220, 38, 38); // Red for football
    } else {
      doc.setTextColor(168, 85, 247); // Purple for web3
    }
    doc.text(`${t.potentialRisks}:`, margin, yPos);
    yPos += 8;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    report.risks.forEach(r => {
      const lines = doc.splitTextToSize(`• ${r}`, pageWidth - 2 * margin - 5);
      doc.text(lines, margin + 5, yPos);
      yPos += lines.length * 6 + 2;
    });
    yPos += 10;

    // Development Areas / Recommendations
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(251, 191, 36); // Amber
    doc.text(`${t.developmentAreas}:`, margin, yPos);
    yPos += 8;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(0, 0, 0);
    report.recommendations.forEach(rec => {
      const lines = doc.splitTextToSize(`• ${rec}`, pageWidth - 2 * margin - 5);
      doc.text(lines, margin + 5, yPos);
      yPos += lines.length * 6 + 2;
    });
    yPos += 10;

    // NEW: Questions & Answers Section
    if (yPos > 220) {
      doc.addPage();
      yPos = margin;
    }

    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    if (isFootball) {
      doc.setTextColor(220, 38, 38); // Red
    } else {
      doc.setTextColor(147, 51, 234); // Purple
    }
    doc.text('ASSESSMENT QUESTIONS & ANSWERS', margin, yPos);
    yPos += 10;

    // Iterate through all assessments and questions
    randomizedAssessments.forEach((assessment, idx) => {
      if (yPos > 240) {
        doc.addPage();
        yPos = margin;
      }

      // Assessment name
      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(34, 197, 94); // Green
      doc.text(`${idx + 1}. ${assessment.fullName}`, margin, yPos);
      yPos += 8;

      // Questions and answers
      assessment.questions.forEach((question, qIdx) => {
        if (yPos > 250) {
          doc.addPage();
          yPos = margin;
        }

        // Question text
        doc.setFontSize(10);
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(0, 0, 0);
        const questionLines = doc.splitTextToSize(`Q${qIdx + 1}: ${question.text}`, pageWidth - 2 * margin - 5);
        doc.text(questionLines, margin + 3, yPos);
        yPos += questionLines.length * 5 + 3;

        // Answer
        const answerValue = answers[question.id];
        const selectedOption = question.options.find(opt => opt.value === answerValue);
        const answerText = selectedOption ? selectedOption.text : 'Not answered';

        doc.setFont('helvetica', 'italic');
        doc.setTextColor(100, 100, 100);
        doc.text(`Answer: ${answerText}`, margin + 8, yPos);
        yPos += 6;
      });

      yPos += 5;
    });

    yPos += 10;

    // Analysis sections
    if (yPos > 220) {
      doc.addPage();
      yPos = margin;
    }

    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    if (isFootball) {
      doc.setTextColor(220, 38, 38);
    } else {
      doc.setTextColor(147, 51, 234);
    }
    doc.text('STRATEGIC REPORT', margin, yPos);
    yPos += 12;

    report.analysis.forEach((cat, i) => {
      if (yPos > 250) {
        doc.addPage();
        yPos = margin;
      }

      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      if (isFootball) {
        doc.setTextColor(220, 38, 38);
      } else {
        doc.setTextColor(147, 51, 234);
      }
      doc.text(`${cat.category}: ${cat.result}`, margin, yPos);
      yPos += 8;

      doc.setFontSize(11);
      doc.setFont('helvetica', 'italic');
      doc.setTextColor(0, 0, 0);
      const summaryLines = doc.splitTextToSize(`"${cat.summary}"`, pageWidth - 2 * margin);
      doc.text(summaryLines, margin, yPos);
      yPos += summaryLines.length * 6 + 8;

      doc.setFont('helvetica', 'normal');
      cat.dimensions.forEach(dim => {
        if (yPos > 260) {
          doc.addPage();
          yPos = margin;
        }
        doc.text(`${dim.label}: ${dim.value}%`, margin + 5, yPos);
        yPos += 5;
        const implLines = doc.splitTextToSize(dim.implication, pageWidth - 2 * margin - 10);
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text(implLines, margin + 10, yPos);
        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        yPos += implLines.length * 5 + 5;
      });
      yPos += 5;
    });

    // Footer with brand colors
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);

      // Footer bar with dynamic colors
      if (isFootball) {
        doc.setFillColor(220, 38, 38); // Red
      } else {
        doc.setFillColor(147, 51, 234); // Purple
      }
      doc.rect(0, pageHeight - 15, pageWidth * 0.5, 15, 'F');
      doc.setFillColor(34, 197, 94); // Green
      doc.rect(pageWidth * 0.5, pageHeight - 15, pageWidth * 0.5, 15, 'F');

      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(255, 255, 255);
      doc.text(`${APP_CONFIG.name.toUpperCase()} • ${new Date().toLocaleDateString()} • Page ${i}/${totalPages}`, pageWidth / 2, pageHeight - 8, { align: 'center' });
    }

    const filename = APP_CONFIG.name.toLowerCase().replace(/\s+/g, '-');
    doc.save(`${filename}-${report.title.toLowerCase().replace(/\s+/g, '-')}.pdf`);
  };

  return (
    <div className="min-h-screen text-white font-inter selection:bg-purple-500 selection:text-white bg-gradient-to-br from-black via-purple-950/20 to-black">
      {/* Login/Signup Form */}
      {showLoginForm && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="max-w-md w-full glass p-12 rounded-[3.5rem] border-white/10">
            <div className="flex flex-col gap-8">
              <div className="text-center space-y-2">
                <h3 className="text-4xl font-black uppercase tracking-tighter text-white">
                  {isScoutProfile ? (isSignUp ? t.createAccount : t.login) : 'Login'}
                </h3>
                <p className="text-white/60 text-sm font-bold uppercase tracking-wider">
                  {isScoutProfile ? (isSignUp ? t.signupPrompt : t.loginPrompt) : 'Sign in with X (Twitter)'}
                </p>
              </div>

              {/* Scout Profile: Email Auth */}
              {isScoutProfile ? (
                <>
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    if (isSignUp) {
                      handleSignUp(loginEmail, loginPassword, loginName);
                    } else {
                      handleLogin(loginEmail, loginPassword);
                    }
                  }} className="space-y-4">
                    {isSignUp && (
                      <div>
                        <label className="text-xs font-black uppercase tracking-wider text-white/60 mb-2 block">
                          {t.name}
                        </label>
                        <input
                          type="text"
                          value={loginName}
                          onChange={(e) => setLoginName(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-bold focus:outline-none focus:border-red-500/50 transition-colors"
                          placeholder={t.yourName}
                          required
                        />
                      </div>
                    )}

                    <div>
                      <label className="text-xs font-black uppercase tracking-wider text-white/60 mb-2 block">
                        {t.email}
                      </label>
                      <input
                        type="email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-bold focus:outline-none focus:border-red-500/50 transition-colors"
                        placeholder="email@example.com"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-xs font-black uppercase tracking-wider text-white/60 mb-2 block">
                        {t.password}
                      </label>
                      <input
                        type="password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-bold focus:outline-none focus:border-red-500/50 transition-colors"
                        placeholder="••••••••"
                        required
                        minLength={6}
                      />
                    </div>

                    <button
                      type="submit"
                      className={`w-full bg-gradient-to-r ${colors.bgPrimary} ${colors.gradientTo} text-white py-4 rounded-xl font-black uppercase text-sm tracking-[0.2em] shadow-xl ${colors.shadowPrimary} hover:scale-[1.02] transition-all`}
                    >
                      {isSignUp ? t.createAccount : t.enterButton}
                    </button>
                  </form>

                  <div className="text-center">
                    <button
                      onClick={() => setIsSignUp(!isSignUp)}
                      className="text-sm text-white/60 hover:text-white font-bold uppercase tracking-wider transition-colors"
                    >
                      {isSignUp ? t.alreadyHaveAccount : t.dontHaveAccount}
                    </button>
                  </div>
                </>
              ) : (
                /* Protocol Persona: Twitter OAuth Only */
                <div className="space-y-4">
                  <button
                    onClick={handleTwitterLogin}
                    className="w-full bg-[#1DA1F2] text-white py-4 rounded-xl font-black uppercase text-sm tracking-[0.2em] shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
                  >
                    <Twitter className="w-5 h-5" />
                    Sign in with X
                  </button>
                </div>
              )}

              <div className="flex gap-4">
                <button
                  onClick={enterDemoMode}
                  className="flex-1 bg-white/5 border border-white/10 py-4 rounded-xl font-black uppercase text-xs tracking-widest hover:bg-white/10 transition-all text-white"
                >
                  {t.demoMode}
                </button>
                <button
                  onClick={() => {
                    setShowLoginForm(false);
                    setLoginEmail('');
                    setLoginPassword('');
                    setLoginName('');
                    setIsSignUp(false);
                  }}
                  className="px-6 bg-white/5 border border-white/10 py-4 rounded-xl font-black uppercase text-xs tracking-widest text-white hover:bg-white/10 transition-all"
                >
                  {t.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Email Capture for PDF Download */}
      {showEmailCapture && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="max-w-md w-full glass p-12 rounded-[3.5rem] border-white/10">
            <div className="flex flex-col gap-8">
              <div className="text-center space-y-2">
                <FileText className={`w-16 h-16 mx-auto ${colors.textPrimary}`} />
                <h3 className="text-4xl font-black uppercase tracking-tighter text-white">
                  {t.downloadPDFTitle}
                </h3>
                <p className="text-white/60 text-sm font-bold uppercase tracking-wider">
                  {t.enterEmailForReport}
                </p>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                if (pdfEmail && pdfEmail.includes('@')) {
                  setEmailCaptureError(null);
                  setShowEmailCapture(false);
                  // Proceed with PDF download
                  generatePDF();
                } else {
                  setEmailCaptureError('Please enter a valid email address');
                }
              }} className="space-y-4">
                <div>
                  <label className="text-xs font-black uppercase tracking-wider text-white/60 mb-2 block">
                    {t.emailAddress}
                  </label>
                  <input
                    type="email"
                    value={pdfEmail}
                    onChange={(e) => setPdfEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-bold focus:outline-none focus:border-purple-500/50 transition-colors"
                    placeholder={t.yourEmail}
                    required
                    autoFocus
                  />
                </div>

                {emailCaptureError && (
                  <div className="text-red-400 text-sm font-bold text-center">
                    {emailCaptureError}
                  </div>
                )}

                <button
                  type="submit"
                  className={`w-full bg-gradient-to-r ${colors.bgPrimary} ${colors.gradientTo} text-white py-4 rounded-xl font-black uppercase text-sm tracking-[0.2em] shadow-xl ${colors.shadowPrimary} hover:scale-[1.02] transition-all`}
                >
                  {t.downloadPDFButton}
                </button>
              </form>

              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setShowEmailCapture(false);
                    setPdfEmail('');
                    setEmailCaptureError(null);
                  }}
                  className="w-full bg-white/5 border border-white/10 py-4 rounded-xl font-black uppercase text-xs tracking-widest text-white hover:bg-white/10 transition-all"
                >
                  {t.cancel}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Repair Protocol UI */}
      {showRepairProtocol && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-3xl flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="max-w-2xl w-full glass p-12 rounded-[3.5rem] border-purple-500/30">
            <div className="flex flex-col items-center text-center gap-8">
              <div className="w-24 h-24 bg-purple-500/10 rounded-full flex items-center justify-center border border-purple-500/20">
                <ShieldCheck className="w-12 h-12 text-purple-500" />
              </div>
              <div className="space-y-2">
                <h3 className="text-5xl font-black uppercase tracking-tighter text-white">
                  {repairType === 'email' ? 'Email Permission Required' : 'Repair Protocol Required'}
                </h3>
                <p className="text-white font-bold max-w-md mx-auto leading-relaxed uppercase text-sm tracking-wider opacity-70">
                  {repairType === 'email'
                    ? 'X (Twitter) is not sharing your email. Supabase requires this for auth.'
                    : 'Supabase Auth Provider (X) is currently disabled.'}
                </p>
              </div>

              <div className="w-full space-y-4 text-left">
                {repairType === 'email' ? (
                  <>
                    <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex gap-4 items-center">
                      <span className="w-8 h-8 rounded-full bg-white text-black text-sm font-black flex items-center justify-center">1</span>
                      <span className="text-sm font-black uppercase tracking-tight text-white">Go to X Developer Portal &gt; Your App &gt; Settings</span>
                    </div>
                    <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex gap-4 items-center">
                      <span className="w-8 h-8 rounded-full bg-white text-black text-sm font-black flex items-center justify-center">2</span>
                      <span className="text-sm font-black uppercase tracking-tight text-white">Click 'Edit' under User Authentication Settings</span>
                    </div>
                    <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex gap-4 items-center">
                      <span className="w-8 h-8 rounded-full bg-white text-black text-sm font-black flex items-center justify-center">3</span>
                      <span className="text-sm font-black uppercase tracking-tight text-white">Check the box: "Request email from users"</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex gap-4 items-center">
                      <span className="w-8 h-8 rounded-full bg-white text-black text-sm font-black flex items-center justify-center">1</span>
                      <span className="text-sm font-black uppercase tracking-tight text-white">Enable 'Twitter' in Supabase &gt; Auth &gt; Providers</span>
                    </div>
                    <div className="bg-white/5 p-6 rounded-2xl border border-white/10 flex gap-4 items-center">
                      <span className="w-8 h-8 rounded-full bg-white text-black text-sm font-black flex items-center justify-center">2</span>
                      <span className="text-sm font-black uppercase tracking-tight text-white">Paste API Keys from X Developer Portal</span>
                    </div>
                  </>
                )}
              </div>

              <div className="flex flex-col w-full gap-4 pt-4">
                <button onClick={() => window.open(repairType === 'email' ? 'https://developer.x.com/en/portal/dashboard' : 'https://supabase.com/dashboard', '_blank')} className="bg-gradient-to-r from-purple-600 to-green-400 text-white py-5 rounded-2xl font-black uppercase text-sm tracking-[0.2em] flex items-center justify-center gap-3 shadow-lg shadow-purple-500/30">
                  Open Dashboard <ExternalLink className="w-5 h-5" />
                </button>
                <div className="flex gap-4">
                  <button onClick={enterDemoMode} className="flex-1 bg-white/5 border border-white/10 py-5 rounded-2xl font-black uppercase text-sm tracking-widest hover:bg-white/10 transition-all text-white">
                    Skip to Demo Mode
                  </button>
                  <button onClick={() => setShowRepairProtocol(false)} className="px-8 bg-white/5 border border-white/10 py-5 rounded-2xl font-black uppercase text-sm tracking-widest text-white">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Health Status Dashboard */}
      <div className="fixed bottom-6 left-6 z-40 hidden md:flex items-center gap-6 glass px-6 py-3 rounded-full border-white/5">
        <div className="flex items-center gap-2">
          <Cpu className={`w-4 h-4 ${aiStatus === 'online' ? 'text-green-400' : colors.textPrimary}`} />
          <span className="text-xs font-black uppercase tracking-widest text-white opacity-60">{t.aiStatus}: {aiStatus === 'online' ? t.online : aiStatus === 'offline' ? t.offline : t.checking}</span>
        </div>
        <div className="flex items-center gap-2">
          <Database className={`w-4 h-4 ${dbStatus === 'connected' ? 'text-green-400' : colors.textPrimary}`} />
          <span className="text-xs font-black uppercase tracking-widest text-white opacity-60">{t.dbStatus}: {dbStatus === 'connected' ? t.connected : dbStatus === 'error' ? t.error : t.checking}</span>
        </div>
        {isDemoMode && (
          <div className="flex items-center gap-2 px-3 py-1 bg-amber-500/10 rounded-full border border-amber-500/20">
            <Terminal className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-black uppercase tracking-widest text-amber-500">{t.demoModeLabel}</span>
          </div>
        )}
      </div>

      <header className={`fixed top-0 inset-x-0 z-50 glass border-b ${colors.borderPrimaryLight} px-8 py-4 flex items-center justify-between`}>
        <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setCurrentStep('landing')}>
          <Zap className={`bg-gradient-to-br ${colors.gradientFrom} ${colors.gradientTo} text-white p-2 rounded-xl group-hover:scale-110 transition-transform ${colors.shadowPrimary} shadow-[0_0_15px]`} />
          <h1 className={`text-3xl font-black tracking-tighter bg-gradient-to-r ${colors.gradientFrom} ${colors.gradientTo} bg-clip-text text-transparent`}>{APP_CONFIG.name.toUpperCase()}</h1>
        </div>
        <div className="flex items-center gap-4">
          {APP_CONFIG.version === 'football' && <LanguageSelector />}
          {user ? (
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-1 pr-4 rounded-full hover:bg-white/10 transition-all cursor-pointer" onClick={() => {supabase.auth.signOut(); setUser(null); setIsDemoMode(false);}}>
              <img src={user.pfp} className="w-10 h-10 rounded-full border border-white/10" alt="PFP" />
              <span className="text-sm font-black hidden md:inline tracking-tight text-white">@{user.handle}</span>
            </div>
          ) : (
            <button onClick={() => setShowLoginForm(true)} className={`bg-gradient-to-r ${colors.bgPrimary} ${colors.gradientTo} text-white px-6 py-2.5 rounded-full font-black text-sm uppercase flex items-center gap-2 hover:scale-105 transition-all shadow-lg ${colors.shadowPrimary}`}>
              <MailWarning className="w-4 h-4" /> {t.login}
            </button>
          )}
        </div>
      </header>

      {paymentError && (
        <div className={`fixed top-24 left-1/2 -translate-x-1/2 z-[60] ${colors.bgPrimary}/90 backdrop-blur-md text-white px-8 py-5 rounded-2xl shadow-2xl flex items-center gap-4 animate-in slide-in-from-top-4`}>
          <AlertCircle className="w-6 h-6" />
          <span className="text-sm font-black uppercase tracking-widest">{paymentError}</span>
          <button onClick={() => setPaymentError(null)} className="ml-4 opacity-50 hover:opacity-100"><X className="w-5 h-5" /></button>
        </div>
      )}

      <main className="pt-32 pb-20 px-8 max-w-7xl mx-auto">
        {currentStep === 'landing' && (
          <div className="flex flex-col items-center py-20 gap-32">
            <div className="flex flex-col items-center text-center gap-10 px-4">
              <div className={`bg-gradient-to-r ${colors.gradientFromLight} ${colors.gradientToLight} border ${colors.borderPrimary} px-5 py-2 rounded-full text-white text-xs font-black uppercase tracking-[0.3em] animate-pulse`}>
                Football Intelligence Standard v1.0
              </div>
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter leading-tight md:leading-[0.9] max-w-6xl px-4">
                {t.taglineYouth} <br/><span className="text-red-500 italic">{t.taglineAdult}</span>
              </h2>
              <p className="text-xl text-white max-w-2xl font-bold leading-relaxed opacity-80">
                {t.descriptionFootball}
              </p>
              {user ? (
                <div className="flex flex-col gap-3 mt-4">
                  <div className="flex flex-col sm:flex-row gap-5">
                    <button onClick={startScanning} className={`bg-gradient-to-r ${colors.bgPrimary} ${colors.gradientTo} text-white px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl ${colors.shadowPrimary} hover:scale-105 active:scale-95 transition-all flex items-center gap-3`}>
                      {APP_CONFIG.terminology.scanButton} <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                  {user.isPro ? (
                    <p className="text-sm text-green-400 font-semibold">
                      ✓ Teste gratuito disponível ({1 - pastReports.length} restante)
                    </p>
                  ) : (
                    <p className="text-sm text-yellow-400 font-semibold">
                      ⚠ Teste gratuito utilizado. Contacte-nos para mais avaliações.
                    </p>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center gap-6 mt-4">
                  <button onClick={() => setShowLoginForm(true)} className={`bg-gradient-to-r ${colors.bgPrimary} ${colors.gradientTo} text-white px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl ${colors.shadowPrimary} hover:scale-105 active:scale-95 transition-all flex items-center gap-3`}>
                    <MailWarning className="w-5 h-5" /> {t.login} / {t.createAccount}
                  </button>
                  <p className="text-sm text-white/60">{t.loginToStart}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {currentStep === 'roleSelection' && (
          <div className="flex flex-col items-center py-20 gap-12 animate-in fade-in duration-500">
            {/* For football version, show category selection first if not selected */}
            {APP_CONFIG.version === 'football' && !selectedCategory ? (
              <>
                <div className="text-center space-y-4 max-w-3xl">
                  <div className={`bg-gradient-to-r ${colors.gradientFromLight} ${colors.gradientToLight} border ${colors.borderPrimary} px-5 py-2 rounded-full text-white text-xs font-black uppercase tracking-[0.3em] inline-block`}>
                    {t.step} 1 {t.stepOf} 3
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white">
                    {t.selectCategory}
                  </h2>
                  <p className="text-lg text-white/70 font-bold">
                    {t.categoryPrompt}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl w-full">
                  <button
                    onClick={() => setSelectedCategory('player')}
                    className={`glass p-10 rounded-2xl border-white/10 ${colors.hoverBorderPrimary} hover:bg-white/10 transition-all group hover:scale-[1.02] active:scale-[0.98]`}
                  >
                    <div className="flex flex-col items-center text-center gap-4">
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${colors.gradientFromLight} ${colors.gradientToLight} flex items-center justify-center ${colors.hoverGradientFrom} ${colors.hoverGradientTo} transition-all`}>
                        <Target className={`w-8 h-8 ${colors.textPrimary} ${colors.hoverTextPrimary}`} />
                      </div>
                      <h3 className="text-2xl font-black uppercase tracking-tight text-white">
                        {t.player}
                      </h3>
                      <p className="text-sm text-white/60 font-bold">
                        {t.onFieldPositions}
                      </p>
                    </div>
                  </button>

                  <button
                    onClick={() => setSelectedCategory('staff')}
                    className={`glass p-10 rounded-2xl border-white/10 ${colors.hoverBorderPrimary} hover:bg-white/10 transition-all group hover:scale-[1.02] active:scale-[0.98]`}
                  >
                    <div className="flex flex-col items-center text-center gap-4">
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${colors.gradientFromLight} ${colors.gradientToLight} flex items-center justify-center ${colors.hoverGradientFrom} ${colors.hoverGradientTo} transition-all`}>
                        <Clipboard className={`w-8 h-8 ${colors.textPrimary} ${colors.hoverTextPrimary}`} />
                      </div>
                      <h3 className="text-2xl font-black uppercase tracking-tight text-white">
                        {t.technicalStaff}
                      </h3>
                      <p className="text-sm text-white/60 font-bold">
                        {t.coachingRoles}
                      </p>
                    </div>
                  </button>
                </div>

                <button
                  onClick={() => setCurrentStep('landing')}
                  className="mt-4 text-white/60 hover:text-white font-bold uppercase text-sm tracking-widest transition-colors"
                >
                  {t.back}
                </button>
              </>
            ) : (
              /* Show role selection (filtered by category for football) */
              <>
                <div className="text-center space-y-4 max-w-3xl">
                  <div className={`bg-gradient-to-r ${colors.gradientFromLight} ${colors.gradientToLight} border ${colors.borderPrimary} px-5 py-2 rounded-full text-white text-xs font-black uppercase tracking-[0.3em] inline-block`}>
                    {t.step} {APP_CONFIG.version === 'football' && selectedCategory ? `2 ${t.stepOf} 3` : `1 ${t.stepOf} 2`}
                  </div>
                  <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white">
                    {selectedCategory === 'player' ? t.selectPosition : selectedCategory === 'staff' ? t.selectRole : APP_CONFIG.terminology.roleLabel}
                  </h2>
                  <p className="text-lg text-white/70 font-bold">
                    {selectedCategory === 'player'
                      ? t.choosePlayingPosition
                      : selectedCategory === 'staff'
                      ? t.chooseTechnicalRole
                      : APP_CONFIG.terminology.rolePrompt}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl w-full">
                  {APP_CONFIG.roles
                    .filter(role => !selectedCategory || role.category === selectedCategory)
                    .map((role) => {
                      const IconComponent = iconMap[role.icon] || Target;
                      return (
                        <button
                          key={role.name}
                          onClick={() => handleRoleSelection(role.name)}
                          className={`glass p-6 rounded-2xl border-white/10 ${colors.hoverBorderPrimary} hover:bg-white/10 transition-all group hover:scale-[1.02] active:scale-[0.98]`}
                        >
                          <div className="flex flex-col items-center text-center gap-3">
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors.gradientFromLight} ${colors.gradientToLight} flex items-center justify-center ${colors.hoverGradientFrom} ${colors.hoverGradientTo} transition-all`}>
                              <IconComponent className={`w-6 h-6 ${colors.textPrimary} ${colors.hoverTextPrimary}`} />
                            </div>
                            <h3 className="text-base font-black uppercase tracking-tight text-white">
                              {translatePositionName(role.name)}
                            </h3>
                            <p className="text-xs text-white/60 font-bold">
                              {translateRoleDescription(role.name)}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                </div>

                <button
                  onClick={() => {
                    if (APP_CONFIG.version === 'football' && selectedCategory) {
                      setSelectedCategory(null);
                    } else {
                      setCurrentStep('landing');
                    }
                  }}
                  className="mt-4 text-white/60 hover:text-white font-bold uppercase text-sm tracking-widest transition-colors"
                >
                  {t.back}
                </button>
              </>
            )}
          </div>
        )}

        {currentStep === 'ageSelection' && (
          <div className="flex flex-col items-center py-20 gap-12 animate-in fade-in duration-500">
            <div className="text-center space-y-4 max-w-3xl">
              <div className={`bg-gradient-to-r ${colors.gradientFromLight} ${colors.gradientToLight} border ${colors.borderPrimary} px-5 py-2 rounded-full text-white text-xs font-black uppercase tracking-[0.3em] inline-block`}>
                {t.step} 3 {t.stepOf} 3
              </div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white">
                {t.whatsYourAge}
              </h2>
              <p className="text-lg text-white/70 font-bold">
                {t.ageHelpText}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl w-full">
              <button
                onClick={() => handleAgeSelection(16)}
                className={`glass p-10 rounded-2xl border-white/10 ${colors.hoverBorderPrimary} hover:bg-white/10 transition-all group hover:scale-[1.02] active:scale-[0.98]`}
              >
                <div className="flex flex-col items-center text-center gap-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${colors.gradientFromLight} ${colors.gradientToLight} flex items-center justify-center ${colors.hoverGradientFrom} ${colors.hoverGradientTo} transition-all`}>
                    <Users className={`w-8 h-8 ${colors.textPrimary} ${colors.hoverTextPrimary}`} />
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white">
                    {t.youthCategory}
                  </h3>
                  <p className="text-sm text-white/60 font-bold">
                    {t.youthDescription}
                  </p>
                </div>
              </button>

              <button
                onClick={() => handleAgeSelection(22)}
                className={`glass p-10 rounded-2xl border-white/10 ${colors.hoverBorderPrimary} hover:bg-white/10 transition-all group hover:scale-[1.02] active:scale-[0.98]`}
              >
                <div className="flex flex-col items-center text-center gap-4">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${colors.gradientFromLight} ${colors.gradientToLight} flex items-center justify-center ${colors.hoverGradientFrom} ${colors.hoverGradientTo} transition-all`}>
                    <Star className={`w-8 h-8 ${colors.textPrimary} ${colors.hoverTextPrimary}`} />
                  </div>
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white">
                    {t.seniorCategory}
                  </h3>
                  <p className="text-sm text-white/60 font-bold">
                    {t.seniorDescription}
                  </p>
                </div>
              </button>
            </div>

            <button
              onClick={() => setCurrentStep('roleSelection')}
              className="mt-4 text-white/60 hover:text-white font-bold uppercase text-sm tracking-widest transition-colors"
            >
              {t.back}
            </button>
          </div>
        )}

        {currentStep === 'scanning' && (
          <div className="flex flex-col items-center justify-center py-40 gap-10 scanning-animation relative min-h-[50vh]">
            <Scan className="w-16 h-16 text-white animate-pulse" />
            <h3 className="text-2xl font-black uppercase tracking-[0.4em] text-center text-white">Calibrating Cognitive Sensors</h3>
            <div className="max-w-xs w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className={`h-full bg-gradient-to-r ${colors.gradientFrom} ${colors.gradientTo} transition-all duration-300 ease-out ${colors.shadowPrimary} shadow-[0_0_15px]`} style={{ width: `${scanProgress}%` }}></div>
            </div>
          </div>
        )}

        {currentStep === 'assessment' && (() => {
          const currentAssessment = randomizedAssessments[activeAssessmentIndex];
          const currentQuestion = currentAssessment.questions[activeQuestionIndex];
          const totalQuestions = randomizedAssessments.reduce((acc, a) => acc + a.questions.length, 0);
          const completedQuestions = Object.keys(answers).length;
          const isLastQuestionInAssessment = activeQuestionIndex === currentAssessment.questions.length - 1;
          const isLastAssessment = activeAssessmentIndex === randomizedAssessments.length - 1;
          const allQuestionsAnswered = completedQuestions === totalQuestions;

          return (
            <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-500">
              {/* Assessment Name - Always Visible */}
              <div className={`text-center bg-gradient-to-r ${colors.gradientFromLight} ${colors.gradientToLight} border ${colors.borderPrimary} py-4 px-6 rounded-xl`}>
                <h2 className="text-2xl font-black uppercase tracking-tight text-white">{currentAssessment.fullName}</h2>
                <p className="text-sm text-white/60 mt-1">{t.question} {activeQuestionIndex + 1} {t.of} {currentAssessment.questions.length}</p>
              </div>

              {/* Progress Bar */}
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                  <div className={`h-full bg-gradient-to-r ${colors.gradientFrom} ${colors.gradientTo} transition-all duration-500`} style={{ width: `${(completedQuestions / totalQuestions) * 100}%` }}></div>
                </div>
                <span className="text-xs font-black text-white/70 whitespace-nowrap">{completedQuestions} / {totalQuestions}</span>
              </div>

              <div key={currentQuestion.id} className="glass p-8 rounded-xl border-white/10">
                <p className="text-2xl font-black mb-6 leading-snug text-white">{getQuestionText(currentQuestion)}</p>
                <div className="grid gap-3">
                  {currentQuestion.options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(currentQuestion.id, opt.value)}
                      className={`p-4 rounded-xl text-left transition-all border font-bold uppercase text-sm tracking-wide ${
                        answers[currentQuestion.id] === opt.value
                          ? `bg-gradient-to-r ${colors.bgPrimary} ${colors.gradientTo} ${colors.borderPrimary.replace('border-', 'border-')} text-white scale-[1.02] shadow-xl ${colors.shadowPrimary}`
                          : `bg-white/5 border-white/10 ${colors.hoverBorderPrimary} hover:bg-white/10 text-white hover:scale-[1.01]`
                      }`}
                    >
                      {getOptionText(opt)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}

        {currentStep === 'results' && (
          <div className="space-y-20 animate-in fade-in duration-1000">
            {isGenerating ? (
               <div className="flex flex-col items-center justify-center py-40 gap-8">
                <RefreshCw className="w-14 h-14 text-white animate-spin opacity-30" />
                <h3 className="text-2xl font-black uppercase tracking-[0.5em] animate-pulse text-white">{t.synthesizing}</h3>
                <p className="text-sm text-white font-bold tracking-[0.2em] uppercase opacity-60">{t.processingVectors}</p>
               </div>
            ) : report && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                <div className="lg:col-span-5">
                  <div className="sticky top-32 space-y-8">
                    <div ref={cardRef} className={`aspect-[4/5] p-10 flex flex-col justify-between shadow-2xl border ${colors.borderPrimary} bg-gradient-to-br ${APP_CONFIG.version === 'football' ? 'from-red-900/90 via-slate-900/95 to-green-900/80' : 'from-purple-900/90 via-slate-900/95 to-green-900/80'} relative overflow-hidden`}>
                       <div className={`absolute top-0 right-0 w-96 h-96 bg-gradient-to-br ${APP_CONFIG.version === 'football' ? 'from-red-600/30' : 'from-purple-600/30'} to-green-400/20 blur-[120px] rounded-full -mr-32 -mt-32`}></div>
                       <div className={`absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-green-600/30 ${APP_CONFIG.version === 'football' ? 'to-red-400/20' : 'to-purple-400/20'} blur-[120px] rounded-full -ml-32 -mb-32`}></div>
                       <div className="flex justify-end items-start relative z-10">
                         <div className="text-xs font-mono font-black opacity-40 uppercase tracking-widest text-white">#{currentReportNumber}</div>
                       </div>
                       <div className="flex flex-col items-center text-center gap-6 relative z-10">
                          <div className="flex flex-col items-center gap-3">
                            <div className="relative">
                              <img src={user?.pfp} crossOrigin="anonymous" className="w-36 h-36 rounded-full border-4 border-white/10 shadow-2xl object-cover" alt="EGO" style={{imageRendering: '-webkit-optimize-contrast'}} />
                              <Crown className="absolute -top-1 -right-1 w-9 h-9 text-amber-500 drop-shadow-lg" />
                            </div>
                            <p className="text-sm font-bold text-white/70">@{user?.handle}</p>
                          </div>
                          <h4 className="text-5xl font-black uppercase tracking-tighter leading-none text-white">{report.title}</h4>
                          {(() => {
                            const predominantTrait = getPredominantTrait();
                            return predominantTrait ? (
                              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${colors.gradientFromLight} ${colors.gradientToLight} border ${colors.borderPrimary}`}>
                                <Sparkles className={`w-4 h-4 ${colors.textPrimary}`} />
                                <span className="text-xs font-black uppercase tracking-wider text-white">
                                  {predominantTrait.name} {Math.round(predominantTrait.value)}%
                                </span>
                              </div>
                            ) : (
                              <p className="text-sm font-bold text-white uppercase tracking-[0.3em] opacity-60">
                                {t.profileValidated}
                              </p>
                            );
                          })()}
                       </div>
                       <div className="bg-white/5 p-5 rounded-2xl border border-white/5 text-center italic text-base font-medium text-white">"{(report as any).footballPersona || report.cryptoPersona}"</div>
                       <div className="border-t border-white/10 pt-6"></div>
                    </div>
                    <div className="grid gap-3">
                      <button onClick={() => toPng(cardRef.current!, { pixelRatio: 3, quality: 1.0 }).then(u => { const l = document.createElement('a'); l.download='ego-scan-card.png'; l.href=u; l.click(); })} className={`w-full bg-gradient-to-r ${colors.bgPrimary} ${colors.gradientTo} text-white py-4 rounded-xl font-black uppercase text-sm tracking-[0.3em] shadow-xl ${colors.shadowPrimary} hover:scale-[1.02] transition-all flex items-center justify-center gap-3`}><Download className="w-5 h-5" /> {t.downloadCard}</button>
                      <button onClick={downloadPDF} className={`w-full bg-gradient-to-r ${colors.bgPrimary} ${colors.gradientTo} text-white py-4 rounded-xl font-black uppercase text-sm tracking-[0.3em] shadow-xl ${colors.shadowPrimary} hover:scale-[1.02] transition-all flex items-center justify-center gap-3`}><FileText className="w-5 h-5" /> {t.downloadPDFReport}</button>
                      <button onClick={shareToX} className="w-full bg-[#1DA1F2] text-white py-4 rounded-xl font-black uppercase text-sm tracking-[0.3em] shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3"><Twitter className="w-5 h-5 fill-current" /> {t.blastToX}</button>
                      <button onClick={() => setCurrentStep('landing')} className={`w-full bg-white/5 border ${colors.borderPrimary} py-4 rounded-xl font-black uppercase text-sm tracking-[0.3em] hover:${colors.bgPrimaryLight} transition-all text-white`}>{t.backToHome}</button>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-7 space-y-8 md:space-y-12">
                   <div className="glass p-6 md:p-12 lg:p-14 rounded-3xl md:rounded-[4rem] border-white/10 shadow-2xl bg-slate-900/60 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-600/10 to-green-400/10 blur-[100px] rounded-full"></div>
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-10">
                          <div className="relative">
                            <Brain className="w-8 h-8 md:w-12 md:h-12 text-purple-400" />
                            <Activity className="w-4 h-4 md:w-6 md:h-6 text-green-400 absolute -bottom-1 -right-1 animate-pulse" />
                          </div>
                          <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">{t.strategicReport}</h3>
                        </div>
                        <p className="text-xl md:text-3xl font-black leading-relaxed italic mb-8 md:mb-12 text-white opacity-95">"{report.summary}"</p>
                      </div>
                      <div className="space-y-6">
                        <div className="bg-gradient-to-r from-green-500/10 to-green-400/5 border border-green-400/30 p-6 md:p-8 rounded-2xl">
                           <h5 className="text-xs md:text-sm font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-green-400 mb-4">{t.coreStrengths}</h5>
                           <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs md:text-sm font-bold uppercase text-white opacity-90">
                             {report.strengths.map((s,i) => <li key={i} className="flex gap-2"><span className="text-green-400">•</span> <span>{s}</span></li>)}
                           </ul>
                        </div>
                        <div className="bg-gradient-to-r from-purple-500/10 to-purple-600/5 border border-purple-500/30 p-6 md:p-8 rounded-2xl">
                           <h5 className="text-xs md:text-sm font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-purple-400 mb-4">{t.potentialRisks}</h5>
                           <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs md:text-sm font-bold uppercase text-white opacity-90">
                             {report.risks.map((r,i) => <li key={i} className="flex gap-2"><span className="text-purple-400">•</span> <span>{r}</span></li>)}
                           </ul>
                        </div>
                        <div className="bg-gradient-to-r from-amber-500/10 to-orange-400/5 border border-amber-400/30 p-6 md:p-8 rounded-2xl">
                           <h5 className="text-xs md:text-sm font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-amber-400 mb-4">{t.developmentAreas}</h5>
                           <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs md:text-sm font-bold uppercase text-white opacity-90">
                             {report.recommendations.map((rec,i) => <li key={i} className="flex gap-2"><span className="text-amber-400">•</span> <span>{rec}</span></li>)}
                           </ul>
                        </div>
                      </div>
                   </div>

                   <div className="grid md:grid-cols-1 gap-6 md:gap-8">
                      {report.analysis.map((cat, i) => (
                        <div key={i} className="glass p-6 md:p-10 rounded-2xl md:rounded-[3rem] border-white/10 space-y-6 md:space-y-8 relative overflow-hidden">
                           <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-500/5 to-transparent blur-3xl"></div>
                           <div className="relative z-10">
                             <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                               <div className="flex items-center gap-2 md:gap-3">
                                 <Waves className="w-5 h-5 md:w-6 md:h-6 text-purple-400" />
                                 <h5 className="text-sm md:text-base font-black text-white uppercase tracking-[0.2em] md:tracking-[0.3em]">{cat.category}</h5>
                               </div>
                               <span className="text-base md:text-lg font-black uppercase tracking-tight md:tracking-tighter bg-gradient-to-r from-purple-400 to-green-400 bg-clip-text text-transparent">{cat.result}</span>
                             </div>
                             <p className="text-base md:text-lg font-bold text-white opacity-80 italic mb-6">"{cat.summary}"</p>
                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                               {cat.dimensions.map((dim, j) => (
                                 <div key={j} className="bg-white/5 p-4 md:p-6 rounded-xl md:rounded-2xl border border-white/10 space-y-3 md:space-y-4 hover:border-purple-500/30 transition-all group">
                                   <div className="flex justify-between items-start">
                                     <span className="text-xs font-black uppercase tracking-wide md:tracking-wider text-white/60 group-hover:text-white/80 transition-colors">{dim.label}</span>
                                     <CircleDot className="w-3 h-3 md:w-4 md:h-4 text-green-400 opacity-50 group-hover:opacity-100 transition-opacity" />
                                   </div>
                                   <div className="flex items-end gap-2 md:gap-3">
                                     <span className="text-3xl md:text-4xl font-black text-white">{dim.value}</span>
                                     <span className="text-base md:text-lg font-black text-white/40 mb-0.5 md:mb-1">%</span>
                                   </div>
                                   <div className="h-1.5 md:h-2 w-full bg-white/5 rounded-full overflow-hidden">
                                     <div className="h-full bg-gradient-to-r from-purple-500 via-purple-400 to-green-400 transition-all duration-1000" style={{ width: `${dim.value}%` }}></div>
                                   </div>
                                   <p className="text-xs font-medium text-white/70 leading-relaxed">{dim.implication}</p>
                                 </div>
                               ))}
                             </div>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
      
      <footer className="mt-40 border-t border-purple-500/20 py-16 px-8 text-center glass opacity-60">
        <p className="text-sm font-black uppercase tracking-[0.4em] bg-gradient-to-r from-purple-400 to-green-400 bg-clip-text text-transparent">
          © 2026 {APP_CONFIG.name.toUpperCase()} • POWERED BY {APP_CONFIG.version === 'football' ? 'SPORTRAIL' : 'SOLFRATER'}
        </p>
      </footer>
    </div>
  );
};

export default App;
