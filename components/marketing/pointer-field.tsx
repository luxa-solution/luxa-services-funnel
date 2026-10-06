'use client';

import * as React from 'react';

import { cn } from '@/lib/utils';

type PointerFieldProps = {
	className?: string;
};

export function PointerField({ className }: PointerFieldProps) {
	const fieldRef = React.useRef<HTMLDivElement>(null);
	const markerRef = React.useRef<HTMLSpanElement>(null);

	React.useEffect(() => {
		const field = fieldRef.current;
		const marker = markerRef.current;
		const reducedMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)',
		);
		const finePointer = window.matchMedia('(pointer: fine)');

		if (!field || !marker || reducedMotion.matches || !finePointer.matches) {
			return;
		}

		let animationFrame = 0;

		function updateMarker(event: PointerEvent) {
			window.cancelAnimationFrame(animationFrame);
			animationFrame = window.requestAnimationFrame(() => {
				if (!field || !marker) return;

				const rect = field.getBoundingClientRect();
				const isInside =
					event.clientX >= rect.left &&
					event.clientX <= rect.right &&
					event.clientY >= rect.top &&
					event.clientY <= rect.bottom;

				if (!isInside) {
					marker.style.opacity = '0';
					return;
				}

				marker.style.opacity = '1';
				marker.style.transform = `translate3d(${event.clientX - rect.left}px, ${event.clientY - rect.top}px, 0)`;
			});
		}

		function hideMarker() {
			if (marker) marker.style.opacity = '0';
		}

		window.addEventListener('pointermove', updateMarker, { passive: true });
		window.addEventListener('blur', hideMarker);

		return () => {
			window.cancelAnimationFrame(animationFrame);
			window.removeEventListener('pointermove', updateMarker);
			window.removeEventListener('blur', hideMarker);
		};
	}, []);

	return (
		<div
			ref={fieldRef}
			aria-hidden
			className={cn(
				'pointer-events-none absolute inset-0 overflow-hidden',
				className,
			)}>
			<span
				ref={markerRef}
				className='precision-pointer'>
				<span className='precision-pointer__diamond' />
				<span className='precision-pointer__line precision-pointer__line--x' />
				<span className='precision-pointer__line precision-pointer__line--y' />
			</span>
		</div>
	);
}
