/**
 * Color constants for the floor plan wizard
 * Exports the exact hex constants for consistent usage
 */

export const COLORS = {
  building: '#B22222',    // brick red
  boundary: '#0A57FF',    // property boundary blue  
  wall: '#800080',        // purple
  pathway: '#808080'      // grey
} as const;

export const UI_COLORS = {
  property: '#4A90E2',     // friendly blue
  building: '#E74C3C',     // friendly red
  wall: '#9B59B6',         // friendly purple
  pathway: '#95A5A6',      // friendly grey
  driveway: '#34495E',     // dark grey
  measurement: '#2C3E50',  // dark text
  grid: '#E8F4FD'          // light grid
} as const;

// Additional UI colors for better UX
export const WIZARD_COLORS = {
  primary: '#3498DB',
  secondary: '#2ECC71',
  accent: '#F39C12',
  danger: '#E74C3C',
  warning: '#F1C40F',
  success: '#27AE60',
  info: '#17A2B8',
  light: '#F8F9FA',
  dark: '#343A40',
  muted: '#6C757D'
} as const;