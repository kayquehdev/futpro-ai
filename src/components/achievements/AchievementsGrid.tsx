"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lock } from "lucide-react";
import type { Achievement } from "@/lib/achievements";

interface AchievementsGridProps {
  achievements: Achievement[];
}

export function AchievementsGrid({ achievements }: AchievementsGridProps) {
  const unlocked = achievements.filter((a) => a.unlocked);
  const locked = achievements.filter((a) => !a.unlocked);

  return (
    <div className="space-y-6">
      {/* Estatísticas */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 text-center">
          <div className="text-3xl font-bold text-blue-600">{unlocked.length}</div>
          <div className="text-sm text-gray-600">Desbloqueadas</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-3xl font-bold text-gray-400">{locked.length}</div>
          <div className="text-sm text-gray-600">Bloqueadas</div>
        </Card>
      </div>

      {/* Conquistas Desbloqueadas */}
      {unlocked.length > 0 && (
        <div>
          <h3 className="text-lg font-bold mb-3">🏆 Desbloqueadas</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {unlocked.map((achievement) => (
              <Card
                key={achievement.id}
                className="p-4 border-2 border-green-500 bg-green-50"
              >
                <div className="flex items-start gap-3">
                  <div className="text-4xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-bold text-green-900">{achievement.title}</h4>
                    <p className="text-sm text-green-700 mt-1">
                      {achievement.description}
                    </p>
                    {achievement.unlockedDate && (
                      <p className="text-xs text-green-600 mt-2">
                        Desbloqueada em{" "}
                        {new Date(achievement.unlockedDate).toLocaleDateString("pt-BR")}
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Conquistas Bloqueadas */}
      {locked.length > 0 && (
        <div>
          <h3 className="text-lg font-bold mb-3">🔒 Bloqueadas</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {locked.map((achievement) => (
              <Card
                key={achievement.id}
                className="p-4 border-2 border-gray-300 bg-gray-50 opacity-75"
              >
                <div className="flex items-start gap-3">
                  <div className="text-4xl grayscale">{achievement.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-gray-700">{achievement.title}</h4>
                      <Lock className="w-4 h-4 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {achievement.description}
                    </p>
                    <Badge variant="outline" className="mt-2 text-xs">
                      {achievement.category}
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
