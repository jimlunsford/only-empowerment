import { h, type ComponentType } from 'preact';

// Modules and pending imports live only in this tab. Component identities remain
// stable, and App continues owning the Standard Card and practice sessions.
function deferredModule<M>(importModule: () => Promise<M>) {
  let loaded: M | undefined;
  let pending: Promise<void> | undefined;
  return {
    load() {
      if (loaded) return;
      return (pending ??= importModule().then(
        (module) => {
          loaded = module;
        },
        (error: unknown) => {
          pending = undefined;
          throw error;
        },
      ));
    },
    component<K extends keyof M>(name: K): M[K] {
      return ((props: Record<string, unknown>) => {
        if (!loaded) throw new Error('Route rendered before its module was ready.');
        return h(loaded[name] as ComponentType<Record<string, unknown>>, props);
      }) as M[K];
    },
    get() {
      return loaded;
    },
  };
}

const rebuild = deferredModule(() => import('./Rebuild'));
const period = deferredModule(() => import('./PeriodLearning'));
const standard = deferredModule(() => import('./PeriodStandard'));
const practice = deferredModule(() => import('./PracticeOwnership'));
const purpose = deferredModule(() => import('./Purpose'));
const resilience = deferredModule(() => import('./Resilience'));
const integrity = deferredModule(() => import('./Integrity'));
const discipline = deferredModule(() => import('./Discipline'));
const empowerment = deferredModule(() => import('./Empowerment'));
const loop = deferredModule(() => import('./Loop'));
const loopPractice = deferredModule(() => import('./LoopPractice'));
const execution = deferredModule(() => import('./Execution'));
const privacy = deferredModule(() => import('./Privacy'));
const about = deferredModule(() => import('./About'));

export const RebuildGuide = rebuild.component('RebuildGuide');
export const hasRebuildSection = (section: string) =>
  rebuild.get()?.hasRebuildSection(section) ?? false;
export const PeriodIntro = period.component('PeriodIntro');
export const PeriodOwnership = period.component('PeriodOwnership');
export const PeriodUnavailable = period.component('PeriodUnavailable');
export const PeriodBook = period.component('PeriodBook');
export const PeriodStandard = standard.component('PeriodStandard');
export const PracticeOwnership = practice.component('PracticeOwnership');
export const PurposeLesson = purpose.component('PurposeLesson');
export const PurposeEvening = purpose.component('PurposeEvening');
export const ResilienceLesson = resilience.component('ResilienceLesson');
export const ResiliencePressure = resilience.component('ResiliencePressure');
export const IntegrityLesson = integrity.component('IntegrityLesson');
export const IntegrityRecord = integrity.component('IntegrityRecord');
export const DisciplineLesson = discipline.component('DisciplineLesson');
export const DisciplinePattern = discipline.component('DisciplinePattern');
export const EmpowermentLesson = empowerment.component('EmpowermentLesson');
export const EmpowermentConversation = empowerment.component('EmpowermentConversation');
export const Loop = loop.component('Loop');
export const LoopPractice = loopPractice.component('LoopPractice');
export const Execution = execution.component('Execution');
export const Privacy = privacy.component('Privacy');
export const About = about.component('About');

// Resolve modules before committing a route so title, heading focus, scroll and
// history restoration always run against the actual destination, never a spinner.
export function prepareRoute(path: string): Promise<void> | undefined {
  if (path === '/execution') return execution.load();
  if (path === '/loop') return loop.load();
  if (path.startsWith('/loop/practice')) return loopPractice.load();
  if (path === '/rebuild' || path.startsWith('/rebuild/')) return rebuild.load();
  if (path === '/privacy') return privacy.load();
  if (path === '/about') return about.load();
  if (path === '/period/standard') return standard.load();
  if (path.startsWith('/period/practice')) return practice.load();
  for (const [value, module] of Object.entries({
    purpose,
    resilience,
    integrity,
    discipline,
    empowerment,
  })) {
    if (path === `/period/values/${value}` || path.startsWith(`/period/${value}/`))
      return module.load();
  }
  if (path === '/period' || path.startsWith('/period/')) return period.load();
}
