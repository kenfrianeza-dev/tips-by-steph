import {
  Palette,
  Settings,
  Building2,
  ShieldCheck,
  Cpu,
  CalendarHeart,
  Stamp,
  type LucideIcon,
} from 'lucide-react';

/**
 * Maps icon name strings (stored in the DB) to Lucide icon components.
 * Used to render the correct icon in the sidebar menu items.
 */
export const ICON_MAP: Record<string, LucideIcon> = {
  Building2,
  ShieldCheck,
  Palette,
  Cpu,
  CalendarHeart,
  Stamp,
  Settings,
};
