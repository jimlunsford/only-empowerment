import { frameworkAuthor, frameworkChoices } from './framework-navigation';
import { FrameworkLinks } from './FrameworkLinks';
import { loopHomeCopy } from './framework-summaries';
import {
  frameworkOrientation,
  frameworkPositioning,
  frameworkPositioningHeading,
} from './framework-home-content';
import { executionHomeCopy } from './framework-summaries';

export function FrameworkHome() {
  return (
    <div class="framework-hub">
      <div class="framework-home-hero">
        <div class="framework-home-copy">
          <header class="framework-hub-intro">
            <h1 tabIndex={-1}>A place to learn how to live differently.</h1>
            <p>
              Work through a complete philosophy, examine decisions in real situations, and take
              what is useful into your own life. The work belongs to you.
            </p>
          </header>
          <p class="framework-author">
            {frameworkAuthor[0]}
            <br />
            {frameworkAuthor[1]}
          </p>
        </div>
        <nav class="framework-chooser" aria-label="Start here if">
          <h2>Start here if...</h2>
          <ul>
            {frameworkChoices.map((item) => (
              <li key={item.id}>
                <a href={'#/' + item.id}>
                  {item.situation} <span>{item.title}</span>
                  <span class="framework-chooser-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <section class="framework-positioning-band" aria-labelledby="framework-positioning-title">
        <h2 id="framework-positioning-title">{frameworkPositioningHeading}</h2>
        <div>
          <p class="framework-positioning">{frameworkPositioning}</p>
        </div>
      </section>
      <section class="framework-orientation" aria-labelledby="framework-orientation-title">
        <h2 id="framework-orientation-title">{frameworkOrientation.heading}</h2>
        <div>
          <p>{frameworkOrientation.relationship}</p>
          <p>{frameworkOrientation.choice}</p>
        </div>
      </section>
      <div class="framework-options">
        <article>
          <p class="framework-kicker">Values and standards</p>
          <h2>The PERIOD Code</h2>
          <p>
            Six connected values taught through substantial lessons and practical examples:
            Ownership, Purpose, Resilience, Integrity, Discipline and Empowerment.
          </p>
          <a href="#/period">Explore The PERIOD Code</a>
        </article>
        <article>
          <p class="framework-kicker">Rebuilding through action</p>
          <h2>How to Rebuild Yourself</h2>
          <p>
            Understand how standards become structure, repeated proof, self-trust and a life worth
            showing up for. Six different situations let you test the ideas.
          </p>
          <a href="#/rebuild">Explore How to Rebuild Yourself</a>
        </article>
        <article>
          <p class="framework-kicker">Reinforcement through proof</p>
          <h2>The Discipline Loop</h2>
          <p>{loopHomeCopy}</p>
          <a href="#/loop">Explore The Discipline Loop</a>
        </article>
        <article>
          <p class="framework-kicker">From decision to action</p>
          <h2>Pure Execution Mode</h2>
          <p>{executionHomeCopy}</p>
          <a href="#/execution">Explore Pure Execution Mode</a>
        </article>
      </div>
      <p class="framework-stage">No account or submission of private answers is required.</p>
    </div>
  );
}
