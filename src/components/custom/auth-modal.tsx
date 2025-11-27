"use client";

import { useState } from "react";
import { Mail, Lock, User, X, Chrome } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { loginWithEmail, loginWithGoogle, registerWithEmail, type User as AuthUser } from "@/lib/auth";

interface AuthModalProps {
  onClose: () => void;
  onSuccess: (user: AuthUser) => void;
}

export default function AuthModal({ onClose, onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailAuth = async () => {
    setError("");
    setLoading(true);

    try {
      if (mode === "register") {
        if (!name || !email || !password) {
          setError("Preencha todos os campos");
          setLoading(false);
          return;
        }
        const result = await registerWithEmail(email, password, name);
        if (result.success && result.user) {
          onSuccess(result.user);
        } else {
          setError(result.error || "Erro ao criar conta");
        }
      } else {
        if (!email || !password) {
          setError("Preencha todos os campos");
          setLoading(false);
          return;
        }
        const result = await loginWithEmail(email, password);
        if (result.success && result.user) {
          onSuccess(result.user);
        } else {
          setError(result.error || "Erro ao fazer login");
        }
      }
    } catch (err) {
      setError("Erro ao processar solicitação");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setError("");
    setLoading(true);

    try {
      const result = await loginWithGoogle();
      if (result.success && result.user) {
        onSuccess(result.user);
      } else {
        setError(result.error || "Erro ao fazer login com Google");
      }
    } catch (err) {
      setError("Erro ao processar solicitação");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4">
      <Card className="bg-slate-900 border-emerald-500/30 p-6 max-w-md w-full relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-400 to-green-600 rounded-full mb-4">
            <User className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-white font-bold text-2xl mb-2">
            {mode === "login" ? "Entrar" : "Criar Conta"}
          </h2>
          <p className="text-slate-400">
            {mode === "login"
              ? "Entre para sincronizar seu progresso"
              : "Crie sua conta e comece a treinar"}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 mb-4">
            <p className="text-red-400 text-sm text-center">{error}</p>
          </div>
        )}

        {/* Form */}
        <div className="space-y-4 mb-6">
          {mode === "register" && (
            <div>
              <label className="text-white text-sm font-medium mb-2 block">Nome</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Seu nome"
                  className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-white text-sm font-medium mb-2 block">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="email"
                placeholder="seu@email.com"
                className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="text-white text-sm font-medium mb-2 block">Senha</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleEmailAuth()}
              />
            </div>
          </div>

          <Button
            onClick={handleEmailAuth}
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-semibold py-6"
          >
            {loading ? "Processando..." : mode === "login" ? "Entrar" : "Criar Conta"}
          </Button>
        </div>

        {/* Divider */}
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-700"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-slate-900 text-slate-400">ou</span>
          </div>
        </div>

        {/* Google Login */}
        <Button
          onClick={handleGoogleAuth}
          disabled={loading}
          variant="outline"
          className="w-full border-slate-700 text-white hover:bg-slate-800 py-6 mb-4"
        >
          <Chrome className="w-5 h-5 mr-2" />
          Continuar com Google
        </Button>

        {/* Toggle Mode */}
        <div className="text-center">
          <button
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
            className="text-emerald-400 hover:text-emerald-300 text-sm transition-colors"
          >
            {mode === "login" ? "Não tem conta? Criar agora" : "Já tem conta? Entrar"}
          </button>
        </div>
      </Card>
    </div>
  );
}
