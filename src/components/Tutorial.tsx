"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X, ChevronRight, ChevronLeft } from "lucide-react";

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
      "Complete treinos para ganhar XP",
      "Suba de nível e desbloqueie conquistas",
      "Mantenha sua sequência de dias treinando",
    ],
  },
  {
    title: "Treinos Personalizados 💪",
    description: "Acesse treinos específicos para sua posição e objetivos",
    icon: "⚽",
    tips: [
      "48 treinos completos disponíveis",
      "Individuais, coletivos, corda e finalização",
      "Vídeos demonstrativos e instruções detalhadas",
    ],
  },
  {
    title: "Sistema de Progresso 📊",
    description: "Acompanhe sua evolução dia a dia",
    icon: "📈",
    tips: [
      "Apenas 1 dia treinado por dia conta",
      "Ganhe XP e suba de nível",
      "Veja seu histórico completo",
    ],
  },
  {
    title: "Sequência de Dias 🔥",
    description: "Mantenha sua rotina e não quebre a sequência!",
    icon: "🔥",
    tips: [
      "Treine todos os dias para manter o streak",
      "Dia seguinte: +1 na sequência",
      "Mais de 1 dia parado: sequência reseta",
    ],
  },
  {
    title: "Perfil e Conquistas 🏅",
    description: "Personalize seu perfil e desbloqueie medalhas",
    icon: "👤",
    tips: [
      "Adicione foto de perfil",
      "13 conquistas para desbloquear",
      "Acompanhe suas estatísticas",
    ],
  },
  {
    title: "Coach IA 🤖",
    description: "Tire dúvidas e receba orientações personalizadas",
    icon: "💬",
    tips: [
      "Pergunte sobre treinos, nutrição e técnicas",
      "Receba motivação e dicas",
      "Disponível 24/7 para te ajudar",
    ],
  },
];

interface TutorialProps {
  onComplete: () => void;
  onSkip: () => void;
}

export default function Tutorial({ onComplete, onSkip }: TutorialProps) {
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

  const step = tutorialSteps[currentStep];

  return (
    <div className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-4">
      <Card className="bg-slate-900 border-emerald-500/30 p-8 max-w-2xl w-full relative">
        {/* Botão Skip */}
        <button
          onClick={onSkip}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Indicador de progresso */}
        <div className="flex gap-2 mb-8">
          {tutorialSteps.map((_, idx) => (
            <div
              key={idx}
              className={`h-2 flex-1 rounded-full transition-all ${
                idx === currentStep
                  ? "bg-emerald-500"
                  : idx < currentStep
                  ? "bg-emerald-500/50"
                  : "bg-slate-700"
              }`}
            />
          ))}
        </div>

        {/* Conteúdo */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">{step.icon}</div>
          <h2 className="text-white font-bold text-3xl mb-3">{step.title}</h2>
          <p className="text-slate-300 text-lg mb-6">{step.description}</p>

          <div className="bg-slate-800/50 rounded-lg p-6 text-left">
            <ul className="space-y-3">
              {step.tips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-200">
                  <span className="text-emerald-400 text-xl mt-0.5">✓</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Navegação */}
        <div className="flex items-center justify-between">
          <Button
            onClick={handlePrev}
            disabled={currentStep === 0}
            variant="outline"
            className="border-slate-700 text-slate-300 hover:bg-slate-800 disabled:opacity-30"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Anterior
          </Button>

          <div className="text-slate-400 text-sm">
            {currentStep + 1} de {tutorialSteps.length}
          </div>

          <Button
            onClick={handleNext}
            className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white"
          >
            {currentStep === tutorialSteps.length - 1 ? "Começar!" : "Próximo"}
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Botão Skip no rodapé */}
        <button
          onClick={onSkip}
          className="w-full text-center text-slate-500 hover:text-slate-400 text-sm mt-4 transition-colors"
        >
          Pular tutorial
        </button>
      </Card>
    </div>
  );
}
