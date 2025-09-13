import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getInitials(name: string): string {
  if (!name) return '';
  if (name.includes('.')) {
    const parts = name.split('.');
    return (parts[0]?.[0] || '') + (parts[1]?.[0] || '');
  }
  const parts = name.split(' ');
  if (parts.length > 1) {
    return (parts[0]?.[0] || '') + (parts[1]?.[0] || '');
  }
  return name.substring(0, 2).toUpperCase();
}
