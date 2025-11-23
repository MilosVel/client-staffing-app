import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

import { Sidebar } from '@/components/menu/sidebar-menu/sidebar';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { useDisclosure } from '@/hooks';

type HamburgerButtonProps = {
  triggerButton: React.ReactElement;
};

export function HamburgerButton({ triggerButton }: HamburgerButtonProps) {
  const { toggle, isOpen } = useDisclosure();

  return (
    <Drawer open={isOpen} onOpenChange={toggle}>
      <DrawerTrigger asChild>{triggerButton}</DrawerTrigger>
      <DrawerContent
        className="flex w-[250px] flex-col justify-start border-e-2 border-black dark:border-border bg-gray-950 dark:bg-sidebar-background p-0"
        side="left"
      >
        <VisuallyHidden>
          <DrawerHeader>
            <DrawerTitle className="text-left">Title</DrawerTitle>
            <DrawerDescription className="text-left">
              Description
            </DrawerDescription>
          </DrawerHeader>
        </VisuallyHidden>

        <Sidebar handleToggleSidebar={toggle} />
      </DrawerContent>
    </Drawer>
  );
}
