"use client";

import { useState, useEffect } from "react";
import { 
  Trophy, Target, Zap, TrendingUp, MessageCircle, User, Home as HomeIcon, Activity, 
  BarChart3, Award, Play, Lock, Utensils, Droplets, Moon, Calendar,
  CheckCircle2, Star, Gift, Shield, FileText, Settings, Users, Share2, 
  Camera, Edit, Bell, Search, X, Send
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type PlayerPosition = "goleiro" | "zagueiro" | "lateral" | "meia" | "atacante";
type PlayerLevel = "iniciante" | "intermediario" | "avancado";
type PlayerGoal = "velocidade" | "forca" | "resistencia" | "tecnica" | "controle";

interface PlayerProfile {
  name: string;
  age: number;
  position: PlayerPosition;
  level: PlayerLevel;
  goals: PlayerGoal[];
  xp: number;
  level_number: number;
  completedWorkouts: number;
  streak: number;
  achievements: string[];
  // Novos campos
  fullName?: string;
  height?: number;
  weight?: number;
  city?: string;
  mainGoal?: string;
  profilePhoto?: string;
  userId?: string;
  nutritionStreak?: number;
  lastWorkoutDate?: string;
  lastNutritionDate?: string;
}

interface Friend {
  id: string;
  name: string;
  level: number;
  xp: number;
  weeklyXP: number;
  achievements: string[];
  profilePhoto?: string;
}

interface Workout {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: string;
  xpReward: number;
  category: string;
  position: PlayerPosition[];
  videoUrl: string;
  exercises: Exercise[];
  completed: boolean;
  isPremium: boolean;
}

interface Exercise {
  name: string;
  sets: string;
  reps: string;
  rest: string;
  tips: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  xpRequired: number;
  unlockedDate?: string;
  category: "treino" | "alimentacao" | "social" | "geral";
}

interface NutritionPlan {
  meal: string;
  time: string;
  foods: string[];
  calories: number;
}

interface MealLog {
  date: string;
  meal: string;
  completed: boolean;
}

type TabType = "home" | "workouts" | "ai-coach" | "stats" | "profile" | "friends" | "nutrition";

const defaultAvatars = [
  "⚽", "🥅", "👟", "🏆", "⚡", "🔥", "💪", "🎯"
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>("home");
  const [hasProfile, setHasProfile] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [showRewardAd, setShowRewardAd] = useState(false);
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [friendSearch, setFriendSearch] = useState("");
  const [selectedFriend, setSelectedFriend] = useState<Friend | null>(null);
  
  const [playerProfile, setPlayerProfile] = useState<PlayerProfile>({
    name: "",
    age: 0,
    position: "atacante",
    level: "iniciante",
    goals: [],
    xp: 0,
    level_number: 1,
    completedWorkouts: 0,
    streak: 0,
    achievements: [],
    nutritionStreak: 0,
    userId: Math.random().toString(36).substr(2, 9),
  });

  const [friends, setFriends] = useState<Friend[]>([
    {
      id: "1",
      name: "João Silva",
      level: 5,
      xp: 2450,
      weeklyXP: 320,
      achievements: ["1", "2", "3"],
      profilePhoto: "⚽"
    },
    {
      id: "2",
      name: "Maria Santos",
      level: 7,
      xp: 3200,
      weeklyXP: 450,
      achievements: ["1", "2", "3", "4", "5"],
      profilePhoto: "🏆"
    },
    {
      id: "3",
      name: "Pedro Costa",
      level: 3,
      xp: 1100,
      weeklyXP: 180,
      achievements: ["1", "2"],
      profilePhoto: "⚡"
    }
  ]);

  const [mealLogs, setMealLogs] = useState<MealLog[]>([]);

  const [workouts, setWorkouts] = useState<Workout[]>([
    {
      id: "1",
      title: "Explosão de Velocidade",
      description: "Treino intensivo de aceleração e velocidade máxima para atacantes",
      duration: "25 min",
      difficulty: "Intermediário",
      xpReward: 150,
      category: "Físico",
      position: ["atacante", "lateral"],
      videoUrl: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=450&fit=crop",
      exercises: [
        { name: "Sprint 30m", sets: "5", reps: "1", rest: "90s", tips: "Máxima intensidade, foco na explosão inicial" },
        { name: "Tiros de 50m", sets: "4", reps: "1", rest: "2min", tips: "Mantenha a velocidade constante" },
        { name: "Skipping Alto", sets: "3", reps: "30s", rest: "60s", tips: "Joelhos na altura do quadril" },
        { name: "Saltos Pliométricos", sets: "3", reps: "10", rest: "90s", tips: "Aterrissagem suave e controlada" },
      ],
      completed: false,
      isPremium: false,
    },
    {
      id: "2",
      title: "Controle de Bola Profissional",
      description: "Domine a bola como Neymar com exercícios técnicos avançados",
      duration: "30 min",
      difficulty: "Avançado",
      xpReward: 200,
      category: "Técnico",
      position: ["meia", "atacante"],
      videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop",
      exercises: [
        { name: "Drible em Cone", sets: "4", reps: "10", rest: "60s", tips: "Use ambos os pés alternadamente" },
        { name: "Controle de Peito", sets: "3", reps: "15", rest: "45s", tips: "Amortecimento suave" },
        { name: "Passes Curtos", sets: "5", reps: "20", rest: "30s", tips: "Precisão antes de velocidade" },
        { name: "Finalizações", sets: "4", reps: "8", rest: "90s", tips: "Mire nos cantos" },
      ],
      completed: false,
      isPremium: false,
    },
    {
      id: "3",
      title: "Resistência de Campo Total",
      description: "Aumente sua capacidade aeróbica e jogue 90 minutos sem cansar",
      duration: "40 min",
      difficulty: "Iniciante",
      xpReward: 100,
      category: "Físico",
      position: ["meia", "lateral", "zagueiro"],
      videoUrl: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&h=450&fit=crop",
      exercises: [
        { name: "Corrida Contínua", sets: "1", reps: "20min", rest: "0s", tips: "Ritmo constante e confortável" },
        { name: "Intervalados 400m", sets: "6", reps: "1", rest: "90s", tips: "80% da velocidade máxima" },
        { name: "Burpees", sets: "3", reps: "15", rest: "60s", tips: "Movimento completo e controlado" },
        { name: "Mountain Climbers", sets: "3", reps: "30s", rest: "45s", tips: "Core ativado" },
      ],
      completed: false,
      isPremium: false,
    },
    {
      id: "4",
      title: "Reflexos de Goleiro Elite",
      description: "Treinamento específico para goleiros: reflexos, posicionamento e defesas",
      duration: "35 min",
      difficulty: "Intermediário",
      xpReward: 180,
      category: "Técnico",
      position: ["goleiro"],
      videoUrl: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&h=450&fit=crop",
      exercises: [
        { name: "Defesas Rápidas", sets: "4", reps: "12", rest: "90s", tips: "Reação instantânea" },
        { name: "Saídas do Gol", sets: "3", reps: "10", rest: "2min", tips: "Decisão rápida e segura" },
        { name: "Quedas Laterais", sets: "4", reps: "8", rest: "60s", tips: "Proteção do corpo na queda" },
        { name: "Lançamentos Longos", sets: "3", reps: "15", rest: "90s", tips: "Precisão e distância" },
      ],
      completed: false,
      isPremium: false,
    },
    {
      id: "5",
      title: "Força Explosiva Premium 💎",
      description: "Treino premium de força e potência muscular (Assista um vídeo para desbloquear)",
      duration: "45 min",
      difficulty: "Avançado",
      xpReward: 300,
      category: "Físico",
      position: ["atacante", "zagueiro", "lateral"],
      videoUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=450&fit=crop",
      exercises: [
        { name: "Agachamento com Salto", sets: "4", reps: "12", rest: "2min", tips: "Explosão máxima no salto" },
        { name: "Levantamento Terra", sets: "4", reps: "8", rest: "3min", tips: "Costas retas sempre" },
        { name: "Box Jump", sets: "3", reps: "10", rest: "2min", tips: "Aterrissagem controlada" },
        { name: "Sprint com Peso", sets: "5", reps: "30m", rest: "2min", tips: "Mantenha a técnica" },
      ],
      completed: false,
      isPremium: true,
    },
    {
      id: "6",
      title: "Defesa Tática para Zagueiros",
      description: "Posicionamento, marcação e antecipação para defensores",
      duration: "30 min",
      difficulty: "Intermediário",
      xpReward: 160,
      category: "Tático",
      position: ["zagueiro", "lateral"],
      videoUrl: "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=800&h=450&fit=crop",
      exercises: [
        { name: "Marcação 1x1", sets: "4", reps: "5min", rest: "2min", tips: "Distância ideal do atacante" },
        { name: "Antecipação", sets: "3", reps: "10", rest: "90s", tips: "Leia o movimento antes" },
        { name: "Cabeceio Defensivo", sets: "4", reps: "12", rest: "60s", tips: "Força e distância" },
        { name: "Saída de Bola", sets: "3", reps: "15", rest: "90s", tips: "Passes seguros" },
      ],
      completed: false,
      isPremium: false,
    },
  ]);

  const [achievements, setAchievements] = useState<Achievement[]>([
    { id: "1", title: "Primeira Semana", description: "Complete 7 treinos", icon: "🏆", unlocked: false, xpRequired: 700, category: "treino" },
    { id: "2", title: "Velocista", description: "Complete 5 treinos de velocidade", icon: "⚡", unlocked: false, xpRequired: 500, category: "treino" },
    { id: "3", title: "Técnico", description: "Complete 5 treinos técnicos", icon: "⚽", unlocked: false, xpRequired: 500, category: "treino" },
    { id: "4", title: "Resistente", description: "Complete 10 treinos de resistência", icon: "💪", unlocked: false, xpRequired: 1000, category: "treino" },
    { id: "5", title: "Nível 5", description: "Alcance o nível 5", icon: "🌟", unlocked: false, xpRequired: 2500, category: "geral" },
    { id: "6", title: "Sequência 7 dias", description: "Treine 7 dias seguidos", icon: "🔥", unlocked: false, xpRequired: 0, category: "treino" },
    { id: "7", title: "Pontual", description: "Treinar 3 dias seguidos no mesmo horário", icon: "⏰", unlocked: false, xpRequired: 0, category: "treino" },
    { id: "8", title: "Foco Total", description: "Concluir 5 treinos no mesmo dia", icon: "🎯", unlocked: false, xpRequired: 0, category: "treino" },
    { id: "9", title: "Nutri Ativo", description: "Seguir o plano alimentar por 7 dias consecutivos", icon: "🥗", unlocked: false, xpRequired: 0, category: "alimentacao" },
    { id: "10", title: "Treino Social", description: "Compartilhar um treino com um amigo", icon: "👥", unlocked: false, xpRequired: 0, category: "social" },
    { id: "11", title: "Desafio da Semana", description: "Cumprir a meta semanal de treino e alimentação", icon: "🏅", unlocked: false, xpRequired: 0, category: "geral" },
    { id: "12", title: "Plano Completo", description: "Registrar todas as refeições por 7 dias", icon: "📋", unlocked: false, xpRequired: 0, category: "alimentacao" },
    { id: "13", title: "Sem Refri", description: "Passar 7 dias sem refrigerante", icon: "🚫", unlocked: false, xpRequired: 0, category: "alimentacao" },
    { id: "14", title: "Nutrição de Campeão", description: "Completar o plano alimentar por 30 dias", icon: "👑", unlocked: false, xpRequired: 0, category: "alimentacao" },
  ]);

  const nutritionPlans: NutritionPlan[] = [
    { meal: "Café da Manhã", time: "7:00", foods: ["Aveia com banana", "Ovos mexidos", "Suco de laranja"], calories: 450 },
    { meal: "Lanche da Manhã", time: "10:00", foods: ["Frutas", "Castanhas"], calories: 200 },
    { meal: "Almoço", time: "12:30", foods: ["Arroz integral", "Frango grelhado", "Salada", "Feijão"], calories: 650 },
    { meal: "Lanche da Tarde", time: "16:00", foods: ["Iogurte grego", "Granola"], calories: 250 },
    { meal: "Jantar", time: "19:30", foods: ["Peixe assado", "Batata doce", "Legumes"], calories: 550 },
    { meal: "Ceia", time: "22:00", foods: ["Whey protein", "Banana"], calories: 180 },
  ];

  const [aiMessages, setAiMessages] = useState([
    { role: "ai", text: `Olá! Sou seu treinador virtual FutPro+ AI. Como ${playerProfile.position || "jogador"}, vou te ajudar a alcançar seu máximo potencial! Como posso te ajudar hoje? 💪⚽` },
  ]);
  const [userMessage, setUserMessage] = useState("");

  useEffect(() => {
    const savedProfile = localStorage.getItem("futpro_profile");
    const savedWorkouts = localStorage.getItem("futpro_workouts");
    const savedFriends = localStorage.getItem("futpro_friends");
    const savedMealLogs = localStorage.getItem("futpro_meal_logs");
    const savedAchievements = localStorage.getItem("futpro_achievements");
    
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setPlayerProfile(profile);
      setHasProfile(true);
      setShowOnboarding(false);
      
      setAiMessages([
        { role: "ai", text: `Olá ${profile.name}! Sou seu treinador virtual FutPro+ AI. Como ${profile.position}, vou te ajudar a alcançar seu máximo potencial! Como posso te ajudar hoje? 💪⚽` },
      ]);

      // Check for inactivity alerts
      checkInactivityAlerts(profile);
    }
    
    if (savedWorkouts) {
      setWorkouts(JSON.parse(savedWorkouts));
    }

    if (savedFriends) {
      setFriends(JSON.parse(savedFriends));
    }

    if (savedMealLogs) {
      setMealLogs(JSON.parse(savedMealLogs));
    }

    if (savedAchievements) {
      setAchievements(JSON.parse(savedAchievements));
    }
  }, []);

  const checkInactivityAlerts = (profile: PlayerProfile) => {
    const today = new Date().toISOString().split('T')[0];
    
    // Check workout inactivity
    if (profile.lastWorkoutDate) {
      const lastWorkout = new Date(profile.lastWorkoutDate);
      const daysSinceWorkout = Math.floor((new Date().getTime() - lastWorkout.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysSinceWorkout >= 2) {
        setTimeout(() => {
          setAiMessages(prev => [...prev, {
            role: "ai",
            text: `Ei ${profile.name}! Notei que você não treina há ${daysSinceWorkout} dias. Que tal voltar hoje? Seu corpo e mente vão agradecer! 💪🔥`
          }]);
        }, 2000);
      }
    }

    // Check nutrition inactivity
    if (profile.lastNutritionDate) {
      const lastNutrition = new Date(profile.lastNutritionDate);
      const daysSinceNutrition = Math.floor((new Date().getTime() - lastNutrition.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysSinceNutrition >= 2) {
        setTimeout(() => {
          setAiMessages(prev => [...prev, {
            role: "ai",
            text: `${profile.name}, você não registra sua alimentação há ${daysSinceNutrition} dias. Lembre-se: nutrição é 70% do resultado! 🥗`
          }]);
        }, 3000);
      }
    }
  };

  const saveProfile = () => {
    const updatedProfile = {
      ...playerProfile,
      userId: playerProfile.userId || Math.random().toString(36).substr(2, 9)
    };
    localStorage.setItem("futpro_profile", JSON.stringify(updatedProfile));
    setPlayerProfile(updatedProfile);
    setHasProfile(true);
    setShowOnboarding(false);
    
    setAiMessages([
      { role: "ai", text: `Olá ${updatedProfile.name}! Sou seu treinador virtual FutPro+ AI. Como ${updatedProfile.position}, vou te ajudar a alcançar seu máximo potencial! Como posso te ajudar hoje? 💪⚽` },
    ]);
  };

  const updateProfile = (updates: Partial<PlayerProfile>) => {
    const updatedProfile = { ...playerProfile, ...updates };
    setPlayerProfile(updatedProfile);
    localStorage.setItem("futpro_profile", JSON.stringify(updatedProfile));
  };

  const completeWorkout = (workoutId: string) => {
    const workout = workouts.find((w) => w.id === workoutId);
    if (!workout || workout.completed) return;

    const updatedWorkouts = workouts.map((w) =>
      w.id === workoutId ? { ...w, completed: true } : w
    );
    setWorkouts(updatedWorkouts);
    localStorage.setItem("futpro_workouts", JSON.stringify(updatedWorkouts));

    const today = new Date().toISOString().split('T')[0];
    const newXp = playerProfile.xp + workout.xpReward;
    const newLevel = Math.floor(newXp / 500) + 1;
    const newStreak = playerProfile.streak + 1;
    
    const updatedProfile = {
      ...playerProfile,
      xp: newXp,
      level_number: newLevel,
      completedWorkouts: playerProfile.completedWorkouts + 1,
      streak: newStreak,
      lastWorkoutDate: today,
    };
    
    setPlayerProfile(updatedProfile);
    localStorage.setItem("futpro_profile", JSON.stringify(updatedProfile));

    // Check achievements
    checkAchievements(updatedProfile);
    
    // AI congratulation message
    const levelUpMessage = newLevel > playerProfile.level_number 
      ? ` 🎉 PARABÉNS! Você subiu para o nível ${newLevel}!` 
      : "";
    
    setAiMessages(prev => [...prev, {
      role: "ai",
      text: `Excelente trabalho, ${playerProfile.name}! Você ganhou ${workout.xpReward} XP completando "${workout.title}".${levelUpMessage} Continue assim! 💪⚽`
    }]);
    
    setSelectedWorkout(null);
  };

  const logMeal = (mealName: string) => {
    const today = new Date().toISOString().split('T')[0];
    const newLog: MealLog = {
      date: today,
      meal: mealName,
      completed: true
    };

    const updatedLogs = [...mealLogs, newLog];
    setMealLogs(updatedLogs);
    localStorage.setItem("futpro_meal_logs", JSON.stringify(updatedLogs));

    // Add XP for meal
    const mealXP = 10;
    const newXp = playerProfile.xp + mealXP;
    const newLevel = Math.floor(newXp / 500) + 1;
    
    // Calculate nutrition streak
    const todayLogs = updatedLogs.filter(log => log.date === today);
    const nutritionStreak = (playerProfile.nutritionStreak || 0) + 1;

    const updatedProfile = {
      ...playerProfile,
      xp: newXp,
      level_number: newLevel,
      nutritionStreak,
      lastNutritionDate: today,
    };
    
    setPlayerProfile(updatedProfile);
    localStorage.setItem("futpro_profile", JSON.stringify(updatedProfile));

    // Check nutrition achievements
    checkAchievements(updatedProfile);

    // AI message
    setAiMessages(prev => [...prev, {
      role: "ai",
      text: `Ótimo! Você registrou "${mealName}" e ganhou ${mealXP} XP. Continue mantendo uma alimentação saudável! 🥗`
    }]);
  };

  const checkAchievements = (profile: PlayerProfile) => {
    const updated = achievements.map(ach => {
      if (ach.unlocked) return ach;

      let shouldUnlock = false;

      // Check XP-based achievements
      if (ach.xpRequired > 0 && profile.xp >= ach.xpRequired) {
        shouldUnlock = true;
      }

      // Check streak achievements
      if (ach.id === "6" && profile.streak >= 7) {
        shouldUnlock = true;
      }

      // Check nutrition achievements
      if (ach.id === "9" && (profile.nutritionStreak || 0) >= 7) {
        shouldUnlock = true;
      }

      if (shouldUnlock) {
        const unlockedDate = new Date().toISOString();
        
        // AI congratulation message
        setTimeout(() => {
          setAiMessages(prev => [...prev, {
            role: "ai",
            text: `🎉 CONQUISTA DESBLOQUEADA! "${ach.title}" - ${ach.description}. Você está arrasando! Continue assim! 🏆`
          }]);
        }, 500);

        return { ...ach, unlocked: true, unlockedDate };
      }
      
      return ach;
    });
    
    setAchievements(updated);
    localStorage.setItem("futpro_achievements", JSON.stringify(updated));
  };

  const unlockPremiumWorkout = (workoutId: string) => {
    setShowRewardAd(true);
    setTimeout(() => {
      const updatedWorkouts = workouts.map((w) =>
        w.id === workoutId ? { ...w, isPremium: false } : w
      );
      setWorkouts(updatedWorkouts);
      localStorage.setItem("futpro_workouts", JSON.stringify(updatedWorkouts));
      setShowRewardAd(false);
      
      const newXp = playerProfile.xp + 50;
      const updatedProfile = { ...playerProfile, xp: newXp };
      setPlayerProfile(updatedProfile);
      localStorage.setItem("futpro_profile", JSON.stringify(updatedProfile));
    }, 3000);
  };

  const addFriend = (friendName: string) => {
    const newFriend: Friend = {
      id: Math.random().toString(36).substr(2, 9),
      name: friendName,
      level: Math.floor(Math.random() * 10) + 1,
      xp: Math.floor(Math.random() * 5000),
      weeklyXP: Math.floor(Math.random() * 500),
      achievements: ["1", "2"],
      profilePhoto: defaultAvatars[Math.floor(Math.random() * defaultAvatars.length)]
    };

    const updatedFriends = [...friends, newFriend];
    setFriends(updatedFriends);
    localStorage.setItem("futpro_friends", JSON.stringify(updatedFriends));
    setShowAddFriend(false);
    setFriendSearch("");

    // Check social achievement
    const socialAch = achievements.find(a => a.id === "10");
    if (socialAch && !socialAch.unlocked) {
      const updatedAchievements = achievements.map(a => 
        a.id === "10" ? { ...a, unlocked: true, unlockedDate: new Date().toISOString() } : a
      );
      setAchievements(updatedAchievements);
      localStorage.setItem("futpro_achievements", JSON.stringify(updatedAchievements));
    }
  };

  const removeFriend = (friendId: string) => {
    const updatedFriends = friends.filter(f => f.id !== friendId);
    setFriends(updatedFriends);
    localStorage.setItem("futpro_friends", JSON.stringify(updatedFriends));
    setSelectedFriend(null);
  };

  const shareWorkout = (workoutId: string, friendId: string) => {
    // Simulate sharing
    setAiMessages(prev => [...prev, {
      role: "ai",
      text: `Treino compartilhado com sucesso! Seu amigo vai adorar a recomendação! 👥⚽`
    }]);

    // Check social achievement
    const socialAch = achievements.find(a => a.id === "10");
    if (socialAch && !socialAch.unlocked) {
      const updatedAchievements = achievements.map(a => 
        a.id === "10" ? { ...a, unlocked: true, unlockedDate: new Date().toISOString() } : a
      );
      setAchievements(updatedAchievements);
      localStorage.setItem("futpro_achievements", JSON.stringify(updatedAchievements));
    }
  };

  const calculatePerformanceImprovement = () => {
    // Simple calculation based on recent XP gain
    const weeklyXP = playerProfile.xp % 500; // Simplified
    const improvement = Math.min(Math.floor((weeklyXP / 500) * 100), 100);
    return improvement;
  };

  const sendAiMessage = async () => {
    if (!userMessage.trim()) return;
    
    setAiMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    const currentMessage = userMessage;
    setUserMessage("");
    
    setAiMessages((prev) => [...prev, { role: "ai", text: "Digitando..." }]);
    
    try {
      const response = await fetch('/api/ai-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: currentMessage,
          playerProfile: {
            position: playerProfile.position,
            level: playerProfile.level,
            goals: playerProfile.goals,
            completedWorkouts: playerProfile.completedWorkouts,
            xp: playerProfile.xp,
            level_number: playerProfile.level_number,
          }
        })
      });

      const data = await response.json();
      
      setAiMessages((prev) => {
        const filtered = prev.filter(msg => msg.text !== "Digitando...");
        return [...filtered, { role: "ai", text: data.response }];
      });
    } catch (error) {
      setAiMessages((prev) => {
        const filtered = prev.filter(msg => msg.text !== "Digitando...");
        const msg = currentMessage.toLowerCase();
        let response = "";
        
        if (msg.includes("treino") || msg.includes("exercício") || msg.includes("exercicio")) {
          response = `Para ${playerProfile.position}s, recomendo focar em ${playerProfile.goals[0] || "técnica"}. Veja a aba Treinos para exercícios personalizados! 💪`;
        } else if (msg.includes("alimentação") || msg.includes("alimentacao") || msg.includes("nutrição") || msg.includes("nutricao") || msg.includes("comer") || msg.includes("dieta")) {
          response = `Como ${playerProfile.level}, você precisa de ${playerProfile.level === "avancado" ? "3000-3500" : playerProfile.level === "intermediario" ? "2500-3000" : "2000-2500"} calorias/dia. Foque em proteínas magras (frango, peixe), carboidratos complexos (arroz integral, batata doce) e gorduras saudáveis (abacate, castanhas). Confira o plano nutricional completo na aba Nutrição! 🥗`;
        } else if (msg.includes("descanso") || msg.includes("dormir") || msg.includes("sono") || msg.includes("recuperação") || msg.includes("recuperacao")) {
          response = `Atletas precisam de 8-10 horas de sono! O descanso é quando seu corpo se recupera e fica mais forte. Evite telas 1h antes de dormir, mantenha o quarto escuro e fresco. A recuperação é tão importante quanto o treino! 😴`;
        } else if (msg.includes("motivação") || msg.includes("motivacao") || msg.includes("desanimado") || msg.includes("cansado") || msg.includes("desistir")) {
          response = `Você já completou ${playerProfile.completedWorkouts} treinos e está no nível ${playerProfile.level_number}! Continue assim, campeão! Grandes jogadores são feitos de consistência e dedicação. Cada treino te aproxima do seu objetivo! 🔥⚽`;
        } else if (msg.includes("lesão") || msg.includes("lesao") || msg.includes("dor") || msg.includes("machucado") || msg.includes("contusão") || msg.includes("contusao")) {
          response = `⚠️ Se sentir dor, PARE imediatamente e consulte um médico ou fisioterapeuta. Nunca force uma lesão. Faça aquecimento antes e alongamento depois dos treinos. Use gelo em caso de inchaço e descanse adequadamente. Recuperação adequada é essencial para evitar lesões graves!`;
        } else if (msg.includes("velocidade") || msg.includes("rápido") || msg.includes("rapido") || msg.includes("sprint")) {
          response = `Para melhorar velocidade: 1) Sprints curtos de 20-30m com descanso total, 2) Exercícios pliométricos (saltos), 3) Fortalecimento de pernas, 4) Técnica de corrida correta. Treinos de velocidade devem ser feitos descansado, nunca cansado! ⚡`;
        } else if (msg.includes("força") || msg.includes("forca") || msg.includes("musculação") || msg.includes("musculacao") || msg.includes("peso")) {
          response = `Para ganhar força: 1) Agachamentos e levantamento terra, 2) 3-4 séries de 6-10 repetições, 3) Descanso de 2-3 minutos entre séries, 4) Progressão gradual de carga. Combine com alimentação rica em proteínas! 💪`;
        } else if (msg.includes("resistência") || msg.includes("resistencia") || msg.includes("cardio") || msg.includes("fôlego") || msg.includes("folego")) {
          response = `Para melhorar resistência: 1) Corridas contínuas de 20-40min, 2) Intervalados (ex: 1min rápido + 2min leve), 3) Treinos de campo completo, 4) Aumente gradualmente. Consistência é a chave! 🏃`;
        } else if (msg.includes("técnica") || msg.includes("tecnica") || msg.includes("drible") || msg.includes("passe") || msg.includes("chute")) {
          response = `Para melhorar técnica: 1) Pratique fundamentos diariamente (controle, passe, chute), 2) Use ambos os pés, 3) Comece devagar focando na perfeição, 4) Aumente velocidade gradualmente. Qualidade antes de quantidade! ⚽`;
        } else if (msg.includes("hidratação") || msg.includes("hidratacao") || msg.includes("água") || msg.includes("agua") || msg.includes("beber")) {
          response = `Hidratação é crucial! Beba 3-4 litros de água por dia, 500ml/hora durante treino, e 1 litro após treino. Urina clara indica boa hidratação. Em dias quentes, aumente a ingestão. Evite bebidas açucaradas! 💧`;
        } else if (msg.includes("aquecimento") || msg.includes("alongamento") || msg.includes("preparação") || msg.includes("preparacao")) {
          response = `Aquecimento ideal: 1) 5-10min de corrida leve, 2) Mobilidade articular, 3) Alongamento dinâmico, 4) Exercícios específicos do esporte. Após treino: alongamento estático por 10-15min. Nunca pule o aquecimento! 🔥`;
        } else if (msg.includes("goleiro") && playerProfile.position === "goleiro") {
          response = `Para goleiros: 1) Treino de reflexos com bolas rápidas, 2) Posicionamento e ângulos, 3) Saídas do gol com decisão, 4) Força de pernas para saltos. Trabalhe também lançamentos precisos! 🧤`;
        } else if (msg.includes("zagueiro") && playerProfile.position === "zagueiro") {
          response = `Para zagueiros: 1) Posicionamento e leitura de jogo, 2) Força para disputas, 3) Cabeceio defensivo, 4) Saída de bola com passes seguros. Antecipação é sua melhor arma! 🛡️`;
        } else if (msg.includes("atacante") && playerProfile.position === "atacante") {
          response = `Para atacantes: 1) Finalização de todos os ângulos, 2) Velocidade e explosão, 3) Movimentação sem bola, 4) Dribles em espaços curtos. Seja decisivo na área! ⚽`;
        } else {
          response = `Ótima pergunta! Como seu treinador, estou aqui para te ajudar com treinos, nutrição, recuperação e motivação. Continue treinando forte e focado. Lembre-se: consistência é a chave para o sucesso! Você está no caminho certo! 💪⚽`;
        }
        
        return [...filtered, { role: "ai", text: response }];
      });
    }
  };

  // Reward Ad Modal
  if (showRewardAd) {
    return (
      <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
        <Card className="bg-slate-900 border-emerald-500/30 p-8 max-w-md text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Gift className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-white font-bold text-2xl mb-2">Assistindo Anúncio...</h3>
          <p className="text-slate-300 mb-4">Desbloqueando treino premium + 50 XP bônus!</p>
          <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-500 to-green-600 h-full animate-pulse" style={{ width: "66%" }}></div>
          </div>
          <p className="text-slate-400 text-sm mt-4">Aguarde alguns segundos...</p>
        </Card>
      </div>
    );
  }

  // Privacy Policy Modal
  if (showPrivacyPolicy) {
    return (
      <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 overflow-y-auto">
        <Card className="bg-slate-900 border-emerald-500/30 p-6 max-w-2xl my-8">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-8 h-8 text-emerald-400" />
            <h2 className="text-white font-bold text-2xl">Política de Privacidade</h2>
          </div>
          
          <div className="space-y-4 text-slate-300 text-sm max-h-96 overflow-y-auto">
            <section>
              <h3 className="text-white font-semibold text-lg mb-2">1. Coleta de Dados</h3>
              <p>O FutPro+ AI coleta apenas dados essenciais para personalizar sua experiência: nome, idade, posição e objetivos de treino. Todos os dados são armazenados localmente no seu dispositivo.</p>
            </section>
            
            <section>
              <h3 className="text-white font-semibold text-lg mb-2">2. Uso de Dados</h3>
              <p>Seus dados são usados exclusivamente para gerar planos de treino personalizados e acompanhar seu progresso. Não compartilhamos suas informações com terceiros.</p>
            </section>
            
            <section>
              <h3 className="text-white font-semibold text-lg mb-2">3. Anúncios</h3>
              <p>Utilizamos Google AdMob para exibir anúncios. O AdMob pode coletar dados anônimos de uso para personalização de anúncios, conforme sua política de privacidade.</p>
            </section>
            
            <section>
              <h3 className="text-white font-semibold text-lg mb-2">4. Segurança</h3>
              <p>Implementamos medidas de segurança para proteger seus dados. Como os dados são armazenados localmente, você tem controle total sobre eles.</p>
            </section>
            
            <section>
              <h3 className="text-white font-semibold text-lg mb-2">5. Seus Direitos</h3>
              <p>Você pode redefinir seu progresso a qualquer momento nas configurações do perfil, apagando todos os seus dados do aplicativo.</p>
            </section>
            
            <section>
              <h3 className="text-white font-semibold text-lg mb-2">6. Contato</h3>
              <p>Para dúvidas sobre privacidade, entre em contato: suporte@futproai.com</p>
            </section>
          </div>
          
          <Button
            onClick={() => setShowPrivacyPolicy(false)}
            className="w-full mt-6 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700"
          >
            Fechar
          </Button>
        </Card>
      </div>
    );
  }

  // Edit Profile Modal
  if (showEditProfile) {
    return (
      <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 overflow-y-auto">
        <Card className="bg-slate-900 border-emerald-500/30 p-6 max-w-2xl w-full my-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white font-bold text-2xl">Editar Perfil</h2>
            <button onClick={() => setShowEditProfile(false)} className="text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4 mb-6">
              <div 
                onClick={() => setShowAvatarPicker(true)}
                className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-green-600 rounded-full flex items-center justify-center text-white text-3xl font-bold cursor-pointer hover:scale-105 transition-transform"
              >
                {playerProfile.profilePhoto || playerProfile.name.charAt(0).toUpperCase()}
              </div>
              <Button
                onClick={() => setShowAvatarPicker(true)}
                variant="outline"
                className="border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
              >
                <Camera className="w-4 h-4 mr-2" />
                Alterar Foto
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-white text-sm font-medium mb-2 block">Nome Completo</label>
                <input
                  type="text"
                  placeholder="Seu nome completo"
                  className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={playerProfile.fullName || playerProfile.name}
                  onChange={(e) => updateProfile({ fullName: e.target.value, name: e.target.value.split(' ')[0] })}
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Idade</label>
                <input
                  type="number"
                  placeholder="Ex: 18"
                  className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={playerProfile.age || ""}
                  onChange={(e) => updateProfile({ age: parseInt(e.target.value) || 0 })}
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Altura (cm)</label>
                <input
                  type="number"
                  placeholder="Ex: 175"
                  className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={playerProfile.height || ""}
                  onChange={(e) => updateProfile({ height: parseInt(e.target.value) || 0 })}
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Peso (kg)</label>
                <input
                  type="number"
                  placeholder="Ex: 70"
                  className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={playerProfile.weight || ""}
                  onChange={(e) => updateProfile({ weight: parseInt(e.target.value) || 0 })}
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Cidade</label>
                <input
                  type="text"
                  placeholder="Sua cidade"
                  className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={playerProfile.city || ""}
                  onChange={(e) => updateProfile({ city: e.target.value })}
                />
              </div>

              <div>
                <label className="text-white text-sm font-medium mb-2 block">Posição</label>
                <select
                  className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={playerProfile.position}
                  onChange={(e) => updateProfile({ position: e.target.value as PlayerPosition })}
                >
                  <option value="goleiro">Goleiro</option>
                  <option value="zagueiro">Zagueiro</option>
                  <option value="lateral">Lateral</option>
                  <option value="meia">Meia</option>
                  <option value="atacante">Atacante</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-white text-sm font-medium mb-2 block">Objetivo Principal</label>
              <input
                type="text"
                placeholder="Ex: Melhorar resistência, perder peso, ganhar força"
                className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                value={playerProfile.mainGoal || ""}
                onChange={(e) => updateProfile({ mainGoal: e.target.value })}
              />
            </div>

            <Button
              onClick={() => setShowEditProfile(false)}
              className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700"
            >
              Salvar Alterações
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // Avatar Picker Modal
  if (showAvatarPicker) {
    return (
      <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
        <Card className="bg-slate-900 border-emerald-500/30 p-6 max-w-md w-full">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white font-bold text-xl">Escolher Avatar</h2>
            <button onClick={() => setShowAvatarPicker(false)} className="text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {defaultAvatars.map((avatar, idx) => (
              <button
                key={idx}
                onClick={() => {
                  updateProfile({ profilePhoto: avatar });
                  setShowAvatarPicker(false);
                }}
                className={`w-16 h-16 bg-gradient-to-br from-emerald-400 to-green-600 rounded-full flex items-center justify-center text-3xl hover:scale-110 transition-transform ${
                  playerProfile.profilePhoto === avatar ? 'ring-4 ring-emerald-400' : ''
                }`}
              >
                {avatar}
              </button>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  // Add Friend Modal
  if (showAddFriend) {
    return (
      <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
        <Card className="bg-slate-900 border-emerald-500/30 p-6 max-w-md w-full">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white font-bold text-xl">Adicionar Amigo</h2>
            <button onClick={() => setShowAddFriend(false)} className="text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-white text-sm font-medium mb-2 block">Nome de usuário ou código</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Digite o nome ou código"
                  className="flex-1 bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={friendSearch}
                  onChange={(e) => setFriendSearch(e.target.value)}
                />
                <Button
                  onClick={() => friendSearch && addFriend(friendSearch)}
                  className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700"
                >
                  <Search className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-4">
              <p className="text-slate-400 text-sm">
                💡 Dica: Compartilhe seu código de usuário com amigos para que eles possam te adicionar!
              </p>
              <div className="mt-3 flex items-center gap-2">
                <code className="flex-1 bg-slate-900 text-emerald-400 px-3 py-2 rounded font-mono text-sm">
                  {playerProfile.userId}
                </code>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-emerald-500/30 text-emerald-400"
                  onClick={() => {
                    navigator.clipboard.writeText(playerProfile.userId || "");
                    alert("Código copiado!");
                  }}
                >
                  Copiar
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  // Friend Profile Modal
  if (selectedFriend) {
    return (
      <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 overflow-y-auto">
        <Card className="bg-slate-900 border-emerald-500/30 p-6 max-w-md w-full my-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white font-bold text-xl">Perfil do Amigo</h2>
            <button onClick={() => setSelectedFriend(null)} className="text-slate-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-green-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {selectedFriend.profilePhoto || selectedFriend.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className="text-white font-bold text-xl">{selectedFriend.name}</h3>
                <p className="text-emerald-400">Nível {selectedFriend.level}</p>
                <p className="text-slate-400 text-sm">{selectedFriend.xp} XP Total</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-slate-800/50 border-slate-700 p-4 text-center">
                <p className="text-2xl font-bold text-emerald-400">{selectedFriend.weeklyXP}</p>
                <p className="text-slate-400 text-sm">XP esta semana</p>
              </Card>
              <Card className="bg-slate-800/50 border-slate-700 p-4 text-center">
                <p className="text-2xl font-bold text-yellow-400">{selectedFriend.achievements.length}</p>
                <p className="text-slate-400 text-sm">Conquistas</p>
              </Card>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-3">Conquistas Principais</h4>
              <div className="space-y-2">
                {achievements
                  .filter(a => selectedFriend.achievements.includes(a.id))
                  .slice(0, 3)
                  .map(ach => (
                    <div key={ach.id} className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-lg">
                      <span className="text-2xl">{ach.icon}</span>
                      <div>
                        <p className="text-white font-semibold text-sm">{ach.title}</p>
                        <p className="text-slate-400 text-xs">{ach.description}</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={() => removeFriend(selectedFriend.id)}
                variant="outline"
                className="flex-1 border-red-500/30 text-red-400 hover:bg-red-500/10"
              >
                Remover Amigo
              </Button>
              <Button
                onClick={() => {
                  setSelectedFriend(null);
                  setAiMessages(prev => [...prev, {
                    role: "ai",
                    text: `Mensagem enviada para ${selectedFriend.name}! 💬`
                  }]);
                }}
                className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700"
              >
                <Send className="w-4 h-4 mr-2" />
                Enviar Mensagem
              </Button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  // Workout Detail Modal
  if (selectedWorkout) {
    return (
      <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 overflow-y-auto">
        <Card className="bg-slate-900 border-emerald-500/30 p-6 max-w-3xl w-full my-8">
          <div className="relative mb-6 rounded-xl overflow-hidden">
            <img 
              src={selectedWorkout.videoUrl} 
              alt={selectedWorkout.title}
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
              <div>
                <h2 className="text-white font-bold text-2xl mb-1">{selectedWorkout.title}</h2>
                <p className="text-emerald-400">{selectedWorkout.description}</p>
              </div>
            </div>
            <button className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center hover:bg-emerald-600 transition-all">
              <Play className="w-8 h-8 text-white ml-1" />
            </button>
          </div>

          <div className="flex gap-2 mb-6 flex-wrap">
            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
              {selectedWorkout.duration}
            </Badge>
            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
              {selectedWorkout.difficulty}
            </Badge>
            <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
              +{selectedWorkout.xpReward} XP
            </Badge>
            <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
              {selectedWorkout.category}
            </Badge>
          </div>

          <div className="space-y-4 mb-6">
            <h3 className="text-white font-bold text-xl">Exercícios</h3>
            {selectedWorkout.exercises.map((exercise, idx) => (
              <Card key={idx} className="bg-slate-800/50 border-slate-700 p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-white font-semibold text-lg">{idx + 1}. {exercise.name}</h4>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  <div>
                    <p className="text-slate-400 text-xs">Séries</p>
                    <p className="text-white font-semibold">{exercise.sets}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs">Repetições</p>
                    <p className="text-white font-semibold">{exercise.reps}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs">Descanso</p>
                    <p className="text-white font-semibold">{exercise.rest}</p>
                  </div>
                </div>
                <p className="text-emerald-400 text-sm">💡 {exercise.tips}</p>
              </Card>
            ))}
          </div>

          <div className="flex gap-3">
            <Button
              onClick={() => setSelectedWorkout(null)}
              variant="outline"
              className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              Voltar
            </Button>
            {friends.length > 0 && (
              <Button
                onClick={() => {
                  shareWorkout(selectedWorkout.id, friends[0].id);
                  setSelectedWorkout(null);
                }}
                variant="outline"
                className="border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Compartilhar
              </Button>
            )}
            <Button
              onClick={() => completeWorkout(selectedWorkout.id)}
              disabled={selectedWorkout.completed}
              className={`flex-1 ${
                selectedWorkout.completed
                  ? "bg-slate-700 text-slate-400"
                  : "bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white"
              }`}
            >
              {selectedWorkout.completed ? "✓ Concluído" : "Marcar como Concluído"}
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // Onboarding Screen
  if (showOnboarding) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 flex items-center justify-center p-4">
        <Card className="w-full max-w-lg bg-slate-900/80 backdrop-blur-sm border-emerald-500/20 p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-400 to-green-600 rounded-full mb-4 animate-pulse">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">FutPro+ AI</h1>
            <p className="text-emerald-400">Seu treinador inteligente de futebol</p>
          </div>

          {onboardingStep === 1 && (
            <div className="space-y-6">
              <div>
                <label className="text-white text-sm font-medium mb-2 block">Seu Nome</label>
                <input
                  type="text"
                  placeholder="Digite seu nome"
                  className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={playerProfile.name}
                  onChange={(e) =>
                    setPlayerProfile({ ...playerProfile, name: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-white text-sm font-medium mb-2 block">Idade</label>
                <input
                  type="number"
                  placeholder="Ex: 18"
                  className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={playerProfile.age || ""}
                  onChange={(e) =>
                    setPlayerProfile({ ...playerProfile, age: parseInt(e.target.value) || 0 })
                  }
                />
              </div>
              <Button
                onClick={() => setOnboardingStep(2)}
                disabled={!playerProfile.name || !playerProfile.age}
                className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-semibold py-6 text-lg"
              >
                Continuar
              </Button>
            </div>
          )}

          {onboardingStep === 2 && (
            <div className="space-y-6">
              <div>
                <label className="text-white text-sm font-medium mb-3 block">Sua Posição</label>
                <div className="grid grid-cols-2 gap-3">
                  {([
                    { value: "goleiro", label: "Goleiro", icon: "🧤" },
                    { value: "zagueiro", label: "Zagueiro", icon: "🛡️" },
                    { value: "lateral", label: "Lateral", icon: "⚡" },
                    { value: "meia", label: "Meia", icon: "🎯" },
                    { value: "atacante", label: "Atacante", icon: "⚽" },
                  ] as const).map((pos) => (
                    <button
                      key={pos.value}
                      onClick={() => setPlayerProfile({ ...playerProfile, position: pos.value })}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        playerProfile.position === pos.value
                          ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                          : "bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600"
                      }`}
                    >
                      <div className="text-3xl mb-2">{pos.icon}</div>
                      <div className="font-semibold">{pos.label}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-white text-sm font-medium mb-3 block">Seu Nível</label>
                <div className="grid grid-cols-3 gap-3">
                  {([
                    { value: "iniciante", label: "Iniciante" },
                    { value: "intermediario", label: "Intermediário" },
                    { value: "avancado", label: "Avançado" },
                  ] as const).map((lvl) => (
                    <button
                      key={lvl.value}
                      onClick={() => setPlayerProfile({ ...playerProfile, level: lvl.value })}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        playerProfile.level === lvl.value
                          ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                          : "bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600"
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <Button
                  onClick={() => setOnboardingStep(1)}
                  variant="outline"
                  className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800"
                >
                  Voltar
                </Button>
                <Button
                  onClick={() => setOnboardingStep(3)}
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-semibold"
                >
                  Continuar
                </Button>
              </div>
            </div>
          )}

          {onboardingStep === 3 && (
            <div className="space-y-6">
              <div>
                <label className="text-white text-sm font-medium mb-3 block">Seus Objetivos (escolha até 3)</label>
                <div className="grid grid-cols-2 gap-3">
                  {([
                    { value: "velocidade", label: "Velocidade", icon: "⚡" },
                    { value: "forca", label: "Força", icon: "💪" },
                    { value: "resistencia", label: "Resistência", icon: "🏃" },
                    { value: "tecnica", label: "Técnica", icon: "⚽" },
                    { value: "controle", label: "Controle", icon: "🎯" },
                  ] as const).map((goal) => (
                    <button
                      key={goal.value}
                      onClick={() => {
                        const goals = playerProfile.goals.includes(goal.value)
                          ? playerProfile.goals.filter((g) => g !== goal.value)
                          : playerProfile.goals.length < 3
                          ? [...playerProfile.goals, goal.value]
                          : playerProfile.goals;
                        setPlayerProfile({ ...playerProfile, goals });
                      }}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        playerProfile.goals.includes(goal.value)
                          ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                          : "bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600"
                      }`}
                    >
                      <div className="text-2xl mb-1">{goal.icon}</div>
                      <div className="font-semibold text-sm">{goal.label}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <Button
                  onClick={() => setOnboardingStep(2)}
                  variant="outline"
                  className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800"
                >
                  Voltar
                </Button>
                <Button
                  onClick={saveProfile}
                  disabled={playerProfile.goals.length === 0}
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-semibold"
                >
                  Começar Treino! 🚀
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    );
  }

  const performanceImprovement = calculatePerformanceImprovement();

  // Main App
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 pb-20">
      {/* Header */}
      <div className="bg-slate-900/50 backdrop-blur-sm border-b border-emerald-500/20 p-4 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-green-600 rounded-full flex items-center justify-center">
              <Trophy className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg">FutPro+ AI</h1>
              <p className="text-emerald-400 text-xs">Nível {playerProfile.level_number}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-white font-semibold">{playerProfile.xp} XP</p>
              <Progress value={(playerProfile.xp % 500) / 5} className="w-24 h-2" />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto p-4">
        {activeTab === "home" && (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-emerald-500 to-green-600 rounded-2xl p-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
              <div className="relative z-10">
                <h2 className="text-2xl font-bold mb-2">Olá, {playerProfile.name}! ⚽</h2>
                <p className="text-emerald-50 mb-4">Pronto para treinar hoje?</p>
                {playerProfile.streak > 0 && (
                  <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2">
                    <span className="text-2xl">🔥</span>
                    <span className="font-semibold">{playerProfile.streak} dias de sequência!</span>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Card className="bg-slate-900/80 border-emerald-500/20 p-4 text-center hover:border-emerald-500/40 transition-all">
                <Target className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">{playerProfile.completedWorkouts}</p>
                <p className="text-slate-400 text-sm">Treinos</p>
              </Card>
              <Card className="bg-slate-900/80 border-emerald-500/20 p-4 text-center hover:border-emerald-500/40 transition-all">
                <Zap className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">{playerProfile.xp}</p>
                <p className="text-slate-400 text-sm">XP Total</p>
              </Card>
              <Card className="bg-slate-900/80 border-emerald-500/20 p-4 text-center hover:border-emerald-500/40 transition-all">
                <TrendingUp className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">{playerProfile.level_number}</p>
                <p className="text-slate-400 text-sm">Nível</p>
              </Card>
              <Card className="bg-slate-900/80 border-emerald-500/20 p-4 text-center hover:border-emerald-500/40 transition-all">
                <Award className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-white">{achievements.filter(a => a.unlocked).length}</p>
                <p className="text-slate-400 text-sm">Medalhas</p>
              </Card>
            </div>

            <div>
              <h3 className="text-white font-bold text-xl mb-4">Treinos Recomendados para {playerProfile.position}</h3>
              <div className="space-y-3">
                {workouts
                  .filter(w => w.position.includes(playerProfile.position))
                  .slice(0, 3)
                  .map((workout) => (
                    <Card
                      key={workout.id}
                      className="bg-slate-900/80 border-emerald-500/20 p-4 hover:border-emerald-500/40 transition-all cursor-pointer"
                      onClick={() => !workout.isPremium && setSelectedWorkout(workout)}
                    >
                      <div className="flex gap-4">
                        <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                          <img src={workout.videoUrl} alt={workout.title} className="w-full h-full object-cover" />
                          {workout.isPremium && (
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                              <Lock className="w-6 h-6 text-yellow-400" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-white font-semibold text-lg mb-1">{workout.title}</h4>
                          <p className="text-slate-400 text-sm mb-2 line-clamp-2">{workout.description}</p>
                          <div className="flex gap-2 flex-wrap">
                            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-xs">
                              {workout.duration}
                            </Badge>
                            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                              {workout.difficulty}
                            </Badge>
                            <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 text-xs">
                              +{workout.xpReward} XP
                            </Badge>
                          </div>
                        </div>
                      </div>
                      {workout.isPremium ? (
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            unlockPremiumWorkout(workout.id);
                          }}
                          className="w-full mt-3 bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white"
                        >
                          <Gift className="w-4 h-4 mr-2" />
                          Assistir Vídeo para Desbloquear
                        </Button>
                      ) : (
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedWorkout(workout);
                          }}
                          disabled={workout.completed}
                          className={`w-full mt-3 ${
                            workout.completed
                              ? "bg-slate-700 text-slate-400"
                              : "bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white"
                          }`}
                        >
                          {workout.completed ? "✓ Concluído" : "Ver Detalhes"}
                        </Button>
                      )}
                    </Card>
                  ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "workouts" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-white font-bold text-2xl mb-2">Biblioteca de Treinos</h2>
              <p className="text-slate-400">Escolha treinos específicos para sua posição e objetivos</p>
            </div>

            <Tabs defaultValue="all" className="w-full">
              <TabsList className="bg-slate-900/80 border border-emerald-500/20">
                <TabsTrigger value="all">Todos</TabsTrigger>
                <TabsTrigger value="position">Minha Posição</TabsTrigger>
                <TabsTrigger value="completed">Concluídos</TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="space-y-3 mt-4">
                {workouts.map((workout) => (
                  <Card
                    key={workout.id}
                    className="bg-slate-900/80 border-emerald-500/20 p-4 hover:border-emerald-500/40 transition-all cursor-pointer"
                    onClick={() => !workout.isPremium && setSelectedWorkout(workout)}
                  >
                    <div className="flex gap-4">
                      <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={workout.videoUrl} alt={workout.title} className="w-full h-full object-cover" />
                        {workout.isPremium && (
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                            <Lock className="w-6 h-6 text-yellow-400" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white font-semibold text-lg mb-1">{workout.title}</h4>
                        <p className="text-slate-400 text-sm mb-2">{workout.description}</p>
                        <div className="flex gap-2 flex-wrap">
                          <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-xs">
                            {workout.duration}
                          </Badge>
                          <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                            {workout.difficulty}
                          </Badge>
                          <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 text-xs">
                            +{workout.xpReward} XP
                          </Badge>
                          <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30 text-xs">
                            {workout.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    {workout.isPremium ? (
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          unlockPremiumWorkout(workout.id);
                        }}
                        className="w-full mt-3 bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white"
                      >
                        <Gift className="w-4 h-4 mr-2" />
                        Assistir Vídeo para Desbloquear
                      </Button>
                    ) : (
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedWorkout(workout);
                        }}
                        className="w-full mt-3 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white"
                      >
                        Ver Detalhes
                      </Button>
                    )}
                  </Card>
                ))}
              </TabsContent>
              
              <TabsContent value="position" className="space-y-3 mt-4">
                {workouts
                  .filter(w => w.position.includes(playerProfile.position))
                  .map((workout) => (
                    <Card
                      key={workout.id}
                      className="bg-slate-900/80 border-emerald-500/20 p-4 hover:border-emerald-500/40 transition-all cursor-pointer"
                      onClick={() => !workout.isPremium && setSelectedWorkout(workout)}
                    >
                      <div className="flex gap-4">
                        <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                          <img src={workout.videoUrl} alt={workout.title} className="w-full h-full object-cover" />
                          {workout.isPremium && (
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                              <Lock className="w-6 h-6 text-yellow-400" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-white font-semibold text-lg mb-1">{workout.title}</h4>
                          <p className="text-slate-400 text-sm mb-2">{workout.description}</p>
                          <div className="flex gap-2 flex-wrap">
                            <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-xs">
                              {workout.duration}
                            </Badge>
                            <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">
                              {workout.difficulty}
                            </Badge>
                            <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 text-xs">
                              +{workout.xpReward} XP
                            </Badge>
                          </div>
                        </div>
                      </div>
                      {workout.isPremium ? (
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            unlockPremiumWorkout(workout.id);
                          }}
                          className="w-full mt-3 bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white"
                        >
                          <Gift className="w-4 h-4 mr-2" />
                          Assistir Vídeo para Desbloquear
                        </Button>
                      ) : (
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedWorkout(workout);
                          }}
                          className="w-full mt-3 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white"
                        >
                          Ver Detalhes
                        </Button>
                      )}
                    </Card>
                  ))}
              </TabsContent>
              
              <TabsContent value="completed" className="space-y-3 mt-4">
                {workouts.filter(w => w.completed).length === 0 ? (
                  <Card className="bg-slate-900/80 border-emerald-500/20 p-8 text-center">
                    <Target className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400">Nenhum treino concluído ainda. Comece agora!</p>
                  </Card>
                ) : (
                  workouts
                    .filter(w => w.completed)
                    .map((workout) => (
                      <Card
                        key={workout.id}
                        className="bg-slate-900/80 border-emerald-500/20 p-4 hover:border-emerald-500/40 transition-all cursor-pointer"
                        onClick={() => setSelectedWorkout(workout)}
                      >
                        <div className="flex gap-4">
                          <div className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                            <img src={workout.videoUrl} alt={workout.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
                              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                            </div>
                          </div>
                          <div className="flex-1">
                            <h4 className="text-white font-semibold text-lg mb-1">{workout.title}</h4>
                            <p className="text-slate-400 text-sm mb-2">{workout.description}</p>
                            <div className="flex gap-2 flex-wrap">
                              <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 text-xs">
                                ✓ Concluído
                              </Badge>
                              <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 text-xs">
                                +{workout.xpReward} XP
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))
                )}
              </TabsContent>
            </Tabs>
          </div>
        )}

        {activeTab === "ai-coach" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-white font-bold text-2xl flex items-center gap-2 mb-2">
                <MessageCircle className="w-7 h-7 text-emerald-400" />
                IA Coach
              </h2>
              <p className="text-slate-400">Seu treinador pessoal disponível 24/7</p>
            </div>

            <Card className="bg-slate-900/80 border-emerald-500/20 p-4 h-[500px] flex flex-col">
              <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
                {aiMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        msg.role === "user"
                          ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white"
                          : "bg-slate-800 text-slate-200 border border-slate-700"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <div className="flex gap-2 flex-wrap">
                  <button
                    onClick={() => setUserMessage("Como melhorar minha velocidade?")}
                    className="text-xs bg-slate-800 text-slate-300 px-3 py-2 rounded-full hover:bg-slate-700 transition-all"
                  >
                    💨 Velocidade
                  </button>
                  <button
                    onClick={() => setUserMessage("Qual a melhor alimentação?")}
                    className="text-xs bg-slate-800 text-slate-300 px-3 py-2 rounded-full hover:bg-slate-700 transition-all"
                  >
                    🥗 Nutrição
                  </button>
                  <button
                    onClick={() => setUserMessage("Preciso de motivação")}
                    className="text-xs bg-slate-800 text-slate-300 px-3 py-2 rounded-full hover:bg-slate-700 transition-all"
                  >
                    🔥 Motivação
                  </button>
                  <button
                    onClick={() => setUserMessage("Como evitar lesões?")}
                    className="text-xs bg-slate-800 text-slate-300 px-3 py-2 rounded-full hover:bg-slate-700 transition-all"
                  >
                    🛡️ Prevenção
                  </button>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Pergunte ao seu treinador..."
                    className="flex-1 bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    value={userMessage}
                    onChange={(e) => setUserMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && sendAiMessage()}
                  />
                  <Button
                    onClick={sendAiMessage}
                    className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700"
                  >
                    Enviar
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === "stats" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-white font-bold text-2xl flex items-center gap-2 mb-2">
                <BarChart3 className="w-7 h-7 text-emerald-400" />
                Estatísticas Gerais
              </h2>
              <p className="text-slate-400">Acompanhe seu progresso completo</p>
            </div>

            <Tabs defaultValue="progress" className="w-full">
              <TabsList className="bg-slate-900/80 border border-emerald-500/20">
                <TabsTrigger value="progress">Progresso</TabsTrigger>
                <TabsTrigger value="achievements">Conquistas</TabsTrigger>
              </TabsList>

              <TabsContent value="progress" className="space-y-4 mt-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Card className="bg-slate-900/80 border-emerald-500/20 p-6">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-emerald-400" />
                      Progresso Semanal
                    </h3>
                    <div className="space-y-3">
                      {["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"].map((day, idx) => (
                        <div key={day}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-slate-400">{day}</span>
                            <span className="text-emerald-400">{idx < 3 ? `${idx + 1} treino${idx > 0 ? 's' : ''}` : '-'}</span>
                          </div>
                          <Progress value={idx < 3 ? (idx + 1) * 33 : 0} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card className="bg-slate-900/80 border-emerald-500/20 p-6">
                    <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-blue-400" />
                      Evolução de XP
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-slate-400">Nível Atual</span>
                          <span className="text-white font-semibold">{playerProfile.level_number}</span>
                        </div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-slate-400">XP Total</span>
                          <span className="text-emerald-400 font-semibold">{playerProfile.xp}</span>
                        </div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-slate-400">Próximo Nível</span>
                          <span className="text-slate-300">{playerProfile.level_number * 500} XP</span>
                        </div>
                        <Progress 
                          value={(playerProfile.xp % 500) / 5} 
                          className="h-3 mt-3" 
                        />
                        <p className="text-xs text-slate-400 mt-2 text-center">
                          Faltam {(playerProfile.level_number * 500) - playerProfile.xp} XP para o próximo nível
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>

                <Card className="bg-slate-900/80 border-emerald-500/20 p-6">
                  <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-purple-400" />
                    Resumo Geral
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-emerald-400">{playerProfile.completedWorkouts}</p>
                      <p className="text-slate-400 text-sm mt-1">Treinos Completos</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-yellow-400">{playerProfile.xp}</p>
                      <p className="text-slate-400 text-sm mt-1">XP Acumulado</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-blue-400">{playerProfile.streak}</p>
                      <p className="text-slate-400 text-sm mt-1">Dias de Sequência</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-purple-400">{achievements.filter(a => a.unlocked).length}</p>
                      <p className="text-slate-400 text-sm mt-1">Conquistas</p>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="achievements" className="space-y-4 mt-4">
                <Tabs defaultValue="all" className="w-full">
                  <TabsList className="bg-slate-800/50 border border-slate-700">
                    <TabsTrigger value="all">Todas</TabsTrigger>
                    <TabsTrigger value="treino">Treino</TabsTrigger>
                    <TabsTrigger value="alimentacao">Alimentação</TabsTrigger>
                    <TabsTrigger value="social">Social</TabsTrigger>
                  </TabsList>

                  <TabsContent value="all" className="space-y-3 mt-4">
                    {achievements.map((achievement) => (
                      <Card
                        key={achievement.id}
                        className={`p-4 transition-all ${
                          achievement.unlocked
                            ? "bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-500/30"
                            : "bg-slate-900/80 border-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${
                            achievement.unlocked
                              ? "bg-gradient-to-br from-yellow-400 to-orange-500"
                              : "bg-slate-800"
                          }`}>
                            {achievement.unlocked ? achievement.icon : "🔒"}
                          </div>
                          <div className="flex-1">
                            <h4 className={`font-semibold text-lg mb-1 ${
                              achievement.unlocked ? "text-yellow-400" : "text-slate-400"
                            }`}>
                              {achievement.title}
                            </h4>
                            <p className="text-slate-400 text-sm mb-2">{achievement.description}</p>
                            {achievement.unlocked && achievement.unlockedDate && (
                              <p className="text-xs text-slate-500">
                                Desbloqueada em {new Date(achievement.unlockedDate).toLocaleDateString('pt-BR')}
                              </p>
                            )}
                            {!achievement.unlocked && achievement.xpRequired > 0 && (
                              <div>
                                <Progress 
                                  value={(playerProfile.xp / achievement.xpRequired) * 100} 
                                  className="h-2 mb-1" 
                                />
                                <p className="text-xs text-slate-500">
                                  {playerProfile.xp} / {achievement.xpRequired} XP
                                </p>
                              </div>
                            )}
                          </div>
                          {achievement.unlocked && (
                            <CheckCircle2 className="w-8 h-8 text-yellow-400" />
                          )}
                        </div>
                      </Card>
                    ))}
                  </TabsContent>

                  <TabsContent value="treino" className="space-y-3 mt-4">
                    {achievements.filter(a => a.category === "treino").map((achievement) => (
                      <Card
                        key={achievement.id}
                        className={`p-4 transition-all ${
                          achievement.unlocked
                            ? "bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-500/30"
                            : "bg-slate-900/80 border-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${
                            achievement.unlocked
                              ? "bg-gradient-to-br from-yellow-400 to-orange-500"
                              : "bg-slate-800"
                          }`}>
                            {achievement.unlocked ? achievement.icon : "🔒"}
                          </div>
                          <div className="flex-1">
                            <h4 className={`font-semibold text-lg mb-1 ${
                              achievement.unlocked ? "text-yellow-400" : "text-slate-400"
                            }`}>
                              {achievement.title}
                            </h4>
                            <p className="text-slate-400 text-sm">{achievement.description}</p>
                          </div>
                          {achievement.unlocked && (
                            <CheckCircle2 className="w-8 h-8 text-yellow-400" />
                          )}
                        </div>
                      </Card>
                    ))}
                  </TabsContent>

                  <TabsContent value="alimentacao" className="space-y-3 mt-4">
                    {achievements.filter(a => a.category === "alimentacao").map((achievement) => (
                      <Card
                        key={achievement.id}
                        className={`p-4 transition-all ${
                          achievement.unlocked
                            ? "bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-500/30"
                            : "bg-slate-900/80 border-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${
                            achievement.unlocked
                              ? "bg-gradient-to-br from-yellow-400 to-orange-500"
                              : "bg-slate-800"
                          }`}>
                            {achievement.unlocked ? achievement.icon : "🔒"}
                          </div>
                          <div className="flex-1">
                            <h4 className={`font-semibold text-lg mb-1 ${
                              achievement.unlocked ? "text-yellow-400" : "text-slate-400"
                            }`}>
                              {achievement.title}
                            </h4>
                            <p className="text-slate-400 text-sm">{achievement.description}</p>
                          </div>
                          {achievement.unlocked && (
                            <CheckCircle2 className="w-8 h-8 text-yellow-400" />
                          )}
                        </div>
                      </Card>
                    ))}
                  </TabsContent>

                  <TabsContent value="social" className="space-y-3 mt-4">
                    {achievements.filter(a => a.category === "social").map((achievement) => (
                      <Card
                        key={achievement.id}
                        className={`p-4 transition-all ${
                          achievement.unlocked
                            ? "bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-500/30"
                            : "bg-slate-900/80 border-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl ${
                            achievement.unlocked
                              ? "bg-gradient-to-br from-yellow-400 to-orange-500"
                              : "bg-slate-800"
                          }`}>
                            {achievement.unlocked ? achievement.icon : "🔒"}
                          </div>
                          <div className="flex-1">
                            <h4 className={`font-semibold text-lg mb-1 ${
                              achievement.unlocked ? "text-yellow-400" : "text-slate-400"
                            }`}>
                              {achievement.title}
                            </h4>
                            <p className="text-slate-400 text-sm">{achievement.description}</p>
                          </div>
                          {achievement.unlocked && (
                            <CheckCircle2 className="w-8 h-8 text-yellow-400" />
                          )}
                        </div>
                      </Card>
                    ))}
                  </TabsContent>
                </Tabs>
              </TabsContent>
            </Tabs>
          </div>
        )}

        {activeTab === "nutrition" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-white font-bold text-2xl flex items-center gap-2 mb-2">
                <Utensils className="w-7 h-7 text-orange-400" />
                Nutrição e Alimentação
              </h2>
              <p className="text-slate-400">Acompanhe sua alimentação e ganhe XP</p>
            </div>

            <Card className="bg-gradient-to-r from-orange-500 to-red-600 p-6 text-white">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Utensils className="w-8 h-8" />
                  <div>
                    <h3 className="font-bold text-xl">Plano Nutricional</h3>
                    <p className="text-orange-100 text-sm">Personalizado para {playerProfile.level}s</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold">{playerProfile.nutritionStreak || 0}</p>
                  <p className="text-sm text-orange-100">dias seguidos</p>
                </div>
              </div>
              <div className="bg-white/20 rounded-lg p-3">
                <p className="text-sm">Meta diária: <span className="font-bold">
                  {playerProfile.level === "avancado" ? "3000-3500" : playerProfile.level === "intermediario" ? "2500-3000" : "2000-2500"} calorias
                </span></p>
              </div>
            </Card>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <Card className="bg-slate-900/80 border-orange-500/20 p-4 text-center">
                <p className="text-3xl font-bold text-orange-400">{mealLogs.length * 10}</p>
                <p className="text-slate-400 text-sm mt-1">XP de Nutrição</p>
              </Card>
              <Card className="bg-slate-900/80 border-orange-500/20 p-4 text-center">
                <p className="text-3xl font-bold text-green-400">{mealLogs.filter(m => m.date === new Date().toISOString().split('T')[0]).length}</p>
                <p className="text-slate-400 text-sm mt-1">Refeições Hoje</p>
              </Card>
              <Card className="bg-slate-900/80 border-orange-500/20 p-4 text-center">
                <p className="text-3xl font-bold text-blue-400">{playerProfile.nutritionStreak || 0}</p>
                <p className="text-slate-400 text-sm mt-1">Dias Consecutivos</p>
              </Card>
            </div>

            <div className="space-y-3">
              <h3 className="text-white font-semibold text-lg">Refeições do Dia</h3>
              {nutritionPlans.map((plan, idx) => {
                const today = new Date().toISOString().split('T')[0];
                const isLogged = mealLogs.some(log => log.date === today && log.meal === plan.meal);
                
                return (
                  <Card key={idx} className="bg-slate-900/80 border-emerald-500/20 p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-white font-semibold text-lg">{plan.meal}</h4>
                        <p className="text-emerald-400 text-sm">{plan.time}</p>
                      </div>
                      <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                        {plan.calories} kcal
                      </Badge>
                    </div>
                    <ul className="space-y-1 mb-3">
                      {plan.foods.map((food, foodIdx) => (
                        <li key={foodIdx} className="text-slate-300 text-sm flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          {food}
                        </li>
                      ))}
                    </ul>
                    <Button
                      onClick={() => !isLogged && logMeal(plan.meal)}
                      disabled={isLogged}
                      className={`w-full ${
                        isLogged
                          ? "bg-slate-700 text-slate-400"
                          : "bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white"
                      }`}
                    >
                      {isLogged ? "✓ Registrado (+10 XP)" : "Registrar Refeição (+10 XP)"}
                    </Button>
                  </Card>
                );
              })}
            </div>

            <Card className="bg-slate-900/80 border-blue-500/20 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Droplets className="w-8 h-8 text-blue-400" />
                <div>
                  <h3 className="text-white font-semibold text-lg">Hidratação</h3>
                  <p className="text-slate-400 text-sm">Essencial para performance</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Meta diária</span>
                  <span className="text-blue-400 font-semibold">3-4 litros</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Durante treino</span>
                  <span className="text-blue-400 font-semibold">500ml/hora</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Pós-treino</span>
                  <span className="text-blue-400 font-semibold">1 litro</span>
                </div>
              </div>
            </Card>

            <Card className="bg-slate-900/80 border-purple-500/20 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Moon className="w-8 h-8 text-purple-400" />
                <div>
                  <h3 className="text-white font-semibold text-lg">Descanso</h3>
                  <p className="text-slate-400 text-sm">Recuperação é treino</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Sono recomendado</span>
                  <span className="text-purple-400 font-semibold">8-10 horas</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Horário ideal</span>
                  <span className="text-purple-400 font-semibold">22h - 7h</span>
                </div>
                <p className="text-slate-400 text-sm mt-3">
                  💡 Dica: Evite telas 1 hora antes de dormir para melhor qualidade de sono.
                </p>
              </div>
            </Card>
          </div>
        )}

        {activeTab === "friends" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-white font-bold text-2xl flex items-center gap-2 mb-2">
                  <Users className="w-7 h-7 text-emerald-400" />
                  Amigos
                </h2>
                <p className="text-slate-400">Compare seu progresso e motive seus amigos</p>
              </div>
              <Button
                onClick={() => setShowAddFriend(true)}
                className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700"
              >
                <Users className="w-4 h-4 mr-2" />
                Adicionar
              </Button>
            </div>

            <Card className="bg-gradient-to-r from-purple-500 to-pink-600 p-6 text-white">
              <h3 className="font-bold text-xl mb-3">🏆 Ranking Semanal</h3>
              <p className="text-purple-100 text-sm mb-4">Baseado em XP ganho esta semana</p>
              <div className="space-y-3">
                {[...friends, {
                  id: playerProfile.userId || "me",
                  name: playerProfile.name,
                  level: playerProfile.level_number,
                  xp: playerProfile.xp,
                  weeklyXP: playerProfile.xp % 500,
                  achievements: playerProfile.achievements,
                  profilePhoto: playerProfile.profilePhoto
                }]
                  .sort((a, b) => b.weeklyXP - a.weeklyXP)
                  .map((friend, idx) => (
                    <div key={friend.id} className="flex items-center gap-3 bg-white/20 rounded-lg p-3">
                      <div className="text-2xl font-bold w-8">{idx + 1}º</div>
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-green-600 rounded-full flex items-center justify-center text-xl font-bold">
                        {friend.profilePhoto || friend.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">{friend.name} {friend.id === playerProfile.userId && "(Você)"}</p>
                        <p className="text-sm text-purple-100">{friend.weeklyXP} XP esta semana</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{friend.xp}</p>
                        <p className="text-xs text-purple-100">XP Total</p>
                      </div>
                    </div>
                  ))}
              </div>
            </Card>

            <div>
              <h3 className="text-white font-semibold text-lg mb-3">Seus Amigos</h3>
              {friends.length === 0 ? (
                <Card className="bg-slate-900/80 border-emerald-500/20 p-8 text-center">
                  <Users className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 mb-4">Você ainda não tem amigos adicionados.</p>
                  <Button
                    onClick={() => setShowAddFriend(true)}
                    className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700"
                  >
                    Adicionar Primeiro Amigo
                  </Button>
                </Card>
              ) : (
                <div className="space-y-3">
                  {friends.map((friend) => (
                    <Card
                      key={friend.id}
                      className="bg-slate-900/80 border-emerald-500/20 p-4 hover:border-emerald-500/40 transition-all cursor-pointer"
                      onClick={() => setSelectedFriend(friend)}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-green-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                          {friend.profilePhoto || friend.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1">
                          <h4 className="text-white font-semibold text-lg">{friend.name}</h4>
                          <p className="text-emerald-400 text-sm">Nível {friend.level} • {friend.xp} XP</p>
                          <div className="flex gap-1 mt-1">
                            {friend.achievements.slice(0, 3).map((achId, idx) => {
                              const ach = achievements.find(a => a.id === achId);
                              return ach ? (
                                <span key={idx} className="text-lg">{ach.icon}</span>
                              ) : null;
                            })}
                            {friend.achievements.length > 3 && (
                              <span className="text-slate-400 text-sm">+{friend.achievements.length - 3}</span>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-emerald-400">{friend.weeklyXP}</p>
                          <p className="text-slate-400 text-xs">XP/semana</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "profile" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-white font-bold text-2xl flex items-center gap-2 mb-2">
                <User className="w-7 h-7 text-emerald-400" />
                Meu Perfil
              </h2>
              <p className="text-slate-400">Gerencie suas informações e configurações</p>
            </div>

            <Card className="bg-slate-900/80 border-emerald-500/20 p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-green-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                  {playerProfile.profilePhoto || playerProfile.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold text-xl">{playerProfile.fullName || playerProfile.name}</h3>
                  <p className="text-emerald-400 capitalize">{playerProfile.position}</p>
                  <p className="text-slate-400 text-sm">
                    {playerProfile.age} anos
                    {playerProfile.city && ` • ${playerProfile.city}`}
                  </p>
                </div>
                <Button
                  onClick={() => setShowEditProfile(true)}
                  variant="outline"
                  className="border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Editar
                </Button>
              </div>

              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-semibold">Nível {playerProfile.level_number}</span>
                  <span className="text-emerald-400">{playerProfile.xp} / {playerProfile.level_number * 500} XP</span>
                </div>
                <Progress value={(playerProfile.xp / (playerProfile.level_number * 500)) * 100} className="h-3" />
              </div>

              {performanceImprovement > 0 && (
                <Card className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-blue-500/30 p-4 mb-6">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-8 h-8 text-blue-400" />
                    <div>
                      <p className="text-white font-semibold">Você está {performanceImprovement}% melhor</p>
                      <p className="text-slate-300 text-sm">do que na semana passada! Continue assim! 🚀</p>
                    </div>
                  </div>
                </Card>
              )}

              <div className="grid grid-cols-2 gap-4 mb-6">
                {playerProfile.height && (
                  <div>
                    <p className="text-slate-400 text-sm">Altura</p>
                    <p className="text-white font-semibold">{playerProfile.height} cm</p>
                  </div>
                )}
                {playerProfile.weight && (
                  <div>
                    <p className="text-slate-400 text-sm">Peso</p>
                    <p className="text-white font-semibold">{playerProfile.weight} kg</p>
                  </div>
                )}
                <div>
                  <p className="text-slate-400 text-sm">Nível de Habilidade</p>
                  <p className="text-white font-semibold capitalize">
                    {playerProfile.level === "intermediario" ? "Intermediário" : playerProfile.level}
                  </p>
                </div>
                {playerProfile.mainGoal && (
                  <div>
                    <p className="text-slate-400 text-sm">Objetivo Principal</p>
                    <p className="text-white font-semibold">{playerProfile.mainGoal}</p>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-slate-400 text-sm mb-2">Estatísticas Resumidas</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="bg-slate-800/50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-emerald-400">{playerProfile.level_number}</p>
                      <p className="text-slate-400 text-xs">Nível</p>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-yellow-400">{playerProfile.xp}</p>
                      <p className="text-slate-400 text-xs">XP Total</p>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-blue-400">{playerProfile.streak}</p>
                      <p className="text-slate-400 text-xs">Dias Seguidos</p>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-purple-400">{playerProfile.completedWorkouts}</p>
                      <p className="text-slate-400 text-xs">Treinos</p>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-slate-400 text-sm mb-2">Conquistas Desbloqueadas</p>
                  <div className="bg-slate-800/50 rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-orange-400">{achievements.filter(a => a.unlocked).length}/{achievements.length}</p>
                    <p className="text-slate-400 text-xs">Medalhas Conquistadas</p>
                  </div>
                </div>

                {playerProfile.goals.length > 0 && (
                  <div>
                    <p className="text-slate-400 text-sm mb-2">Objetivos</p>
                    <div className="flex gap-2 flex-wrap">
                      {playerProfile.goals.map((goal) => (
                        <Badge key={goal} className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 capitalize">
                          {goal === "forca" ? "Força" : goal === "tecnica" ? "Técnica" : goal === "resistencia" ? "Resistência" : goal}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>

            <Card className="bg-slate-900/80 border-emerald-500/20 p-6">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5 text-slate-400" />
                Configurações
              </h3>
              <div className="space-y-3">
                <button
                  onClick={() => setShowPrivacyPolicy(true)}
                  className="w-full flex items-center justify-between p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all"
                >
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-blue-400" />
                    <span className="text-white">Política de Privacidade</span>
                  </div>
                  <span className="text-slate-400">→</span>
                </button>

                <button
                  onClick={() => setShowPrivacyPolicy(true)}
                  className="w-full flex items-center justify-between p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-green-400" />
                    <span className="text-white">Termos de Uso</span>
                  </div>
                  <span className="text-slate-400">→</span>
                </button>

                <button
                  onClick={() => {
                    if (confirm("Tem certeza que deseja redefinir todo o seu progresso? Esta ação não pode ser desfeita.")) {
                      localStorage.removeItem("futpro_profile");
                      localStorage.removeItem("futpro_workouts");
                      localStorage.removeItem("futpro_friends");
                      localStorage.removeItem("futpro_meal_logs");
                      localStorage.removeItem("futpro_achievements");
                      window.location.reload();
                    }
                  }}
                  className="w-full flex items-center justify-between p-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-lg transition-all"
                >
                  <div className="flex items-center gap-3">
                    <Target className="w-5 h-5 text-red-400" />
                    <span className="text-red-400">Redefinir Progresso</span>
                  </div>
                  <span className="text-red-400">⚠️</span>
                </button>
              </div>
            </Card>

            <Card className="bg-gradient-to-r from-slate-800 to-slate-900 border-slate-700 p-6 text-center">
              <p className="text-slate-400 text-sm mb-2">FutPro+ AI v1.0</p>
              <p className="text-slate-500 text-xs">Desenvolvido com ❤️ para jogadores de futebol</p>
            </Card>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-sm border-t border-emerald-500/20 p-2 z-20">
        <div className="max-w-6xl mx-auto flex justify-around">
          <button
            onClick={() => setActiveTab("home")}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
              activeTab === "home" ? "text-emerald-400 bg-emerald-500/10" : "text-slate-400 hover:text-slate-300"
            }`}
          >
            <HomeIcon className="w-5 h-5" />
            <span className="text-xs font-medium">Início</span>
          </button>
          <button
            onClick={() => setActiveTab("workouts")}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
              activeTab === "workouts" ? "text-emerald-400 bg-emerald-500/10" : "text-slate-400 hover:text-slate-300"
            }`}
          >
            <Activity className="w-5 h-5" />
            <span className="text-xs font-medium">Treinos</span>
          </button>
          <button
            onClick={() => setActiveTab("nutrition")}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
              activeTab === "nutrition" ? "text-emerald-400 bg-emerald-500/10" : "text-slate-400 hover:text-slate-300"
            }`}
          >
            <Utensils className="w-5 h-5" />
            <span className="text-xs font-medium">Nutrição</span>
          </button>
          <button
            onClick={() => setActiveTab("friends")}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
              activeTab === "friends" ? "text-emerald-400 bg-emerald-500/10" : "text-slate-400 hover:text-slate-300"
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="text-xs font-medium">Amigos</span>
          </button>
          <button
            onClick={() => setActiveTab("ai-coach")}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
              activeTab === "ai-coach" ? "text-emerald-400 bg-emerald-500/10" : "text-slate-400 hover:text-slate-300"
            }`}
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-xs font-medium">IA</span>
          </button>
          <button
            onClick={() => setActiveTab("stats")}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
              activeTab === "stats" ? "text-emerald-400 bg-emerald-500/10" : "text-slate-400 hover:text-slate-300"
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            <span className="text-xs font-medium">Stats</span>
          </button>
          <button
            onClick={() => setActiveTab("profile")}
            className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
              activeTab === "profile" ? "text-emerald-400 bg-emerald-500/10" : "text-slate-400 hover:text-slate-300"
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-xs font-medium">Perfil</span>
          </button>
        </div>
      </div>
    </div>
  );
}
