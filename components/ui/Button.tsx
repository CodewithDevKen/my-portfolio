import { cn } from '@/lib/utils';

const base =
  'min-h-11 cursor-pointer rounded-md border border-edge px-5 text-base font-medium transition-colors hover:bg-ink hover:text-bg';

export function Button({ className, ...props }: React.ComponentProps<'button'>) {
  return (
    <button
      type="button"
      className={cn(base, className)}
      {...props}
    />
  );
}

export function ButtonLink({ className, ...props }: React.ComponentProps<'a'>) {
  return <a className={cn(base, 'inline-flex items-center', className)} {...props} />;
}
