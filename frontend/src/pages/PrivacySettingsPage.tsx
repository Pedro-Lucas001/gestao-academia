import { useState, type FormEvent } from 'react';
import {
  Download,
  FileText,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import {
  api,
  type UserConsentRecord,
  type UserProfile,
} from '../services/api.ts';
import type { LegalDocumentId } from '../data/lgpdDocuments.ts';

interface PrivacySettingsPageProps {
  token: string;
  user: UserProfile;
  consent: UserConsentRecord | null;
  onConsentUpdated: (consent: UserConsentRecord | null) => void;
  onAccountDeleted: () => void;
  onOpenDocument: (docId: LegalDocumentId) => void;
}

export function PrivacySettingsPage({
  token,
  user,
  consent,
  onConsentUpdated,
  onAccountDeleted,
  onOpenDocument,
}: PrivacySettingsPageProps) {
  const [downloading, setDownloading] = useState(false);
  const [revoking, setRevoking] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  async function handleExportJson() {
    setFeedback(null);
    setDownloading(true);
    try {
      const blob = await api.exportMyData(token);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'ironfit-meus-dados-lgpd.json';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);

      setFeedback({
        type: 'success',
        message:
          'Arquivo ironfit-meus-dados-lgpd.json gerado e baixado com sucesso.',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error ? err.message : 'Erro ao exportar os dados.',
      });
    } finally {
      setDownloading(false);
    }
  }

  async function handleRevokeConsent() {
    setFeedback(null);
    setRevoking(true);
    try {
      const result = await api.revokeHealthConsent(token);
      onConsentUpdated(result.consent);
      setFeedback({
        type: 'success',
        message: result.message,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Erro ao revogar o consentimento.',
      });
    } finally {
      setRevoking(false);
    }
  }

  async function handleDeleteAccount(event: FormEvent) {
    event.preventDefault();
    setFeedback(null);
    setDeleting(true);
    try {
      await api.deleteAccount(token, deletePassword);
      onAccountDeleted();
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Não foi possível excluir a conta.',
      });
      setDeleting(false);
    }
  }

  const isHealthConsentActive =
    Boolean(consent?.healthDataConsent) && !consent?.revokedAt;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-800 bg-[#18181B] p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F97316]/15 border border-[#F97316]/30 text-[#F97316]">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-zinc-100">
                Privacidade e Dados (LGPD)
              </h2>
              <p className="text-xs text-zinc-400">
                Titular: {user.name} ({user.email}) • Lei nº 13.709/2018
              </p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 text-xs font-semibold border ${
              isHealthConsentActive
                ? 'bg-[#22C55E]/15 text-[#22C55E] border-[#22C55E]/30'
                : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {isHealthConsentActive
              ? 'Consentimento de Saúde Ativo'
              : 'Consentimento de Saúde Revogado'}
          </span>
        </div>

        {consent && (
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border border-zinc-800 bg-[#09090B] p-3">
              <span className="text-zinc-500 block">Versões Aceitas</span>
              <span className="font-semibold text-zinc-200 mt-0.5 block">
                Termos v{consent.termsVersion} • Privacidade v
                {consent.privacyVersion}
              </span>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-[#09090B] p-3">
              <span className="text-zinc-500 block">Aceito em</span>
              <span className="font-semibold text-zinc-200 mt-0.5 block">
                {new Date(consent.acceptedAt).toLocaleString('pt-BR')}
              </span>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-[#09090B] p-3">
              <span className="text-zinc-500 block">Revogação</span>
              <span className="font-semibold text-zinc-200 mt-0.5 block">
                {consent.revokedAt
                  ? new Date(consent.revokedAt).toLocaleString('pt-BR')
                  : 'Não revogado'}
              </span>
            </div>
          </div>
        )}
      </div>

      {feedback && (
        <div
          className={`rounded-xl border p-4 text-sm ${
            feedback.type === 'success'
              ? 'border-[#22C55E]/40 bg-[#22C55E]/10 text-[#22C55E]'
              : 'border-red-500/40 bg-red-500/10 text-red-300'
          }`}
        >
          {feedback.message}
        </div>
      )}

      {/* Portabilidade e Acesso (Art. 18, II e V) */}
      <div className="rounded-2xl border border-zinc-800 bg-[#18181B] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-zinc-100">
            Portabilidade e Cópia dos Dados (Art. 18, V)
          </h3>
          <p className="text-xs text-zinc-400 mt-1 max-w-xl">
            Baixe em formato JSON estruturado todos os seus dados cadastrais,
            consentimentos, métricas corporais, fichas de treino e histórico de
            séries.
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportJson}
          disabled={downloading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F97316] px-5 py-3 text-sm font-bold text-zinc-950 hover:bg-[#fb923c] transition-colors disabled:opacity-50 shrink-0"
        >
          <Download className="h-4 w-4" />
          {downloading ? 'Gerando JSON...' : 'Baixar meus dados (JSON)'}
        </button>
      </div>

      {/* Documentos Legais */}
      <div className="rounded-2xl border border-zinc-800 bg-[#18181B] p-6">
        <h3 className="text-base font-semibold text-zinc-100 mb-1">
          Documentos e Políticas de Privacidade
        </h3>
        <p className="text-xs text-zinc-400 mb-4">
          Consulte a qualquer momento os termos que regem o tratamento dos seus
          dados. DPO: <span className="text-zinc-200">dpo@ironfit.app</span>
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {(
            [
              ['terms', 'Termos de Uso'],
              ['privacy', 'Política de Privacidade'],
              ['health', 'Dados Sensíveis (Art. 11)'],
              ['cookies', 'Política de Cookies'],
              ['retention', 'Retenção e Descarte'],
            ] as Array<[LegalDocumentId, string]>
          ).map(([docId, label]) => (
            <button
              key={docId}
              type="button"
              onClick={() => onOpenDocument(docId)}
              className="flex items-center gap-2.5 rounded-xl border border-zinc-800 bg-[#09090B] px-4 py-3 text-left text-xs font-medium text-zinc-200 hover:border-[#F97316]/60 hover:text-white transition-colors"
            >
              <FileText className="h-4 w-4 text-[#F97316] shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Revogação de Consentimento */}
      <div className="rounded-2xl border border-zinc-800 bg-[#18181B] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-zinc-100 flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-amber-400" />
            Revogar Consentimento de Dados Sensíveis (Art. 18, IX)
          </h3>
          <p className="text-xs text-zinc-400 mt-1 max-w-xl">
            Interrompe a autorização de tratamento de dados sensíveis de saúde.
            Sua conta permanece preservada caso queira apenas exportar ou
            excluir posteriormente.
          </p>
        </div>
        <button
          type="button"
          onClick={handleRevokeConsent}
          disabled={revoking || !isHealthConsentActive}
          className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-300 hover:bg-amber-500/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
        >
          {revoking
            ? 'Revogando...'
            : isHealthConsentActive
              ? 'Revogar Consentimento'
              : 'Já Revogado'}
        </button>
      </div>

      {/* Zona de Perigo: Exclusão Definitiva (Art. 18, VI) */}
      <div className="rounded-2xl border border-red-500/30 bg-red-950/15 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-base font-semibold text-red-300 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-400" />
              Excluir Conta Definitivamente (Art. 18, VI)
            </h3>
            <p className="text-xs text-zinc-400 mt-1 max-w-xl">
              Esta ação é irreversível. Todos os seus dados pessoais,
              consentimentos, métricas corporais, fichas e sessões de treino
              serão apagados em cascata do PostgreSQL.
            </p>
          </div>
          {!confirmDeleteOpen && (
            <button
              type="button"
              onClick={() => setConfirmDeleteOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/40 bg-red-500/15 px-4 py-2.5 text-xs font-bold text-red-300 hover:bg-red-500/25 transition-colors shrink-0"
            >
              <Trash2 className="h-4 w-4" />
              Excluir Conta
            </button>
          )}
        </div>

        {confirmDeleteOpen && (
          <form
            onSubmit={handleDeleteAccount}
            className="mt-5 rounded-xl border border-red-500/30 bg-[#09090B] p-4 space-y-3"
          >
            <label className="block text-xs font-medium text-red-200">
              Confirme sua senha atual para eliminar permanentemente sua conta:
            </label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="password"
                required
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                placeholder="Digite sua senha"
                className="flex-1 rounded-xl border border-zinc-800 bg-[#18181B] px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-red-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={deleting}
                className="rounded-xl bg-red-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-red-500 transition-colors disabled:opacity-50"
              >
                {deleting ? 'Excluindo...' : 'Confirmar Exclusão Definitiva'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmDeleteOpen(false);
                  setDeletePassword('');
                }}
                className="rounded-xl border border-zinc-700 px-4 py-2.5 text-xs font-semibold text-zinc-300 hover:bg-zinc-800"
              >
                Cancelar
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
