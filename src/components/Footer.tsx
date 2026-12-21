import React from 'react';
import { ExternalLink, GraduationCap } from 'lucide-react';
import type { PageTranslations } from '../data/pages';
import type { Translations } from '../data/translations';
import type { AppView } from '../types/scheme';

interface FooterProps {
  t: Translations;
  pageT: PageTranslations;
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

export const Footer: React.FC<FooterProps> = ({
  t,
  pageT,
  activeView,
  onNavigate,
}) => {
  const f = pageT.footer;

  const linkClass = (view: AppView) =>
    `cursor-pointer text-left text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#0077E6] rounded ${
      activeView === view
        ? 'text-[#0077E6] font-semibold'
        : 'text-[#425466] hover:text-[#0A2540]'
    }`;

  return (
    <footer className="no-print border-t border-[#E3E8EE] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & SDG Attribution */}
          <div className="lg:col-span-5 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('checker')}
              className="inline-flex cursor-pointer items-center gap-2 text-[#0A2540] focus-visible:outline-2 focus-visible:outline-[#0077E6] rounded"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0A2540] text-white">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-base font-bold tracking-tight">
                {t.brandName}
              </span>
            </button>
            <p className="max-w-sm text-xs leading-relaxed text-[#425466]">
              {f.brandDescription}
            </p>
            <p className="text-[11px] font-medium text-[#5C6B80]">
              {f.projectBadge}
            </p>
          </div>

          {/* Column 2: Explore & Support */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#0A2540]">
              {f.colNavigation}
            </h2>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('checker')}
                  className={linkClass('checker')}
                >
                  {f.links.checker}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-testid="footer-link-guides"
                  onClick={() => onNavigate('guides')}
                  className={linkClass('guides')}
                >
                  {f.links.guides}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-testid="footer-link-about"
                  onClick={() => onNavigate('about')}
                  className={linkClass('about')}
                >
                  {f.links.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-testid="footer-link-contact"
                  onClick={() => onNavigate('contact')}
                  className={linkClass('contact')}
                >
                  {f.links.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Governance */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#0A2540]">
              {f.colLegal}
            </h2>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  data-testid="footer-link-disclaimer"
                  onClick={() => onNavigate('disclaimer')}
                  className={linkClass('disclaimer')}
                >
                  {f.links.disclaimer}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-testid="footer-link-privacy"
                  onClick={() => onNavigate('privacy')}
                  className={linkClass('privacy')}
                >
                  {f.links.privacy}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-testid="footer-link-terms"
                  onClick={() => onNavigate('terms')}
                  className={linkClass('terms')}
                >
                  {f.links.terms}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Official Portals */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#0A2540]">
              {f.colPortals}
            </h2>
            <ul className="space-y-2">
              {pageT.contact.officialPortals.map((portal) => (
                <li key={portal.id}>
                  <a
                    href={portal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#425466] hover:text-[#0077E6] transition-colors"
                  >
                    <span className="truncate">{portal.domain}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="mt-8 border-t border-[#E3E8EE] pt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[11px] text-[#5C6B80]">
          <span>{f.bottomBarLeft}</span>
          <span>{f.bottomBarRight}</span>
        </div>
      </div>
    </footer>
  );
};
