import type { AuthRepository } from '@/domain/auth/repository';

export const IS_PAGES_COMPARISON = import.meta.env.MODE === 'pages';

const unavailable = async () => ({ error: { message: 'Accounts are disabled in the guest comparison.' } });

export const guestAuthRepository: AuthRepository = {
  async getCurrentUser() { return null; },
  subscribe() { return () => {}; },
  signIn: unavailable,
  signUp: unavailable,
  async signOut() {},
};
