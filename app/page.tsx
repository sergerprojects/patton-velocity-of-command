import Image from "next/image";
import type { ReactNode } from "react";
import {
  BastogneStepper,
  CampaignExplorer,
  CinematicEffects,
  ObjectsStrip,
  PersonaArchive,
  ProgressNavigator,
  TimelineExplorer,
} from "./story-islands";
import { chapters, sourceById, sources, type SourceRecord } from "./story-data";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const assetPath = (path: string) => `${basePath}${path}`;

function SourceLink({ id, label }: { id: string; label?: string }) {
  const source = sourceById[id];
  return (
    <a className="source-link" href={source.href} target="_blank" rel="noopener noreferrer">
      {label ?? source.publisher} <span aria-hidden="true">↗</span>
      <span className="sr-only">, opens in a new tab</span>
    </a>
  );
}

function EvidenceCard({ id }: { id: string }) {
  const source = sourceById[id];
  return (
    <article className="evidence-card">
      <header><span>{source.kind}</span><i aria-hidden="true">EVIDENCE</i></header>
      <h3>{source.title}</h3>
      <p><strong>Supports</strong>{source.supports}</p>
      {source.limitation ? <p className="evidence-limit"><strong>Read with care</strong>{source.limitation}</p> : null}
      <a href={source.href} target="_blank" rel="noopener noreferrer">Open at {source.publisher} <span aria-hidden="true">↗</span><span className="sr-only">, opens in a new tab</span></a>
    </article>
  );
}

function ChapterHead({ index, eyebrow, title, deck }: { index: number; eyebrow: string; title: ReactNode; deck: string }) {
  const chapter = chapters[index];
  return (
    <header className="chapter-head" data-reveal>
      <div className="chapter-meta">
        <span className="chapter-ordinal">Chapter {chapter.number}</span>
        <span className="chapter-rule" aria-hidden="true" />
        <span className="chapter-years">{chapter.years}</span>
      </div>
      <p className="micro-label">{eyebrow}</p>
      <h2>{title}</h2>
      <span className="ornament" aria-hidden="true">✦</span>
      <p className="chapter-deck">{deck}</p>
    </header>
  );
}

function VoiceInterlude({
  quote,
  attribution,
  context,
  tone = "gold",
}: {
  quote: ReactNode;
  attribution: string;
  context?: string;
  tone?: "gold" | "blood";
}) {
  return (
    <aside className={`voice-interlude voice-${tone}`} aria-label={`A voice from the record: ${attribution}`}>
      <div className="voice-inner" data-reveal>
        <span className="voice-mark" aria-hidden="true">“</span>
        <blockquote>
          <p>{quote}</p>
          <footer>
            <cite>{attribution}</cite>
            {context ? <small>{context}</small> : null}
          </footer>
        </blockquote>
      </div>
    </aside>
  );
}

function Newsreel({
  file,
  poster,
  reel,
  duration,
  title,
  note,
  sourceId,
}: {
  file: string;
  poster: string;
  reel: string;
  duration: string;
  title: string;
  note: string;
  sourceId: string;
}) {
  const source = sourceById[sourceId];
  return (
    <figure className="newsreel" data-reveal>
      <div className="newsreel-head" aria-hidden="true"><span>{reel}</span><span>{duration}</span></div>
      <video controls preload="none" poster={assetPath(poster)} playsInline>
        <source src={assetPath(file)} type="video/mp4" />
        <source src={assetPath(file.replace(/\.mp4$/, ".webm"))} type="video/webm" />
        This browser cannot play the film. <a href={source.href}>Watch it at the Internet Archive.</a>
      </video>
      <figcaption>
        <strong>{title}</strong>
        <span>{note}</span>
        <a href={source.href} target="_blank" rel="noopener noreferrer">Full reel at {source.publisher} <span aria-hidden="true">↗</span><span className="sr-only">, opens in a new tab</span></a>
      </figcaption>
    </figure>
  );
}

function RecordCheck({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="record-check" data-reveal>
      <span>RECORD CHECK</span>
      <h3>{title}</h3>
      <div>{children}</div>
    </aside>
  );
}

export default function Home() {
  return (
    <main id="top">
      <a className="skip-link" href="#story-start">Skip to the life story</a>
      <CinematicEffects />
      <ProgressNavigator />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-backdrop" aria-hidden="true">
          <Image
            src={assetPath("/archive/patton-hero.webp")}
            alt=""
            width={900}
            height={1159}
            priority
            sizes="100vw"
            unoptimized
          />
        </div>
        <div className="hero-veil" aria-hidden="true" />
        <div className="hero-copy">
          <p className="hero-kicker">An American Life · 1885 – 1945</p>
          <h1 id="hero-title"><span>GEORGE S.</span><strong>PATTON</strong></h1>
          <p className="hero-deck">
            Sixty years. Two world wars. A lifetime spent building the commander who could turn an army north in winter—and a record too complicated for the legend alone.
          </p>
          <blockquote className="hero-epigraph">
            <p>“So as through a glass, and darkly, the age-long strife I see— where I fought in many guises, many names—but always me.”</p>
            <cite>From his poem “Through a Glass, Darkly” · 1922</cite>
          </blockquote>
          <div className="hero-actions">
            <a className="button button-primary" href="#story-start">Begin in 1885 <span aria-hidden="true">↓</span></a>
            <a className="button button-secondary" href="#life-timeline">Open the timeline</a>
          </div>
        </div>

        <aside className="hero-ledger" aria-label="Patton summary">
          <span className="hero-stars" aria-label="Four-star general">★ ★ ★ ★</span>
          <dl>
            <div><dt>Born</dt><dd>San Gabriel, California</dd></div>
            <div><dt>Active service</dt><dd>1909—1945</dd></div>
            <div><dt>Combat</dt><dd>Mexico · WWI · WWII</dd></div>
            <div><dt>Final command</dt><dd>Fifteenth U.S. Army</dd></div>
          </dl>
          <SourceLink id="loc-timeline" label="Verified chronology" />
        </aside>

        <p className="hero-credit" aria-hidden="true">U.S. ARMY ARCHIVAL PORTRAIT · FILE 01 / COMMAND</p>
        <div className="hero-scroll" aria-hidden="true"><span /></div>
      </section>

      <section className="orientation" id="story-start" aria-labelledby="orientation-title">
        <div className="orientation-title" data-reveal>
          <p className="micro-label">Orientation · Before the Legend</p>
          <h2 id="orientation-title">The helmet was real.<br /><em>So was the homework.</em></h2>
        </div>
        <div className="orientation-copy" data-reveal>
          <p className="lead dropcap">Patton looked spontaneous because he rehearsed obsessively. Maps, fencing, riding, staff studies, poetry, engines, doctrine, diaries, and decades of training sat behind the battlefield instinct.</p>
          <p>He also built a public character powerful enough to move soldiers and obscure the private man. This story keeps both in view: the preparation and the performance, the achievement and the harm, the commander and the army that made command real.</p>
        </div>
        <PersonaArchive />
      </section>

      <section className="timeline-section" id="life-timeline" aria-labelledby="timeline-title">
        <header className="section-intro" data-reveal>
          <p className="micro-label">Sixty Years · Twenty-Eight Defining Moments</p>
          <h2 id="timeline-title">A life under pressure</h2>
          <p>Filter the chronology, or follow every formation, battle, command, failure, and reinvention from San Gabriel to Luxembourg.</p>
        </header>
        <TimelineExplorer />
      </section>

      <div className="story-sequence">
        <section className="life-chapter chapter-paper" id="inheritance" aria-labelledby="inheritance-title">
          <ChapterHead index={0} eyebrow="San Gabriel, California" title={<span id="inheritance-title">The ancestors<br />in the room</span>} deck="Before George Patton commanded soldiers, dead warriors commanded his imagination." />
          <div className="chapter-layout">
            <div className="narrative-column" data-reveal>
              <p className="lead dropcap">George Smith Patton Jr. was born on November 11, 1885, into a family that kept military memory close. Portraits, weapons, names, and stories of Confederate relatives gave warfare the glow of inheritance long before the boy understood its cost.</p>
              <p>He grew up on the family’s Lake Vineyard estate near San Gabriel, riding early, listening to heroic literature, and absorbing history orally. Formal schooling came harder. The documentary record establishes academic difficulty; later biographers have suggested dyslexia, but no modern diagnosis can be made across a century.</p>
              <p>His father, George Sr., encouraged the historical imagination. His sister Anne—“Nita”—shared the protected California childhood. Privilege gave Patton time, horses, tutors, travel, and confidence; it also enclosed him in a family mythology he would spend the rest of his life trying to inhabit.</p>
            </div>
            <aside className="inheritance-board" aria-label="Family inheritance" data-reveal>
              <span className="board-title">THE FAMILY STORY</span>
              <div><strong>George S. Patton Sr.</strong><p>Father, lawyer, political figure, keeper of family memory</p></div>
              <div><strong>George H. Smith</strong><p>Step-grandfather, Confederate veteran, storyteller of New Market</p></div>
              <div><strong>Anne “Nita” Patton</strong><p>Younger sister and lifelong correspondent</p></div>
              <blockquote>Military greatness began as a story he inherited. Self-invention began when he decided the story must become destiny.</blockquote>
            </aside>
          </div>
          <RecordCheck title="Difficulty is documented. Diagnosis is not.">
            <p>Patton struggled with reading, spelling, and mathematics, and later repeated his first year at West Point. Describe the evidence; do not turn retrospective speculation into medical fact.</p>
            <SourceLink id="loc-papers" label="Family papers & finding aid" />
          </RecordCheck>
          <div className="evidence-row" data-reveal><EvidenceCard id="loc-timeline" /><EvidenceCard id="loc-papers" /></div>
        </section>

        <section className="life-chapter chapter-cadet" id="officer" aria-labelledby="officer-title">
          <ChapterHead index={1} eyebrow="VMI → West Point → Stockholm" title={<span id="officer-title">He built the officer<br />before the command.</span>} deck="Failure, repetition, marriage, competition, and a sword designed for a vanishing kind of war." />
          <div className="cadet-grid">
            <div className="cadet-copy" data-reveal>
              <h3>Five years for a four-year academy</h3>
              <p className="dropcap">After a year at Virginia Military Institute, Patton entered West Point in 1904. Academic failure forced him to repeat his plebe year. He answered by turning discipline into self-construction: drill, athletics, riding, fencing, and relentless comparison with classmates. He graduated in 1909 and chose cavalry.</p>
              <p>At Fort Myer he reentered the world of Beatrice Banning Ayer, whom he had known since childhood. They married in 1910. Their three children—Beatrice, Ruth Ellen, and George—made a family life that coexisted uneasily with postings, danger, and his hunger for distinction. Beatrice was not merely the general’s wife; she was confidante, archivist, editor, and the person to whom he sent his least guarded record. She even wrote music the Army marched to: the 2nd Armored Division’s march was her composition.</p>
            </div>
            <div className="olympic-board" aria-label="Patton's 1912 Olympic modern pentathlon result" data-reveal>
              <div className="olympic-head"><span>STOCKHOLM / 1912</span><strong>5th</strong><small>OVERALL</small></div>
              <ol>
                <li><span>01</span><strong>Pistol</strong><i style={{ width: "55%" }} /></li>
                <li><span>02</span><strong>Swimming</strong><i style={{ width: "72%" }} /></li>
                <li><span>03</span><strong>Fencing</strong><i style={{ width: "83%" }} /></li>
                <li><span>04</span><strong>Riding</strong><i style={{ width: "93%" }} /></li>
                <li><span>05</span><strong>Running</strong><i style={{ width: "76%" }} /></li>
              </ol>
              <p>Patton said a pistol round passed through an earlier hole. Judges scored a miss. The official result remained fifth.</p>
              <SourceLink id="olympics" label="Official Olympic account" />
            </div>
            <figure className="archive-photo fencing-photo" data-reveal>
              <Image src={assetPath("/archive/patton-fencing-1912.jpg")} alt="George S. Patton fencing against Jean de Mas Latrie of France during the 1912 Olympic modern pentathlon in Stockholm" width={1324} height={918} sizes="(max-width: 767px) 100vw, 74vw" unoptimized />
              <figcaption><span>STOCKHOLM OLYMPIC PENTATHLON · 1912</span><span>OFFICIAL OLYMPIC RECORD · PUBLIC DOMAIN</span></figcaption>
            </figure>
          </div>
          <div className="saber-feature" data-reveal>
            <span className="saber-mark" aria-hidden="true">1913</span>
            <div><p className="micro-label">Object · Model 1913 Cavalry Saber</p><h3>The last sword points toward the future.</h3></div>
            <p>After competing in Stockholm, Patton studied swordsmanship at Saumur. His straight, thrusting cavalry saber rejected romantic slashing for a direct, technical attack. It was adopted just as machine guns, wire, and engines were making mounted shock action obsolete.</p>
          </div>
          <div className="evidence-row" data-reveal><EvidenceCard id="olympics" /><EvidenceCard id="museum" /></div>
        </section>

        <section className="life-chapter chapter-mexico" id="mexico" aria-labelledby="mexico-title">
          <ChapterHead index={2} eyebrow="Pershing’s Punitive Expedition" title={<span id="mexico-title">Speed enters<br />the story.</span>} deck="On the Mexican border, cavalry met the motor age—and a young lieutenant discovered publicity." />
          <div className="photo-narrative">
            <figure className="archive-photo mexico-photo" data-reveal>
              <Image src={assetPath("/archive/patton-mexico.webp")} alt="Pershing, Patton, and other U.S. officers at field headquarters near Casas Grandes, Mexico, in 1916" width={1400} height={1038} sizes="(max-width: 767px) 100vw, 58vw" unoptimized />
              <figcaption><span>CASAS GRANDES, MEXICO · 1916</span><span>LIBRARY OF CONGRESS · LC-USZ62-114561</span></figcaption>
            </figure>
            <div className="photo-copy" data-reveal>
              <p className="lead dropcap">After Pancho Villa’s raid on Columbus, New Mexico, Brigadier General John J. Pershing led an expedition into Mexico. Patton joined his headquarters and pressed for something to do.</p>
              <p>On May 14, 1916, a fifteen-man detail in three Dodge touring cars approached San Miguel Ranch during a forage mission. A firefight killed three Villistas, including Colonel Julián Cárdenas. Patton returned with bodies lashed to the cars—a violent episode that newspapers turned into a career-making story.</p>
              <p>The scale was small. The lesson was durable: engines could extend a commander’s reach, surprise an enemy, and manufacture speed—provided fuel, roads, navigation, and maintenance kept pace.</p>
              <SourceLink id="mexican-expedition" label="Official campaign history" />
            </div>
          </div>
          <RecordCheck title="Not automatically “the first motorized attack.”">
            <p>The automobiles and the fight are documented. The familiar superlative varies across retellings and definitions, so this account describes what happened without turning a disputed label into fact.</p>
          </RecordCheck>
          <div className="evidence-row" data-reveal><EvidenceCard id="mexican-expedition" /><EvidenceCard id="mexico-photo" /></div>
        </section>

        <VoiceInterlude
          quote="Peace looks possible, but I rather hope not, for I would like to have a few more fights."
          attribution="George S. Patton"
          context="From a wartime letter home, France, 1918 · The Patton Papers, Library of Congress"
        />

        <section className="life-chapter chapter-wwi" id="tanks" aria-labelledby="tanks-title">
          <ChapterHead index={3} eyebrow="France · The American Tank Corps" title={<span id="tanks-title">The cavalryman<br />climbs into a tank.</span>} deck="A new weapon mattered only if an organization could keep it moving." />
          <div className="wwi-stage">
            <figure className="archive-photo wwi-photo" data-reveal>
              <Image src={assetPath("/archive/patton-wwi.webp")} alt="Lieutenant Colonel George S. Patton beside a French Renault FT tank in 1918" width={1400} height={1115} sizes="(max-width: 767px) 100vw, 64vw" unoptimized />
              <figcaption><span>PATTON & RENAULT FT · SUMMER 1918</span><span>U.S. ARMY SIGNAL CORPS · NARA 55195274</span></figcaption>
            </figure>
            <div className="wwi-copy" data-reveal>
              <p className="lead dropcap">In France, Patton asked for tanks. He organized the light tank school at Langres and commanded the 304th Tank Brigade under Tank Corps chief Samuel Rockenbach.</p>
              <p>At Saint-Mihiel, Renault FTs moved with the American attack. At Meuse–Argonne on September 26, Patton advanced on foot near Cheppy as tanks stalled and infantry hesitated. A machine-gun bullet struck his thigh. Sergeant Joe Angelo dragged him into a shell hole, dressed the wound, and stayed under fire. Angelo received the Distinguished Service Cross.</p>
              <p>The legend would center the wounded officer. The system tells the larger truth: Sereno Brett and other tank officers, crews, mechanics, infantry, artillery, supply columns, and men like Angelo made armor possible.</p>
            </div>
          </div>
          <div className="systems-board" aria-label="Systems needed to move a World War I tank unit" data-reveal>
            <div><strong>FUEL</strong><span>Range ends when supply does</span></div>
            <div><strong>REPAIR</strong><span>Tracks and engines fail</span></div>
            <div><strong>INFANTRY</strong><span>Protection and exploitation</span></div>
            <div><strong>ARTILLERY</strong><span>Suppresses the defense</span></div>
            <div><strong>SIGNALS</strong><span>Primitive, fragile command</span></div>
            <div><strong>CREWS</strong><span>Heat, fumes, courage, training</span></div>
          </div>
          <RecordCheck title="Meuse–Argonne, not Saint-Mihiel.">
            <p>Patton was wounded on September 26, 1918, during the opening of Meuse–Argonne. Saint-Mihiel had begun two weeks earlier. The distinction matters because the campaigns imposed different problems.</p>
          </RecordCheck>
          <div className="evidence-row" data-reveal><EvidenceCard id="meuse" /><EvidenceCard id="nara-file" /></div>
        </section>

        <section className="life-chapter chapter-interwar" id="apprenticeship" aria-labelledby="apprenticeship-title">
          <ChapterHead index={4} eyebrow="The Years Popular Memory Skips" title={<span id="apprenticeship-title">The twenty-year<br />rehearsal.</span>} deck="Natural genius makes a good movie. The archive shows a compulsive student waiting for history to need him." />
          <div className="desk-grid" data-reveal>
            <article className="desk-file file-family">
              <span>FILE A / PRIVATE LIFE</span><h3>Beatrice, children, horses, faith</h3>
              <p>Family letters carried practical news and strategic argument. Patton wrote poetry, hunted, played polo hard, photographed his travels, read history compulsively, and treated reincarnation as a sincere personal cosmology. He believed earlier warrior lives placed him inside history’s repeating pattern.</p>
            </article>
            <article className="desk-file file-school">
              <span>FILE B / PROFESSIONAL STUDY</span><h3>Leavenworth, Carlisle, Hawaii</h3>
              <p>Command and General Staff School and the Army War College forced intuition into staff method. In Hawaii, his 1937 paper on surprise considered a Japanese attack—not a precise prophecy of Pearl Harbor, but evidence that he practiced thinking like an enemy.</p>
            </article>
            <article className="desk-file file-gallipoli">
              <span>FILE C / STAFF STUDY</span><h3>Gallipoli on paper</h3>
              <p>Patton analyzed the failed Dardanelles campaign as a problem of planning, command, terrain, naval support, and lost tempo. The fascination with amphibious operations would matter when he received the Western Task Force in 1942.</p>
            </article>
            <article className="desk-file file-bonus">
              <span>FILE D / 28 JUL 1932</span><h3>The Bonus Army</h3>
              <p>As executive officer of 3rd Cavalry elements, Patton participated when federal troops drove World War I veterans from Washington with cavalry, tear gas, fixed bayonets, and tanks. Joe Angelo—the soldier who had helped save him in 1918—was among the veterans.</p>
              <SourceLink id="bonus-army" label="National Park Service account" />
            </article>
          </div>
          <figure className="archive-photo bonus-photo" data-reveal>
            <Image src={assetPath("/archive/bonus-army-1932.jpg")} alt="Bonus Army veterans' shacks burning on the Anacostia flats with the United States Capitol dome visible through the smoke, July 1932" width={1500} height={1136} sizes="(max-width: 767px) 100vw, 74vw" unoptimized />
            <figcaption><span>THE BONUS ARMY CAMP BURNS, ANACOSTIA FLATS · 28 JUL 1932</span><span>NATIONAL ARCHIVES · 531102</span></figcaption>
          </figure>
          <blockquote className="chapter-quote" data-reveal>
            <span>THE USEFUL CORRECTION</span>
            <p>He was not a lonely prophet inventing armored warfare. He was an unusually intense participant in a generation of officers trying to understand mechanization.</p>
          </blockquote>
          <div className="evidence-row" data-reveal><EvidenceCard id="loc-papers" /><EvidenceCard id="bonus-army" /></div>
        </section>

        <VoiceInterlude
          quote={<>Wars may be fought with weapons, but they are won by men. It is the spirit of the men who follow and of the man who leads that gains the victory.</>}
          attribution="George S. Patton"
          context="“Success in War,” Cavalry Journal, 1931"
        />

        <section className="life-chapter chapter-desert" id="armored-force" aria-labelledby="armored-title">
          <ChapterHead index={5} eyebrow="Louisiana → Fort Knox → The Mojave" title={<span id="armored-title">Making an<br />armored army.</span>} deck="Before Patton could move an army across Europe, hundreds of thousands of soldiers had to learn how movement worked." />
          <div className="desert-stage">
            <figure className="archive-photo desert-photo" data-reveal>
              <Image src={assetPath("/archive/patton-desert.webp")} alt="Major General George S. Patton at Camp Iron Mountain in the Desert Training Center in 1942" width={1000} height={1273} sizes="(max-width: 767px) 88vw, 38vw" unoptimized />
              <figcaption><span>CAMP IRON MOUNTAIN · 1942</span><span>BLM CALIFORNIA · CC BY 2.0</span></figcaption>
            </figure>
            <div className="desert-copy" data-reveal>
              <p className="lead dropcap">Patton rose from colonel to major general in less than three years. He commanded the 2nd Armored Division in the 1941 Louisiana maneuvers, where enormous formations tested radio nets, traffic control, bridges, maintenance, combined arms, and commanders.</p>
              <p>In early 1942 he established the Desert Training Center in the Mojave. Camp Young was deliberately austere. Heat, dust, snakes, distance, and mechanical failure were part of the curriculum. The landscape became a laboratory for doctrine and equipment—and suffered scars still visible today.</p>
              <p>The general’s theater now had a practical purpose. Inspections, distinctive dress, speeches, and profanity communicated one expectation: hardship was normal and movement must continue. Yet the institution was collective. More than a million troops eventually trained across the wider California–Arizona maneuver area under several commanders.</p>
            </div>
            <div className="desert-metrics" data-reveal>
              <div><strong>18,000</strong><span>square miles in the expanded training area</span></div>
              <div><strong>1M+</strong><span>soldiers trained there over the war</span></div>
              <div><strong>14</strong><span>weeks in the proposed corps training cycle</span></div>
            </div>
          </div>
          <div className="evidence-row" data-reveal><EvidenceCard id="maneuvers" /><EvidenceCard id="desert" /></div>
        </section>

        <section className="objects-section" aria-labelledby="objects-title">
          <header className="section-intro split-intro" data-reveal>
            <div><p className="micro-label">Objects of a Life · Six Surviving Witnesses</p><h2 id="objects-title">The material Patton</h2></div>
            <p>Objects are evidence, not decoration. Open each file to see what survives, what it means, and where the record lives.</p>
          </header>
          <ObjectsStrip />
        </section>

        <section className="life-chapter chapter-mediterranean" id="mediterranean" aria-labelledby="mediterranean-title">
          <ChapterHead index={6} eyebrow="Morocco → Tunisia → Sicily" title={<span id="mediterranean-title">Victory, rivalry,<br />and abuse.</span>} deck="Combat validated his preparation—and exposed the danger inside his certainty." />
          <div className="med-lead" data-reveal>
            <p className="lead dropcap">On November 8, 1942, Patton’s Western Task Force landed around Casablanca. It was an amphibious command unlike any he had held. Vichy French resistance ended after three days, and the untested American Army had entered the European war.</p>
            <p>After the February defeat at Kasserine, Patton took II Corps on March 6. He imposed standards, pushed headquarters forward, and helped restore confidence. He held the corps for about six weeks; Omar Bradley succeeded him and led it through the final Tunisian fighting. “Patton won North Africa” is a legend built by compressing the campaign.</p>
          </div>
          <figure className="archive-photo brolo-photo" data-reveal>
            <Image src={assetPath("/archive/patton-brolo-1943.jpg")} alt="Patton leaning over the back of a jeep talking with Lieutenant Colonel Lyle Bernard near Brolo, Sicily, beneath a road sign pointing to Messina" width={1500} height={1592} sizes="(max-width: 767px) 100vw, 46vw" unoptimized />
            <figcaption><span>PATTON & LT. COL. LYLE BERNARD, BROLO · AUG 1943</span><span>U.S. ARMY SIGNAL CORPS</span></figcaption>
          </figure>
          <div className="sicily-split">
            <article className="sicily-victory" data-reveal>
              <span>10 JUL—17 AUG 1943</span><h3>Sicily: the fast campaign</h3>
              <p>Seventh Army landed under a violent Mediterranean wind, protected the Allied flank, captured Palermo on July 22, and moved east. Patton entered Messina on August 17 as the Axis evacuation concluded. About 60,000 German troops escaped across the strait with much of their equipment.</p>
              <p>Alexander, Montgomery, Bradley, Truscott, Keyes, Hube, naval forces, and air power belong inside the story. Rivalry sharpened movement, but it did not make the campaign a two-man race.</p>
              <SourceLink id="sicily" label="Official Sicily history" />
            </article>
            <div className="case-stack" data-reveal>
              <article className="case-file"><header><span>CASE 01</span><time>3 & 10 AUG</time></header><h3>Charles Kuhl and Paul Bennett</h3><p>Patton struck and berated two hospitalized soldiers in separate incidents. Their recorded conditions were not identical and should not be flattened into one modern diagnosis. Both were vulnerable men under his authority. Eisenhower rebuked Patton and ordered apologies.</p><strong>Command failure: abuse, stigma, and loss of control.</strong></article>
              <article className="case-file"><header><span>CASE 02</span><time>14 JUL</time></header><h3>Biscari</h3><p>Members of the 180th Infantry killed more than seventy prisoners in two episodes. Sergeant Horace West was convicted; Captain John Compton was acquitted after a court accepted his account of interpreting Patton’s rhetoric as orders.</p><strong>Command lesson: words travel farther than intent.</strong><SourceLink id="biscari" label="Army legal history" /></article>
            </div>
          </div>
          <div className="evidence-row" data-reveal><EvidenceCard id="wwii-biography" /><EvidenceCard id="biscari" /></div>
        </section>

        <VoiceInterlude
          tone="blood"
          quote={<>I must so seriously question your good judgment and your self-discipline as to raise serious doubts in my mind as to your future usefulness.</>}
          attribution="Dwight D. Eisenhower, to Patton"
          context="Personal letter after the hospital assaults, August 1943"
        />

        <section className="operations-section" id="campaign-atlas" aria-labelledby="atlas-title">
          <header className="section-intro split-intro" data-reveal>
            <div><p className="micro-label">Operations Table · Keyboard & Touch Ready</p><h2 id="atlas-title">Follow the velocity</h2></div>
            <p>Select an operation. The route matters—but so do the problem, method, result, and human limit behind every arrow on the map.</p>
          </header>
          <CampaignExplorer />
          <noscript><p className="noscript-note">JavaScript is off. The complete campaign record remains available in the chronological chapters and the reading room below.</p></noscript>
        </section>

        <section className="life-chapter chapter-third" id="third-army" aria-labelledby="third-army-title">
          <ChapterHead index={7} eyebrow="Fortitude → France → Lorraine" title={<span id="third-army-title">The ghost and<br />the machine.</span>} deck="His reputation deceived an enemy. His staff and soldiers turned reputation into velocity." />
          <div className="fortitude-grid">
            <div className="fortitude-copy" data-reveal>
              <p className="micro-label">The Phantom Command · FUSAG</p><h3>A reputation used as a signal</h3>
              <p>After the hospital scandal and an April 1944 speech at Knutsford created another political crisis, Patton remained conspicuous in England. Allied deception presented him as commander of the fictitious First U.S. Army Group aimed at Calais.</p>
              <p>German belief did not rest on Patton alone. Controlled agents, invented radio traffic, geography, reconnaissance evidence, and German assumptions formed an entire system. His reputation made one especially persuasive piece.</p>
            </div>
            <figure className="archive-photo france-photo" data-reveal>
              <Image src={assetPath("/archive/patton-france.jpg")} alt="Patton speaking with an American soldier in France in August 1944" width={1224} height={901} sizes="(max-width: 767px) 100vw, 50vw" unoptimized />
              <figcaption><span>FRANCE · 25 AUG 1944</span><span>U.S. ARMY SIGNAL CORPS</span></figcaption>
            </figure>
          </div>

          <div className="velocity-copy" data-reveal>
            <p className="lead dropcap">Third Army became operational on August 1. After Cobra broke the German front, its columns passed through Avranches, struck into Brittany, and raced east across France. The visible commander set direction and tempo. The machine beneath him made those words physical.</p>
          </div>
          <div className="command-system" aria-label="People and systems behind Third Army's advance" data-reveal>
            <article><span>CHIEF OF STAFF</span><h3>Hobart Gay</h3><p>Turned Patton’s intent into synchronized orders and staff action.</p></article>
            <article><span>INTELLIGENCE</span><h3>Oscar Koch</h3><p>Read enemy capacity without simply echoing the commander’s optimism.</p></article>
            <article><span>ARMOR</span><h3>Gaffey · Walker · Wood</h3><p>Corps and division leaders converted open flanks into movement.</p></article>
            <article><span>AIR</span><h3>Otto Weyland</h3><p>XIX Tactical Air Command built a close air-ground partnership.</p></article>
            <article><span>ROADS & FUEL</span><h3>Drivers · MPs · mechanics</h3><p>Convoys, traffic control, repair, and bridging kept tempo from collapsing.</p></article>
            <article><span>THE FIGHTING</span><h3>Infantry · armor · artillery</h3><p>The advance was measured in exhaustion, casualties, and repeated contact.</p></article>
          </div>

          <div className="lorraine-file" data-reveal>
            <div><p className="micro-label">Deep File · Sep — Dec 1944</p><h3>Where speed met friction</h3></div>
            <p>Third Army did not stop for one missing gasoline can. Early fuel scarcity mattered, and Allied priorities shifted north, but critical fuel pressure eased in early September. Rain, mud, ammunition, long supply lines, German recovery, rivers, forests, and the fortress ring around Metz all imposed friction.</p>
            <p>Arracourt demonstrated mobile combined arms against German armored counterattack. Fort Driant demonstrated the opposite: a costly direct assault against prepared fortifications that Patton’s army could not quickly solve. Metz fell in November. The campaign had become the grinding war that August’s arrows concealed.</p>
            <SourceLink id="lorraine" label="Read The Lorraine Campaign" />
          </div>
          <div className="evidence-row" data-reveal><EvidenceCard id="third-army" /><EvidenceCard id="lorraine" /></div>
        </section>

        <section className="life-chapter chapter-victory" id="victory" aria-labelledby="victory-title">
          <ChapterHead index={8} eyebrow="Ardennes → Rhine → Ohrdruf → Pilsen" title={<span id="victory-title">The turn north—<br />and the final advance.</span>} deck="Patton’s most famous promise was made in minutes and prepared over days, years, and an entire staff system." />
          <div className="bastogne-intro" data-reveal>
            <p className="lead dropcap">When Eisenhower asked what Third Army could do, Patton answered with startling confidence. The answer was not magic. Oscar Koch had warned that the German situation was dangerous; staff officers had already studied northward options. What followed was still extraordinary: an army disengaged, pivoted, and attacked in winter.</p>
            <SourceLink id="ardennes" label="Official Ardennes history" />
          </div>
          <BastogneStepper />

          <Newsreel
            file="/archive/newsreel-bulge-1944.mp4"
            poster="/archive/poster-bulge.jpg"
            reel="NEWSREEL · UNITED NEWS / U.S. OFFICE OF WAR INFORMATION"
            duration="3 MIN 18 SEC"
            title="The Ardennes, on film"
            note="An unedited passage from the December 1944 government newsreel: Malmedy, the situation map, C-47s dropping supplies into the Bastogne perimeter, the winter fighting, and the faces of the defenders at relief. The footage is primary evidence; the narration is wartime messaging—listen to it as part of the record, not as a verdict."
            sourceId="newsreel-bulge"
          />

          <div className="collective-section">
            <header data-reveal><p className="micro-label">An Army Moved With Him · Never One Man</p><h3>Four voices inside the advance</h3></header>
            <div className="collective-grid" data-reveal>
              <article><span>BLACK PANTHERS</span><h4>761st Tank Battalion</h4><p>Colonel Paul Bates’s segregated battalion entered combat in November 1944 and fought for 183 days. Ruben Rivers received the Medal of Honor posthumously; Warren Crecy became one of the unit’s most celebrated tankers. Their service belongs inside Third Army’s story, not beside it.</p><SourceLink id="761st" label="761st unit history" /></article>
              <article><span>BASTOGNE DEFENDERS</span><h4>101st & 10th Armored</h4><p>Airborne infantry, Combat Command B, artillery, engineers, tank destroyers, medics, and separated units denied the road network while relief forces fought toward them.</p></article>
              <article><span>THE RELIEF COLUMN</span><h4>4th Armored Division</h4><p>Creighton Abrams’s tankers made contact on December 26 after days of difficult fighting. The corridor remained contested.</p></article>
              <article><span>THE LIFELINE</span><h4>Drivers, mechanics, engineers</h4><p>A 125-mile winter road movement demanded fuel, route discipline, bridge work, recovery vehicles, maintenance, and men who did not appear in conference-room legend.</p></article>
            </div>
          </div>

          <div className="endgame-grid" data-reveal>
            <article className="endgame-card"><span>22—23 MAR 1945</span><h3>Oppenheim</h3><p>Third Army crossed the Rhine south of Mainz and expanded the bridgehead. The familiar photograph of Patton at a pontoon bridge belongs to March 24, 1945—not 1944.</p></article>
            <article className="endgame-card danger"><span>26—28 MAR 1945</span><h3>Task Force Baum</h3><p>Patton sent a small armored force toward Hammelburg, where his son-in-law John Waters was imprisoned. The force was destroyed as an effective unit. Patton later offered wider operational reasons, but the family connection created an unmistakable conflict.</p><SourceLink id="baum" label="Army staff ride" /></article>
            <article className="endgame-card dark"><span>4 & 12 APR 1945</span><h3>Ohrdruf</h3><p>Third Army soldiers liberated the first Nazi concentration camp reached by U.S. troops. Patton toured the camp with Eisenhower and Bradley and ordered nearby Germans to confront what had been done.</p></article>
            <article className="endgame-card"><span>8 MAY 1945</span><h3>Victory</h3><p>Third Army reached Austria and Pilsen before the halt. Its own victory order reported 281 days of combat and vast totals; those figures are wartime claims, not immutable measurements.</p></article>
          </div>
          <div className="witness-row" data-reveal>
            <figure className="archive-photo bridge-photo">
              <Image src={assetPath("/archive/patton-bridge.jpg")} alt="Patton standing on the pontoon bridge across the Rhine at Oppenheim in March 1945" width={575} height={752} sizes="(max-width: 767px) 100vw, 40vw" unoptimized />
              <figcaption><span>THE OPPENHEIM PONTOON BRIDGE · 24 MAR 1945</span><span>U.S. ARMY</span></figcaption>
            </figure>
            <figure className="archive-photo ohrdruf-photo">
              <Image src={assetPath("/archive/ohrdruf-1945.jpg")} alt="Patton, Omar Bradley, and Dwight Eisenhower at the newly liberated Ohrdruf concentration camp while a war correspondent takes notes" width={800} height={634} sizes="(max-width: 767px) 100vw, 55vw" unoptimized />
              <figcaption><span>PATTON, BRADLEY & EISENHOWER AT OHRDRUF · 12 APR 1945</span><span>NATIONAL ARCHIVES</span></figcaption>
            </figure>
          </div>
          <div className="reported-stats" data-reveal>
            <article><span>REPORTED FIGURE</span><strong>281</strong><p>days of combat in Third Army’s final order</p></article>
            <article><span>OFFICIAL CREDITS</span><strong>5</strong><p>ETO campaigns: Normandy, Northern France, Rhineland, Ardennes-Alsace, Central Europe</p></article>
            <article><span>SYSTEM SCALE</span><strong>24</strong><p>major rivers claimed crossed in the victory order</p></article>
          </div>
          <div className="evidence-row" data-reveal><EvidenceCard id="ardennes" /><EvidenceCard id="baum" /><EvidenceCard id="761st" /></div>
        </section>

        <VoiceInterlude
          quote="We can still lose this war."
          attribution="Patton’s diary"
          context="4 January 1945, in the middle of the Bulge · The Patton Papers, Library of Congress"
        />

        <section className="life-chapter chapter-after" id="after" aria-labelledby="after-title">
          <ChapterHead index={9} eyebrow="Occupation → Heidelberg → Luxembourg" title={<span id="after-title">After the guns,<br />the reckoning.</span>} deck="The war ended. Patton could not turn battlefield certainty into moral clarity for the peace." />
          <div className="occupation-grid" data-reveal>
            <article><span>01 / ADMINISTRATION</span><h3>Denazification</h3><p>Third Army’s military government retained former Nazi Party members in some posts and administered denazification weakly. Patton regarded many nominal members as practical officials; occupation policy demanded a sharper break.</p></article>
            <article><span>02 / PUBLIC TRIGGER</span><h3>September 22 press conference</h3><p>Asked about Nazis in government, Patton compared the question to partisan affiliation in the United States. The remarks crystallized Eisenhower’s loss of confidence. Lucian Truscott assumed Third Army on October 5.</p></article>
            <article><span>03 / PRIVATE RECORD</span><h3>The 1945 diary</h3><p>His diary used openly antisemitic and racist language about Jewish displaced persons. These private entries expose worldview; they were not themselves the public event that precipitated his removal.</p><SourceLink id="postwar-diary" label="Read the diary pages" /></article>
            <article><span>04 / FINAL COMMAND</span><h3>Fifteenth Army</h3><p>Patton moved to a headquarters focused on writing the war’s history. He considered resignation and remained restless, politically reckless, and uncertain about life outside command.</p></article>
          </div>

          <blockquote className="burial-poem" data-reveal>
            <p>“But the subtle stillness after fight,<br />and the half light between the night and the day,<br />we dragged his body all besmeared with mud,<br />and dropped it, clod-like, back into the clay.”</p>
            <cite>George S. Patton · from “A Soldier’s Burial,” his First World War poem</cite>
          </blockquote>

          <div className="death-stage">
            <div className="death-copy" data-reveal>
              <p className="micro-label">9 — 24 December 1945</p>
              <time>21 · XII · 1945</time>
              <h3>The warrior’s body becomes vulnerable.</h3>
              <p>On December 9, Patton’s Cadillac collided with an Army truck near Mannheim. The low-speed crash fractured and dislocated cervical vertebrae, leaving him paralyzed. Beatrice reached the Heidelberg hospital. He died on December 21, age sixty.</p>
              <p>Three days later he was buried at Luxembourg American Cemetery according to his wish to lie among soldiers of Third Army. Heavy visitation later led to the grave’s relocation to the head of the plots. The marker is the same white stone form as the others.</p>
              <div><SourceLink id="funeral" label="Funeral record" /><SourceLink id="grave" label="Cemetery history" /></div>
            </div>
            <figure className="archive-photo grave-photo" data-reveal>
              <Image src={assetPath("/archive/patton-grave.webp")} alt="General George S. Patton's grave at Luxembourg American Cemetery" width={1400} height={1050} sizes="(max-width: 767px) 100vw, 48vw" unoptimized />
              <figcaption><span>LUXEMBOURG AMERICAN CEMETERY</span><span>STEPHANE JEANMART · PUBLIC DOMAIN</span></figcaption>
            </figure>
          </div>

          <div className="farewell-grid">
            <Newsreel
              file="/archive/newsreel-funeral-1945.mp4"
              poster="/archive/poster-funeral.jpg"
              reel="NEWSREEL · UNITED NEWS"
              duration="1 MIN 22 SEC"
              title="Laid to rest in Luxembourg"
              note="The government newsreel of December 1945: the Heidelberg hospital, the half-track bearing the casket through the winter streets, and the burial among Third Army dead at Hamm."
              sourceId="newsreel-funeral"
            />
            <figure className="archive-photo willie-photo" data-reveal>
              <Image src={assetPath("/archive/patton-willie-1945.jpg")} alt="Willie, Patton's bull terrier, lying with his head down beside his master's packed and stenciled footlockers" width={1500} height={1162} sizes="(max-width: 767px) 100vw, 42vw" unoptimized />
              <figcaption><span>WILLIE, BESIDE THE GENERAL’S PACKED TRUNKS · 1946</span><span>U.S. ARMY · PUBLIC DOMAIN</span></figcaption>
            </figure>
          </div>

          <div className="afterlife-section" id="legacy">
            <header data-reveal><p className="micro-label">1970 · History Becomes Memory</p><h3>Three Pattons survive.</h3></header>
            <div className="three-pattons" data-reveal>
              <article><span>I</span><h4>The commander</h4><p>A master of preparation, morale, pursuit, and operational tempo—most effective when movement could compound enemy collapse.</p></article>
              <article><span>II</span><h4>The self-creation</h4><p>Helmet, pistols, language, uniform, prayer, poetry, and a warrior cosmology deliberately organized into public authority.</p></article>
              <article><span>III</span><h4>The movie</h4><p>George C. Scott’s performance fused the first two into an unforgettable folk hero and became many viewers’ only Patton.</p></article>
            </div>
            <div className="voice-record" data-reveal>
              <div className="voice-record-copy">
                <p className="micro-label">Surviving Sound · The 1945 Homecoming Tour</p>
                <h4>His actual voice</h4>
                <p>George C. Scott gave the legend a gravel bass. The surviving radio recording of Patton’s Los Angeles homecoming ceremony—shared with General Doolittle before roughly 100,000 people—preserves something different: a lighter, higher, more clipped voice than the movies remember. Listening to it is the fastest way to feel the distance between the man and the monument.</p>
              </div>
              <div className="voice-record-player">
                <span className="micro-label">Off-air radio recording · ≈14 minutes · rough quality</span>
                <audio controls preload="none" src={assetPath("/archive/patton-speech-la-1945.mp3")}>
                  <a href={sourceById["la-speech"].href}>Listen at the Internet Archive.</a>
                </audio>
                <div className="voice-links">
                  <SourceLink id="la-speech" label="Full recording & provenance" />
                  <SourceLink id="society-recordings" label="More surviving broadcasts" />
                </div>
              </div>
            </div>
            <div className="film-record" data-reveal>
              <div className="film-title"><span>THE FILM</span><strong>PATTON</strong><small>1970 / 7 ACADEMY AWARDS</small></div>
              <div>
                <article><span>ON SCREEN</span><p>The opening speech appears to be one event.</p><span>IN THE ARCHIVE</span><p>It is a composite assembled from speeches and sayings—already being performed on network radio by Edward G. Robinson in June 1945, a quarter century before George C. Scott.</p></article>
                <article><span>ON SCREEN</span><p>A lone genius bends history through will.</p><span>IN THE ARCHIVE</span><p>Staff, logistics, air power, allies, and soldiers made velocity possible.</p></article>
                <article><span>ON SCREEN</span><p>Contradiction becomes charismatic drama.</p><span>IN THE ARCHIVE</span><p>The assaulted soldiers, prisoners, and displaced people bore real consequences.</p></article>
              </div>
              <SourceLink id="film" label="AFI production record" />
            </div>
          </div>

          <blockquote className="final-verdict" data-reveal>
            <span>THE WHOLE RECORD</span>
            <p>What looked like instinct was preparation, performance, organization, and sacrifice. None of those erase the damage he caused or the prejudices he carried. The truth does not make Patton smaller than the legend. It makes him more human, more consequential, and far more interesting.</p>
          </blockquote>
          <div className="evidence-row" data-reveal><EvidenceCard id="occupation" /><EvidenceCard id="postwar-diary" /><EvidenceCard id="grave" /></div>
        </section>
      </div>

      <VoiceInterlude
        quote="It is foolish and wrong to mourn the men who died. Rather we should thank God that such men lived."
        attribution="George S. Patton"
        context="Speech in Boston, June 1945 · six months before his death"
      />

      <section className="reading-room" id="reading-room" aria-labelledby="reading-room-title">
        <header className="section-intro split-intro" data-reveal>
          <div><p className="micro-label">Reading Room · Interrogate the Story</p><h2 id="reading-room-title">Open the record</h2></div>
          <p>Start with Patton’s own words. Then test them against official histories, legal records, unit experience, and the physical objects that survived him.</p>
        </header>
        <div className="source-library" data-reveal>
          {sources.map((source: SourceRecord, index) => (
            <a key={source.id} href={source.href} target="_blank" rel="noopener noreferrer">
              <span>{String(index + 1).padStart(2, "0")} · {source.kind}</span>
              <strong>{source.title}</strong>
              <small>{source.publisher}</small>
              <i aria-hidden="true">↗</i>
              <span className="sr-only">, opens in a new tab</span>
            </a>
          ))}
        </div>
        <details className="method-file">
          <summary><span>EDITORIAL METHOD</span><strong>How this account was built</strong><i aria-hidden="true">+</i></summary>
          <div>
            <p>Dates and career milestones begin with the Library of Congress chronology and official personnel record. Campaign interpretation is checked against Army histories. Disputed claims are labeled rather than silently resolved.</p>
            <p>The <a href="http://general-george-patton-research-library.free.nf/?i=1" target="_blank" rel="noopener noreferrer">General George Patton Research Library<span className="sr-only">, opens in a new tab</span></a> and <a href="https://generalpatton.org/" target="_blank" rel="noopener noreferrer">General Patton Museum Foundation<span className="sr-only">, opens in a new tab</span></a> sites were used as discovery indexes. Their copyrighted prose and imagery were not copied. Embedded imagery is limited to material with documented government, public-domain, or Creative Commons provenance.</p>
            <p>Third Army totals are identified as reported wartime figures. Private diaries are used to reveal Patton’s own language, not to excuse it. Collective contributions are placed at the point of military achievement.</p>
            <p>Moving images and sound are embedded only when their provenance is public: the newsreels are United News releases of the U.S. Office of War Information, preserved by the National Archives and mirrored at the Internet Archive, and the Los Angeles radio recording is presented as found, with its rough quality and imprecise catalog dating stated rather than smoothed over. Wartime narration is period messaging and is framed as part of the record, not as historical judgment.</p>
          </div>
        </details>
      </section>

      <footer>
        <div className="footer-brand"><span aria-hidden="true">★ ★ ★ ★</span><div><strong>PATTON</strong><small>THE VELOCITY OF COMMAND</small></div></div>
        <p>An independent educational documentary. Archival credits and rights are stated at the point of use. No affiliation with the Patton Museum Foundation, U.S. Army, Library of Congress, or National Archives.</p>
        <a href="#top">Return to the beginning ↑</a>
      </footer>
    </main>
  );
}
