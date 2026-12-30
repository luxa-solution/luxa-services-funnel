'use client';

import type { ComponentProps, PointerEvent } from 'react';

import { cn } from '@/lib/utils';

/** A figure that leans slightly towards the mouse. Styled by `.tilt-figure`. */
export function TiltFigure({ className, ...props }: ComponentProps<'figure'>) {
	function lean(event: PointerEvent<HTMLElement>) {
		if (event.pointerType !== 'mouse') return;
		const { currentTarget: figure, clientX, clientY } = event;
		const box = figure.getBoundingClientRect();
		const x = (clientX - box.left) / box.width - 0.5;
		const y = (clientY - box.top) / box.height - 0.5;
		figure.style.setProperty('--tilt-x', `${(y * -4).toFixed(2)}deg`);
		figure.style.setProperty('--tilt-y', `${(x * 5).toFixed(2)}deg`);
	}

	function settle({ currentTarget }: PointerEvent<HTMLElement>) {
		currentTarget.style.removeProperty('--tilt-x');
		currentTarget.style.removeProperty('--tilt-y');
	}

	return (
		<figure
			{...props}
			className={cn('tilt-figure', className)}
			onPointerMove={lean}
			onPointerLeave={settle}
		/>
	);
}
