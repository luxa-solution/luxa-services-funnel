export const THEME_COOKIE = 'luxa-theme';

export const themes = ['light', 'dark', 'system'] as const;

export type ThemePreference = (typeof themes)[number];
export type ResolvedTheme = 'light' | 'dark';

export function resolveThemePreference(theme?: string | null): ThemePreference {
	return theme === 'dark' || theme === 'system' ? theme : 'light';
}

export function getInitialResolvedTheme(theme: ThemePreference): ResolvedTheme {
	return theme === 'light' ? 'light' : 'dark';
}
