'use client';

import * as React from 'react';
import { flushSync } from 'react-dom';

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
const THEME_SWITCHING_CLASS = 'theme-switching';

type ViewTransitionDocument = Document & {
	startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

function getSystemTheme(): ResolvedTheme {
	if (
		typeof window !== 'undefined' &&
		window.matchMedia('(prefers-color-scheme: light)').matches
	) {
		return 'light';
	}

	return 'dark';
}

function prefersReducedMotion() {
	return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function ThemeProvider({
	children,
	initialTheme,
}: {
	children: React.ReactNode;
	initialTheme: ThemePreference;
}) {
	const transitionGuardTimer = React.useRef<number | null>(null);
	const transitionGuardId = React.useRef(0);
	const hasMounted = React.useRef(false);
	const [theme, setThemeState] = React.useState<ThemePreference>(
		resolveThemePreference(initialTheme),
	);
	const [resolvedTheme, setResolvedTheme] = React.useState<ResolvedTheme>(
		getInitialResolvedTheme(theme),
	);

	const releaseTransitionGuard = React.useCallback((guardId: number) => {
		const html = document.documentElement;

		window.requestAnimationFrame(() => {
			window.requestAnimationFrame(() => {
				transitionGuardTimer.current = window.setTimeout(() => {
					if (transitionGuardId.current !== guardId) return;

					html.classList.remove(THEME_SWITCHING_CLASS);
					transitionGuardTimer.current = null;
				}, 0);
			});
		});
	}, []);

	const beginTransitionGuard = React.useCallback(() => {
		const html = document.documentElement;

		if (transitionGuardTimer.current !== null) {
			window.clearTimeout(transitionGuardTimer.current);
			transitionGuardTimer.current = null;
		}

		html.classList.add(THEME_SWITCHING_CLASS);
		transitionGuardId.current += 1;

		return transitionGuardId.current;
	}, []);

	const applyThemeToDocument = React.useCallback((nextTheme: ThemePreference) => {
		const nextResolvedTheme =
			nextTheme === 'system' ? getSystemTheme() : nextTheme;
		const html = document.documentElement;

		html.classList.toggle('dark', nextResolvedTheme === 'dark');
		html.style.colorScheme = nextResolvedTheme;
		html.dataset.themeMode = nextTheme;

		return nextResolvedTheme;
	}, []);

	const runThemeTransition = React.useCallback(
		(update: () => void) => {
			const startViewTransition = (document as ViewTransitionDocument)
				.startViewTransition;

			if (!prefersReducedMotion() && startViewTransition) {
				let guardId: number | null = null;
				const transition = startViewTransition.call(document, () => {
					guardId = beginTransitionGuard();
					update();
				});

				transition.finished.finally(() => {
					if (guardId === null) return;
					if (transitionGuardId.current !== guardId) return;

					document.documentElement.classList.remove(THEME_SWITCHING_CLASS);
				});

				return;
			}

			const guardId = beginTransitionGuard();
			update();
			releaseTransitionGuard(guardId);
		},
		[beginTransitionGuard, releaseTransitionGuard],
	);

	React.useEffect(() => {
		if (!hasMounted.current) {
			const nextResolvedTheme = applyThemeToDocument(theme);
			setResolvedTheme(nextResolvedTheme);
		}

		hasMounted.current = true;

		if (theme !== 'system') return;

		const media = window.matchMedia('(prefers-color-scheme: light)');
		const handleSystemThemeChange = () => {
			runThemeTransition(() => {
				const nextResolvedTheme = applyThemeToDocument('system');

				flushSync(() => {
					setResolvedTheme(nextResolvedTheme);
				});
			});
		};

		media.addEventListener('change', handleSystemThemeChange);

		return () => media.removeEventListener('change', handleSystemThemeChange);
	}, [applyThemeToDocument, runThemeTransition, theme]);

	React.useEffect(() => {
		return () => {
			if (transitionGuardTimer.current !== null) {
				window.clearTimeout(transitionGuardTimer.current);
			}

			document.documentElement.classList.remove(THEME_SWITCHING_CLASS);
		};
	}, []);

	const setTheme = React.useCallback((nextTheme: ThemePreference) => {
		const normalizedTheme = resolveThemePreference(nextTheme);
		// Saved only on a real choice, so the default can change for everyone else.
		document.cookie = `${THEME_COOKIE}=${normalizedTheme}; path=/; max-age=31536000; samesite=lax`;

		runThemeTransition(() => {
			const nextResolvedTheme = applyThemeToDocument(normalizedTheme);

			flushSync(() => {
				setThemeState(normalizedTheme);
				setResolvedTheme(nextResolvedTheme);
			});
		});
	}, [applyThemeToDocument, runThemeTransition]);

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
