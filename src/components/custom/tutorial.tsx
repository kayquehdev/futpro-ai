"use client";

import { useState } from "react";
import { X, ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface TutorialStep {
  title: string;
  description: string;
  icon: string;
  tips: string[];
}

const tutorialSteps: TutorialStep[] = [
  {
    title: "Bem-vindo ao FutPro+ AI! ⚽",
    description: "Seu treinador pessoal de futebol com inteligência artificial",
    icon: "🏆",
    tips: [
      "Treinos personalizados para sua posição",
      "Acompanhamento de progresso em tempo real",
      "Coach IA disponível 24/7",
      "Sistema de conquistas e recompensas",
    ],
  },
  {
    title: "Treinos Personalizados 💪",
    description: "Acesse treinos específicos para sua posição e objetivos",
    icon: "⚽",
    tips: [
      "20 treinos individuais",
      "10 treinos coletivos",
      "6 treinos de corda",
      "7 treinos de finalização",
      "Dicas para emagrecer",
    ],
  },
  {
    title: "Sistema de Progresso 📊",
    description: "Acompanhe sua evolução dia a dia",
    icon: "📈",
    tips: [
      "Registre 1 treino por dia",
      "Ganhe XP e suba de nível",
      "Veja estatísticas detalhadas",
      "Progresso sincronizado na nuvem",
    ],
  },
  {
    title: "Streak - Sequência de Dias 🔥",
    description: "Mantenha sua consistência treinando todos os dias",
    icon: "🔥",
    tips: [
      "Treine dias consecutivos",
      "Quanto maior o streak, melhor!",
      "Não perca sua sequência",
      "Desbloqueie conquistas especiais",
    ],
  },
  {
    title: "Perfil e Foto 📸",
    description: "Personalize seu perfil e acompanhe suas conquistas",
    icon: "👤",
    tips: [
      "Adicione foto de perfil",
      "Veja suas estatísticas",
      "Acompanhe seu nível",
      "Desbloqueie conquistas",
    ],
  },
  {
    title: "Conquistas 🏅",
    description: "Desbloqueie medalhas completando desafios",
    icon: "🏆",
    tips: [
      "Primeiro Dia - Complete seu primeiro treino",
      "Semana de Ouro - 7 dias seguidos",
      "Mês de Campeão - 30 dias seguidos",
      "E muitas outras conquistas!",
    ],
  },
  {
    title: "Coach IA 🤖",
    description: "Seu treinador virtual disponível 24/7",
    icon: "🤖",
    tips: [
      "Tire dúvidas sobre treinos",
      "Peça dicas de nutrição",
      "Receba motivação personalizada",
      "Conselhos sobre técnica e tática",
    ],
  },
];

interface TutorialProps {
  onComplete: () => void;
}

export default function Tutorial({ onComplete }: TutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  const step = tutorialSteps[currentStep];
  const progress = ((currentStep + 1) / tutorialSteps.length) * 100;

  return (
    <div className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-4">
      <Card className="bg-slate-900 border-emerald-500/30 p-6 max-w-2xl w-full relative">
        {/* Close Button */}
        <button
          onClick={handleSkip}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-slate-400 mb-2">
            <span>Passo {currentStep + 1} de {tutorialSteps.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div
              className="bg-gradient-to-r from-emerald-500 to-green-600 h-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Icon */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-emerald-400 to-green-600 rounded-full text-5xl mb-4 animate-pulse">
            {step.icon}
          </div>
        </div>

        {/* Content */}
        <div className="text-center mb-6">
          <h2 className="text-white font-bold text-2xl mb-3">{step.title}</h2>
          <p className="text-slate-300 text-lg mb-6">{step.description}</p>

          <div className="bg-slate-800/50 rounded-lg p-4 text-left">
            <ul className="space-y-2">
              {step.tips.map((tip, idx) => (
                <li key={idx} className="text-slate-300 flex items-start gap-2">
                  <span className="text-emerald-400 mt-1">✓</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          <Button
            onClick={handlePrev}
            disabled={currentStep === 0}
            variant="outline"
            className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800 disabled:opacity-50"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Anterior
          </Button>
          <Button
            onClick={handleNext}
            className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-semibold"
          >
            {currentStep === tutorialSteps.length - 1 ? "Começar!" : "Próximo"}
            {currentStep < tutorialSteps.length - 1 && <ChevronRight className="w-4 h-4 ml-2" />}
          </Button>
        </div>

        {/* Skip Button */}
        <button
          onClick={handleSkip}
          className="w-full text-center text-slate-400 hover:text-white text-sm mt-4 transition-colors"
        >
          Pular tutorial
        </button>
      </Card>
    </div>
  );
}
