// @reloop/hooks — useDisclosure: boolean open/close state helper

import { useCallback, useState } from 'react';

export interface UseDisclosureResult {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
}

/**
 * Manages open/closed UI state for modals, drawers, menus, etc.
 */
export function useDisclosure(defaultOpen = false): UseDisclosureResult {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);

  const onOpen = useCallback(() => setIsOpen(true), []);
  const onClose = useCallback(() => setIsOpen(false), []);
  const onToggle = useCallback(() => setIsOpen((prev) => !prev), []);

  return { isOpen, onOpen, onClose, onToggle };
}
