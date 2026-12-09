import { describe, expect, it } from 'vitest';
import { guestAuthRepository, IS_PAGES_COMPARISON } from '@/config/comparison';

describe('comparison guest auth', () => {
  it('does not activate comparison mode in the ordinary test/production configuration', () => {
    expect(IS_PAGES_COMPARISON).toBe(false);
  });
  it('cannot sign in, create accounts or return authenticated users', async () => {
    expect(await guestAuthRepository.getCurrentUser()).toBeNull();
    expect((await guestAuthRepository.signIn({email: 'example@example.com', password: 'not-a-real-password'})).error).toBeTruthy();
    expect((await guestAuthRepository.signUp({email: 'example@example.com', password: 'not-a-real-password'})).error).toBeTruthy();
    await expect(guestAuthRepository.signOut()).resolves.toBeUndefined();
  });
});
