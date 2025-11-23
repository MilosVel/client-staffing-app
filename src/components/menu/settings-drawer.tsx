import { DarkModeImage, LightModeImage } from '@/components/theme';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { ImageRadioButton } from '@/components/ui/form/';
import { useDisclosure } from '@/hooks';
import { useThemeActions, useThemeData } from '@/store';
import type { Theme } from '@/types/theme';
import { THEME } from '@/types/theme';

type SettingsDrawerProps = {
  triggerButton: React.ReactElement;
  title: string;
  description?: string;
};

export function SettingsDrawer({
  title,
  description,
  triggerButton,
}: SettingsDrawerProps) {
  const { toggle, isOpen } = useDisclosure();

  const { handleSetTheme } = useThemeActions();
  const { theme } = useThemeData();

  const handleThemeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    handleSetTheme(event.target.value as Theme);
  };

  return (
    <Drawer open={isOpen} onOpenChange={toggle}>
      <DrawerTrigger asChild>{triggerButton}</DrawerTrigger>
      <DrawerContent className="flex max-w-[540px] flex-col justify-between">
        <div className="flex flex-col overflow-y-scroll">
          <DrawerHeader>
            <DrawerTitle className="text-left">{title}</DrawerTitle>
            {description && (
              <DrawerDescription className="text-left">
                {description}
              </DrawerDescription>
            )}
          </DrawerHeader>
          <div className="mt-5">
            <p className="mb-4 mt-2 text-foreground">APPEARANCE</p>
            <div className="flex items-center gap-x-5">
              <ImageRadioButton
                id={THEME.LIGHT}
                name="themeRadio"
                value={THEME.LIGHT}
                checked={theme === THEME.LIGHT}
                onChange={handleThemeChange}
              >
                <LightModeImage className="h-full w-full" />
              </ImageRadioButton>

              <ImageRadioButton
                id={THEME.DARK}
                name="themeRadio"
                value={THEME.DARK}
                checked={theme === THEME.DARK}
                onChange={handleThemeChange}
              >
                <DarkModeImage className="h-full w-full" />
              </ImageRadioButton>
            </div>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
