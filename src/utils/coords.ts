import { EXPORT_DPI, MM_PER_INCH, FT_TO_MM } from '../settings';

/**
 * Coordinate conversion utilities for the floor plan wizard
 * All geometry is stored in world units (feet) and converted as needed
 */

export interface Point {
  x: number;
  y: number;
}

export interface WorldPoint extends Point {
  xFt: number;
  yFt: number;
}

export interface ScreenPoint extends Point {
  xPx: number;
  yPx: number;
}

export interface Viewport {
  zoom: number;
  pan: Point;
}

/**
 * Convert feet to millimeters
 */
export function ftToMm(ft: number): number {
  return ft * FT_TO_MM;
}

/**
 * Convert millimeters to feet
 */
export function mmToFt(mm: number): number {
  return mm / FT_TO_MM;
}

/**
 * Convert millimeters to pixels at given DPI
 */
export function mmToPx(mm: number, dpi: number): number {
  return (mm * dpi) / MM_PER_INCH;
}

/**
 * Convert pixels to millimeters at given DPI
 */
export function pxToMm(px: number, dpi: number): number {
  return (px * MM_PER_INCH) / dpi;
}

/**
 * Convert feet to pixels at given DPI
 */
export function ftToPx(ft: number, dpi: number): number {
  return mmToPx(ftToMm(ft), dpi);
}

/**
 * Convert pixels to feet at given DPI
 */
export function pxToFt(px: number, dpi: number): number {
  return mmToFt(pxToMm(px, dpi));
}

/**
 * Convert world coordinates to screen coordinates
 */
export function worldToScreen(
  worldPt: WorldPoint, 
  dpi: number, 
  zoom: number, 
  pan: Point
): ScreenPoint {
  const xPx = worldPt.xFt * ftToPx(1, dpi) * zoom + pan.x;
  const yPx = worldPt.yFt * ftToPx(1, dpi) * zoom + pan.y;
  
  return { xPx, yPx };
}

/**
 * Convert screen coordinates to world coordinates
 */
export function screenToWorld(
  screenPt: ScreenPoint, 
  dpi: number, 
  zoom: number, 
  pan: Point
): WorldPoint {
  const xFt = (screenPt.xPx - pan.x) / (ftToPx(1, dpi) * zoom);
  const yFt = (screenPt.yPx - pan.y) / (ftToPx(1, dpi) * zoom);
  
  return { xFt, yFt };
}

/**
 * Calculate distance between two points in feet
 */
export function distanceInFeet(p1: WorldPoint, p2: WorldPoint): number {
  const dx = p2.xFt - p1.xFt;
  const dy = p2.yFt - p1.yFt;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Calculate angle between two points in degrees
 */
export function angleInDegrees(p1: WorldPoint, p2: WorldPoint): number {
  const dx = p2.xFt - p1.xFt;
  const dy = p2.yFt - p1.yFt;
  return Math.atan2(dy, dx) * (180 / Math.PI);
}

/**
 * Snap point to grid
 */
export function snapToGrid(point: WorldPoint, gridSizeFt: number): WorldPoint {
  return {
    xFt: Math.round(point.xFt / gridSizeFt) * gridSizeFt,
    yFt: Math.round(point.yFt / gridSizeFt) * gridSizeFt
  };
}

/**
 * Get pixels per foot at given DPI and zoom
 */
export function getPixelsPerFoot(dpi: number, zoom: number): number {
  return ftToPx(1, dpi) * zoom;
}

/**
 * Test helper for coordinate conversions
 */
export function testConversions(): boolean {
  const testFt = 10;
  const testMm = ftToMm(testFt);
  const backToFt = mmToFt(testMm);
  
  const testPx = ftToPx(testFt, EXPORT_DPI);
  const backToFtFromPx = pxToFt(testPx, EXPORT_DPI);
  
  return Math.abs(backToFt - testFt) < 0.001 && 
         Math.abs(backToFtFromPx - testFt) < 0.001;
}

// Example usage:
// const worldPoint = { xFt: 10, yFt: 20 };
// const screenPoint = worldToScreen(worldPoint, 96, 1, { x: 0, y: 0 });
// const backToWorld = screenToWorld(screenPoint, 96, 1, { x: 0, y: 0 });