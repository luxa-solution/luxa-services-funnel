'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Glides the mouse wheel, and reveals `data-reveal` elements as they scroll in.
 * Only this script hides anything, so pages stay complete without JavaScript
 * and for visitors who prefer reduced motion.
 */
export function SiteMotion() {
	const pathname = usePathname();

	useEffect(() => {
		const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
		// Touch scrolling is already smooth, so phones never download this.
		if (calm.matches || !window.matchMedia('(pointer: fine)').matches) return;

		let stopped = false;
		let stop = () => {};
		void import('lenis')
			.then(({ default: Lenis }) => {
				if (stopped) return;
				const lenis = new Lenis({
					// <html> has a fixed height, so only <body> shows when a page grows.
					content: document.body,
					autoRaf: true,
					lerp: 0.14,
					allowNestedScroll: true,
					stopInertiaOnNavigate: true,
					// An open menu or dialog locks the page, so leave the wheel alone.
					virtualScroll: () =>
						![document.documentElement, document.body].some(
							(element) => getComputedStyle(element).overflowY === 'hidden',
						),
				});
				stop = () => lenis.destroy();
			})
			// Normal scrolling still works if the file cannot be loaded.
			.catch(() => {});

		return () => {
			stopped = true;
			stop();
		};
	}, []);

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const observer = new IntersectionObserver(
			(entries) => {
				entries
					.filter((entry) => entry.isIntersecting)
					.forEach(({ target }, index) => {
						const element = target as HTMLElement;
						observer.unobserve(element);
						// Items that arrive together follow each other.
						element.style.setProperty(
							'--reveal-delay',
							`${Math.min(index, 4) * 80}ms`,
						);
						element.dataset.revealState = 'in';
					});
			},
			{ rootMargin: '0px 0px -8% 0px' },
		);

		const elements = [
			...document.querySelectorAll<HTMLElement>('[data-reveal]'),
		].filter(
			(element) =>
				element.getBoundingClientRect().top > window.innerHeight * 0.92,
		);
		for (const element of elements) {
			element.dataset.revealState = 'wait';
			observer.observe(element);
		}

		// Clearing the state stops a finished reveal replaying in a reopened tab.
		const finish = (event: AnimationEvent) => {
			const element = event.target as HTMLElement;
			if (event.animationName === 'reveal-in' && !event.pseudoElement) {
				element.dataset.revealState = 'done';
			}
		};
		document.addEventListener('animationend', finish);

		return () => {
			observer.disconnect();
			document.removeEventListener('animationend', finish);
			for (const element of elements) delete element.dataset.revealState;
		};
	}, [pathname]);

	return null;
}
