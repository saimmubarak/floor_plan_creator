import { EXPORT_DPI, MM_PER_INCH, BACKEND_LINE_MM, COLORS } from '../settings';
import { WorldPoint } from './coords';

/**
 * Export utilities for generating backend-compatible floor plans
 */

export interface ExportElement {
  type: 'line' | 'rect' | 'path';
  points: WorldPoint[];
  color: string;
  strokeWidth?: number;
  fill?: string;
}

export interface FloorPlanData {
  elements: ExportElement[];
  widthFt: number;
  heightFt: number;
}

/**
 * Calculate pixels per millimeter for export
 */
export function getPixelsPerMm(dpi: number = EXPORT_DPI): number {
  return dpi / MM_PER_INCH;
}

/**
 * Calculate stroke width in pixels for backend lines
 */
export function getBackendStrokeWidthPx(dpi: number = EXPORT_DPI): number {
  return BACKEND_LINE_MM * getPixelsPerMm(dpi);
}

/**
 * Convert floor plan data to SVG string for backend AI
 */
export function exportToSVG(floorPlan: FloorPlanData, dpi: number = EXPORT_DPI): string {
  const widthPx = floorPlan.widthFt * (dpi / 25.4) * 12; // Convert feet to pixels
  const heightPx = floorPlan.heightFt * (dpi / 25.4) * 12;
  const strokeWidth = getBackendStrokeWidthPx(dpi);
  
  let svgContent = `<svg width="${widthPx}" height="${heightPx}" xmlns="http://www.w3.org/2000/svg">`;
  
  floorPlan.elements.forEach(element => {
    if (element.type === 'line' && element.points.length >= 2) {
      const start = element.points[0];
      const end = element.points[element.points.length - 1];
      const x1 = start.xFt * (dpi / 25.4) * 12;
      const y1 = start.yFt * (dpi / 25.4) * 12;
      const x2 = end.xFt * (dpi / 25.4) * 12;
      const y2 = end.yFt * (dpi / 25.4) * 12;
      
      svgContent += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${element.color}" stroke-width="${strokeWidth}" fill="none"/>`;
    } else if (element.type === 'rect' && element.points.length >= 2) {
      const start = element.points[0];
      const end = element.points[1];
      const x = Math.min(start.xFt, end.xFt) * (dpi / 25.4) * 12;
      const y = Math.min(start.yFt, end.yFt) * (dpi / 25.4) * 12;
      const width = Math.abs(end.xFt - start.xFt) * (dpi / 25.4) * 12;
      const height = Math.abs(end.yFt - start.yFt) * (dpi / 25.4) * 12;
      
      svgContent += `<rect x="${x}" y="${y}" width="${width}" height="${height}" stroke="${element.color}" stroke-width="${strokeWidth}" fill="none"/>`;
    } else if (element.type === 'path' && element.points.length >= 2) {
      const pathData = element.points.map((point, index) => {
        const x = point.xFt * (dpi / 25.4) * 12;
        const y = point.yFt * (dpi / 25.4) * 12;
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
      }).join(' ');
      
      svgContent += `<path d="${pathData}" stroke="${element.color}" stroke-width="${strokeWidth}" fill="none"/>`;
    }
  });
  
  svgContent += '</svg>';
  return svgContent;
}

/**
 * Convert SVG to PNG data URL
 */
export function svgToPngDataUrl(svgString: string, width: number, height: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    canvas.width = width;
    canvas.height = height;
    
    img.onload = () => {
      ctx?.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/png'));
    };
    
    img.onerror = reject;
    img.src = 'data:image/svg+xml;base64,' + btoa(svgString);
  });
}

/**
 * Export floor plan as PNG for backend AI
 */
export async function exportToPNG(floorPlan: FloorPlanData, dpi: number = EXPORT_DPI): Promise<string> {
  const svgString = exportToSVG(floorPlan, dpi);
  const widthPx = floorPlan.widthFt * (dpi / 25.4) * 12;
  const heightPx = floorPlan.heightFt * (dpi / 25.4) * 12;
  
  return svgToPngDataUrl(svgString, widthPx, heightPx);
}

/**
 * Download file helper
 */
export function downloadFile(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}