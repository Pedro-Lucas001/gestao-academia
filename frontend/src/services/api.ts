export interface UserProfile {
  id: string;
  name: string;
  email: string;
  sex: 'MALE' | 'FEMALE' | null;
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  activityLevel:
    | 'SEDENTARY'
    | 'LIGHT'
    | 'MODERATE'
    | 'VERY_ACTIVE'
    | 'EXTRA_ACTIVE'
    | null;
  goal: 'HYPERTROPHY' | 'RECOMPOSITION' | 'CUTTING' | 'STRENGTH' | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserConsentRecord {
  id: string;
  termsVersion: string;
  privacyVersion: string;
  healthDataConsent: boolean;
  acceptedAt: string;
  revokedAt: string | null;
}

export interface AuthResponse {
  token: string;
  user: UserProfile;
  consent: UserConsentRecord | null;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  termsAccepted: boolean;
  privacyAccepted: boolean;
  healthDataConsent: boolean;
  termsVersion?: string;
  privacyVersion?: string;
}

const RAW_API_URL = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, '');
const API_BASE_URL =
  RAW_API_URL || (import.meta.env.DEV ? 'http://localhost:3333' : '');

function getApiBaseUrl(): string {
  if (!API_BASE_URL) {
    throw new Error(
      'A variável de ambiente VITE_API_URL não foi configurada na Vercel. Configure VITE_API_URL com a URL do backend e faça um novo deploy.',
    );
  }
  return API_BASE_URL;
}

async function requestJson<T>(
  path: string,
  options: RequestInit = {},
  token?: string,
): Promise<T> {
  const apiBaseUrl = getApiBaseUrl();
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      `Não foi possível conectar à API (${apiBaseUrl}). Verifique se o backend está online e com CORS configurado.`,
    );
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const firstIssue =
      Array.isArray(data?.issues) && typeof data.issues[0]?.message === 'string'
        ? data.issues[0].message
        : null;
    const message =
      firstIssue ??
      (typeof data?.error === 'string'
        ? data.error
        : 'Não foi possível concluir a solicitação.');
    throw new Error(message);
  }

  return data as T;
}

export const api = {
  register(payload: RegisterPayload): Promise<AuthResponse> {
    return requestJson<AuthResponse>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  login(email: string, password: string): Promise<AuthResponse> {
    return requestJson<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  getMe(
    token: string,
  ): Promise<{ user: UserProfile; consent: UserConsentRecord | null }> {
    return requestJson('/api/auth/me', { method: 'GET' }, token);
  },

  async exportMyData(token: string): Promise<Blob> {
    const apiBaseUrl = getApiBaseUrl();
    let response: Response;
    try {
      response = await fetch(`${apiBaseUrl}/api/lgpd/export`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
    } catch {
      throw new Error(
        `Não foi possível conectar à API (${apiBaseUrl}). Verifique se o backend está online e com CORS configurado.`,
      );
    }

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error(
        typeof data?.error === 'string'
          ? data.error
          : 'Erro ao exportar dados pessoais.',
      );
    }

    return response.blob();
  },

  revokeHealthConsent(token: string): Promise<{
    revoked: boolean;
    revokedAt: string;
    consent: UserConsentRecord | null;
    message: string;
  }> {
    return requestJson(
      '/api/lgpd/consent/revoke',
      { method: 'POST' },
      token,
    );
  },

  deleteAccount(
    token: string,
    password: string,
  ): Promise<{ deleted: boolean; message: string }> {
    return requestJson(
      '/api/lgpd/account',
      {
        method: 'DELETE',
        body: JSON.stringify({ password }),
      },
      token,
    );
  },
};
