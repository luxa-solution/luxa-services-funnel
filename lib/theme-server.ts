import 'server-only';

import { cookies } from 'next/headers';

import { THEME_COOKIE, resolveThemePreference } from '@/lib/theme';

export async function getServerTheme() {
	const cookieStore = await cookies();
	return resolveThemePreference(cookieStore.get(THEME_COOKIE)?.value);
}
