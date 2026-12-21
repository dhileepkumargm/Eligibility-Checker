import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';

export interface ExportPdfOptions {
  containerSelector?: string;
  filename: string;
  onProgress?: (current: number, total: number) => void;
}

/**
 * Renders every .report-page A4 sheet inside the report container directly to
 * a multi-page A4 portrait PDF file download (210mm x 297mm).
 * Works reliably inside sandboxed preview iframes where window.print() is blocked.
 */
export async function exportReportContainerToPdf({
  containerSelector = '.report-doc-container',
  filename,
  onProgress,
}: ExportPdfOptions): Promise<number> {
  const container = document.querySelector(containerSelector);
  if (!container) {
    throw new Error('Report preview container not found.');
  }

  const pages = Array.from(
    container.querySelectorAll<HTMLElement>('.report-page')
  );
  if (pages.length === 0) {
    throw new Error('No report pages available to export.');
  }

  // Wait for fonts (Times/Noto Sans Kannada/JetBrains Mono) to be settled
  if (document.fonts && typeof document.fonts.ready !== 'undefined') {
    await document.fonts.ready;
  }

  // Off-screen unzoomed staging host so Single-Page Mode & preview zoom never distort export
  const host = document.createElement('div');
  host.setAttribute('aria-hidden', 'true');
  host.style.position = 'fixed';
  host.style.left = '-10000px';
  host.style.top = '0';
  host.style.width = '210mm';
  host.style.margin = '0';
  host.style.padding = '0';
  host.style.background = '#FFFFFF';
  host.style.pointerEvents = 'none';
  host.style.zIndex = '-1';
  document.body.appendChild(host);

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  try {
    for (let i = 0; i < pages.length; i += 1) {
      onProgress?.(i + 1, pages.length);

      const clone = pages[i].cloneNode(true) as HTMLElement;
      clone.classList.remove('hidden', 'shadow-[0_2px_14px_rgba(10,37,64,0.12)]');
      clone.style.display = 'flex';
      clone.style.flexDirection = 'column';
      clone.style.width = '210mm';
      clone.style.height = '297mm';
      clone.style.margin = '0';
      clone.style.boxShadow = 'none';
      clone.style.overflow = 'hidden';

      host.innerHTML = '';
      host.appendChild(clone);

      // Ensure images inside cloned sheet are fully decoded
      const imgs = Array.from(clone.querySelectorAll('img'));
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise<void>((resolve) => {
                img.onload = () => resolve();
                img.onerror = () => resolve();
              })
        )
      );

      // Allow browser layout flush for exact SVG & table measurements
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

      const rect = clone.getBoundingClientRect();
      const canvas = await html2canvas(clone, {
        scale: 1.75,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#FFFFFF',
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        windowWidth: Math.round(rect.width),
        logging: false,
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.9);
      if (i > 0) {
        pdf.addPage('a4', 'portrait');
      }
      pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');

      // Yield briefly to keep UI progress responsive on 36-page builds
      await new Promise<void>((resolve) => setTimeout(resolve, 0));
    }

    pdf.save(filename);
    return pages.length;
  } finally {
    host.remove();
  }
}
