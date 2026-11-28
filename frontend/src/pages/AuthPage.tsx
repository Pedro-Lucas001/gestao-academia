import { useState, type FormEvent } from 'react';
import {
  Dumbbell,
  Lock,
  Mail,
  User,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { api, type AuthResponse } from '../services/api.ts';
import type { LegalDocumentId } from '../data/lgpdDocuments.ts';

interface AuthPageProps {
  onAuthenticated: (auth: AuthResponse) => void;
  onOpenDocument: (docId: LegalDocumentId) => void;
}

export function AuthPage({ onAuthenticated, onOpenDocument }: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Checkboxes obrigatórios e DESMARCADOS por padrão (LGPD)
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [healthDataConsent, setHealthDataConsent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const allConsentsChecked =
    termsAccepted && privacyAccepted && healthDataConsent;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    if (mode === 'register' && !allConsentsChecked) {
      setError(
        'Para criar sua conta, é obrigatório marcar todas as autorizações da LGPD.',
      );
      return;
    }

    setLoading(true);
    try {
      const response =
        mode === 'register'
          ? await api.register({
              name,
              email,
              password,
              termsAccepted,
              privacyAccepted,
              healthDataConsent,
              termsVersion: '1.0',
              privacyVersion: '1.0',
            })
          : await api.login(email, password);

      onAuthenticated(response);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Erro ao processar autenticação.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#09090B] text-zinc-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl border border-zinc-800 bg-[#18181B] p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F97316]/15 border border-[#F97316]/30 text-[#F97316]">
            <Dumbbell className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">IronFit</h1>
            <p className="text-xs text-zinc-400">
              Treino baseado em evidência • Conformidade LGPD
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#09090B] p-1 border border-zinc-800 mb-6">
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`rounded-lg py-2.5 text-sm font-semibold transition-colors ${
              mode === 'register'
                ? 'bg-[#F97316] text-zinc-950'
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            Criar Conta
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`rounded-lg py-2.5 text-sm font-semibold transition-colors ${
              mode === 'login'
                ? 'bg-[#F97316] text-zinc-950'
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            Entrar
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                Nome completo
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-zinc-500" />
                <input
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full rounded-xl border border-zinc-800 bg-[#09090B] py-3 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#F97316] focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              E-mail
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-zinc-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@exemplo.com"
                className="w-full rounded-xl border border-zinc-800 bg-[#09090B] py-3 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#F97316] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-300 mb-1.5">
              Senha {mode === 'register' && '(mínimo 8 caracteres)'}
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-zinc-500" />
              <input
                type="password"
                required
                minLength={mode === 'register' ? 8 : 1}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-zinc-800 bg-[#09090B] py-3 pl-10 pr-4 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#F97316] focus:outline-none"
              />
            </div>
          </div>

          {mode === 'register' && (
            <div className="rounded-xl border border-zinc-800 bg-[#09090B] p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F97316]">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>Consentimentos Obrigatórios (LGPD — Lei 13.709/2018)</span>
              </div>

              <label className="flex items-start gap-3 cursor-pointer text-xs leading-relaxed text-zinc-300">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  required
                  className="mt-0.5 h-4 w-4 rounded border-zinc-700 bg-zinc-900 accent-[#F97316]"
                />
                <span>
                  Li e aceito os{' '}
                  <button
                    type="button"
                    onClick={() => onOpenDocument('terms')}
                    className="font-semibold text-[#F97316] underline hover:text-[#fb923c]"
                  >
                    Termos de Uso
                  </button>{' '}
                  (ciente de que treinos e dietas são estimativas educacionais e não substituem médico, nutricionista ou profissional de educação física).
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer text-xs leading-relaxed text-zinc-300">
                <input
                  type="checkbox"
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  required
                  className="mt-0.5 h-4 w-4 rounded border-zinc-700 bg-zinc-900 accent-[#F97316]"
                />
                <span>
                  Li e concordo com a{' '}
                  <button
                    type="button"
                    onClick={() => onOpenDocument('privacy')}
                    className="font-semibold text-[#F97316] underline hover:text-[#fb923c]"
                  >
                    Política de Privacidade
                  </button>{' '}
                  e a{' '}
                  <button
                    type="button"
                    onClick={() => onOpenDocument('cookies')}
                    className="font-semibold text-[#F97316] underline hover:text-[#fb923c]"
                  >
                    Política de Cookies
                  </button>
                  .
                </span>
              </label>

              <label className="flex items-start gap-3 cursor-pointer text-xs leading-relaxed text-zinc-300">
                <input
                  type="checkbox"
                  checked={healthDataConsent}
                  onChange={(e) => setHealthDataConsent(e.target.checked)}
                  required
                  className="mt-0.5 h-4 w-4 rounded border-zinc-700 bg-zinc-900 accent-[#22C55E]"
                />
                <span>
                  <strong>Consentimento específico (Art. 11):</strong> Autorizo o tratamento dos meus{' '}
                  <button
                    type="button"
                    onClick={() => onOpenDocument('health')}
                    className="font-semibold text-[#22C55E] underline hover:text-emerald-400"
                  >
                    dados pessoais sensíveis de saúde
                  </button>{' '}
                  (peso, medidas corporais, treinos e cálculos nutricionais).
                </span>
              </label>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || (mode === 'register' && !allConsentsChecked)}
            className="w-full rounded-xl bg-[#F97316] py-3.5 text-sm font-bold text-zinc-950 transition-colors hover:bg-[#fb923c] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading
              ? 'Processando...'
              : mode === 'register'
                ? 'Criar Conta com Conformidade LGPD'
                : 'Entrar no IronFit'}
          </button>
        </form>
      </div>
    </div>
  );
}
