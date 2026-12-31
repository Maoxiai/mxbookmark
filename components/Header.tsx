import { cn } from 'cn';
import { Settings, Sun, Moon, Trash2 } from 'lucide-react';
import React from 'react';

import { Button } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n';
import { useTheme } from '@/lib/theme';

interface HeaderProps {
  onOpenSettings: () => void;
  isSettingsOpen?: boolean;
  trashCount?: number;
  isTrashOpen?: boolean;
  onToggleTrash?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSettings,
  isSettingsOpen = false,
  trashCount = 0,
  isTrashOpen = false,
  onToggleTrash,
}) => {
  const { t } = useI18n();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="border-border/60 bg-card/95 sticky top-0 z-20 flex items-center justify-between border-b px-3 py-2 backdrop-blur-xs transition-colors duration-150">
      {/* Brand Identity */}
      <div className="flex items-center gap-2">
        <img
          src="/icon/48.png"
          alt={t('appTitle')}
          className="size-6 rounded-md object-contain select-none"
        />
        <h1 className="text-foreground text-[12.5px] font-semibold tracking-tight">
          {t('appTitle')}
        </h1>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-1.5">
        {/* Recycle Bin Header Icon + Badge */}
        {onToggleTrash && (
          <button
            type="button"
            onClick={onToggleTrash}
            title={t('recycleBinTitle')}
            aria-label={t('recycleBinTitle')}
            aria-pressed={isTrashOpen}
            className={cn(
              'relative flex h-6 cursor-pointer items-center gap-1 rounded-full border px-1.5 text-[10px] font-medium transition-[transform,background-color,border-color,color] duration-150 ease-[var(--ease-out)] select-none active:scale-[0.97]',
              isTrashOpen
                ? 'border-border bg-muted text-foreground'
                : 'border-border/60 bg-muted/40 text-muted-foreground hover:bg-muted/70 hover:text-foreground'
            )}
          >
            <Trash2 className="size-3" />
            {trashCount > 0 && (
              <span
                className={cn(
                  'rounded-full px-1 py-0 text-[9px] leading-tight font-semibold',
                  isTrashOpen
                    ? 'bg-foreground/15 text-foreground'
                    : 'bg-muted-foreground/15 text-muted-foreground'
                )}
              >
                {trashCount > 99 ? '99+' : trashCount}
              </span>
            )}
          </button>
        )}

        {/* Sun / Moon Icon Pair Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          title={isDark ? t('switchToLight') : t('switchToDark')}
          aria-label={isDark ? t('switchToLight') : t('switchToDark')}
          className="border-border/60 bg-muted/40 hover:bg-muted/70 flex h-6 cursor-pointer items-center gap-0.5 rounded-full border p-0.5 transition-[transform,background-color] duration-150 ease-[var(--ease-out)] select-none active:scale-[0.97]"
        >
          <span
            className={cn(
              'flex size-5 items-center justify-center rounded-full transition-[background-color,color,box-shadow] duration-150 ease-[var(--ease-out)]',
              !isDark
                ? 'bg-card text-amber-500 shadow-2xs'
                : 'text-muted-foreground/60 hover:text-muted-foreground'
            )}
          >
            <Sun className="size-3" />
          </span>
          <span
            className={cn(
              'flex size-5 items-center justify-center rounded-full transition-[background-color,color,box-shadow] duration-150 ease-[var(--ease-out)]',
              isDark
                ? 'bg-card text-sky-400 shadow-2xs'
                : 'text-muted-foreground/60 hover:text-muted-foreground'
            )}
          >
            <Moon className="size-3" />
          </span>
        </button>

        {/* Settings Button */}
        <Button
          size="icon-xs"
          variant="ghost"
          onClick={onOpenSettings}
          title={t('settingsTooltip')}
          aria-label={t('settingsTooltip')}
          aria-pressed={isSettingsOpen}
          className={cn(
            'group size-6 cursor-pointer transition-[transform,background-color,color] duration-150 ease-[var(--ease-out)] active:scale-[0.97]',
            isSettingsOpen
              ? 'bg-primary/15 text-primary'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Settings className="hover-spin-gear h-3.5 w-3.5 transition-transform duration-200 ease-[var(--ease-out)]" />
        </Button>
      </div>
    </header>
  );
};
