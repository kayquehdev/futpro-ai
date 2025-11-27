/**
 * Sistema de Streak (Sequência) - FutPro+ AI
 * REGRAS CRÍTICAS:
 * - Mesmo dia: não altera
 * - Dia seguinte: +1
 * - Mais de um dia sem treinar: resetar para 1
 * - Salvar tudo em UTC
 * - Exibir streak na UI
 */

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastStreakDate: string; // YYYY-MM-DD UTC
  streakHistory: StreakHistoryEntry[];
}

export interface StreakHistoryEntry {
  date: string; // YYYY-MM-DD UTC
  streakValue: number;
}

/**
 * Obtém a data atual em UTC no formato YYYY-MM-DD
 */
function getTodayUTC(): string {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, '0');
  const day = String(now.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Calcula diferença em dias entre duas datas UTC
 */
function daysDifference(date1: string, date2: string): number {
  const d1 = new Date(date1 + 'T00:00:00Z');
  const d2 = new Date(date2 + 'T00:00:00Z');
  const diffTime = Math.abs(d2.getTime() - d1.getTime());
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Verifica e atualiza streak
 * REGRAS:
 * - Mesmo dia: não altera
 * - Dia seguinte: +1
 * - Mais de um dia sem treinar: resetar para 1
 */
export function checkStreak(streakData: StreakData): StreakData {
  const today = getTodayUTC();
  const lastDate = streakData.lastStreakDate;
  
  // Se não tem data anterior, inicia streak
  if (!lastDate) {
    return {
      ...streakData,
      currentStreak: 1,
      longestStreak: Math.max(1, streakData.longestStreak),
      lastStreakDate: today,
      streakHistory: [{ date: today, streakValue: 1 }],
    };
  }
  
  // Se já atualizou hoje, mantém
  if (lastDate === today) {
    return streakData;
  }
  
  const daysDiff = daysDifference(lastDate, today);
  
  // Treinou ontem ou hoje: incrementa streak
  if (daysDiff === 1) {
    const newStreak = streakData.currentStreak + 1;
    return {
      ...streakData,
      currentStreak: newStreak,
      longestStreak: Math.max(newStreak, streakData.longestStreak),
      lastStreakDate: today,
      streakHistory: [...streakData.streakHistory, { date: today, streakValue: newStreak }],
    };
  }
  
  // Mais de 1 dia: reseta streak para 1
  if (daysDiff > 1) {
    return {
      ...streakData,
      currentStreak: 1,
      longestStreak: streakData.longestStreak,
      lastStreakDate: today,
      streakHistory: [...streakData.streakHistory, { date: today, streakValue: 1 }],
    };
  }
  
  return streakData;
}

/**
 * Incrementa streak (apenas se dia mudou)
 */
export function incrementStreak(streakData: StreakData): StreakData {
  return checkStreak(streakData);
}

/**
 * Reseta streak para 1
 */
export function resetStreak(streakData: StreakData): StreakData {
  const today = getTodayUTC();
  return {
    ...streakData,
    currentStreak: 1,
    lastStreakDate: today,
    streakHistory: [...streakData.streakHistory, { date: today, streakValue: 1 }],
  };
}

/**
 * Salva streak no localStorage
 */
export function saveStreak(streakData: StreakData): void {
  localStorage.setItem('futpro_streak', JSON.stringify(streakData));
}

/**
 * Carrega streak do localStorage
 */
export function loadStreak(): StreakData {
  const saved = localStorage.getItem('futpro_streak');
  if (saved) {
    return JSON.parse(saved);
  }
  
  // Dados iniciais
  return {
    currentStreak: 0,
    longestStreak: 0,
    lastStreakDate: '',
    streakHistory: [],
  };
}

/**
 * Obtém streak atual
 */
export function getCurrentStreak(): number {
  const streakData = loadStreak();
  return streakData.currentStreak;
}

/**
 * Obtém maior streak
 */
export function getLongestStreak(): number {
  const streakData = loadStreak();
  return streakData.longestStreak;
}

/**
 * Verifica se treinou hoje
 */
export function hasTrainedToday(): boolean {
  const streakData = loadStreak();
  const today = getTodayUTC();
  return streakData.lastStreakDate === today;
}

/**
 * Atualiza streak após treino
 * Deve ser chamado quando usuário completar um treino
 */
export function updateStreakAfterWorkout(): StreakData {
  let streakData = loadStreak();
  streakData = checkStreak(streakData);
  saveStreak(streakData);
  return streakData;
}

/**
 * Sincroniza streak com nuvem
 * TODO: Implementar sincronização com backend
 */
export async function syncStreakToCloud(userId: string, streakData: StreakData): Promise<void> {
  try {
    // TODO: Implementar sincronização com backend
    console.log('Sync streak to cloud:', userId, streakData);
  } catch (error) {
    console.error('Erro ao sincronizar streak:', error);
  }
}
