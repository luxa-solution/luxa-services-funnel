import Image from 'next/image';
import { cn } from '@/lib/utils';
export function ProductFrame({
	src,
	alt,
	label,
	sizes = '(max-width: 768px) 100vw, 1100px',
	preload = false,
	className,
}: {
	src: string;
	alt: string;
	label: string;
	sizes?: string;
	preload?: boolean;
	className?: string;
}) {
	return (
		<div className={cn('product-frame', className)}>
			<div className='product-chrome' aria-hidden>
				<span className='flex gap-1.5'>
					<i />
					<i />
					<i />
				</span>
				<span className='truncate text-[10px] font-medium sm:text-xs'>
					{label}
				</span>
				<span className='w-8' />
			</div>
			<div className='relative aspect-[2.04/1] overflow-hidden'>
				<Image
					src={src}
					alt={alt}
					fill
					sizes={sizes}
					preload={preload}
					className='object-cover object-top'
				/>
			</div>
		</div>
	);
}
