import { Link } from 'react-router';
import Art from './art';
import Shell from './Shell';
import { caseStudies } from './content';

/** Shows the artwork of whichever project's radio is checked (summaries use a sibling selector). */
const selectionCss = `@supports selector(:has(*)) {
  .v2-work .v2-art-item { display: none; }
${caseStudies
  .map(
    ({ slug }) =>
      `  .v2-work:has(#pick-${slug}:checked) .v2-art-item[data-project="${slug}"] { display: block; }`,
  )
  .join('\n')}
}`;

/**
 * Work (home). Project selection is a radio group styled with CSS, so it works by keyboard, click
 * and tap with or without JavaScript, and hydrates without state. The selected project expands to
 * show its summary and case-study link; its artwork links to the case study too.
 */
export default function WorkPage() {
  return (
    <Shell wide>
      <style>{selectionCss}</style>
      <div className="v2-work">
        <section className="v2-work-text" aria-labelledby="work-title">
          <h1 id="work-title" className="v2-work-title">
            Selected work
          </h1>
          <fieldset className="v2-picker">
            <legend className="v2-visually-hidden">Choose a project</legend>
            {caseStudies.map((study, index) => (
              <div className="v2-option" key={study.slug}>
                <input
                  className="v2-radio"
                  type="radio"
                  name="project"
                  id={`pick-${study.slug}`}
                  value={study.slug}
                  defaultChecked={index === 0}
                />
                <label htmlFor={`pick-${study.slug}`}>
                  <span className="v2-option-bar" aria-hidden="true" />
                  <span className="v2-option-text">
                    <span className="v2-option-title">{study.title}</span>
                    <span className="v2-option-tagline">{study.tagline}</span>
                  </span>
                </label>
                <div className="v2-option-detail">
                  <p>{study.summary}</p>
                  <Link className="v2-cta" to={`/work/${study.slug}`}>
                    Read the case study<span className="v2-visually-hidden">: {study.title}</span>
                    <span className="v2-cta-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </fieldset>
        </section>
        <div className="v2-art">
          {caseStudies.map((study) => (
            // Mouse/touch shortcut to the case study; keyboard and screen-reader users get the
            // "Read the case study" link instead, so this one stays out of the tab order.
            <Link
              className="v2-art-item"
              data-project={study.slug}
              key={study.slug}
              to={`/work/${study.slug}`}
              tabIndex={-1}
              aria-hidden="true"
            >
              <Art kind={study.art} />
              <span className="v2-art-hint">
                Open case study <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </Shell>
  );
}
