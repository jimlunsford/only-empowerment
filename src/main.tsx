import {
  About,
  RebuildGuide,
  hasRebuildSection,
  Privacy,
  prepareRoute,
  Loop,
  Execution,
  LoopPractice,
  PeriodIntro,
  PeriodOwnership,
  PeriodUnavailable,
  PeriodBook,
  PeriodStandard,
  PracticeOwnership,
  PurposeLesson,
  PurposeEvening,
  EmpowermentLesson,
  EmpowermentConversation,
  DisciplineLesson,
  DisciplinePattern,
  IntegrityLesson,
  IntegrityRecord,
  ResilienceLesson,
  ResiliencePressure,
} from './route-loading';
import { founderLinks } from './site-footer-content';
import { SiteNotices } from './SiteNotices';
import { render } from 'preact';
import { useLayoutEffect, useState } from 'preact/hooks';
import { trackFocusModality } from './focus-modality';
import { useRoute, routePath } from './use-route';
import { FrameworkHome } from './FrameworkHome';
import './execution.css';
import './loop.css';
import type { RebuildSection } from './Rebuild';
import { newPurposeSession } from './period-purpose-content';
import { newPracticeSession, practiceViews } from './period-practice-content';
import { newPeriodSession, enterPeriodExercise, hasPeriodDraft } from './period-standard-model';
import { periodBook, periodCardContext } from './period-content';
import { ConfirmDialog } from './components/work';
import { PageIntro } from './components/shared';
import './style.css';
import './period.css';
import './period-practice.css';
import './period-purpose.css';
import './period-resilience.css';
import './period-integrity.css';
import './period-discipline.css';
import './period-empowerment.css';
import './navigation.css';
import './period-homepage.css';
import './period-lessons.css';
import './lesson-transitions.css';
import './site-footer.css';
import './rebuild-source-scoped.css';
import './rebuild-app.css';
import './focus-modality.css';
import './about.css';
function NotFound({ path }: { path: string }) {
  const retired = new Set([
    '/tools',
    '/saved',
    '/approach',
    '/saved-work',
    '/decision-room',
    '/next-move',
    '/build-a-standard',
    '/reset',
    '/rebuild-map',
    '/do-it-now',
    ...['decision-room', 'next-move', 'build-a-standard', 'reset', 'rebuild-map', 'do-it-now'].map(
      (name) => '/tools/' + name,
    ),
  ]).has(path);
  const rebuilding = path.startsWith('/rebuild/');
  return (
    <div class="narrow legacy-info">
      <PageIntro title="That page is not here.">
        {retired ? (
          <p>
            The earlier tools, Saved work, and Approach page have been retired. Retiring these pages
            does not remove existing browser data.{' '}
            <a href="#/period/teaching-order">Explore the values</a>, return to{' '}
            <a href="#/period/why">Why PERIOD?</a>, or read{' '}
            <a href="#/privacy">Privacy &amp; source</a>.
          </p>
        ) : (
          <p>
            This address does not match a lesson.{' '}
            {rebuilding && (
              <>
                <a href="#/rebuild">Return to How to Rebuild Yourself</a> or{' '}
              </>
            )}
            <a href="#/">Choose a framework</a>.
          </p>
        )}
      </PageIntro>
    </div>
  );
}
function App() {
  useLayoutEffect(trackFocusModality, []);
  useLayoutEffect(() => {
    const closeMenu = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      const menu = document.querySelector<HTMLDetailsElement>('#app .site-menu[open]');
      if (!menu) return;
      event.preventDefault();
      menu.open = false;
      menu.querySelector('summary')?.focus();
    };
    document.addEventListener('keydown', closeMenu);
    return () => document.removeEventListener('keydown', closeMenu);
  }, []);
  const { path, loading, loadFailed, failedFragment } = useRoute();
  const editorial = path === '/period' || path.startsWith('/period/');
  const [periodSession, setPeriodSession] = useState(newPeriodSession);
  const [practiceSession, setPracticeSession] = useState(newPracticeSession);
  const [purposeSession, setPurposeSession] = useState(newPurposeSession);
  const purposeView = path === '/period/values/purpose' || path === '/period/purpose/evening';
  const resilienceView =
    path === '/period/values/resilience' || path === '/period/resilience/pressure';
  const integrityView = path === '/period/values/integrity' || path === '/period/integrity/record';
  const disciplineView =
    path === '/period/values/discipline' || path === '/period/discipline/pattern';
  const empowermentView =
    path === '/period/values/empowerment' || path === '/period/empowerment/conversation';
  const openEmpowermentCard = () =>
    setPeriodSession((old) => enterPeriodExercise(old, 'empowerment'));
  const openDisciplineCard = () =>
    setPeriodSession((old) => enterPeriodExercise(old, 'discipline'));
  const openIntegrityCard = () => setPeriodSession((old) => enterPeriodExercise(old, 'integrity'));
  const practiceView = practiceViews.find((view) => view.path === path);
  const openPracticeCard = () => setPeriodSession((old) => enterPeriodExercise(old, 'ownership'));
  const openPurposeCard = () => setPeriodSession((old) => enterPeriodExercise(old, 'purpose'));
  const openResilienceCard = () =>
    setPeriodSession((old) => enterPeriodExercise(old, 'resilience'));
  const [bookExit, setBookExit] = useState<HTMLAnchorElement | null>(null);
  let content;
  if (path === '/') content = <FrameworkHome />;
  else if (path === '/execution') content = <Execution />;
  else if (path === '/loop') content = <Loop />;
  else if (path === '/loop/practice' || path === '/loop/practice?state=miss')
    content = <LoopPractice key={path} entry={path.endsWith('state=miss') ? 'miss' : 'pressure'} />;
  else if (path === '/period' || path === '/period/why' || path === '/period/teaching-order')
    content = <PeriodIntro />;
  else if (path === '/rebuild') content = <RebuildGuide section="index" />;
  else if (path.startsWith('/rebuild/')) {
    const section = path.slice('/rebuild/'.length);
    content = hasRebuildSection(section) ? (
      <RebuildGuide section={section as RebuildSection} key={section} />
    ) : (
      <NotFound path={path} />
    );
  } else if (path === '/period/values/ownership' || path === '/period/values')
    content = <PeriodOwnership />;
  else if (path === '/period/values/purpose')
    content = <PurposeLesson openCard={openPurposeCard} />;
  else if (path === '/period/purpose/evening')
    content = <PurposeEvening session={purposeSession} setSession={setPurposeSession} />;
  else if (path === '/period/values/resilience')
    content = <ResilienceLesson openCard={openResilienceCard} />;
  else if (path === '/period/resilience/pressure') content = <ResiliencePressure />;
  else if (path === '/period/values/integrity')
    content = <IntegrityLesson openCard={openIntegrityCard} />;
  else if (path === '/period/integrity/record') content = <IntegrityRecord />;
  else if (path === '/period/values/discipline')
    content = <DisciplineLesson openCard={openDisciplineCard} />;
  else if (path === '/period/discipline/pattern') content = <DisciplinePattern />;
  else if (path === '/period/values/empowerment')
    content = <EmpowermentLesson openCard={openEmpowermentCard} />;
  else if (path === '/period/empowerment/conversation') content = <EmpowermentConversation />;
  else if (path.startsWith('/period/values/')) content = <PeriodUnavailable />;
  else if (practiceView)
    content = (
      <PracticeOwnership
        view={practiceView}
        session={practiceSession}
        setSession={setPracticeSession}
        openCard={openPracticeCard}
      />
    );
  else if (path === '/period/standard')
    content = <PeriodStandard session={periodSession} setSession={setPeriodSession} />;
  else if (path === '/period/book') content = <PeriodBook standalone />;
  else if (path === '/privacy') content = <Privacy />;
  else if (path === '/about') content = <About />;
  else content = <NotFound path={path} />;
  const headerLinks = (
    <>
      {editorial && (
        <nav class="framework-switch" aria-label="Framework navigation">
          <a href="#/">Frameworks</a>
          <a href="#/period" aria-current="location">
            The PERIOD Code
          </a>
          <a href="#/rebuild">How to Rebuild Yourself</a>
          <a href="#/loop">The Discipline Loop</a>
          <a href="#/execution">Pure Execution Mode</a>
        </nav>
      )}
      {(!editorial || path !== '/period') && (
        <nav aria-label="Main navigation" class={editorial ? 'period-local-navigation' : undefined}>
          {editorial ? (
            <>
              <a
                href="#/period/why"
                aria-current={
                  path === '/period/why' ||
                  location.hash === '#/period/why' ||
                  location.hash === '#why-period'
                    ? 'location'
                    : undefined
                }
              >
                Why PERIOD?
              </a>
              <a
                href="#/period/teaching-order"
                aria-current={
                  (location.hash === '#/period/teaching-order' || path.startsWith('/period/')) &&
                  path !== '/period/standard' &&
                  path !== '/period/book' &&
                  path !== '/period/why'
                    ? 'location'
                    : undefined
                }
              >
                Explore the values
              </a>
            </>
          ) : (
            <>
              <a href="#/" aria-current={path === '/' ? 'page' : undefined}>
                Frameworks
              </a>
              <a href="#/period">The PERIOD Code</a>
              <a
                href="#/rebuild"
                aria-current={path.startsWith('/rebuild') ? 'location' : undefined}
              >
                How to Rebuild Yourself
              </a>
              <a href="#/loop" aria-current={path.startsWith('/loop') ? 'location' : undefined}>
                The Discipline Loop
              </a>
              <a href="#/execution" aria-current={path === '/execution' ? 'location' : undefined}>
                Pure Execution Mode
              </a>
            </>
          )}
        </nav>
      )}
    </>
  );
  return (
    <div class={`site-shell ${editorial ? 'period-shell' : ''}`}>
      <a
        class="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Skip to content
      </a>
      <header class="site-header">
        <a class="wordmark" href="#/" aria-label="Only Empowerment home">
          {'only '}
          <wbr />
          <span>
            empower
            <wbr />
            ment
            <span class="brand-dot" aria-hidden="true">
              .
            </span>
          </span>
        </a>
        <details
          class="site-menu"
          onKeyDown={(event) => {
            if (event.key === 'Escape' && event.currentTarget.open) {
              event.preventDefault();
              event.currentTarget.open = false;
              event.currentTarget.querySelector('summary')?.focus();
            }
          }}
          onClick={(event) => {
            const link = (event.target as Element).closest('a');
            if (
              link &&
              event.button === 0 &&
              !event.metaKey &&
              !event.ctrlKey &&
              !event.shiftKey &&
              !event.altKey
            )
              event.currentTarget.open = false;
          }}
        >
          <summary>Menu</summary>
          {headerLinks}
        </details>
        <div class="desktop-navigation">{headerLinks}</div>
      </header>
      <main
        id="main"
        tabIndex={-1}
        class="site-main"
        aria-busy={loading || undefined}
        onClick={(e) => {
          const link = (e.target as Element).closest('a');
          if (link?.href === periodBook.url && hasPeriodDraft(periodSession.draft)) {
            e.preventDefault();
            setBookExit(link);
          }
        }}
      >
        {loading && (
          <p class="sr-only" role="status">
            Loading page…
          </p>
        )}
        {loadFailed && (
          <div role="alert">
            <p>That page could not load. Your work is still in this tab.</p>
            <a href={'#' + failedFragment} target="_blank" rel="noopener noreferrer">
              Try page in a new tab
            </a>{' '}
            <a href="/read/index.html" target="_blank" rel="noopener noreferrer">
              Open reading editions (new tab)
            </a>
          </div>
        )}
        {content}
        {bookExit && (
          <ConfirmDialog
            returnFocus={bookExit}
            title="Before you leave"
            cancel="Stay here"
            confirm="Continue to the book page"
            onCancel={() => setBookExit(null)}
            onConfirm={() => {
              window.location.assign(periodBook.url);
            }}
          >
            <p>Your card is only in this tab. Copy it before leaving if you want to keep it.</p>
          </ConfirmDialog>
        )}
      </main>
      <footer class="site-footer notice-footer">
        <div class="footer-intro">
          <p>Only Empowerment</p>
          <span>Free learning. Practical application.</span>
        </div>
        <nav class="footer-group" aria-label="About this site">
          <h2>About this site</h2>
          <a href="#/about" aria-current={path === '/about' ? 'page' : undefined}>
            About
          </a>
          <a href="#/period">The PERIOD Code</a>
          <a href="#/rebuild">How to Rebuild Yourself</a>
          <a href="#/loop">The Discipline Loop</a>
          <a href="#/execution">Pure Execution Mode</a>
          <a href="/read/index.html" target="_blank" rel="noopener noreferrer">
            All reading editions (new tab)
          </a>
          <a href={founderLinks.books} target="_blank" rel="noopener noreferrer">
            Books (new tab)
          </a>
          <a href="#/privacy" aria-current={path === '/privacy' ? 'page' : undefined}>
            Privacy &amp; source
          </a>
        </nav>
        <nav class="footer-group" aria-label="Your practice">
          <h2>Your practice</h2>
          <p>{periodCardContext.footer}</p>
          <a
            href="#/period/standard"
            aria-current={path === '/period/standard' ? 'page' : undefined}
            onClick={(event) => {
              if (
                (practiceView ||
                  purposeView ||
                  resilienceView ||
                  integrityView ||
                  disciplineView ||
                  empowermentView) &&
                event.button === 0 &&
                !event.metaKey &&
                !event.ctrlKey &&
                !event.shiftKey &&
                !event.altKey
              )
                empowermentView
                  ? openEmpowermentCard()
                  : disciplineView
                    ? openDisciplineCard()
                    : integrityView
                      ? openIntegrityCard()
                      : resilienceView
                        ? openResilienceCard()
                        : purposeView
                          ? openPurposeCard()
                          : openPracticeCard();
            }}
          >
            Optional Standard Card
          </a>
        </nav>
        <SiteNotices
          build={__BUILD__}
          source={
            path.startsWith('/rebuild')
              ? 'rebuild'
              : path.startsWith('/execution')
                ? 'execution'
                : path.startsWith('/loop')
                  ? 'loop'
                  : path === '/' || path === '/privacy' || path === '/about'
                    ? 'combined'
                    : 'period'
          }
        />
      </footer>
    </div>
  );
}
async function mount() {
  // Keep the complete native reading until the requested route is ready. A reader
  // can follow another native link while the first module is still in flight.
  let fragment;
  do {
    fragment = location.hash.slice(1);
    const pending = prepareRoute(routePath(fragment));
    if (pending) {
      try {
        await pending;
      } catch {
        return; // A failed enhancement leaves all native readings usable.
      }
    }
  } while (fragment !== location.hash.slice(1));
  render(<App />, document.getElementById('app')!);
  // Remove the complete native reading only after enhancement succeeds.
  document.getElementById('educational-fallback')?.remove();
}

// WebKit can run the module before linked styles are available. Wait for the
// document and styles, but not pageshow: slow fonts can hold that event and
// prevent enhancement even though the page is already readable and styled.
// Native links remain active until mounting, which reads their current hash.
function mountAfterStyles() {
  const pending = Array.from(
    document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]'),
  ).filter((sheet) => !sheet.sheet);
  if (!pending.length) mount();
  else pending.forEach((sheet) => sheet.addEventListener('load', mountAfterStyles, { once: true }));
}
if (document.readyState === 'loading')
  document.addEventListener('DOMContentLoaded', mountAfterStyles, { once: true });
else mountAfterStyles();
