import { useState } from "react";

// TODO: Integrar con API real de BetterMe para datos de usuarios
// TODO: Implementar autenticación real con OAuth
// TODO: Agregar planes de ejercicio reales desde base de datos

const COLORS = {
  primary: "#FF6B35",       // TODO: Verificar color exacto de marca BetterMe
  primaryDark: "#E55A25",
  secondary: "#2D2D2D",
  accent: "#FFD700",
  background: "#F8F9FA",
  cardBg: "#FFFFFF",
  textPrimary: "#1A1A1A",
  textSecondary: "#6B7280",
  textLight: "#9CA3AF",
  success: "#22C55E",
  border: "#E5E7EB",
  gradient1: "#FF6B35",
  gradient2: "#FF8C5A",
};

const workouts = [
  { id: 1, title: "Quema de Grasa", duration: "30 min", level: "Principiante", calories: 250, icon: "🔥", color: "#FF6B35" },
  { id: 2, title: "Yoga Matutino", duration: "20 min", level: "Todos", calories: 120, icon: "🧘", color: "#8B5CF6" },
  { id: 3, title: "HIIT Intenso", duration: "25 min", level: "Avanzado", calories: 380, icon: "⚡", color: "#EF4444" },
  { id: 4, title: "Cardio Suave", duration: "40 min", level: "Principiante", calories: 200, icon: "🚶", color: "#3B82F6" },
  { id: 5, title: "Fuerza Core", duration: "35 min", level: "Intermedio", calories: 300, icon: "💪", color: "#10B981" },
  { id: 6, title: "Pilates", duration: "45 min", level: "Todos", calories: 180, icon: "🌿", color: "#F59E0B" },
];

const meals = [
  { id: 1, name: "Desayuno Proteico", calories: 420, time: "08:00", icon: "🥗", macros: { prot: 32, carb: 28, fat: 14 } },
  { id: 2, name: "Almuerzo Saludable", calories: 580, time: "13:00", icon: "🍗", macros: { prot: 45, carb: 42, fat: 18 } },
  { id: 3, name: "Snack de Tarde", calories: 180, time: "16:00", icon: "🍎", macros: { prot: 8, carb: 22, fat: 6 } },
  { id: 4, name: "Cena Ligera", calories: 380, time: "20:00", icon: "🥦", macros: { prot: 28, carb: 35, fat: 12 } },
];

const progressData = [
  { day: "L", value: 65 },
  { day: "M", value: 72 },
  { day: "X", value: 68 },
  { day: "J", value: 80 },
  { day: "V", value: 75 },
  { day: "S", value: 85 },
  { day: "D", value: 90 },
];

const onboardingSlides = [
  {
    icon: "🏋️",
    title: "Entrena Inteligente",
    subtitle: "Rutinas personalizadas adaptadas a tu cuerpo y objetivos de vida",
    bg: "#FF6B35",
  },
  {
    icon: "🥗",
    title: "Come Mejor",
    subtitle: "Planes de alimentación creados por nutricionistas certificados",
    bg: "#8B5CF6",
  },
  {
    icon: "📊",
    title: "Mide tu Progreso",
    subtitle: "Seguimiento diario de tus avances y celebra cada logro",
    bg: "#10B981",
  },
];

export default function App() {
  const [screen, setScreen] = useState("splash"); // splash | onboarding | quiz | home | workout | nutrition | progress | profile
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [quizStep, setQuizStep] = useState(0);
  const [activeTab, setActiveTab] = useState("home");
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [waterCount, setWaterCount] = useState(4);
  const [completedWorkouts, setCompletedWorkouts] = useState([1, 3]);
  const [hoveredBtn, setHoveredBtn] = useState(null);

  // Quiz questions
  const quizQuestions = [
    {
      question: "¿Cuál es tu objetivo principal?",
      options: ["Perder peso", "Ganar músculo", "Mejorar flexibilidad", "Reducir estrés"],
      icons: ["⚖️", "💪", "🤸", "🧘"],
    },
    {
      question: "¿Cuánto tiempo puedes dedicar al día?",
      options: ["15 minutos", "30 minutos", "45 minutos", "1 hora o más"],
      icons: ["⏱️", "🕐", "🕜", "🕙"],
    },
    {
      question: "¿Cuál es tu nivel de condición física?",
      options: ["Principiante", "Intermedio", "Avanzado", "Atleta"],
      icons: ["🌱", "🌿", "🌳", "🏆"],
    },
  ];

  // Splash auto-advance
  if (screen === "splash") {
    setTimeout(() => setScreen("onboarding"), 2000);
  }

  const styles = {
    app: {
      maxWidth: "430px",
      margin: "0 auto",
      minHeight: "100vh",
      background: COLORS.background,
      position: "relative",
      overflow: "hidden",
      fontFamily: "'Inter', 'Segoe UI', sans-serif",
    },
    // ---- SPLASH ----
    splash: {
      minHeight: "100vh",
      background: `linear-gradient(145deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "16px",
    },
    splashLogo: {
      fontSize: "72px",
      animation: "pulse 1.5s infinite",
    },
    splashTitle: {
      fontSize: "36px",
      fontWeight: "800",
      color: "#fff",
      letterSpacing: "-1px",
    },
    splashSub: {
      fontSize: "16px",
      color: "rgba(255,255,255,0.8)",
      fontWeight: "400",
    },
    // ---- ONBOARDING ----
    onboarding: {
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
    },
    onboardingHero: {
      background: `linear-gradient(145deg, ${onboardingSlides[onboardingStep]?.bg}, ${onboardingSlides[onboardingStep]?.bg}CC)`,
      height: "55vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: "12px",
      borderBottomLeftRadius: "32px",
      borderBottomRightRadius: "32px",
    },
    onboardingIcon: {
      fontSize: "80px",
    },
    onboardingContent: {
      flex: 1,
      padding: "32px 24px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "16px",
    },
    dots: {
      display: "flex",
      gap: "8px",
      justifyContent: "center",
    },
    dot: (active) => ({
      width: active ? "24px" : "8px",
      height: "8px",
      borderRadius: "4px",
      background: active ? COLORS.primary : COLORS.border,
      transition: "all 0.3s ease",
    }),
    onboardingTitle: {
      fontSize: "28px",
      fontWeight: "800",
      color: COLORS.textPrimary,
      textAlign: "center",
      lineHeight: 1.2,
    },
    onboardingSub: {
      fontSize: "15px",
      color: COLORS.textSecondary,
      textAlign: "center",
      lineHeight: 1.6,
      maxWidth: "300px",
    },
    // ---- QUIZ ----
    quiz: {
      minHeight: "100vh",
      background: COLORS.background,
      padding: "48px 24px 32px",
    },
    quizHeader: {
      marginBottom: "32px",
    },
    progressBar: {
      height: "6px",
      background: COLORS.border,
      borderRadius: "3px",
      overflow: "hidden",
      marginBottom: "24px",
    },
    progressFill: {
      height: "100%",
      background: COLORS.primary,
      borderRadius: "3px",
      width: `${((quizStep + 1) / quizQuestions.length) * 100}%`,
      transition: "width 0.4s ease",
    },
    quizQuestion: {
      fontSize: "22px",
      fontWeight: "700",
      color: COLORS.textPrimary,
      lineHeight: 1.3,
      marginBottom: "8px",
    },
    quizStep: {
      fontSize: "13px",
      color: COLORS.textSecondary,
    },
    quizOptions: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
    },
    quizOption: (selected) => ({
      padding: "16px 20px",
      borderRadius: "16px",
      border: `2px solid ${selected ? COLORS.primary : COLORS.border}`,
      background: selected ? `${COLORS.primary}15` : COLORS.cardBg,
      display: "flex",
      alignItems: "center",
      gap: "14px",
      cursor: "pointer",
      transition: "all 0.2s ease",
    }),
    quizOptionIcon: {
      fontSize: "24px",
    },
    quizOptionText: (selected) => ({
      fontSize: "15px",
      fontWeight: "600",
      color: selected ? COLORS.primary : COLORS.textPrimary,
    }),
    // ---- BUTTONS ----
    btnPrimary: (hovered) => ({
      background: hovered ? COLORS.primaryDark : COLORS.primary,
      color: "#fff",
      border: "none",
      borderRadius: "16px",
      padding: "16px 32px",
      fontSize: "16px",
      fontWeight: "700",
      cursor: "pointer",
      width: "100%",
      transition: "all 0.2s ease",
      transform: hovered ? "scale(0.98)" : "scale(1)",
    }),
    btnOutline: {
      background: "transparent",
      color: COLORS.primary,
      border: `2px solid ${COLORS.primary}`,
      borderRadius: "16px",
      padding: "14px 32px",
      fontSize: "15px",
      fontWeight: "600",
      cursor: "pointer",
      width: "100%",
    },
    // ---- HOME ----
    homeScreen: {
      minHeight: "100vh",
      paddingBottom: "80px",
    },
    homeHeader: {
      background: `linear-gradient(145deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
      padding: "48px 24px 32px",
      borderBottomLeftRadius: "28px",
      borderBottomRightRadius: "28px",
      color: "#fff",
    },
    homeHeaderTop: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px",
    },
    greeting: {
      fontSize: "14px",
      color: "rgba(255,255,255,0.8)",
    },
    userName: {
      fontSize: "22px",
      fontWeight: "800",
      color: "#fff",
    },
    avatarBtn: {
      width: "44px",
      height: "44px",
      borderRadius: "22px",
      background: "rgba(255,255,255,0.25)",
      border: "2px solid rgba(255,255,255,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "22px",
      cursor: "pointer",
    },
    statsRow: {
      display: "flex",
      gap: "12px",
    },
    statCard: {
      flex: 1,
      background: "rgba(255,255,255,0.2)",
      borderRadius: "16px",
      padding: "12px",
      textAlign: "center",
    },
    statNum: {
      fontSize: "22px",
      fontWeight: "800",
      color: "#fff",
    },
    statLabel: {
      fontSize: "11px",
      color: "rgba(255,255,255,0.75)",
      marginTop: "2px",
    },
    section: {
      padding: "20px 20px 0",
    },
    sectionHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "14px",
    },
    sectionTitle: {
      fontSize: "18px",
      fontWeight: "700",
      color: COLORS.textPrimary,
    },
    seeAll: {
      fontSize: "13px",
      color: COLORS.primary,
      fontWeight: "600",
      cursor: "pointer",
    },
    // ---- WORKOUT CARDS ----
    workoutScroll: {
      display: "flex",
      gap: "14px",
      overflowX: "auto",
      paddingBottom: "8px",
      scrollbarWidth: "none",
    },
    workoutCard: (color) => ({
      minWidth: "160px",
      background: COLORS.cardBg,
      borderRadius: "20px",
      padding: "16px",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
      border: `1px solid ${COLORS.border}`,
      cursor: "pointer",
    }),
    workoutIcon: (color) => ({
      width: "44px",
      height: "44px",
      borderRadius: "14px",
      background: `${color}20`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "22px",
      marginBottom: "10px",
    }),
    workoutTitle: {
      fontSize: "14px",
      fontWeight: "700",
      color: COLORS.textPrimary,
      marginBottom: "4px",
    },
    workoutMeta: {
      fontSize: "12px",
      color: COLORS.textSecondary,
    },
    workoutCals: (color) => ({
      marginTop: "8px",
      fontSize: "12px",
      fontWeight: "700",
      color: color,
    }),
    // ---- WATER TRACKER ----
    waterCard: {
      background: "#EFF6FF",
      borderRadius: "20px",
      padding: "16px",
      margin: "0 20px",
      border: "1px solid #BFDBFE",
    },
    waterHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "12px",
    },
    waterTitle: {
      fontSize: "15px",
      fontWeight: "700",
      color: "#1D4ED8",
    },
    waterGoal: {
      fontSize: "13px",
      color: "#3B82F6",
    },
    waterGlasses: {
      display: "flex",
      gap: "8px",
    },
    waterGlass: (filled) => ({
      fontSize: "24px",
      cursor: "pointer",
      opacity: filled ? 1 : 0.3,
      transition: "all 0.2s ease",
    }),
    // ---- TODAY WORKOUT ----
    todayCard: {
      background: `linear-gradient(135deg, ${COLORS.primary}, #FF8C5A)`,
      borderRadius: "20px",
      padding: "20px",
      margin: "0 20px",
      color: "#fff",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    todayBadge: {
      background: "rgba(255,255,255,0.25)",
      padding: "4px 10px",
      borderRadius: "20px",
      fontSize: "11px",
      fontWeight: "700",
      marginBottom: "6px",
      display: "inline-block",
    },
    todayTitle: {
      fontSize: "20px",
      fontWeight: "800",
      color: "#fff",
    },
    todaySub: {
      fontSize: "13px",
      color: "rgba(255,255,255,0.8)",
      marginTop: "4px",
    },
    startBtn: {
      background: "#fff",
      color: COLORS.primary,
      border: "none",
      borderRadius: "14px",
      padding: "10px 18px",
      fontSize: "13px",
      fontWeight: "700",
      cursor: "pointer",
      whiteSpace: "nowrap",
    },
    // ---- BOTTOM NAV ----
    bottomNav: {
      position: "fixed",
      bottom: 0,
      left: "50%",
      transform: "translateX(-50%)",
      width: "100%",
      maxWidth: "430px",
      background: COLORS.cardBg,
      borderTop: `1px solid ${COLORS.border}`,
      display: "flex",
      justifyContent: "space-around",
      padding: "10px 0 16px",
      boxShadow: "0 -4px 24px rgba(0,0,0,0.06)",
      zIndex: 100,
    },
    navItem: (active) => ({
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "3px",
      cursor: "pointer",
      padding: "4px 16px",
    }),
    navIcon: (active) => ({
      fontSize: "22px",
      filter: active ? "none" : "grayscale(1) opacity(0.5)",
    }),
    navLabel: (active) => ({
      fontSize: "10px",
      fontWeight: active ? "700" : "500",
      color: active ? COLORS.primary : COLORS.textLight,
    }),
    // ---- NUTRITION ----
    nutritionScreen: {
      minHeight: "100vh",
      paddingBottom: "80px",
    },
    nutritionHeader: {
      background: `linear-gradient(145deg, #8B5CF6, #7C3AED)`,
      padding: "48px 24px 28px",
      borderBottomLeftRadius: "28px",
      borderBottomRightRadius: "28px",
    },
    calorieRing: {
      margin: "0 auto 16px",
      width: "120px",
      height: "120px",
      borderRadius: "60px",
      background: "rgba(255,255,255,0.15)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      border: "6px solid rgba(255,255,255,0.4)",
    },
    calorieNum: {
      fontSize: "28px",
      fontWeight: "800",
      color: "#fff",
      lineHeight: 1,
    },
    calorieLabel: {
      fontSize: "11px",
      color: "rgba(255,255,255,0.75)",
    },
    macroRow: {
      display: "flex",
      gap: "10px",
      marginTop: "12px",
    },
    macroChip: (color) => ({
      flex: 1,
      background: "rgba(255,255,255,0.15)",
      borderRadius: "12px",
      padding: "8px",
      textAlign: "center",
    }),
    macroNum: {
      fontSize: "16px",
      fontWeight: "800",
      color: "#fff",
    },
    macroLabel: {
      fontSize: "10px",
      color: "rgba(255,255,255,0.7)",
    },
    mealCard: {
      background: COLORS.cardBg,
      borderRadius: "16px",
      padding: "16px",
      display: "flex",
      alignItems: "center",
      gap: "14px",
      marginBottom: "10px",
      boxShadow: "0 1px 8px rgba(0,0,0,0.04)",
      border: `1px solid ${COLORS.border}`,
    },
    mealIconBox: {
      width: "48px",
      height: "48px",
      borderRadius: "14px",
      background: "#F3F4F6",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "24px",
    },
    mealName: {
      fontSize: "14px",
      fontWeight: "700",
      color: COLORS.textPrimary,
    },
    mealTime: {
      fontSize: "12px",
      color: COLORS.textSecondary,
    },
    mealCals: {
      marginLeft: "auto",
      fontSize: "15px",
      fontWeight: "700",
      color: COLORS.primary,
    },
    mealCalLabel: {
      fontSize: "10px",
      color: COLORS.textSecondary,
      textAlign: "right",
    },
    // ---- PROGRESS ----
    progressScreen: {
      minHeight: "100vh",
      paddingBottom: "80px",
    },
    progressHeader: {
      background: `linear-gradient(145deg, #10B981, #059669)`,
      padding: "48px 24px 28px",
      borderBottomLeftRadius: "28px",
      borderBottomRightRadius: "28px",
    },
    progressTitle: {
      fontSize: "26px",
      fontWeight: "800",
      color: "#fff",
      marginBottom: "6px",
    },
    progressSub: {
      fontSize: "14px",
      color: "rgba(255,255,255,0.8)",
      marginBottom: "20px",
    },
    streakRow: {
      display: "flex",
      gap: "10px",
    },
    streakCard: {
      flex: 1,
      background: "rgba(255,255,255,0.2)",
      borderRadius: "16px",
      padding: "12px",
      textAlign: "center",
    },
    streakNum: {
      fontSize: "24px",
      fontWeight: "800",
      color: "#fff",
    },
    streakLabel: {
      fontSize: "10px",
      color: "rgba(255,255,255,0.75)",
    },
    chart: {
      display: "flex",
      alignItems: "flex-end",
      gap: "8px",
      height: "120px",
      padding: "8px 0",
    },
    chartBar: (val, max) => ({
      flex: 1,
      background: `linear-gradient(180deg, ${COLORS.primary}, ${COLORS.primaryDark})`,
      borderRadius: "6px 6px 0 0",
      height: `${(val / max) * 100}%`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-end",
      paddingBottom: "4px",
      minWidth: "30px",
      transition: "height 0.5s ease",
    }),
    chartBarEmpty: {
      flex: 1,
      background: COLORS.border,
      borderRadius: "6px 6px 0 0",
      height: "20%",
      minWidth: "30px",
    },
    chartLabel: {
      fontSize: "10px",
      color: COLORS.textSecondary,
      textAlign: "center",
    },
    chartVal: {
      fontSize: "9px",
      color: "#fff",
      fontWeight: "700",
    },
    achievementCard: {
      background: COLORS.cardBg,
      borderRadius: "16px",
      padding: "16px",
      display: "flex",
      alignItems: "center",
      gap: "14px",
      marginBottom: "10px",
      border: `1px solid ${COLORS.border}`,
    },
    achievementIcon: {
      fontSize: "32px",
      width: "52px",
      height: "52px",
      background: "#FFF7ED",
      borderRadius: "14px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    achievementTitle: {
      fontSize: "14px",
      fontWeight: "700",
      color: COLORS.textPrimary,
    },
    achievementSub: {
      fontSize: "12px",
      color: COLORS.textSecondary,
    },
    badge: (unlocked) => ({
      marginLeft: "auto",
      background: unlocked ? "#FEF3C7" : COLORS.border,
      color: unlocked ? "#D97706" : COLORS.textLight,
      borderRadius: "20px",
      padding: "4px 10px",
      fontSize: "11px",
      fontWeight: "700",
    }),
    // ---- PROFILE ----
    profileScreen: {
      minHeight: "100vh",
      paddingBottom: "80px",
    },
    profileHeader: {
      background: `linear-gradient(145deg, #2D2D2D, #1A1A1A)`,
      padding: "48px 24px 32px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "10px",
      borderBottomLeftRadius: "28px",
      borderBottomRightRadius: "28px",
    },
    profileAvatar: {
      width: "80px",
      height: "80px",
      borderRadius: "40px",
      background: COLORS.primary,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "36px",
      border: "3px solid rgba(255,255,255,0.3)",
    },
    profileName: {
      fontSize: "22px",
      fontWeight: "800",
      color: "#fff",
    },
    profileLevel: {
      background: `${COLORS.primary}30`,
      color: COLORS.primary,
      borderRadius: "20px",
      padding: "4px 14px",
      fontSize: "12px",
      fontWeight: "700",
      border: `1px solid ${COLORS.primary}40`,
    },
    menuCard: {
      background: COLORS.cardBg,
      borderRadius: "16px",
      overflow: "hidden",
      margin: "0 20px",
      border: `1px solid ${COLORS.border}`,
      boxShadow: "0 1px 8px rgba(0,0,0,0.04)",
    },
    menuItem: {
      display: "flex",
      alignItems: "center",
      gap: "14px",
      padding: "16px 20px",
      borderBottom: `1px solid ${COLORS.border}`,
      cursor: "pointer",
    },
    menuItemLast: {
      display: "flex",
      alignItems: "center",
      gap: "14px",
      padding: "16px 20px",
      cursor: "pointer",
    },
    menuIcon: (color) => ({
      width: "38px",
      height: "38px",
      borderRadius: "12px",
      background: `${color}20`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "18px",
    }),
    menuText: {
      fontSize: "14px",
      fontWeight: "600",
      color: COLORS.textPrimary,
    },
    menuArrow: {
      marginLeft: "auto",
      fontSize: "16px",
      color: COLORS.textLight,
    },
    // ---- WORKOUT DETAIL ----
    workoutDetail: {
      minHeight: "100vh",
      background: COLORS.background,
      paddingBottom: "100px",
    },
    workoutDetailHero: (color) => ({
      background: `linear-gradient(145deg, ${color}, ${color}CC)`,
      height: "280px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      borderBottomLeftRadius: "28px",
      borderBottomRightRadius: "28px",
      position: "relative",
    }),
    backBtn: {
      position: "absolute",
      top: "48px",
      left: "20px",
      width: "40px",
      height: "40px",
      borderRadius: "20px",
      background: "rgba(255,255,255,0.25)",
      border: "none",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "20px",
      color: "#fff",
      cursor: "pointer",
    },
    detailIcon: {
      fontSize: "64px",
      marginBottom: "10px",
    },
    detailTitle: {
      fontSize: "28px",
      fontWeight: "800",
      color: "#fff",
    },
    detailMeta: {
      fontSize: "14px",
      color: "rgba(255,255,255,0.8)",
      marginTop: "4px",
    },
    exerciseCard: {
      background: COLORS.cardBg,
      borderRadius: "16px",
      padding: "16px",
      display: "flex",
      alignItems: "center",
      gap: "14px",
      marginBottom: "10px",
      border: `1px solid ${COLORS.border}`,
    },
    exerciseNum: {
      width: "32px",
      height: "32px",
      borderRadius: "16px",
      background: `${COLORS.primary}20`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "14px",
      fontWeight: "700",
      color: COLORS.primary,
    },
    exerciseName: {
      fontSize: "14px",
      fontWeight: "600",
      color: COLORS.textPrimary,
    },
    exerciseDetail: {
      fontSize: "12px",
      color: COLORS.textSecondary,
    },
    exerciseCheck: (done) => ({
      marginLeft: "auto",
      fontSize: "20px",
      color: done ? COLORS.success : COLORS.border,
    }),
  };

  const exercises = [
    { name: "Calentamiento", detail: "5 min · Movimiento articular", done: true },
    { name: "Sentadillas", detail: "3 series × 15 reps", done: true },
    { name: "Burpees", detail: "3 series × 10 reps", done: false },
    { name: "Mountain Climbers", detail: "3 series × 30 seg", done: false },
    { name: "Plancha", detail: "3 series × 45 seg", done: false },
    { name: "Saltos de tijera", detail: "3 series × 20 reps", done: false },
    { name: "Enfriamiento", detail: "5 min · Estiramientos", done: false },
  ];

  // ---- RENDER SCREENS ----

  if (screen === "splash") {
    return (
      <div style={styles.app}>
        <div style={styles.splash}>
          <div style={styles.splashLogo}>💪</div>
          <div style={styles.splashTitle}>FitFix</div>
          <div style={styles.splashSub}>Tu entrenador personal de bolsillo</div>
          <div style={{ marginTop: "40px", display: "flex", gap: "8px" }}>
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "4px",
                  background: i === 0 ? "#fff" : "rgba(255,255,255,0.4)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (screen === "onboarding") {
    const slide = onboardingSlides[onboardingStep];
    return (
      <div style={styles.app}>
        <div style={styles.onboarding}>
          <div style={{ ...styles.onboardingHero, background: `linear-gradient(145deg, ${slide.bg}, ${slide.bg}CC)` }}>
            <div style={{ fontSize: "90px" }}>{slide.icon}</div>
          </div>
          <div style={styles.onboardingContent}>
            <div style={styles.dots}>
              {onboardingSlides.map((_, i) => (
                <div key={i} style={styles.dot(i === onboardingStep)} />
              ))}
            </div>
            <div style={styles.onboardingTitle}>{slide.title}</div>
            <div style={styles.onboardingSub}>{slide.subtitle}</div>
            <div style={{ flex: 1 }} />
            <button
              style={styles.btnPrimary(hoveredBtn === "onb")}
              onMouseEnter={() => setHoveredBtn("onb")}
              onMouseLeave={() => setHoveredBtn(null)}
              onClick={() => {
                if (onboardingStep < onboardingSlides.length - 1) {
                  setOnboardingStep(onboardingStep + 1);
                } else {
                  setScreen("quiz");
                }
              }}
            >
              {onboardingStep < onboardingSlides.length - 1 ? "Siguiente →" : "¡Comenzar!"}
            </button>
            {onboardingStep === 0 && (
              <button
                style={{ ...styles.btnOutline, marginTop: "-8px" }}
                onClick={() => setScreen("home")}
              >
                Ya tengo cuenta
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (screen === "quiz") {
    const q = quizQuestions[quizStep];
    return (
      <div style={styles.app}>
        <div style={styles.quiz}>
          <div style={styles.quizHeader}>
            <div style={styles.progressBar}>
              <div style={styles.progressFill} />
            </div>
            <div style={styles.quizStep}>
              Pregunta {quizStep + 1} de {quizQuestions.length}
            </div>
            <div style={styles.quizQuestion}>{q.question}</div>
          </div>
          <div style={styles.quizOptions}>
            {q.options.map((opt, i) => {
              const selected = quizAnswers[quizStep] === i;
              return (
                <div
                  key={i}
                  style={styles.quizOption(selected)}
                  onClick={() => {
                    setQuizAnswers({ ...quizAnswers, [quizStep]: i });
                    setTimeout(() => {
                      if (quizStep < quizQuestions.length - 1) {
                        setQuizStep(quizStep + 1);
                      } else {
                        setScreen("home");
                      }
                    }, 400);
                  }}
                >
                  <div style={styles.quizOptionIcon}>{q.icons[i]}</div>
                  <div style={styles.quizOptionText(selected)}>{opt}</div>
                  {selected && (
                    <div style={{ marginLeft: "auto", color: COLORS.primary, fontWeight: "700" }}>✓</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (screen === "workoutDetail" && selectedWorkout) {
    const w = selectedWorkout;
    return (
      <div style={styles.app}>
        <div style={styles.workoutDetail}>
          <div style={styles.workoutDetailHero(w.color)}>
            <button style={styles.backBtn} onClick={() => setScreen("home")}>←</button>
            <div style={styles.detailIcon}>{w.icon}</div>
            <div style={styles.detailTitle}>{w.title}</div>
            <div style={styles.detailMeta}>{w.duration} · {w.level} · {w.calories} kcal</div>
          </div>
          <div style={{ padding: "24px 20px" }}>
            <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
              {[
                { label: "Duración", value: w.duration, icon: "⏱️" },
                { label: "Calorías", value: `${w.calories}`, icon: "🔥" },
                { label: "Nivel", value: w.level, icon: "📊" },
              ].map((s, i) => (
                <div key={i} style={{ flex: 1, background: COLORS.cardBg, borderRadius: "14px", padding: "12px", textAlign: "center", border: `1px solid ${COLORS.border}` }}>
                  <div style={{ fontSize: "20px" }}>{s.icon}</div>
                  <div style={{ fontSize: "13px", fontWeight: "700", color: COLORS.textPrimary, marginTop: "4px" }}>{s.value}</div>
                  <div style={{ fontSize: "10px", color: COLORS.textSecondary }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={styles.sectionTitle}>Ejercicios del día</div>
            <div style={{ marginTop: "12px" }}>
              {exercises.map((ex, i) => (
                <div key={i} style={styles.exerciseCard}>
                  <div style={styles.exerciseNum}>{i + 1}</div>
                  <div>
                    <div style={styles.exerciseName}>{ex.name}</div>
                    <div style={styles.exerciseDetail}>{ex.detail}</div>
                  </div>
                  <div style={styles.exerciseCheck(ex.done)}>{ex.done ? "✅" : "○"}</div>
                </div>
              ))}
            </div>
            <button
              style={{ ...styles.btnPrimary(hoveredBtn === "start"), marginTop: "8px" }}
              onMouseEnter={() => setHoveredBtn("start")}
              onMouseLeave={() => setHoveredBtn(null)}
              onClick={() => alert("¡Iniciando entrenamiento! 💪")}
            >
              🚀 Iniciar Entrenamiento
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---- MAIN APP with Bottom Nav ----

  const renderContent = () => {
    if (activeTab === "home") {
      return (
        <div style={styles.homeScreen}>
          {/* Header */}
          <div style={styles.homeHeader}>
            <div style={styles.homeHeaderTop}>
              <div>
                <div style={styles.greeting}>¡Buenos días! 👋</div>
                <div style={styles.userName}>María García</div>
                {/* TODO: Obtener nombre real del usuario autenticado */}
              </div>
              <div style={styles.avatarBtn}>👩</div>
            </div>
            <div style={styles.statsRow}>
              <div style={styles.statCard}>
                <div style={styles.statNum}>1,247</div>
                <div style={styles.statLabel}>Cal. quemadas</div>
              </div>
              <div style={styles.statCard}>
                <div style={styles.statNum}>5</div>
                <div style={styles.statLabel}>Días seguidos 🔥</div>
              </div>
              <div style={styles.statCard}>
                <div style={styles.statNum}>68%</div>
                <div style={styles.statLabel}>Meta semanal</div>
              </div>
            </div>
          </div>

          {/* Today's Workout */}
          <div style={{ padding: "20px 20px 0" }}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionTitle}>Entrenamiento de hoy</div>
            </div>
          </div>
          <div style={styles.todayCard}>
            <div>
              <div style={styles.todayBadge}>HOY</div>
              <div style={styles.todayTitle}>Cardio HIIT</div>
              <div style={styles.todaySub}>30 min · 380 kcal</div>
            </div>
            <button style={styles.startBtn} onClick={() => {
              setSelectedWorkout(workouts[2]);
              setScreen("workoutDetail");
            }}>
              ▶ Iniciar
            </button>
          </div>

          {/* Water Tracker */}
          <div style={{ padding: "16px 20px 0" }}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionTitle}>💧 Agua diaria</div>
              <div style={styles.seeAll}>{waterCount}/8 vasos</div>
            </div>
          </div>
          <div style={styles.waterCard}>
            <div style={styles.waterGlasses}>
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  style={styles.waterGlass(i < waterCount)}
                  onClick={() => setWaterCount(i + 1)}
                >
                  💧
                </div>
              ))}
            </div>
          </div>

          {/* Workout Categories */}
          <div style={styles.section}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionTitle}>Entrenamientos</div>
              <div style={styles.seeAll}>Ver todos</div>
            </div>
            <div style={styles.workoutScroll}>
              {workouts.map((w) => (
                <div
                  key={w.id}
                  style={styles.workoutCard(w.color)}
                  onClick={() => {
                    setSelectedWorkout(w);
                    setScreen("workoutDetail");
                  }}
                >
                  <div style={styles.workoutIcon(w.color)}>{w.icon}</div>
                  <div style={styles.workoutTitle}>{w.title}</div>
                  <div style={styles.workoutMeta}>{w.duration}</div>
                  <div style={styles.workoutMeta}>{w.level}</div>
                  <div style={styles.workoutCals(w.color)}>🔥 {w.calories} kcal</div>
                  {completedWorkouts.includes(w.id) && (
                    <div style={{ marginTop: "6px", fontSize: "11px", color: COLORS.success, fontWeight: "700" }}>✅ Completado</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Tips */}
          <div style={{ ...styles.section, paddingBottom: "12px" }}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionTitle}>Consejo del día 💡</div>
            </div>
            <div style={{ background: "#FFFBEB", borderRadius: "16px", padding: "16px", border: "1px solid #FDE68A" }}>
              <div style={{ fontSize: "13px", color: "#92400E", lineHeight: 1.6 }}>
                <strong>Hidratación clave:</strong> Bebe al menos 8 vasos de agua al día para maximizar tu rendimiento y acelerar la recuperación muscular. ⚡
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === "nutrition") {
      const totalCals = meals.reduce((sum, m) => sum + m.calories, 0);
      const totalProt = meals.reduce((sum, m) => sum + m.macros.prot, 0);
      const totalCarb = meals.reduce((sum, m) => sum + m.macros.carb, 0);
      const totalFat = meals.reduce((sum, m) => sum + m.macros.fat, 0);
      return (
        <div style={styles.nutritionScreen}>
          <div style={styles.nutritionHeader}>
            <div style={styles.calorieRing}>
              <div style={styles.calorieNum}>{totalCals}</div>
              <div style={styles.calorieLabel}>kcal hoy</div>
            </div>
            <div style={{ textAlign: "center", marginBottom: "8px" }}>
              <div style={{ fontSize: "14px", color: "rgba(255,255,255,0.8)" }}>
                Objetivo: 2,000 kcal · Restante: {2000 - totalCals} kcal
              </div>
            </div>
            <div style={styles.macroRow}>
              <div style={styles.macroChip()}>
                <div style={styles.macroNum}>{totalProt}g</div>
                <div style={styles.macroLabel}>Proteínas</div>
              </div>
              <div style={styles.macroChip()}>
                <div style={styles.macroNum}>{totalCarb}g</div>
                <div style={styles.macroLabel}>Carbohidratos</div>
              </div>
              <div style={styles.macroChip()}>
                <div style={styles.macroNum}>{totalFat}g</div>
                <div style={styles.macroLabel}>Grasas</div>
              </div>
            </div>
          </div>
          <div style={{ padding: "20px" }}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionTitle}>Mis comidas</div>
              <div style={{ ...styles.seeAll, background: COLORS.primary, color: "#fff", padding: "6px 14px", borderRadius: "20px", fontSize: "12px" }}>
                + Agregar
              </div>
            </div>
            {meals.map((meal) => (
              <div key={meal.id} style={styles.mealCard}>
                <div style={styles.mealIconBox}>{meal.icon}</div>
                <div>
                  <div style={styles.mealName}>{meal.name}</div>
                  <div style={styles.mealTime}>🕐 {meal.time}</div>
                </div>
                <div style={{ marginLeft: "auto", textAlign: "right" }}>
                  <div style={styles.mealCals}>{meal.calories}</div>
                  <div style={styles.mealCalLabel}>kcal</div>
                </div>
              </div>
            ))}
            {/* Calorie progress bar */}
            <div style={{ background: COLORS.cardBg, borderRadius: "16px", padding: "16px", border: `1px solid ${COLORS.border}`, marginTop: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <div style={{ fontSize: "13px", fontWeight: "700", color: COLORS.textPrimary }}>Progreso calórico</div>
                <div style={{ fontSize: "13px", color: COLORS.primary, fontWeight: "700" }}>{Math.round((totalCals / 2000) * 100)}%</div>
              </div>
              <div style={{ height: "8px", background: COLORS.border, borderRadius: "4px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${Math.min((totalCals / 2000) * 100, 100)}%`, background: `linear-gradient(90deg, #8B5CF6, #7C3AED)`, borderRadius: "4px", transition: "width 0.5s ease" }} />
              </div>
              <div style={{ fontSize: "11px", color: COLORS.textSecondary, marginTop: "6px" }}>
                {totalCals} de 2,000 kcal consumidas
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === "progress") {
      const maxVal = Math.max(...progressData.map((d) => d.value));
      const achievements = [
        { icon: "🔥", title: "Racha de 5 días", sub: "¡Entrenaste 5 días seguidos!", unlocked: true },
        { icon: "⚡", title: "Primera semana", sub: "Completaste tu primera semana", unlocked: true },
        { icon: "💪", title: "10 entrenamientos", sub: "Completa 10 entrenamientos", unlocked: false },
        { icon: "🏆", title: "Mes de fuego", sub: "Entrena 30 días seguidos", unlocked: false },
      ];
      return (
        <div style={styles.progressScreen}>
          <div style={styles.progressHeader}>
            <div style={styles.progressTitle}>Mi progreso</div>
            <div style={styles.progressSub}>Semana del 13-19 de enero</div>
            <div style={styles.streakRow}>
              <div style={styles.streakCard}>
                <div style={styles.streakNum}>5 🔥</div>
                <div style={styles.streakLabel}>Días seguidos</div>
              </div>
              <div style={styles.streakCard}>
                <div style={styles.streakNum}>12</div>
                <div style={styles.streakLabel}>Entrenamientos</div>
              </div>
              <div style={styles.streakCard}>
                <div style={styles.streakNum}>3.4kg</div>
                <div style={styles.streakLabel}>Perdidos</div>
              </div>
            </div>
          </div>
          <div style={{ padding: "20px" }}>
            <div style={styles.sectionTitle}>Actividad semanal</div>
            <div style={{ background: COLORS.cardBg, borderRadius: "16px", padding: "16px", marginTop: "12px", border: `1px solid ${COLORS.border}` }}>
              <div style={styles.chart}>
                {progressData.map((d, i) => (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
                    <div style={{ flex: 1, width: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center" }}>
                      <div style={{ ...styles.chartBar(d.value, maxVal)(d.value, maxVal), width: "100%", position: "relative" }}>
                        <div style={styles.chartVal}>{d.value}%</div>
                      </div>
                    </div>
                    <div style={styles.chartLabel}>{d.day}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ ...styles.sectionHeader, marginTop: "20px" }}>
              <div style={styles.sectionTitle}>Logros</div>
            </div>
            {achievements.map((a, i) => (
              <div key={i} style={styles.achievementCard}>
                <div style={styles.achievementIcon}>{a.icon}</div>
                <div>
                  <div style={styles.achievementTitle}>{a.title}</div>
                  <div style={styles.achievementSub}>{a.sub}</div>
                </div>
                <div style={styles.badge(a.unlocked)}>{a.unlocked ? "✅ Obtenido" : "🔒 Bloqueado"}</div>
              </div>
            ))}

            {/* Weight tracker */}
            <div style={{ background: COLORS.cardBg, borderRadius: "16px", padding: "16px", marginTop: "8px", border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: "15px", fontWeight: "700", color: COLORS.textPrimary, marginBottom: "12px" }}>📉 Seguimiento de peso</div>
              <div style={{ display: "flex", gap: "10px" }}>
                {[
                  { label: "Inicio", value: "72.4 kg" },
                  { label: "Actual", value: "69.0 kg" },
                  { label: "Objetivo", value: "65.0 kg" },
                ].map((s, i) => (
                  <div key={i} style={{ flex: 1, textAlign: "center", padding: "10px", background: COLORS.background, borderRadius: "12px" }}>
                    <div style={{ fontSize: "15px", fontWeight: "700", color: i === 1 ? COLORS.primary : COLORS.textPrimary }}>{s.value}</div>
                    <div style={{ fontSize: "10px", color: COLORS.textSecondary, marginTop: "2px" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === "profile") {
      const menuItems = [
        { icon: "👤", label: "Mis datos personales", color: COLORS.primary },
        { icon: "🎯", label: "Mis objetivos", color: "#8B5CF6" },
        { icon: "📋", label: "Plan de entrenamiento", color: "#10B981" },
        { icon: "🥗", label: "Plan de alimentación", color: "#F59E0B" },
        { icon: "🔔", label: "Notificaciones", color: "#EF4444" },
        { icon: "🌙", label: "Modo oscuro", color: "#2D2D2D" },
        { icon: "⭐", label: "Calificar la app", color: "#F59E0B" },
        { icon: "📞", label: "Soporte y ayuda", color: "#3B82F6" },
      ];
      return (
        <div style={styles.profileScreen}>
          <div style={styles.profileHeader}>
            <div style={styles.profileAvatar}>👩</div>
            <div style={styles.profileName}>María García</div>
            {/* TODO: Nombre real del usuario */}
            <div style={styles.profileLevel}>🏅 Nivel Intermedio</div>
            <div style={{ display: "flex", gap: "20px", marginTop: "12px" }}>
              {[
                { label: "Entrenamientos", value: "12" },
                { label: "Seguidos", value: "5 días" },
                { label: "Perdidos", value: "3.4 kg" },
              ].map((s, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "16px", fontWeight: "800", color: "#fff" }}>{s.value}</div>
                  <div style={{ fontSize: "10px", color: "rgba(255,255,255,0.6)" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ padding: "20px" }}>
            <div style={styles.menuCard}>
              {menuItems.map((item, i) => (
                <div
                  key={i}
                  style={i < menuItems.length - 1 ? styles.menuItem : styles.menuItemLast}
                  onClick={() => {}}
                >
                  <div style={styles.menuIcon(item.color)}>{item.icon}</div>
                  <div style={styles.menuText}>{item.label}</div>
                  <div style={styles.menuArrow}>›</div>
                </div>
              ))}
            </div>
            <button
              style={{ ...styles.btnOutline, marginTop: "16px", color: "#EF4444", borderColor: "#EF4444" }}
              onClick={() => setScreen("onboarding")}
            >
              Cerrar sesión
            </button>
            <div style={{ textAlign: "center", marginTop: "16px", fontSize: "11px", color: COLORS.textLight }}>
              FitFix v1.0.0 · Hecho con ❤️ para tu bienestar
            </div>
          </div>
        </div>
      );
    }
  };

  const tabs = [
    { id: "home", icon: "🏠", label: "Inicio" },
    { id: "nutrition", icon: "🥗", label: "Nutrición" },
    { id: "progress", icon: "📊", label: "Progreso" },
    { id: "profile", icon: "👤", label: "Perfil" },
  ];

  return (
    <div style={styles.app}>
      {renderContent()}
      <div style={styles.bottomNav}>
        {tabs.map((tab) => (
          <div
            key={tab.id}
            style={styles.navItem(activeTab === tab.id)}
            onClick={() => setActiveTab(tab.id)}
          >
            <div style={styles.navIcon(activeTab === tab.id)}>{tab.icon}</div>
            <div style={styles.navLabel(activeTab === tab.id)}>{tab.label}</div>
            {activeTab === tab.id && (
              <div style={{ width: "4px", height: "4px", borderRadius: "2px", background: COLORS.primary, marginTop: "2px" }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}