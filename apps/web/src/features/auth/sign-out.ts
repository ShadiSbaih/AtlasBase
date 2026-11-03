'use server';

import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { COOKIE_KEYS } from '@atlasbase/constants';

export async function signOut() {
  try {
    await fetch(`${process.env.API_URL}/auth/logout`, {
      method: 'POST',
    });
  } catch (error) {
    console.warn('Logout request to API server failed:', error);
  }

  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_KEYS.ACCESS_TOKEN);
  cookieStore.delete(COOKIE_KEYS.REFRESH_TOKEN);

  redirect('/login');
}
