import { cn } from '@/lib/utils';

export function Button({ className, ...props }: React.ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className={cn(
        'min-h-11 cursor-pointer rounded-md border border-edge px-5 text-base font-medium transition-colors hover:bg-ink hover:text-bg',
        className,
      )}
      {...props}
    />
  );
}
