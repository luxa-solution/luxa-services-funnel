import { cn } from '@/lib/utils';

type EditorialBackdropProps = {
	className?: string;
};

export function EditorialBackdrop({ className }: EditorialBackdropProps) {
	return (
		<div
			aria-hidden
			className={cn('pointer-events-none absolute inset-0', className)}
		>
			<div className='absolute inset-0 bg-section-glow opacity-60' />
		</div>
	);
}
