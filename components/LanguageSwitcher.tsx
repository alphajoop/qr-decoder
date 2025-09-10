'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';
import { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Icons } from '@/components/icons';
import { cn } from '@/lib/utils';
import Image from 'next/image';

type Language = {
  code: string;
  name: string;
  flag: string;
};

const languages: Language[] = [
  { code: 'en', name: 'English', flag: 'gb' },
  { code: 'fr', name: 'Français', flag: 'fr' },
];

export function LanguageSwitcher() {
  const [isPending, startTransition] = useTransition();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const currentLanguage =
    languages.find((lang) => lang.code === locale) || languages[0];

  const onSelectChange = (newLocale: string) => {
    startTransition(() => {
      // Remove the current locale from the pathname
      const newPath = `/${newLocale}${pathname.replace(/^\/[a-z]{2}(?=[\/]|$)/, '')}`;
      router.push(newPath);
    });
  };

  return (
    <div className="relative">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className={cn(
              'border-border/40 bg-background/95 supports-[backdrop-filter]:bg-background/60 w-[120px] justify-between backdrop-blur',
              isPending && 'opacity-70',
            )}
            disabled={isPending}
          >
            <div className="flex items-center gap-2">
              <div className="relative h-4 w-6">
                <Image
                  src={`https://flagcdn.com/${currentLanguage.flag}.svg`}
                  alt={currentLanguage.name}
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-sm font-medium">
                {currentLanguage.code.toUpperCase()}
              </span>
            </div>
            {isPending ? (
              <Icons.spinner className="ml-2 h-3 w-3 animate-spin" />
            ) : (
              <Icons.chevronDown className="text-muted-foreground/70 ml-2 h-3.5 w-3.5" />
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-[180px] p-1.5"
          sideOffset={8}
        >
          {languages.map((lang) => (
            <DropdownMenuItem
              key={lang.code}
              onClick={() => onSelectChange(lang.code)}
              className={cn(
                'flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm',
                'hover:bg-accent hover:text-accent-foreground',
                'focus:bg-accent focus:text-accent-foreground',
                'transition-colors',
                'justify-between',
                locale === lang.code && 'bg-accent/50',
              )}
              disabled={isPending}
            >
              <div className="flex items-center gap-2">
                <div className="relative h-4 w-6">
                  <Image
                    src={`https://flagcdn.com/${lang.flag}.svg`}
                    alt={lang.name}
                    className="object-cover"
                    fill
                  />
                </div>
                <span>{lang.name}</span>
              </div>
              {locale === lang.code && (
                <Icons.check className="text-primary h-4 w-4" />
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
