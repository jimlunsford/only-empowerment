import {
  founderLinks,
  footerEducation,
  footerBuildNotice,
  type FooterBuild,
  type EducationSource,
} from './site-footer-content';

export function SiteNotices({ build, source }: { build: FooterBuild; source: EducationSource }) {
  const state = footerBuildNotice(build),
    education = footerEducation(source);
  return (
    <div class="footer-provenance footer-notices">
      <p class="founder-copyright">
        Copyright © 2025 <a href={founderLinks.author}>Jim Lunsford</a>. Software and educational
        adaptations: AGPL-3.0-or-later. Published books: all rights reserved.
      </p>
      <p class="founder-credit">
        A <a href={founderLinks.company}>Phoenix 2:33 LLC</a> Project.
      </p>
      <div class="footer-print-urls">
        <p>
          {education.text}
          {education.url && (
            <>
              {' '}
              <a href={education.url} target="_blank" rel="noopener noreferrer">
                {education.url}
              </a>
            </>
          )}
        </p>
        <p>
          Software: <a href="https://www.gnu.org/licenses/agpl-3.0.html">AGPL-3.0-or-later</a>. No
          warranty.
        </p>
        {state.source && (
          <p>
            Corresponding source: <a href={state.source}>{state.source}</a>
          </p>
        )}
      </div>
    </div>
  );
}
