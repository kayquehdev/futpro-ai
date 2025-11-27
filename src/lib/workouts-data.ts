/**
 * Base de Dados de Treinos - FutPro+ AI
 * 20 individuais + 10 coletivos + 6 corda + 7 finalização + seção emagrecer
 * Total: 43+ treinos com vídeos placeholder
 */

export interface Workout {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: "Iniciante" | "Intermediário" | "Avançado";
  xpReward: number;
  category: "Individual" | "Coletivo" | "Corda" | "Finalização" | "Emagrecer" | "Físico" | "Técnico" | "Tático";
  position: string[];
  videoUrl: string; // TODO: Vídeos demonstrativos reais (placeholder 5s por enquanto)
  exercises: Exercise[];
  completed: boolean;
  isPremium: boolean;
}

export interface Exercise {
  name: string;
  sets: string;
  reps: string;
  rest: string;
  tips: string;
}

// ==================== TREINOS INDIVIDUAIS (20) ====================

export const individualWorkouts: Workout[] = [
  {
    id: "ind-1",
    title: "Controle de Bola Avançado",
    description: "Domine a bola com precisão cirúrgica usando ambos os pés",
    duration: "30 min",
    difficulty: "Avançado",
    xpReward: 200,
    category: "Individual",
    position: ["atacante", "meia"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Toque de Bola em Movimento", sets: "4", reps: "20", rest: "60s", tips: "Alterne pés a cada toque" },
      { name: "Controle de Peito e Coxa", sets: "3", reps: "15", rest: "45s", tips: "Amortecimento suave" },
      { name: "Drible em Zigue-Zague", sets: "5", reps: "10", rest: "90s", tips: "Velocidade progressiva" },
      { name: "Domínio com Giro", sets: "4", reps: "12", rest: "60s", tips: "Proteja a bola" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-2",
    title: "Velocidade Explosiva",
    description: "Aumente sua aceleração e velocidade máxima em sprints curtos",
    duration: "25 min",
    difficulty: "Intermediário",
    xpReward: 150,
    category: "Individual",
    position: ["atacante", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Sprint 20m", sets: "6", reps: "1", rest: "2min", tips: "Explosão máxima" },
      { name: "Aceleração com Mudança de Direção", sets: "5", reps: "8", rest: "90s", tips: "Corte rápido" },
      { name: "Skipping Alto", sets: "4", reps: "30s", rest: "60s", tips: "Joelhos altos" },
      { name: "Tiros de 50m", sets: "4", reps: "1", rest: "3min", tips: "Velocidade constante" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-3",
    title: "Chute de Longa Distância",
    description: "Desenvolva potência e precisão em chutes de fora da área",
    duration: "35 min",
    difficulty: "Intermediário",
    xpReward: 180,
    category: "Individual",
    position: ["meia", "atacante"],
    videoUrl: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Chute de Fora da Área", sets: "5", reps: "10", rest: "2min", tips: "Mire nos cantos" },
      { name: "Bola Parada", sets: "4", reps: "8", rest: "90s", tips: "Efeito e potência" },
      { name: "Chute em Movimento", sets: "4", reps: "12", rest: "2min", tips: "Equilíbrio corporal" },
      { name: "Voleio", sets: "3", reps: "10", rest: "2min", tips: "Timing perfeito" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-4",
    title: "Drible 1x1 Profissional",
    description: "Técnicas avançadas de drible para superar marcadores",
    duration: "30 min",
    difficulty: "Avançado",
    xpReward: 200,
    category: "Individual",
    position: ["atacante", "meia", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Elástico", sets: "4", reps: "15", rest: "60s", tips: "Movimento rápido" },
      { name: "Pedalada", sets: "4", reps: "15", rest: "60s", tips: "Confunda o marcador" },
      { name: "Corta-Luz", sets: "3", reps: "12", rest: "90s", tips: "Mudança brusca" },
      { name: "Drible em Velocidade", sets: "5", reps: "10", rest: "2min", tips: "Controle em alta velocidade" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-5",
    title: "Passe Longo Preciso",
    description: "Domine passes longos e lançamentos com precisão",
    duration: "25 min",
    difficulty: "Intermediário",
    xpReward: 150,
    category: "Individual",
    position: ["meia", "zagueiro", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Lançamento 30m", sets: "5", reps: "12", rest: "90s", tips: "Trajetória parabólica" },
      { name: "Passe Rasteiro Longo", sets: "4", reps: "15", rest: "60s", tips: "Força e precisão" },
      { name: "Cruzamento", sets: "4", reps: "10", rest: "2min", tips: "Altura e direção" },
      { name: "Passe com Efeito", sets: "3", reps: "12", rest: "90s", tips: "Curva na bola" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-6",
    title: "Resistência Aeróbica",
    description: "Aumente sua capacidade de jogar 90 minutos sem cansar",
    duration: "40 min",
    difficulty: "Iniciante",
    xpReward: 120,
    category: "Individual",
    position: ["meia", "lateral", "atacante"],
    videoUrl: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Corrida Contínua", sets: "1", reps: "25min", rest: "0s", tips: "Ritmo constante" },
      { name: "Intervalado 400m", sets: "6", reps: "1", rest: "90s", tips: "80% velocidade" },
      { name: "Fartlek", sets: "1", reps: "15min", rest: "0s", tips: "Varie intensidade" },
      { name: "Cooper Test", sets: "1", reps: "12min", rest: "0s", tips: "Máxima distância" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-7",
    title: "Força de Pernas",
    description: "Desenvolva potência muscular nas pernas para chutes e sprints",
    duration: "35 min",
    difficulty: "Intermediário",
    xpReward: 170,
    category: "Individual",
    position: ["atacante", "zagueiro", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Agachamento", sets: "4", reps: "12", rest: "2min", tips: "Costas retas" },
      { name: "Avanço (Lunge)", sets: "3", reps: "10/perna", rest: "90s", tips: "Joelho 90°" },
      { name: "Salto em Caixa", sets: "4", reps: "10", rest: "2min", tips: "Explosão" },
      { name: "Panturrilha", sets: "3", reps: "20", rest: "60s", tips: "Amplitude total" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-8",
    title: "Agilidade e Coordenação",
    description: "Melhore sua agilidade com exercícios de coordenação motora",
    duration: "30 min",
    difficulty: "Iniciante",
    xpReward: 130,
    category: "Individual",
    position: ["atacante", "meia", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Escada de Agilidade", sets: "4", reps: "10", rest: "60s", tips: "Pés rápidos" },
      { name: "Cone Drill", sets: "5", reps: "8", rest: "90s", tips: "Mudança rápida" },
      { name: "Lateral Shuffle", sets: "4", reps: "30s", rest: "60s", tips: "Baixo centro gravidade" },
      { name: "T-Drill", sets: "4", reps: "6", rest: "2min", tips: "Explosão em todas direções" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-9",
    title: "Cabeceio Ofensivo",
    description: "Domine a arte do cabeceio para gols e passes aéreos",
    duration: "25 min",
    difficulty: "Intermediário",
    xpReward: 150,
    category: "Individual",
    position: ["atacante", "zagueiro"],
    videoUrl: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Cabeceio Parado", sets: "4", reps: "15", rest: "60s", tips: "Testa na bola" },
      { name: "Cabeceio em Movimento", sets: "4", reps: "12", rest: "90s", tips: "Timing do salto" },
      { name: "Cabeceio de Mergulho", sets: "3", reps: "10", rest: "2min", tips: "Coragem e técnica" },
      { name: "Desvio de Cabeça", sets: "3", reps: "12", rest: "90s", tips: "Direção precisa" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-10",
    title: "Visão de Jogo",
    description: "Desenvolva leitura tática e tomada de decisão rápida",
    duration: "30 min",
    difficulty: "Avançado",
    xpReward: 180,
    category: "Individual",
    position: ["meia", "atacante"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Rondos 4x2", sets: "5", reps: "3min", rest: "2min", tips: "Decisão rápida" },
      { name: "Passe e Movimento", sets: "4", reps: "5min", rest: "90s", tips: "Sempre em movimento" },
      { name: "Jogo Posicional", sets: "3", reps: "8min", rest: "3min", tips: "Ocupação de espaços" },
      { name: "Contra-Ataque", sets: "4", reps: "10", rest: "2min", tips: "Velocidade de decisão" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-11",
    title: "Equilíbrio e Core",
    description: "Fortaleça o core para melhor equilíbrio e proteção de bola",
    duration: "25 min",
    difficulty: "Iniciante",
    xpReward: 120,
    category: "Individual",
    position: ["atacante", "meia", "zagueiro"],
    videoUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Prancha", sets: "4", reps: "60s", rest: "60s", tips: "Corpo alinhado" },
      { name: "Prancha Lateral", sets: "3", reps: "45s/lado", rest: "60s", tips: "Quadril elevado" },
      { name: "Russian Twist", sets: "3", reps: "20", rest: "60s", tips: "Rotação controlada" },
      { name: "Mountain Climbers", sets: "4", reps: "30s", rest: "60s", tips: "Core ativado" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-12",
    title: "Flexibilidade e Mobilidade",
    description: "Aumente amplitude de movimento e previna lesões",
    duration: "30 min",
    difficulty: "Iniciante",
    xpReward: 110,
    category: "Individual",
    position: ["atacante", "meia", "lateral", "zagueiro", "goleiro"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Alongamento Dinâmico", sets: "1", reps: "10min", rest: "0s", tips: "Movimentos amplos" },
      { name: "Mobilidade de Quadril", sets: "3", reps: "12", rest: "30s", tips: "Rotação completa" },
      { name: "Alongamento de Isquiotibiais", sets: "3", reps: "30s/perna", rest: "30s", tips: "Sem forçar" },
      { name: "Yoga para Atletas", sets: "1", reps: "15min", rest: "0s", tips: "Respiração profunda" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-13",
    title: "Passe Curto Rápido",
    description: "Domine passes curtos com velocidade e precisão",
    duration: "20 min",
    difficulty: "Iniciante",
    xpReward: 100,
    category: "Individual",
    position: ["meia", "zagueiro", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Passe em Dupla", sets: "5", reps: "20", rest: "60s", tips: "Toque de primeira" },
      { name: "Triângulo de Passes", sets: "4", reps: "15", rest: "90s", tips: "Movimentação constante" },
      { name: "Passe com Pressão", sets: "4", reps: "12", rest: "2min", tips: "Decisão rápida" },
      { name: "Passe em Movimento", sets: "3", reps: "10", rest: "90s", tips: "Precisão em velocidade" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-14",
    title: "Recepção Orientada",
    description: "Controle a bola já direcionando para o próximo movimento",
    duration: "25 min",
    difficulty: "Intermediário",
    xpReward: 140,
    category: "Individual",
    position: ["meia", "atacante"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Controle e Giro", sets: "4", reps: "15", rest: "60s", tips: "Primeiro toque decisivo" },
      { name: "Recepção com Pressão", sets: "4", reps: "12", rest: "90s", tips: "Proteja a bola" },
      { name: "Domínio Orientado", sets: "5", reps: "10", rest: "90s", tips: "Já olhe o próximo passe" },
      { name: "Controle em Velocidade", sets: "3", reps: "12", rest: "2min", tips: "Não perca velocidade" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-15",
    title: "Potência de Chute",
    description: "Desenvolva força explosiva para chutes potentes",
    duration: "30 min",
    difficulty: "Intermediário",
    xpReward: 160,
    category: "Individual",
    position: ["atacante", "meia"],
    videoUrl: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Chute com Peso", sets: "4", reps: "10", rest: "2min", tips: "Técnica correta" },
      { name: "Chute de Primeira", sets: "5", reps: "12", rest: "90s", tips: "Explosão" },
      { name: "Chute após Sprint", sets: "4", reps: "8", rest: "3min", tips: "Equilíbrio" },
      { name: "Chute de Cobertura", sets: "3", reps: "10", rest: "2min", tips: "Por cima do goleiro" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-16",
    title: "Marcação Individual",
    description: "Técnicas de marcação 1x1 para defensores",
    duration: "30 min",
    difficulty: "Intermediário",
    xpReward: 150,
    category: "Individual",
    position: ["zagueiro", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Marcação Cerrada", sets: "5", reps: "3min", rest: "2min", tips: "Distância ideal" },
      { name: "Antecipação", sets: "4", reps: "12", rest: "90s", tips: "Leia o atacante" },
      { name: "Disputa de Corpo", sets: "4", reps: "10", rest: "2min", tips: "Use o corpo legalmente" },
      { name: "Recuperação de Bola", sets: "3", reps: "15", rest: "90s", tips: "Timing perfeito" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-17",
    title: "Movimentação Sem Bola",
    description: "Aprenda a se posicionar e criar espaços sem a bola",
    duration: "25 min",
    difficulty: "Avançado",
    xpReward: 170,
    category: "Individual",
    position: ["atacante", "meia"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Desmarque", sets: "5", reps: "10", rest: "90s", tips: "Crie espaço" },
      { name: "Diagonal", sets: "4", reps: "12", rest: "90s", tips: "Nas costas da defesa" },
      { name: "Apoio", sets: "4", reps: "15", rest: "60s", tips: "Ofereça linha de passe" },
      { name: "Terceiro Homem", sets: "3", reps: "10", rest: "2min", tips: "Movimento surpresa" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-18",
    title: "Pé Fraco",
    description: "Desenvolva habilidade com o pé não dominante",
    duration: "30 min",
    difficulty: "Intermediário",
    xpReward: 150,
    category: "Individual",
    position: ["atacante", "meia", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Passes com Pé Fraco", sets: "5", reps: "20", rest: "60s", tips: "Apenas pé fraco" },
      { name: "Chutes com Pé Fraco", sets: "4", reps: "15", rest: "90s", tips: "Técnica correta" },
      { name: "Drible com Pé Fraco", sets: "4", reps: "12", rest: "90s", tips: "Confiança" },
      { name: "Controle com Pé Fraco", sets: "3", reps: "15", rest: "60s", tips: "Repetição" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-19",
    title: "Velocidade de Reação",
    description: "Melhore tempo de reação em situações de jogo",
    duration: "25 min",
    difficulty: "Intermediário",
    xpReward: 140,
    category: "Individual",
    position: ["goleiro", "zagueiro", "atacante"],
    videoUrl: "https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Reação Visual", sets: "5", reps: "15", rest: "90s", tips: "Resposta imediata" },
      { name: "Mudança de Direção", sets: "4", reps: "12", rest: "2min", tips: "Explosão" },
      { name: "Bola ao Chão", sets: "4", reps: "20", rest: "60s", tips: "Reflexo rápido" },
      { name: "Sprint com Sinal", sets: "5", reps: "10", rest: "2min", tips: "Atenção máxima" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "ind-20",
    title: "Recuperação Ativa",
    description: "Treino leve para recuperação muscular e prevenção de lesões",
    duration: "30 min",
    difficulty: "Iniciante",
    xpReward: 100,
    category: "Individual",
    position: ["atacante", "meia", "lateral", "zagueiro", "goleiro"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Caminhada Leve", sets: "1", reps: "15min", rest: "0s", tips: "Ritmo confortável" },
      { name: "Alongamento Estático", sets: "1", reps: "10min", rest: "0s", tips: "Relaxe músculos" },
      { name: "Foam Rolling", sets: "1", reps: "10min", rest: "0s", tips: "Libere tensões" },
      { name: "Respiração Profunda", sets: "3", reps: "5min", rest: "2min", tips: "Oxigene o corpo" },
    ],
    completed: false,
    isPremium: false,
  },
];

// ==================== TREINOS COLETIVOS (10) ====================

export const collectiveWorkouts: Workout[] = [
  {
    id: "col-1",
    title: "Posse de Bola 4x4",
    description: "Desenvolva manutenção de posse em espaço reduzido",
    duration: "30 min",
    difficulty: "Intermediário",
    xpReward: 160,
    category: "Coletivo",
    position: ["meia", "atacante", "zagueiro", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Rondo 4x2", sets: "5", reps: "4min", rest: "2min", tips: "Toque rápido" },
      { name: "Posse 4x4+2", sets: "4", reps: "6min", rest: "3min", tips: "Apoios constantes" },
      { name: "Jogo Posicional", sets: "3", reps: "8min", rest: "3min", tips: "Ocupação de espaços" },
      { name: "Transição Rápida", sets: "4", reps: "5min", rest: "2min", tips: "Mudança de mentalidade" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "col-2",
    title: "Ataque Organizado",
    description: "Treine movimentações ofensivas em grupo",
    duration: "35 min",
    difficulty: "Avançado",
    xpReward: 180,
    category: "Coletivo",
    position: ["atacante", "meia", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Triangulações", sets: "5", reps: "5min", rest: "2min", tips: "Apoio constante" },
      { name: "Infiltração", sets: "4", reps: "6min", rest: "3min", tips: "Timing perfeito" },
      { name: "Cruzamento e Finalização", sets: "4", reps: "8min", rest: "2min", tips: "Movimentação na área" },
      { name: "Contra-Ataque Rápido", sets: "3", reps: "10min", rest: "3min", tips: "Velocidade de transição" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "col-3",
    title: "Defesa em Bloco",
    description: "Organização defensiva coletiva",
    duration: "30 min",
    difficulty: "Intermediário",
    xpReward: 150,
    category: "Coletivo",
    position: ["zagueiro", "lateral", "meia"],
    videoUrl: "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Linha Defensiva", sets: "5", reps: "5min", rest: "2min", tips: "Compactação" },
      { name: "Marcação Pressão", sets: "4", reps: "6min", rest: "3min", tips: "Sincronização" },
      { name: "Cobertura", sets: "4", reps: "5min", rest: "2min", tips: "Apoio ao companheiro" },
      { name: "Bola Parada Defensiva", sets: "3", reps: "8min", rest: "3min", tips: "Marcação zonal/individual" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "col-4",
    title: "Transição Ofensiva",
    description: "Contra-ataques rápidos e eficientes",
    duration: "30 min",
    difficulty: "Avançado",
    xpReward: 170,
    category: "Coletivo",
    position: ["atacante", "meia", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Recuperação e Ataque", sets: "5", reps: "5min", rest: "3min", tips: "Velocidade máxima" },
      { name: "3x2 em Velocidade", sets: "4", reps: "6min", rest: "2min", tips: "Superioridade numérica" },
      { name: "Passe Longo e Corrida", sets: "4", reps: "8min", rest: "3min", tips: "Profundidade" },
      { name: "Finalização Rápida", sets: "3", reps: "10min", rest: "3min", tips: "Decisão rápida" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "col-5",
    title: "Jogo de Posição",
    description: "Domine o jogo posicional estilo Barcelona/City",
    duration: "40 min",
    difficulty: "Avançado",
    xpReward: 200,
    category: "Coletivo",
    position: ["meia", "atacante", "zagueiro", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Rondo 7x3", sets: "4", reps: "6min", rest: "3min", tips: "Superioridade numérica" },
      { name: "Jogo Posicional 8x8+3", sets: "3", reps: "12min", rest: "4min", tips: "Ocupação de zonas" },
      { name: "Progressão com Posse", sets: "4", reps: "8min", rest: "3min", tips: "Avançar mantendo controle" },
      { name: "Finalização Posicional", sets: "3", reps: "10min", rest: "3min", tips: "Criar superioridade" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "col-6",
    title: "Pressing Alto",
    description: "Pressão coletiva no campo adversário",
    duration: "30 min",
    difficulty: "Avançado",
    xpReward: 180,
    category: "Coletivo",
    position: ["atacante", "meia", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Gatilhos de Pressão", sets: "5", reps: "5min", rest: "2min", tips: "Sincronização" },
      { name: "Recuperação Alta", sets: "4", reps: "6min", rest: "3min", tips: "Intensidade máxima" },
      { name: "Pressing Coordenado", sets: "4", reps: "8min", rest: "3min", tips: "Fechar linhas de passe" },
      { name: "Contra-Ataque Pós-Pressing", sets: "3", reps: "10min", rest: "3min", tips: "Aproveitar desorganização" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "col-7",
    title: "Bola Parada Ofensiva",
    description: "Treine cobranças de falta, escanteio e lateral",
    duration: "30 min",
    difficulty: "Intermediário",
    xpReward: 150,
    category: "Coletivo",
    position: ["atacante", "meia", "zagueiro"],
    videoUrl: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Escanteio Ensaiado", sets: "5", reps: "10", rest: "2min", tips: "Movimentações combinadas" },
      { name: "Falta Direta", sets: "4", reps: "12", rest: "2min", tips: "Barreira e cobrança" },
      { name: "Falta Indireta", sets: "4", reps: "10", rest: "2min", tips: "Jogadas ensaiadas" },
      { name: "Lateral Ofensivo", sets: "3", reps: "15", rest: "90s", tips: "Movimentação na área" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "col-8",
    title: "Jogo Reduzido 7x7",
    description: "Jogo em campo reduzido para intensidade máxima",
    duration: "35 min",
    difficulty: "Intermediário",
    xpReward: 160,
    category: "Coletivo",
    position: ["atacante", "meia", "zagueiro", "lateral", "goleiro"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "7x7 Campo Reduzido", sets: "4", reps: "8min", rest: "3min", tips: "Alta intensidade" },
      { name: "7x7 com Regras", sets: "3", reps: "10min", rest: "4min", tips: "Ex: máx 2 toques" },
      { name: "7x7 Transição", sets: "3", reps: "8min", rest: "3min", tips: "Mudança rápida" },
      { name: "7x7 Finalização", sets: "2", reps: "10min", rest: "4min", tips: "Foco em gols" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "col-9",
    title: "Construção de Jogo",
    description: "Saída de bola organizada desde o goleiro",
    duration: "30 min",
    difficulty: "Avançado",
    xpReward: 170,
    category: "Coletivo",
    position: ["goleiro", "zagueiro", "lateral", "meia"],
    videoUrl: "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Saída com Goleiro", sets: "5", reps: "5min", rest: "2min", tips: "Goleiro como líbero" },
      { name: "Progressão 4-3-3", sets: "4", reps: "8min", rest: "3min", tips: "Ocupação de zonas" },
      { name: "Quebra de Linhas", sets: "4", reps: "6min", rest: "2min", tips: "Passes verticais" },
      { name: "Construção sob Pressão", sets: "3", reps: "10min", rest: "3min", tips: "Manter calma" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "col-10",
    title: "Jogo de Transição",
    description: "Alterne rapidamente entre ataque e defesa",
    duration: "35 min",
    difficulty: "Avançado",
    xpReward: 180,
    category: "Coletivo",
    position: ["atacante", "meia", "zagueiro", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Ataque-Defesa Rápido", sets: "5", reps: "6min", rest: "3min", tips: "Mudança de mentalidade" },
      { name: "Recuperação e Contra", sets: "4", reps: "8min", rest: "3min", tips: "Velocidade máxima" },
      { name: "Defesa e Construção", sets: "4", reps: "8min", rest: "3min", tips: "Organização rápida" },
      { name: "Jogo Completo Transição", sets: "2", reps: "12min", rest: "4min", tips: "Intensidade total" },
    ],
    completed: false,
    isPremium: false,
  },
];

// ==================== TREINOS DE CORDA (6) ====================

export const ropeWorkouts: Workout[] = [
  {
    id: "rope-1",
    title: "Corda Básica - Resistência",
    description: "Desenvolva resistência cardiovascular com pular corda",
    duration: "20 min",
    difficulty: "Iniciante",
    xpReward: 100,
    category: "Corda",
    position: ["atacante", "meia", "lateral", "zagueiro", "goleiro"],
    videoUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Pulo Básico", sets: "5", reps: "2min", rest: "60s", tips: "Ritmo constante" },
      { name: "Pulo Alternado", sets: "4", reps: "90s", rest: "60s", tips: "Alterne os pés" },
      { name: "Pulo Duplo", sets: "3", reps: "60s", rest: "90s", tips: "Explosão" },
      { name: "Corrida no Lugar", sets: "4", reps: "2min", rest: "60s", tips: "Joelhos altos" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "rope-2",
    title: "Corda Avançada - Velocidade",
    description: "Aumente velocidade de pés com técnicas avançadas",
    duration: "25 min",
    difficulty: "Avançado",
    xpReward: 150,
    category: "Corda",
    position: ["atacante", "meia", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Double Under", sets: "5", reps: "30s", rest: "90s", tips: "Duas voltas por pulo" },
      { name: "Cruzado", sets: "4", reps: "60s", rest: "90s", tips: "Cruze os braços" },
      { name: "Pulo Lateral", sets: "4", reps: "90s", rest: "60s", tips: "Lado a lado" },
      { name: "Velocidade Máxima", sets: "5", reps: "45s", rest: "2min", tips: "Máxima velocidade" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "rope-3",
    title: "Corda HIIT",
    description: "Treino intervalado de alta intensidade com corda",
    duration: "20 min",
    difficulty: "Intermediário",
    xpReward: 130,
    category: "Corda",
    position: ["atacante", "meia", "lateral", "zagueiro"],
    videoUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "30s Máximo / 30s Descanso", sets: "10", reps: "1", rest: "0s", tips: "Intensidade total" },
      { name: "Tabata Corda", sets: "8", reps: "20s", rest: "10s", tips: "20s on / 10s off" },
      { name: "Pirâmide", sets: "1", reps: "15min", rest: "0s", tips: "30s-60s-90s-60s-30s" },
      { name: "Sprint Final", sets: "3", reps: "60s", rest: "2min", tips: "Tudo que tem" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "rope-4",
    title: "Corda + Força",
    description: "Combine pular corda com exercícios de força",
    duration: "30 min",
    difficulty: "Intermediário",
    xpReward: 160,
    category: "Corda",
    position: ["atacante", "meia", "lateral", "zagueiro"],
    videoUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Corda 2min + Burpees 10x", sets: "5", reps: "1", rest: "2min", tips: "Sem parar" },
      { name: "Corda 90s + Agachamento 15x", sets: "4", reps: "1", rest: "90s", tips: "Transição rápida" },
      { name: "Corda 60s + Flexão 20x", sets: "4", reps: "1", rest: "90s", tips: "Mantenha forma" },
      { name: "Corda 2min + Prancha 60s", sets: "3", reps: "1", rest: "2min", tips: "Core forte" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "rope-5",
    title: "Corda Coordenação",
    description: "Desenvolva coordenação motora com variações de corda",
    duration: "25 min",
    difficulty: "Intermediário",
    xpReward: 140,
    category: "Corda",
    position: ["atacante", "meia", "lateral", "goleiro"],
    videoUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Pulo Cruzado", sets: "4", reps: "90s", rest: "90s", tips: "Cruze e descruze" },
      { name: "Pulo com Giro", sets: "4", reps: "60s", rest: "90s", tips: "180° a cada pulo" },
      { name: "Pulo Boxer", sets: "5", reps: "2min", rest: "60s", tips: "Alterne peso dos pés" },
      { name: "Freestyle", sets: "3", reps: "3min", rest: "2min", tips: "Combine movimentos" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "rope-6",
    title: "Corda Resistência Extrema",
    description: "Teste seus limites com treino longo de corda",
    duration: "30 min",
    difficulty: "Avançado",
    xpReward: 180,
    category: "Corda",
    position: ["atacante", "meia", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Corda Contínua", sets: "1", reps: "10min", rest: "3min", tips: "Ritmo constante" },
      { name: "Intervalado 2min/1min", sets: "6", reps: "1", rest: "0s", tips: "2min rápido, 1min leve" },
      { name: "Desafio 1000 Pulos", sets: "1", reps: "1000", rest: "0s", tips: "Sem parar" },
      { name: "Finalizador", sets: "3", reps: "3min", rest: "2min", tips: "Máxima velocidade" },
    ],
    completed: false,
    isPremium: false,
  },
];

// ==================== TREINOS DE FINALIZAÇÃO (7) ====================

export const finishingWorkouts: Workout[] = [
  {
    id: "fin-1",
    title: "Finalização de Primeira",
    description: "Domine chutes de primeira para gols rápidos",
    duration: "30 min",
    difficulty: "Intermediário",
    xpReward: 160,
    category: "Finalização",
    position: ["atacante", "meia"],
    videoUrl: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Chute de Primeira Parado", sets: "5", reps: "12", rest: "90s", tips: "Técnica perfeita" },
      { name: "Chute de Primeira em Movimento", sets: "4", reps: "10", rest: "2min", tips: "Equilíbrio" },
      { name: "Voleio", sets: "4", reps: "10", rest: "2min", tips: "Timing" },
      { name: "Meia-Voleio", sets: "3", reps: "12", rest: "90s", tips: "Bola quicando" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "fin-2",
    title: "Finalização Dentro da Área",
    description: "Seja letal dentro da área com chutes precisos",
    duration: "30 min",
    difficulty: "Intermediário",
    xpReward: 170,
    category: "Finalização",
    position: ["atacante"],
    videoUrl: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Chute Colocado", sets: "5", reps: "12", rest: "90s", tips: "Precisão nos cantos" },
      { name: "Chute Potente", sets: "4", reps: "10", rest: "2min", tips: "Força máxima" },
      { name: "Chute após Drible", sets: "4", reps: "10", rest: "2min", tips: "Decisão rápida" },
      { name: "Rebote", sets: "5", reps: "15", rest: "60s", tips: "Atenção constante" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "fin-3",
    title: "Finalização de Cabeça",
    description: "Domine gols de cabeça em cruzamentos e escanteios",
    duration: "25 min",
    difficulty: "Intermediário",
    xpReward: 150,
    category: "Finalização",
    position: ["atacante", "zagueiro"],
    videoUrl: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Cabeceio em Cruzamento", sets: "5", reps: "12", rest: "90s", tips: "Timing do salto" },
      { name: "Cabeceio Parado", sets: "4", reps: "15", rest: "60s", tips: "Direção precisa" },
      { name: "Cabeceio de Mergulho", sets: "3", reps: "10", rest: "2min", tips: "Coragem" },
      { name: "Cabeceio em Escanteio", sets: "4", reps: "10", rest: "2min", tips: "Movimentação" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "fin-4",
    title: "Finalização 1x1 com Goleiro",
    description: "Seja decisivo em situações cara a cara com o goleiro",
    duration: "30 min",
    difficulty: "Avançado",
    xpReward: 180,
    category: "Finalização",
    position: ["atacante"],
    videoUrl: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Cavadinha", sets: "4", reps: "10", rest: "2min", tips: "Leia o goleiro" },
      { name: "Chute Colocado", sets: "5", reps: "12", rest: "90s", tips: "Frieza" },
      { name: "Drible e Finalização", sets: "4", reps: "10", rest: "2min", tips: "Decisão rápida" },
      { name: "Chute Cruzado", sets: "4", reps: "12", rest: "90s", tips: "Canto oposto" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "fin-5",
    title: "Finalização de Fora da Área",
    description: "Chutes potentes e precisos de média/longa distância",
    duration: "30 min",
    difficulty: "Avançado",
    xpReward: 170,
    category: "Finalização",
    position: ["meia", "atacante"],
    videoUrl: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Chute de Fora 20m", sets: "5", reps: "12", rest: "2min", tips: "Potência e precisão" },
      { name: "Chute com Efeito", sets: "4", reps: "10", rest: "2min", tips: "Curva na bola" },
      { name: "Chute de Primeira Longa", sets: "4", reps: "10", rest: "2min", tips: "Técnica perfeita" },
      { name: "Bomba", sets: "3", reps: "8", rest: "3min", tips: "Força máxima" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "fin-6",
    title: "Finalização em Velocidade",
    description: "Chutes após sprints e em contra-ataques",
    duration: "30 min",
    difficulty: "Avançado",
    xpReward: 180,
    category: "Finalização",
    position: ["atacante", "lateral"],
    videoUrl: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Sprint 30m + Chute", sets: "5", reps: "8", rest: "3min", tips: "Mantenha equilíbrio" },
      { name: "Contra-Ataque 3x2", sets: "4", reps: "10", rest: "3min", tips: "Decisão rápida" },
      { name: "Corrida e Finalização", sets: "5", reps: "12", rest: "2min", tips: "Não perca velocidade" },
      { name: "Chute após Drible em Velocidade", sets: "4", reps: "10", rest: "3min", tips: "Controle + potência" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "fin-7",
    title: "Finalização Variada - Completo",
    description: "Combine todos os tipos de finalização em um treino",
    duration: "40 min",
    difficulty: "Avançado",
    xpReward: 200,
    category: "Finalização",
    position: ["atacante", "meia"],
    videoUrl: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Circuito de Finalização", sets: "4", reps: "10min", rest: "3min", tips: "Varie os chutes" },
      { name: "Finalização sob Pressão", sets: "4", reps: "8min", rest: "3min", tips: "Decisão rápida" },
      { name: "Situações de Jogo", sets: "3", reps: "10min", rest: "4min", tips: "Realismo" },
      { name: "Desafio 20 Gols", sets: "1", reps: "20", rest: "0s", tips: "Quantos chutes precisa?" },
    ],
    completed: false,
    isPremium: false,
  },
];

// ==================== TREINOS PARA EMAGRECER (5) ====================

export const weightLossWorkouts: Workout[] = [
  {
    id: "wl-1",
    title: "Cardio Intenso Futebol",
    description: "Queime calorias com exercícios de futebol de alta intensidade",
    duration: "30 min",
    difficulty: "Intermediário",
    xpReward: 150,
    category: "Emagrecer",
    position: ["atacante", "meia", "lateral", "zagueiro", "goleiro"],
    videoUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Burpees com Bola", sets: "4", reps: "15", rest: "60s", tips: "Explosão total" },
      { name: "Sprint 50m", sets: "6", reps: "1", rest: "90s", tips: "Máxima velocidade" },
      { name: "Mountain Climbers", sets: "4", reps: "45s", rest: "60s", tips: "Ritmo acelerado" },
      { name: "Jumping Jacks", sets: "4", reps: "60s", rest: "45s", tips: "Sem parar" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "wl-2",
    title: "HIIT Futebol",
    description: "Treino intervalado de alta intensidade para queima de gordura",
    duration: "25 min",
    difficulty: "Avançado",
    xpReward: 170,
    category: "Emagrecer",
    position: ["atacante", "meia", "lateral", "zagueiro", "goleiro"],
    videoUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Tabata Burpees", sets: "8", reps: "20s", rest: "10s", tips: "20s on / 10s off" },
      { name: "Sprint Intervalado", sets: "10", reps: "30s", rest: "30s", tips: "Máximo esforço" },
      { name: "Agachamento com Salto", sets: "4", reps: "20", rest: "60s", tips: "Explosão" },
      { name: "Prancha Dinâmica", sets: "4", reps: "45s", rest: "60s", tips: "Movimento constante" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "wl-3",
    title: "Circuito Queima Gordura",
    description: "Circuito funcional para emagrecimento rápido",
    duration: "35 min",
    difficulty: "Intermediário",
    xpReward: 160,
    category: "Emagrecer",
    position: ["atacante", "meia", "lateral", "zagueiro", "goleiro"],
    videoUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Circuito 1: Burpee + Sprint + Agachamento", sets: "4", reps: "5min", rest: "2min", tips: "Sem parar" },
      { name: "Circuito 2: Flexão + Mountain Climber + Prancha", sets: "4", reps: "5min", rest: "2min", tips: "Transição rápida" },
      { name: "Circuito 3: Salto + Corrida + Abdominal", sets: "3", reps: "6min", rest: "2min", tips: "Intensidade alta" },
      { name: "Finalizador: Corda", sets: "1", reps: "5min", rest: "0s", tips: "Máxima velocidade" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "wl-4",
    title: "Corrida Intervalada",
    description: "Queime gordura com corrida em diferentes intensidades",
    duration: "30 min",
    difficulty: "Iniciante",
    xpReward: 120,
    category: "Emagrecer",
    position: ["atacante", "meia", "lateral", "zagueiro", "goleiro"],
    videoUrl: "https://images.unsplash.com/photo-1606925797300-0b35e9d1794e?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Aquecimento Leve", sets: "1", reps: "5min", rest: "0s", tips: "Prepare o corpo" },
      { name: "Intervalado 2min/1min", sets: "8", reps: "1", rest: "0s", tips: "2min rápido, 1min leve" },
      { name: "Sprint 30s", sets: "6", reps: "1", rest: "90s", tips: "Máximo esforço" },
      { name: "Desaquecimento", sets: "1", reps: "5min", rest: "0s", tips: "Ritmo leve" },
    ],
    completed: false,
    isPremium: false,
  },
  {
    id: "wl-5",
    title: "Treino Metabólico",
    description: "Acelere seu metabolismo com exercícios compostos",
    duration: "30 min",
    difficulty: "Avançado",
    xpReward: 180,
    category: "Emagrecer",
    position: ["atacante", "meia", "lateral", "zagueiro", "goleiro"],
    videoUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&h=450&fit=crop", // TODO: Vídeo real 5-12s
    exercises: [
      { name: "Thruster (Agachamento + Press)", sets: "4", reps: "15", rest: "90s", tips: "Movimento completo" },
      { name: "Burpee com Flexão", sets: "4", reps: "12", rest: "90s", tips: "Forma perfeita" },
      { name: "Kettlebell Swing", sets: "4", reps: "20", rest: "90s", tips: "Explosão de quadril" },
      { name: "Box Jump + Burpee", sets: "3", reps: "10", rest: "2min", tips: "Combinação letal" },
    ],
    completed: false,
    isPremium: false,
  },
];

// ==================== EXPORTAÇÃO COMPLETA ====================

export const allWorkouts: Workout[] = [
  ...individualWorkouts,
  ...collectiveWorkouts,
  ...ropeWorkouts,
  ...finishingWorkouts,
  ...weightLossWorkouts,
];

export function getWorkoutsByCategory(category: Workout["category"]): Workout[] {
  return allWorkouts.filter(w => w.category === category);
}

export function getWorkoutsByPosition(position: string): Workout[] {
  return allWorkouts.filter(w => w.position.includes(position));
}

export function getWorkoutById(id: string): Workout | undefined {
  return allWorkouts.find(w => w.id === id);
}
