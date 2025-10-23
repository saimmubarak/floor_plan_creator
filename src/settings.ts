/**
 * Core settings and constants for the floor plan wizard
 */

export const EXPORT_DPI = 300;
export const MM_PER_INCH = 25.4;
export const FT_TO_MM = 304.8; // 1 foot = 304.8 mm
export const BACKEND_LINE_MM = 0.25; // Required backend stroke width in mm

// A2 paper size in feet (A2 = 420mm x 594mm)
export const A2_WIDTH_MM = 420;
export const A2_HEIGHT_MM = 594;
export const A2_WIDTH_FT = A2_WIDTH_MM / FT_TO_MM;
export const A2_HEIGHT_FT = A2_HEIGHT_MM / FT_TO_MM;

// Default canvas size (configurable)
export const DEFAULT_CANVAS_SIZE_FT = {
  widthFt: A2_WIDTH_FT,
  heightFt: A2_HEIGHT_FT
};

// Backend AI model color requirements
export const COLORS = {
  building: '#B22222',    // brick red
  boundary: '#0A57FF',    // property boundary blue  
  wall: '#800080',        // purple
  pathway: '#808080'      // grey
} as const;

// User-friendly colors for the wizard interface
export const UI_COLORS = {
  property: '#4A90E2',     // friendly blue
  building: '#E74C3C',     // friendly red
  wall: '#9B59B6',         // friendly purple
  pathway: '#95A5A6',      // friendly grey
  driveway: '#34495E',     // dark grey
  measurement: '#2C3E50',  // dark text
  grid: '#E8F4FD'          // light grid
} as const;

// Property size presets (in square feet)
export const PROPERTY_PRESETS = {
  '1_kanal': { width: 50, height: 100, label: '1 Kanal (5000 sq ft)' },
  '10_marla': { width: 35, height: 35, label: '10 Marla (3500 sq ft)' },
  '5_marla': { width: 25, height: 25, label: '5 Marla (2500 sq ft)' }
} as const;

// Building presets
export const BUILDING_PRESETS = {
  'rectangular': { width: 30, height: 20, label: 'Rectangular House' },
  'square': { width: 25, height: 25, label: 'Square House' },
  'l_shaped': { width: 40, height: 30, label: 'L-Shaped House' }
} as const;

// Pathway thickness levels
export const PATHWAY_THICKNESS = {
  narrow: 2,    // 2 feet
  medium: 4,    // 4 feet  
  wide: 6       // 6 feet
} as const;

// Driveway width options
export const DRIVEWAY_WIDTHS = {
  narrow: 8,    // 8 feet
  standard: 12, // 12 feet
  wide: 16      // 16 feet
} as const;