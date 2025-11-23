import { UserRoundCog } from 'lucide-react';

import { AppLogoSymbol } from '@/components/theme/app-logo-symbol';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useSignout } from '@/features/auth/api/mutations';
import { useGetCurrentClient } from '@/features/auth/api/queries';
import { useDisclosure } from '@/hooks';

export function ProfilePopover() {
  const { isOpen, toggle } = useDisclosure();
  const { data: currentClientData } = useGetCurrentClient();
  const { handleSignout } = useSignout();

  return (
    <Popover open={isOpen} onOpenChange={toggle}>
      <PopoverTrigger asChild>
        <Button
          role="combobox"
          variant="ghost"
          size="icon"
          className="relative h-[34px] w-[34px] shadow-sm backdrop-blur-md md:h-10 md:w-10 dark:bg-sidebar-background/15"
        >
          <UserRoundCog className="h-6 w-6" strokeWidth={1.2} />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-0" align="end">
        <div className="text-left">
          <div className="grid grid-cols-[auto_1fr] items-start gap-3 border-b pb-5 pl-4 pr-6 pt-6">
            <div className="rounded-md bg-background p-2 shadow-sm size-9">
              <AppLogoSymbol />
            </div>
            <div className="overflow-hidden">
              <p className="break-words font-semibold">
                {currentClientData?.manager.full_name}
              </p>
              <p className="break-words text-xs text-muted-foreground">
                {currentClientData?.manager.user.email}
              </p>
            </div>
          </div>
          <div className="border-t px-6 pb-6 pt-5">
            <Button
              className="h-auto w-full justify-start p-0 font-medium outline-hidden hover:bg-transparent focus-visible:ring-0"
              variant="ghost"
              onClick={handleSignout}
            >
              Sign Out
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
