import { Menu, Settings } from 'lucide-react';

import { WithContentPolicyGuard } from '@/components/hoc/with-content-policy-guard';
import { ProfilePopover } from '@/components/menu/profile-popover';
import { SettingsDrawer } from '@/components/menu/settings-drawer';
import { HamburgerButton } from '@/components/menu/sidebar-menu/mobile-sidebar';
import { Button } from '@/components/ui/button';
import { NotificationsPopover } from '@/features/notifications/components/notifications-popover';
import { useScroll } from '@/hooks';
import { usePermissionsData } from '@/store';
import { cn } from '@/utils/theme';

export function MainHeader() {
  const { permissions } = usePermissionsData();

  const { isScrolled } = useScroll();

  return (
    <div
      className={cn(
        'w-full py-3 bg-background/80 backdrop-blur-xs sticky-header transition-shadow duration-200',
        {
          'shadow-xs': isScrolled,
        },
      )}
    >
      <div className="flex items-center justify-between px-5">
        <div>
          <HamburgerButton
            triggerButton={
              <Button
                variant="ghost"
                size="icon"
                className="h-auto w-auto p-0 xl:hidden"
              >
                <Menu className="mt-1 size-6" />
              </Button>
            }
          />
        </div>
        <div className="flex items-center gap-x-5">
          <WithContentPolicyGuard
            isPolicyValid={permissions?.global?.member_request?.read}
          >
            <NotificationsPopover />
          </WithContentPolicyGuard>

          <SettingsDrawer
            title="Settings"
            description="Change app settings"
            triggerButton={
              <Button
                variant="ghost"
                size="icon"
                className="relative size-[34px] shadow-sm backdrop-blur-md md:size-10 dark:bg-sidebar-background/15"
              >
                <Settings className="size-5" strokeWidth={1.5} />
              </Button>
            }
          />
          <ProfilePopover />
        </div>
      </div>
    </div>
  );
}
