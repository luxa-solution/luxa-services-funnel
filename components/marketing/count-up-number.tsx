'use client';

import * as React from 'react';

type CountUpNumberProps = {
	value: number;
	prefix?: string;
	suffix?: string;
	duration?: number;
	className?: string;
	'aria-label'?: string;
};

export function CountUpNumber({
	value,
	prefix = '',
	suffix = '',
	duration = 900,
	className,
	'aria-label': ariaLabel,
}: CountUpNumberProps) {
	const [current, setCurrent] = React.useState(0);
	const ref = React.useRef<HTMLSpanElement>(null);

	React.useEffect(() => {
		const node = ref.current;
		if (!node) return;

		const reducedMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)',
		).matches;
		if (reducedMotion) {
			const frame = window.requestAnimationFrame(() => setCurrent(value));
			return () => window.cancelAnimationFrame(frame);
		}

		let frame = 0;
		let start: number | null = null;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				observer.disconnect();

				const tick = (timestamp: number) => {
					start ??= timestamp;
					const elapsed = timestamp - start;
					const progress = Math.min(elapsed / duration, 1);
					const eased = 1 - Math.pow(1 - progress, 4);
					setCurrent(Math.round(value * eased));

					if (progress < 1) {
						frame = window.requestAnimationFrame(tick);
					}
				};

				frame = window.requestAnimationFrame(tick);
			},
			{ threshold: 0.35 },
		);

		observer.observe(node);

		return () => {
			observer.disconnect();
			if (frame) window.cancelAnimationFrame(frame);
		};
	}, [duration, value]);

	return (
		<span
			ref={ref}
			className={className}
			aria-label={ariaLabel}>
			{prefix}
			{current.toLocaleString('en-US')}
			{suffix}
		</span>
	);
}
