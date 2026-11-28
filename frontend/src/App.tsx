import { useState } from 'react';
import { Dumbbell, LogOut, ShieldCheck } from 'lucide-react';
import {
  type AuthResponse,
  type UserConsentRecord,
  type UserProfile,
} from './services/api.ts';
import type { LegalDocumentId } from './data/lgpdDocuments.ts';
import { LegalDocumentModal } from './components/lgpd/LegalDocumentModal.tsx';
import { AuthPage } from './pages/AuthPage.tsx';
import { PrivacySettingsPage } from './pages/PrivacySettingsPage.tsx';

const TOKEN_STORAGE_KEY = 'ironfit_token';
const USER_STORAGE_KEY = 'ironfit_user';

interface StoredSession {
  token: string;
  user: UserProfile;
  consent: UserConsentRecord | null;
}

function loadInitialSession(): StoredSession | null {
  try {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    const rawUser = localStorage.getItem(USER_STORAGE_KEY);
    if (!token || !rawUser) return null;
    const parsed = JSON.parse(rawUser) as {
      user: UserProfile;
      consent: UserConsentRecord | null;
    };
    if (!parsed?.user?.id) return null;
    return { token, user: parsed.user, consent: parsed.consent ?? null };
  } catch {
    return null;
  }
}

export function App() {
  const [session, setSession] = useState<StoredSession | null>(
    loadInitialSession,
  );
  const [openDocument, setOpenDocument] = useState<LegalDocumentId | null>(
    null,
  );

  function handleAuthenticated(auth: AuthResponse) {
    localStorage.setItem(TOKEN_STORAGE_KEY, auth.token);
    localStorage.setItem(
      USER_STORAGE_KEY,
      JSON.stringify({ user: auth.user, consent: auth.consent }),
    );
    setSession({
      token: auth.token,
      user: auth.user,
      consent: auth.consent,
    });
  }

  function handleClearSession() {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    setSession(null);
  }

  function handleConsentUpdated(updatedConsent: UserConsentRecord | null) {
    if (!session) return;
    const nextSession = { ...session, consent: updatedConsent };
    localStorage.setItem(
      USER_STORAGE_KEY,
      JSON.stringify({ user: nextSession.user, consent: updatedConsent }),
    );
    setSession(nextSession);
  }

  return (
    <>
      {!session ? (
        <AuthPage
          onAuthenticated={handleAuthenticated}
          onOpenDocument={setOpenDocument}
        />
      ) : (
        <div className="min-h-screen bg-[#09090B] text-zinc-100">
          <header className="border-b border-zinc-800 bg-[#18181B]/80 backdrop-blur">
            <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F97316]/15 border border-[#F97316]/30 text-[#F97316]">
                  <Dumbbell className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-base font-bold tracking-tight">
                    IronFit
                  </h1>
                  <p className="text-xs text-zinc-400">
                    Configurações da Conta
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/30 bg-[#F97316]/10 px-3 py-1 text-xs font-medium text-[#F97316]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Privacidade e Dados (LGPD)
                </span>
                <button
                  type="button"
                  onClick={handleClearSession}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-[#09090B] px-3.5 py-2 text-xs font-semibold text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sair
                </button>
              </div>
            </div>
          </header>

          <main className="mx-auto max-w-4xl px-4 py-6">
            <PrivacySettingsPage
              token={session.token}
              user={session.user}
              consent={session.consent}
              onConsentUpdated={handleConsentUpdated}
              onAccountDeleted={handleClearSession}
              onOpenDocument={setOpenDocument}
            />
          </main>
        </div>
      )}

      <LegalDocumentModal
        documentId={openDocument}
        onClose={() => setOpenDocument(null)}
      />
    </>
  );
}

export default App;
