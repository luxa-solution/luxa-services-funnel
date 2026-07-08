'use client';

import * as React from 'react';

import {
	THEME_COOKIE,
	getInitialResolvedTheme,
	resolveThemePreference,
	type ResolvedTheme,
	type ThemePreference,
} from '@/lib/theme';

type ThemeContextValue = {
	theme: ThemePreference;
	resolvedTheme: ResolvedTheme;
	setTheme: (theme: ThemePreference) => void;
};

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

function getSystemTheme(): ResolvedTheme {
	if (
		typeof window !== 'undefined' &&
		window.matchMedia('(prefers-color-scheme: light)').matches
	) {
		return 'light';
	}

	return 'dark';
}

export function ThemeProvider({
	children,
	initialTheme,
}: {
	children: React.ReactNode;
	initialTheme: ThemePreference;
}) {
	const [theme, setThemeState] = React.useState<ThemePreference>(
		resolveThemePreference(initialTheme),
	);
	const [resolvedTheme, setResolvedTheme] = React.useState<ResolvedTheme>(
		getInitialResolvedTheme(theme),
	);

	React.useEffect(() => {
		const applyTheme = () => {
			const nextResolvedTheme = theme === 'system' ? getSystemTheme() : theme;
			const html = document.documentElement;

			html.classList.toggle('dark', nextResolvedTheme === 'dark');
			html.style.colorScheme = nextResolvedTheme;
			html.dataset.themeMode = theme;
			document.cookie = `${THEME_COOKIE}=${theme}; path=/; max-age=31536000; samesite=lax`;
			setResolvedTheme(nextResolvedTheme);
		};

		applyTheme();

		if (theme !== 'system') return;

		const media = window.matchMedia('(prefers-color-scheme: light)');
		media.addEventListener('change', applyTheme);

		return () => media.removeEventListener('change', applyTheme);
	}, [theme]);

	const setTheme = React.useCallback((nextTheme: ThemePreference) => {
		setThemeState(resolveThemePreference(nextTheme));
	}, []);

	const value = React.useMemo<ThemeContextValue>(
		() => ({
			theme,
			resolvedTheme,
			setTheme,
		}),
		[resolvedTheme, setTheme, theme],
	);

	return (
		<ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
	);
}

export function useTheme() {
	const context = React.useContext(ThemeContext);

	if (!context) {
		throw new Error('useTheme must be used within ThemeProvider');
	}

	return context;
}
