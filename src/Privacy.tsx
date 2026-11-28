import { privacySummary, privacyTracking } from './privacy-content';
import { LegacyDataRemoval } from './LegacyDataRemoval';
import { SourceNotice } from './SourceNotice';
import { PageIntro } from './components/shared';
import { executionPrivacyCopy } from './execution-content';

export function Privacy() {
  return (
    <div class="narrow legacy-info">
      <PageIntro title="Your answers are not ours to collect.">
        <p>{privacySummary}</p>
      </PageIntro>
      <div class="privacy-facts">
        <section>
          <h2>Pure Execution Mode</h2>
          <p>{executionPrivacyCopy}</p>
        </section>
        <section>
          <h2>The Discipline Loop example</h2>
          <p>
            The example has fixed choices and no personal entry fields. Its current choice stays
            only in page memory. Resetting, leaving the example or reloading discards that choice.
            Choices do not enter the URL, browser storage or a submission.
          </p>
        </section>
        <section>
          <h2>What stays in the page</h2>
          <p>
            The optional PERIOD Standard Card keeps its draft only in application session memory in
            this open tab during in-site navigation. It does not enter browser storage. Reloading or
            closing discards it; copy or print anything you want to keep.
          </p>
        </section>
        <section>
          <h2>What leaves the browser</h2>
          <p>
            Your browser requests the application files from the host. Those requests expose
            ordinary connection information, such as your IP address and requested file paths. The
            application has no answer-submission endpoint and does not intentionally send your
            response over the network.
          </p>
          <p>
            Hosting systems keep operational request logs. Retention depends on the host, provider,
            and backup policies; deleting old site data does not delete those logs.
          </p>
          {__STAGING__ && (
            <p>
              The request-log policy rotates daily and retains up to 14 rotated logs. Provider logs
              and backup retention are separate; this is not a promise that all infrastructure
              copies disappear after 14 days.
            </p>
          )}
          <p>Answers are not included in ordinary application requests by design.</p>
        </section>
        <section>
          <h2>Tracking and external services</h2>
          <p>{privacyTracking}</p>
        </section>
        <section>
          <h2>Copy and print are your choice</h2>
          <p>
            Copying puts the Standard Card on your device’s clipboard. Your operating system may
            sync that clipboard. Printing or saving a PDF passes content to your browser and
            printing system. Clipboard copies, PDFs, printouts, screenshots, and device backups are
            yours to manage and are not removed by deleting old site data.
          </p>
        </section>
        <section>
          <h2>The limits matter</h2>
          <p>
            This is not encrypted private storage. Shared devices, browser extensions, browser
            recovery features, screenshots, and a compromised device or host can expose information.
            No website can prove privacy simply by publishing its source.
          </p>
        </section>
        <p>
          Questions about privacy or this site can be sent to{' '}
          <a href="mailto:jim@phoenix233.com">jim@phoenix233.com</a>.
        </p>
        <section>
          <h2>If you used an earlier version of this site</h2>
          <p>
            An earlier version may have saved records in this browser profile on this site. This
            application does not open, read, list, change, or automatically delete those records.
            The deletion control below accesses only the old storage keys after you confirm.
          </p>
          <p>
            Old records are not encrypted by this application. Someone using this browser profile,
            an extension, or an older copy of the application may still be able to access them. They
            remain on their original site origin (scheme, host, and port), with no server recovery,
            cross-device sync, or transfer between sites.
          </p>
          <LegacyDataRemoval />
        </section>
        <SourceNotice build={__BUILD__} />
      </div>
    </div>
  );
}
