/**
 * Holds a theme the visitor picked. The older `luxa-theme` cookie was saved on
 * every first visit, so it cannot tell a choice from the default and is ignored.
 */
export const THEME_COOKIE = 'luxa-theme-choice';

export const themes = ['light', 'dark', 'system'] as const;

export type ThemePreference = (typeof themes)[number];
export type ResolvedTheme = 'light' | 'dark';

export function resolveThemePreference(theme?: string | null): ThemePreference {
	return theme === 'light' || theme === 'system' ? theme : 'dark';
}

export function getInitialResolvedTheme(theme: ThemePreference): ResolvedTheme {
	return theme === 'light' ? 'light' : 'dark';
}
