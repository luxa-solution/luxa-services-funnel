import { PointerField } from '@/components/marketing/pointer-field';
import { cn } from '@/lib/utils';

type EditorialBackdropProps = {
	className?: string;
};

export function EditorialBackdrop({ className }: EditorialBackdropProps) {
	return (
		<div
			aria-hidden
			className={cn('pointer-events-none absolute inset-0', className)}>
			<div className='absolute inset-0 bg-grid-lines mask-fade-radial opacity-70' />
			<div className='absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/45 to-transparent' />
			<div className='absolute inset-y-0 start-[8%] hidden w-px bg-border/35 lg:block' />
			<div className='absolute inset-y-0 end-[8%] hidden w-px bg-border/35 lg:block' />
			<div className='absolute end-[10%] top-[22%] hidden size-16 rotate-45 border border-primary/20 lg:block' />
			<PointerField />
		</div>
	);
}
