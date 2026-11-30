import { PORTFOLIO_DATA } from '../data/portfolio';
import { DownloadIcon, ExternalLinkIcon } from './Icons';
import MagneticLink from './MagneticLink';
import { showToast } from './Toast';

const { cvPath } = PORTFOLIO_DATA.profile;
export const CV_FILENAME = 'Sandaru_Wagachchi_CV.pdf';

const onDownload = () => showToast('CV downloaded ✓');

/** Download link for the CV PDF (with toast). `magnetic` for the hero CTA. */
export function DownloadCvLink({ className = 'btn btn-primary', magnetic = false, children, ...rest }) {
  const Comp = magnetic ? MagneticLink : 'a';
  return (
    <Comp
      href={cvPath}
      download={CV_FILENAME}
      type="application/pdf"
      className={className}
      data-cursor="download"
      onClick={onDownload}
      {...rest}
    >
      {children ?? (
        <>
          <DownloadIcon />
          Download CV
        </>
      )}
    </Comp>
  );
}

/** Opens the CV PDF in a new tab. */
export function ViewCvLink({ className = 'btn btn-ghost' }) {
  return (
    <a href={cvPath} target="_blank" rel="noopener" className={className}>
      <ExternalLinkIcon size={14} />
      View CV
      <span className="visually-hidden">(PDF, opens in new tab)</span>
    </a>
  );
}
