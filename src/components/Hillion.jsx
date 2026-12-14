import { campusStops, hillion, hillionAnalytics } from '../data/hillion.js'
import { ArrowUpRight } from './Icons.jsx'
import './Hillion.css'

const { media } = hillion

function TitleScreen({ hero = false }) {
  return (
    <img
      src={media.title}
      srcSet={`${media.titleSmall} 768w, ${media.title} 1600w`}
      sizes="(max-width: 760px) calc(100vw - 32px), 60vw"
      width="1600"
      height="1001"
      alt="Hillion’s title screen looking across the rendered Greenhill campus"
      loading={hero ? 'eager' : 'lazy'}
      fetchPriority={hero ? 'high' : 'auto'}
      decoding="async"
    />
  )
}

function PlayHillion() {
  return (
    <a className="hillion-play" href={hillion.playHref} target="_blank" rel="noreferrer">
      Play Hillion <ArrowUpRight size={16} />
    </a>
  )
}

export function HillionFeature() {
  return (
    <article className="hillion-feature hillion-dark" data-reveal>
      <div className="hillion-feature__media">
        <TitleScreen />
      </div>
      <div className="hillion-feature__body">
        <p className="eyebrow">Creative technology · Game development</p>
        <h3>{hillion.title}</h3>
        <p className="hillion-feature__tagline">{hillion.tagline}</p>
        <ul className="hillion-tags" aria-label="Technologies">
          {['Three.js', 'WebGL2', 'Cloudflare Workers'].map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
        <div className="hillion-actions">
          <a className="hillion-play" href={hillion.caseStudyHref}>Read the case study <ArrowUpRight size={16} /></a>
          <a className="hillion-text-link" href={hillion.playHref} target="_blank" rel="noreferrer">
            Play Hillion <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </article>
  )
}

function ProjectHero() {
  return (
    <section className="hillion-hero hillion-dark" aria-labelledby="hillion-title">
      <div className="shell">
        <a className="archive-back" href="#projects"><ArrowUpRight size={15} /> Back to projects</a>
        <div className="hillion-hero__grid">
          <div className="hillion-hero__copy">
            <p className="eyebrow">Independent creative technology project</p>
            <h1 id="hillion-title" tabIndex={-1}>{hillion.title}</h1>
            <p className="hillion-hero__tagline">{hillion.tagline}</p>
            <p>{hillion.summary} Solving a mystery earns an achievement and fills a page in a digital yearbook.</p>
            <PlayHillion />
          </div>
          <figure>
            <TitleScreen hero />
            <figcaption>The title screen at Brinkmann Field.</figcaption>
          </figure>
        </div>
        <dl className="hillion-meta">
          <div><dt>Role</dt><dd>Creator & Developer (AI-assisted)</dd></div>
          <div><dt>Timeline</dt><dd>November 2026 – Present</dd></div>
          <div><dt>Platform</dt><dd>Web</dd></div>
          <div><dt>Technologies</dt><dd>{hillion.stack.join(' · ')}</dd></div>
        </dl>
      </div>
    </section>
  )
}

function PlayerImpact() {
  const { date, filters, metrics } = hillionAnalytics
  const snapshotDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date))

  return (
    <section className="hillion-impact" aria-labelledby="hillion-impact-title">
      <div className="shell">
        <div className="hillion-impact__heading">
          <h2 id="hillion-impact-title">Hillion in the wild</h2>
          <p className="hillion-note">Historical snapshot · <time dateTime={date}>{snapshotDate}</time></p>
        </div>
        <dl className="hillion-stats">
          {metrics.map(({ value, label, scope }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
              {scope && <dd className="hillion-stat-scope">{scope}</dd>}
            </div>
          ))}
        </dl>
        <p className="hillion-note">Reporting filters · {filters}</p>
      </div>
    </section>
  )
}

function CampusComparison({ image, alt, location, caption }) {
  return (
    <figure className="hillion-comparison">
      <div className="hillion-comparison__labels" aria-hidden="true"><span>Real footage</span><span>Early render</span><span>Revised render</span></div>
      <img src={image} width="1012" height="590" alt={alt} loading="lazy" decoding="async" />
      <figcaption><strong>{location}</strong> {caption}</figcaption>
    </figure>
  )
}

function Campus() {
  return (
    <section className="hillion-section hillion-campus" aria-labelledby="hillion-campus-title">
      <div className="shell">
        <div className="hillion-split">
          <div>
            <p className="eyebrow">The 3D campus</p>
            <h2 id="hillion-campus-title">Rebuilding Greenhill by walking it.</h2>
          </div>
          <div className="hillion-prose">
            <p>I walked the route in person and recorded nine clips. Paired with an annotated campus map, they helped me place entrances, paths, and the landmarks that come into view as you round a corner.</p>
            <p>The campus is built procedurally in Three.js. I used geometry and generated textures for masonry, pavement, foliage, and signs, then added warm sunlight, soft distance fog, and a few animated peacocks. I simplified shapes to keep the places recognizable and give the camera clear sightlines.</p>
          </div>
        </div>
        <div className="hillion-pair">
          <CampusComparison
            image={media.field}
            alt="A frame from the real northbound walk beside the early and revised 3D renders. The revision opens the view toward the athletic entrance."
            location="North of Brinkmann Field."
            caption="I opened up the sightline to the Phillips Athletic Entrance."
          />
          <CampusComparison
            image={media.vsi}
            alt="A frame from the real VSI courtyard walk beside the early and revised 3D renders. The revision adjusts the tree canopy and places tables at the edge of the walkway."
            location="VSI courtyard."
            caption="I adjusted the tree canopy and placed tables to match the route."
          />
        </div>
        <div className="hillion-campus__route">
          <h3>Seven stops on the clue route</h3>
          <ol>{campusStops.map((stop) => <li key={stop}>{stop}</li>)}</ol>
        </div>
      </div>
    </section>
  )
}

function Gameplay() {
  return (
    <section className="hillion-section hillion-dark hillion-gameplay" aria-labelledby="hillion-game-title">
      <div className="shell">
        <div className="hillion-split">
          <div>
            <p className="eyebrow">The daily mystery</p>
            <h2 id="hillion-game-title">From the first envelope to the reveal.</h2>
          </div>
          <div className="hillion-prose">
            <p>Each envelope is somewhere on campus. When you arrive and open it, you have 20 seconds to search the roster and guess. A wrong guess keeps the timer running. Skip or run out of time and the camera takes you to the next stop.</p>
          </div>
        </div>
        <div className="hillion-pair">
          <figure>
            <video width="1200" height="750" poster={media.walkPoster} preload="none" controls muted playsInline aria-label="Silent gameplay clip of the walk to the first clue at Brinkmann Field">
              <source src={media.walk} type="video/mp4" />
              <a href={media.walk}>Download the campus walk clip</a>
            </video>
            <figcaption><strong>Walk to the envelope.</strong> A first-person approach from Brinkmann Field.</figcaption>
          </figure>
          <figure>
            <img src={media.clue} width="1200" height="750" alt="An envelope next to the clue panel with a roster search field, clue history, and 15 seconds remaining" loading="lazy" decoding="async" />
            <figcaption><strong>Make your guess.</strong> The timer runs as you search. Clue text is redacted.</figcaption>
          </figure>
        </div>
        <p className="hillion-gameplay__note">Players can revisit unlocked clues, skip walks, enable reduced motion, replay archived mysteries, and share spoiler-free results.</p>
      </div>
    </section>
  )
}

function Yearbook() {
  return (
    <section className="hillion-section hillion-yearbook" aria-labelledby="hillion-yearbook-title">
      <div className="shell hillion-yearbook__grid">
        <div>
          <p className="eyebrow">Achievements & yearbook</p>
          <h2 id="hillion-yearbook-title">A mystery worth keeping.</h2>
          <div className="hillion-prose">
            <p>A correct guess earns an achievement based on the clue you solved, from <em>One in a Hillion</em> to <em>Saved by the Bell</em>. Each has its own icon, color, animation, and synthesized sound. An unsolved mystery earns <em>Lost on the Hill</em>.</p>
            <p>The camera moves to a 3D yearbook that opens to reveal the featured senior. Between games, My Yearbook keeps completed mysteries, past achievements, and gaps you can fill by replaying archived editions.</p>
          </div>
        </div>
        <figure>
          <img src={media.yearbook} width="1440" height="782" alt="The My Senior Yearbook collection screen showing completed and missing entries by month" loading="lazy" decoding="async" />
          <figcaption>My Yearbook, the collection players return to between mysteries. Initials are redacted.</figcaption>
        </figure>
      </div>
    </section>
  )
}

const clueFlow = ['Camera arrives', 'Server opens clue', 'Browser shows countdown', 'Server checks guess', 'Result saved']
const databaseReads = [
  { label: 'Before', rows: 308521 },
  { label: 'After', rows: 947 },
]
const rowReduction = (1 - databaseReads[1].rows / databaseReads[0].rows).toLocaleString('en-US', {
  style: 'percent',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

function DatabaseBenchmark() {
  return (
    <figure className="hillion-benchmark" aria-labelledby="hillion-benchmark-title">
      <figcaption id="hillion-benchmark-title">D1 rows read · Matched local benchmark</figcaption>
      <p className="hillion-benchmark__result"><strong>{rowReduction}</strong> fewer rows read</p>
      <dl>
        {databaseReads.map(({ label, rows }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {rows.toLocaleString('en-US')}
              <span className="hillion-benchmark__track" aria-hidden="true">
                <span style={{ width: `${rows / databaseReads[0].rows * 100}%` }} />
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="hillion-note">Same 24 requests across 15 fictional editions. The benchmark measured rows read in a local fixture.</p>
    </figure>
  )
}

function Engineering() {
  return (
    <section className="hillion-section hillion-engineering" aria-labelledby="hillion-engineering-title">
      <div className="shell">
        <p className="eyebrow">Engineering</p>
        <h2 id="hillion-engineering-title">Under the hood.</h2>
        <div className="hillion-engineering__feature">
          <div className="hillion-prose">
            <h3>Making daily editions cheaper to look up</h3>
            <p>To decide whether a mystery could be shown, the original queries repeatedly walked playable editions and scanned candidate rosters. I switched to indexed edition and correction lookups and a small, trigger-maintained table that records consent blockers. The browser also sends its roster version so D1 only needs to return roster data when it changes.</p>
          </div>
          <DatabaseBenchmark />
        </div>
        <article className="hillion-timing">
          <div className="hillion-prose">
            <h3>A clock you can’t reset by refreshing</h3>
            <p>When the camera arrives, the browser asks the Worker to open the clue. The Worker records the opening time and deadline. The browser shows a local countdown using an estimated clock offset, while the server checks every guess against the saved deadline. Attempt revisions, unique action IDs, and guarded writes keep retries and simultaneous actions from creating conflicting results.</p>
          </div>
          <ol className="hillion-flow" aria-label="Timed clue lifecycle">
            {clueFlow.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </article>
        <div className="hillion-engineering__systems">
          <article className="hillion-prose">
            <h3>Giving the interface priority</h3>
            <p>Spatial culling, instanced meshes, selective shadow refreshes, and adaptive pixel density reduce the GPU workload. A matched campus walk on an Apple M4 in Chrome went from 197 to 176 average draw calls, with both builds reporting 60 FPS.</p>
            <p>In a separate SwiftShader stress test with 4× CPU throttling, the 95th-percentile browser frame interval while reading a clue improved from 450 ms to 17 ms. The optimized 3D background updated about 8.1 times per second, leaving the interface and countdown responsive.</p>
          </article>
          <article className="hillion-prose">
            <h3>Scoring the scene in the browser</h3>
            <p>The Web Audio API synthesizes the music, ambience, interface sounds, and achievement cues. Camera-relative panning, distance weighting, and crossfades tie sounds to the scene. Separate audio buses and voice limits keep busy moments under control.</p>
            <p>I iterated on when a sound lands relative to a camera move, an achievement animation, and the yearbook opening so a correct guess feels immediate and the reveal has time to breathe.</p>
          </article>
          <article className="hillion-prose">
            <h3>Publishing a new mystery every school day</h3>
            <p>A Cloudflare Worker serves the game and its APIs. D1 holds editions, attempts, and aggregate analytics. Optional approved portraits stay in private R2 storage and are served through the Worker after access checks.</p>
            <p>The Worker checks publication eligibility on request against the Chicago calendar, so scheduled editions unlock at midnight. The same publishing system handles consent, corrections, and withdrawals.</p>
          </article>
        </div>
      </div>
    </section>
  )
}

export function HillionCaseStudy() {
  return (
    <article className="hillion-case" aria-labelledby="hillion-title">
      <ProjectHero />
      <PlayerImpact />
      <section className="hillion-section" aria-labelledby="hillion-idea-title">
        <div className="shell hillion-split">
          <div>
            <p className="eyebrow">The idea</p>
            <h2 id="hillion-idea-title">A daily ritual for my school.</h2>
          </div>
          <div className="hillion-prose">
            <p>I wanted to make something my school could look forward to each day. Setting the mystery on campus made the familiar route part of the game. Places we walk past every day became places to stop and look for an envelope.</p>
            <p>A new senior each school day gave players a reason to come back. Once people started playing, feedback from classmates and teachers gave me a better sense of which parts were worth refining.</p>
          </div>
        </div>
      </section>
      <Campus />
      <Gameplay />
      <Yearbook />
      <Engineering />
      <section className="hillion-section hillion-process hillion-dark" aria-labelledby="hillion-process-title">
        <div className="shell hillion-split">
          <div>
            <p className="eyebrow">Development & launch</p>
            <h2 id="hillion-process-title">The game got better once people played it.</h2>
          </div>
          <div className="hillion-prose">
            <p>I built Hillion over several weeks in November and December 2026 with extensive AI-assisted coding. I came up with the concept, recorded the campus, directed the reconstruction and implementation, tested the game, and made the calls about pacing, sound, and how it should feel to play.</p>
            <p>After I deployed it, I kept gathering feedback from classmates and teachers and checking aggregate gameplay analytics. I refined camera transitions and correct-guess feedback, added clue history and spoiler-free sharing, and kept working on rendering and database performance.</p>
            <PlayHillion />
          </div>
        </div>
      </section>
    </article>
  )
}
