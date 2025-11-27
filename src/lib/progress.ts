/**
 * Sistema de Progresso REESCRITO - FutPro+ AI
 * REGRAS CRÍTICAS:
 * - Apenas 1 dia treinado por dia (mesmo dia não soma)
 * - Dia novo soma 1
 * - Comparar datas em UTC formato YYYY-MM-DD
 * - Sincronizar local + nuvem
 */

export interface ProgressData {
  lastWorkoutDate: string; // YYYY-MM-DD UTC
  totalDaysTrained: number; // Total de dias únicos treinados
  streak: number; // Sequência de dias consecutivos
  lastStreakUpdate: string; // YYYY-MM-DD UTC
  workoutHistory: WorkoutHistoryEntry[];
}

export interface WorkoutHistoryEntry {
  date: string; // YYYY-MM-DD UTC
  workoutId: string;
  xpEarned: number;
  timestamp: string; // ISO string UTC
}

/**
 * Obtém a data atual em UTC no formato YYYY-MM-DD
 */
export function getTodayUTC(): string {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, '0');
  const day = String(now.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Converte uma data local para UTC YYYY-MM-DD
 */
export function toUTCDate(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Calcula diferença em dias entre duas datas UTC
 */
export function daysDifference(date1: string, date2: string): number {
  const d1 = new Date(date1 + 'T00:00:00Z');
  const d2 = new Date(date2 + 'T00:00:00Z');
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Verifica se já treinou hoje
 * REGRA: Mesmo dia não soma
 */
export function hasTrainedToday(progressData: ProgressData): boolean {
  const today = getTodayUTC();
  return progressData.lastWorkoutDate === today;
}

/**
 * Salva último dia treinado
 * REGRA: Apenas 1 dia por dia
 */
export function saveLastTrainingDay(progressData: ProgressData): ProgressData {
  const today = getTodayUTC();
  
  // Se já treinou hoje, não atualiza
  if (progressData.lastWorkoutDate === today) {
    return progressData;
  }
  
  // Dia novo: soma 1
  return {
    ...progressData,
    lastWorkoutDate: today,
    totalDaysTrained: progressData.totalDaysTrained + 1,
  };
}

/**
 * Verifica se é um novo dia
 */
export function checkIfNewDay(progressData: ProgressData): boolean {
  const today = getTodayUTC();
  return progressData.lastWorkoutDate !== today;
}

/**
 * Verifica e atualiza streak
 * REGRAS:
 * - Mesmo dia: não altera
 * - Dia seguinte: +1
 * - Mais de um dia sem treinar: resetar para 1
 */
export function checkStreak(progressData: ProgressData): ProgressData {
  const today = getTodayUTC();
  const lastDate = progressData.lastWorkoutDate;
  
  // Se não tem data anterior, inicia streak
  if (!lastDate) {
    return {
      ...progressData,
      streak: 1,
      lastStreakUpdate: today,
    };
  }
  
  // Se já atualizou hoje, mantém
  if (lastDate === today) {
    return progressData;
  }
  
  const daysDiff = daysDifference(lastDate, today);
  
  // Treinou ontem ou hoje: incrementa streak
  if (daysDiff === 1) {
    return {
      ...progressData,
      streak: progressData.streak + 1,
      lastStreakUpdate: today,
    };
  }
  
  // Mais de 1 dia: reseta streak para 1
  if (daysDiff > 1) {
    return {
      ...progressData,
      streak: 1,
      lastStreakUpdate: today,
    };
  }
  
  return progressData;
}

/**
 * Incrementa streak (apenas se dia mudou)
 */
export function incrementStreak(progressData: ProgressData): ProgressData {
  return checkStreak(progressData);
}

/**
 * Reseta streak para 1
 */
export function resetStreak(progressData: ProgressData): ProgressData {
  return {
    ...progressData,
    streak: 1,
    lastStreakUpdate: getTodayUTC(),
  };
}

/**
 * Incrementa progresso
 * REGRA: Apenas se for dia novo
 */
export function incrementProgress(progressData: ProgressData): ProgressData {
  if (checkIfNewDay(progressData)) {
    let updated = saveLastTrainingDay(progressData);
    updated = checkStreak(updated);
    return updated;
  }
  return progressData;
}

/**
 * Obtém progresso atual
 */
export function getProgress(progressData: ProgressData): {
  totalDays: number;
  streak: number;
  lastWorkout: string;
} {
  return {
    totalDays: progressData.totalDaysTrained,
    streak: progressData.streak,
    lastWorkout: progressData.lastWorkoutDate,
  };
}

/**
 * Salva progresso no localStorage
 */
export function saveProgress(progressData: ProgressData): void {
  localStorage.setItem('futpro_progress', JSON.stringify(progressData));
}

/**
 * Carrega progresso do localStorage
 */
export function loadProgress(): ProgressData {
  const saved = localStorage.getItem('futpro_progress');
  if (saved) {
    return JSON.parse(saved);
  }
  
  // Dados iniciais
  return {
    lastWorkoutDate: '',
    totalDaysTrained: 0,
    streak: 0,
    lastStreakUpdate: '',
    workoutHistory: [],
  };
}

/**
 * Registra um treino completo
 * REGRA: Apenas 1 dia treinado por dia, mesmo repetindo treinos
 */
export function registerWorkout(
  progressData: ProgressData,
  workoutId: string,
  xpEarned: number
): ProgressData {
  const today = getTodayUTC();
  
  // Adiciona ao histórico
  const newEntry: WorkoutHistoryEntry = {
    date: today,
    workoutId,
    xpEarned,
    timestamp: new Date().toISOString(),
  };
  
  const updatedHistory = [...progressData.workoutHistory, newEntry];
  
  // Atualiza progresso
  let updated = {
    ...progressData,
    workoutHistory: updatedHistory,
  };
  
  // Se não treinou hoje, atualiza dia e streak
  if (!hasTrainedToday(progressData)) {
    updated = saveLastTrainingDay(updated);
    updated = checkStreak(updated);
  }
  
  return updated;
}

/**
 * Obtém treinos do dia
 */
export function getTodayWorkouts(progressData: ProgressData): WorkoutHistoryEntry[] {
  const today = getTodayUTC();
  return progressData.workoutHistory.filter(entry => entry.date === today);
}

/**
 * Obtém total de treinos completados
 */
export function getTotalWorkouts(progressData: ProgressData): number {
  return progressData.workoutHistory.length;
}

/**
 * Atualiza UI com progresso
 * Função helper para componentes React
 */
export function updateProgressUI(progressData: ProgressData): {
  daysTrainedText: string;
  streakText: string;
  lastWorkoutText: string;
} {
  const { totalDays, streak, lastWorkout } = getProgress(progressData);
  
  return {
    daysTrainedText: `${totalDays} ${totalDays === 1 ? 'dia' : 'dias'} treinado${totalDays === 1 ? '' : 's'}`,
    streakText: `${streak} ${streak === 1 ? 'dia' : 'dias'} de sequência`,
    lastWorkoutText: lastWorkout ? `Último treino: ${lastWorkout}` : 'Nenhum treino registrado',
  };
}

/**
 * Sincroniza progresso com nuvem (placeholder para futura integração)
 * TODO: Implementar sincronização com backend quando disponível
 */
export async function syncProgressToCloud(
  userId: string,
  progressData: ProgressData
): Promise<void> {
  // TODO: Implementar sincronização com backend
  console.log('Sync to cloud:', userId, progressData);
}

/**
 * Carrega progresso da nuvem (placeholder para futura integração)
 * TODO: Implementar carregamento da nuvem quando disponível
 */
export async function loadProgressFromCloud(userId: string): Promise<ProgressData | null> {
  // TODO: Implementar carregamento da nuvem
  console.log('Load from cloud:', userId);
  return null;
}
