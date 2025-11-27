/**
 * Sistema de Conquistas - FutPro+ AI
 * Conquistas automáticas com triggers
 * Integração com progresso, streak, nutrição e social
 */

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
  category: 'treino' | 'alimentacao' | 'social' | 'geral';
  trigger: AchievementTrigger;
}

export type AchievementTrigger =
  | { type: 'first_day' }
  | { type: 'streak_days'; days: number }
  | { type: 'total_workouts'; count: number }
  | { type: 'xp_reached'; xp: number }
  | { type: 'nutrition_streak'; days: number }
  | { type: 'profile_photo' }
  | { type: 'add_friend' }
  | { type: 'share_workout' }
  | { type: 'coach_ai_used' }
  | { type: 'explore_all_tabs' }
  | { type: 'category_workouts'; category: string; count: number };

/**
 * Lista completa de conquistas
 */
export const allAchievements: Achievement[] = [
  {
    id: 'first_day',
    title: 'Primeiro Dia',
    description: 'Complete seu primeiro treino',
    icon: '🎯',
    unlocked: false,
    category: 'treino',
    trigger: { type: 'first_day' },
  },
  {
    id: 'week_gold',
    title: 'Semana de Ouro',
    description: 'Treine 7 dias seguidos',
    icon: '🏆',
    unlocked: false,
    category: 'treino',
    trigger: { type: 'streak_days', days: 7 },
  },
  {
    id: 'month_champion',
    title: 'Mês de Campeão',
    description: 'Treine 30 dias seguidos',
    icon: '👑',
    unlocked: false,
    category: 'treino',
    trigger: { type: 'streak_days', days: 30 },
  },
  {
    id: 'active_routine',
    title: 'Rotina Ativa',
    description: 'Complete 20 treinos',
    icon: '💪',
    unlocked: false,
    category: 'treino',
    trigger: { type: 'total_workouts', count: 20 },
  },
  {
    id: 'rope_king',
    title: 'Rei da Corda',
    description: 'Complete 5 treinos de corda',
    icon: '🪢',
    unlocked: false,
    category: 'treino',
    trigger: { type: 'category_workouts', category: 'Corda', count: 5 },
  },
  {
    id: 'ball_control',
    title: 'Controle de Bola',
    description: 'Complete 10 treinos individuais',
    icon: '⚽',
    unlocked: false,
    category: 'treino',
    trigger: { type: 'category_workouts', category: 'Individual', count: 10 },
  },
  {
    id: 'team_ace',
    title: 'Craque do Time',
    description: 'Complete 5 treinos coletivos',
    icon: '🤝',
    unlocked: false,
    category: 'treino',
    trigger: { type: 'category_workouts', category: 'Coletivo', count: 5 },
  },
  {
    id: 'finishing_sniper',
    title: 'Sniper da Finalização',
    description: 'Complete 5 treinos de finalização',
    icon: '🎯',
    unlocked: false,
    category: 'treino',
    trigger: { type: 'category_workouts', category: 'Finalização', count: 5 },
  },
  {
    id: 'max_focus',
    title: 'Foco Máximo',
    description: 'Alcance 1000 XP',
    icon: '⚡',
    unlocked: false,
    category: 'geral',
    trigger: { type: 'xp_reached', xp: 1000 },
  },
  {
    id: 'profile_photo_set',
    title: 'Foto no Perfil',
    description: 'Adicione uma foto de perfil',
    icon: '📸',
    unlocked: false,
    category: 'geral',
    trigger: { type: 'profile_photo' },
  },
  {
    id: 'first_progress',
    title: 'Primeiro Progresso Salvo',
    description: 'Salve seu progresso pela primeira vez',
    icon: '💾',
    unlocked: false,
    category: 'geral',
    trigger: { type: 'first_day' },
  },
  {
    id: 'explorer',
    title: 'Explorador',
    description: 'Visite todas as abas do app',
    icon: '🗺️',
    unlocked: false,
    category: 'geral',
    trigger: { type: 'explore_all_tabs' },
  },
  {
    id: 'coach_ai_user',
    title: 'Treinou com o Coach IA',
    description: 'Use o Coach IA pela primeira vez',
    icon: '🤖',
    unlocked: false,
    category: 'geral',
    trigger: { type: 'coach_ai_used' },
  },
  {
    id: 'nutrition_week',
    title: 'Nutri Ativo',
    description: 'Siga o plano alimentar por 7 dias consecutivos',
    icon: '🥗',
    unlocked: false,
    category: 'alimentacao',
    trigger: { type: 'nutrition_streak', days: 7 },
  },
  {
    id: 'nutrition_month',
    title: 'Nutrição de Campeão',
    description: 'Siga o plano alimentar por 30 dias',
    icon: '🏅',
    unlocked: false,
    category: 'alimentacao',
    trigger: { type: 'nutrition_streak', days: 30 },
  },
  {
    id: 'social_friend',
    title: 'Treino Social',
    description: 'Adicione um amigo',
    icon: '👥',
    unlocked: false,
    category: 'social',
    trigger: { type: 'add_friend' },
  },
  {
    id: 'social_share',
    title: 'Compartilhador',
    description: 'Compartilhe um treino com um amigo',
    icon: '📤',
    unlocked: false,
    category: 'social',
    trigger: { type: 'share_workout' },
  },
];

/**
 * Verifica e desbloqueia conquistas baseado em dados do usuário
 */
export function checkAchievements(data: {
  totalWorkouts: number;
  currentStreak: number;
  xp: number;
  nutritionStreak: number;
  hasProfilePhoto: boolean;
  hasFriends: boolean;
  hasSharedWorkout: boolean;
  hasUsedCoachAI: boolean;
  hasExploredAllTabs: boolean;
  workoutsByCategory: Record<string, number>;
}): Achievement[] {
  return allAchievements.map((achievement) => {
    if (achievement.unlocked) return achievement;

    let shouldUnlock = false;

    switch (achievement.trigger.type) {
      case 'first_day':
        shouldUnlock = data.totalWorkouts >= 1;
        break;
      
      case 'streak_days':
        shouldUnlock = data.currentStreak >= achievement.trigger.days;
        break;
      
      case 'total_workouts':
        shouldUnlock = data.totalWorkouts >= achievement.trigger.count;
        break;
      
      case 'xp_reached':
        shouldUnlock = data.xp >= achievement.trigger.xp;
        break;
      
      case 'nutrition_streak':
        shouldUnlock = data.nutritionStreak >= achievement.trigger.days;
        break;
      
      case 'profile_photo':
        shouldUnlock = data.hasProfilePhoto;
        break;
      
      case 'add_friend':
        shouldUnlock = data.hasFriends;
        break;
      
      case 'share_workout':
        shouldUnlock = data.hasSharedWorkout;
        break;
      
      case 'coach_ai_used':
        shouldUnlock = data.hasUsedCoachAI;
        break;
      
      case 'explore_all_tabs':
        shouldUnlock = data.hasExploredAllTabs;
        break;
      
      case 'category_workouts':
        const categoryCount = data.workoutsByCategory[achievement.trigger.category] || 0;
        shouldUnlock = categoryCount >= achievement.trigger.count;
        break;
    }

    if (shouldUnlock) {
      return {
        ...achievement,
        unlocked: true,
        unlockedDate: new Date().toISOString(),
      };
    }

    return achievement;
  });
}

/**
 * Salva conquistas no localStorage
 */
export function saveAchievements(achievements: Achievement[]): void {
  localStorage.setItem('futpro_achievements', JSON.stringify(achievements));
}

/**
 * Carrega conquistas do localStorage
 */
export function loadAchievements(): Achievement[] {
  const saved = localStorage.getItem('futpro_achievements');
  if (saved) {
    return JSON.parse(saved);
  }
  return allAchievements;
}

/**
 * Obtém conquistas desbloqueadas
 */
export function getUnlockedAchievements(): Achievement[] {
  const achievements = loadAchievements();
  return achievements.filter(a => a.unlocked);
}

/**
 * Obtém conquistas por categoria
 */
export function getAchievementsByCategory(category: Achievement['category']): Achievement[] {
  const achievements = loadAchievements();
  return achievements.filter(a => a.category === category);
}

/**
 * Verifica se uma conquista específica foi desbloqueada
 */
export function isAchievementUnlocked(achievementId: string): boolean {
  const achievements = loadAchievements();
  const achievement = achievements.find(a => a.id === achievementId);
  return achievement?.unlocked || false;
}
