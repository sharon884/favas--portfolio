import { Search, X } from 'lucide-react';
import { Input } from '@/shared/ui/atoms/Input';
import { cn } from '@/shared/lib/cn';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  surface?: 'primary' | 'elevated';
  className?: string;
}

/** Theme-adaptive search input molecule with leading icon and quick clear action. */
export function SearchInput({
  value,
  onChange,
  placeholder = 'Search...',
  ariaLabel = 'Search',
  surface = 'elevated',
  className,
}: SearchInputProps) {
  return (
    <label className={cn('relative flex items-center w-full', className)}>
      <Search
        className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 pointer-events-none"
        aria-hidden="true"
      />
      <Input
        type="search"
        surface={surface}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="pl-11 pr-10"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange('')}
          className="absolute right-3 text-light-on-surface-variant hover:text-light-primary dark:text-dark-on-surface-variant dark:hover:text-muted-gold transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </label>
  );
}
