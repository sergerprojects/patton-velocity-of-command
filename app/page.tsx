import Image from "next/image";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const assetPath = (path: string) => `${basePath}${path}`;

const sources = {
  timeline:
    "https://www.loc.gov/collections/george-s-patton-diaries/articles-and-essays/timeline/",
  diaries:
    "https://www.loc.gov/collections/george-s-patton-diaries/about-this-collection/",
  mexico:
    "https://history.army.mil/Publications/Publications-Catalog/The-Mexican-Expedition/",
  olympics:
    "https://www.army.mil/article/185645/patton_receives_union_internationale_de_pentathlon_moderne_hof_induction",
  meuse:
    "https://www.loc.gov/exhibitions/world-war-i-american-experiences/about-this-exhibition/over-there/meuse-argonne/eve-of-the-offensive/",
  wwii: "https://www.nationalww2museum.org/war/articles/general-george-s-patton-world-war-ii",
  thirdArmy:
    "https://www.usarcent.army.mil/About/History/Extended/sa/D/source/editors/ust/1695230637647582/usg/AOvVaw3Zf05c9k_qYkL98lRsMaUi/",
  bastogne:
    "https://www.ibiblio.org/hyperwar/USA/USA-E-Ardennes/USA-E-Ardennes-19.html",
  baum: "https://www.army.mil/article/185124/staff_ride_gives_company_command_teams_opportunity_to_shine",
  postwar:
    "https://www.loc.gov/resource/mss35634.00313/?st=gallery",
  biscari:
    "https://tjaglcs.army.mil/Periodicals/The-Army-Lawyer/tal-2020-issue-5/Post/4637",
  blackPanthers: "https://www.army.mil/article/181586",
  redBall:
    "https://www.armyupress.army.mil/Journals/Military-Review/English-Edition-Archives/September-October-2017/Simontis-In-Defense-of-the-Theater-Army/",
  operationalArt:
    "https://www.armyupress.army.mil/Journals/Military-Review/English-Edition-Archives/March-April-2022/French/",
  film: "https://catalog.afi.com/Film/23463-PATTON",
  filmLegacy:
    "https://www.lineofdeparture.army.mil/Journals/Army-History/Archive/Summer-2025-Issue/Patton-Battling-with-History/",
  death:
    "https://www.nationalww2museum.org/war/articles/general-george-s-patton-jr-death",
  grave:
    "https://www.abmc.gov/history/discover-the-history-of-luxembourg-american-cemetery/",
};

function Source({ href, label = "Source" }: { href: string; label?: string }) {
  return (
    <a
      className="source-link"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${label} (opens in a new tab)`}
    >
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
}

function StarLine() {
  return (
    <span className="star-line" aria-label="Four stars">
      <span>★</span><span>★</span><span>★</span><span>★</span>
    </span>
  );
}

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#story">Skip to the story</a>

      <header className="topbar" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Patton dossier, back to top">
          <Image src={assetPath("/favicon.svg")} alt="" width={30} height={30} unoptimized />
          <span className="brand-title">PATTON</span>
          <span className="brand-file">FIELD DOSSIER / 01</span>
        </a>
        <nav className="nav-links" aria-label="Dossier sections">
          <a href="#story">The life</a>
          <a href="#campaigns">Campaign map</a>
          <a href="#record">The record</a>
          <a href="#legacy">Legacy</a>
          <a href="#sources">Sources</a>
        </nav>
        <a className="status-chip" href="#sources">
          <span className="status-dot" /> Verified record
        </a>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-copy">
          <p className="kicker reveal r1">1885—1945 · Soldier / Showman / Student of war</p>
          <h1 id="hero-title" className="hero-title reveal r2">
            <span>GEORGE S.</span>
            <strong>PATTON</strong>
          </h1>
          <p className="hero-deck reveal r3">
            He trained for war before the world knew what mechanized war would become.
            Then he drove armies farther and faster than almost anyone thought possible—
            while his temper, ambition, and prejudices repeatedly threatened everything he built.
          </p>
          <div className="hero-actions reveal r4">
            <a className="button button-primary" href="#story">Enter the dossier <span>↓</span></a>
            <a className="button button-ghost" href="#record">Legend vs. record</a>
          </div>
        </div>

        <figure className="hero-portrait reveal r2">
          <div className="portrait-frame">
            <Image
              src={assetPath("/archive/patton-hero.jpg")}
              alt="Lieutenant General George S. Patton in uniform and three-star helmet"
              width={994}
              height={1280}
              priority
              unoptimized
            />
            <div className="portrait-scan" />
          </div>
          <figcaption>
            <span>FILE PHOTO / U.S. ARMY</span>
            <span>LT. GEN. · 1943</span>
          </figcaption>
        </figure>

        <aside className="hero-index reveal r4" aria-label="Quick facts">
          <StarLine />
          <dl>
            <div><dt>Born</dt><dd>San Gabriel, California</dd></div>
            <div><dt>Service</dt><dd>1909—1945</dd></div>
            <div><dt>Final rank</dt><dd>General</dd></div>
            <div><dt>Commands</dt><dd>II Corps · Seventh · Third</dd></div>
          </dl>
          <Source href={sources.timeline} label="Chronology" />
        </aside>

        <div className="hero-scroll" aria-hidden="true">
          <span>Scroll to advance</span><i />
        </div>
      </section>

      <section className="thesis" aria-labelledby="thesis-title">
        <p className="section-code">ORIENTATION / READ THIS FIRST</p>
        <div className="thesis-grid">
          <h2 id="thesis-title">The helmet was real.<br />So was the homework.</h2>
          <div className="thesis-copy">
            <p>
              The movie image—polished helmet, ivory-handled pistols, profanity—is only the outer shell.
              Patton’s battlefield instinct grew from decades of study, training, map problems, fencing,
              riding, experiments with engines, and ruthless self-critique.
            </p>
            <p>
              This is the story of both men: the commander who manufactured a legend to move soldiers,
              and the complicated human being the legend can hide.
            </p>
          </div>
          <div className="thesis-stamp" aria-hidden="true">
            <span>NOT A SAINT</span><strong>NOT A MYTH</strong><span>A COMMANDER</span>
          </div>
        </div>
      </section>

      <section className="story" id="story" aria-label="The life of George S. Patton">
        <div className="story-rail" aria-hidden="true"><span /></div>

        <article className="chapter chapter-origin" id="origins">
          <div className="chapter-meta">
            <span className="chapter-no">01</span>
            <p>FORMATION<br />1885—1916</p>
          </div>
          <div className="chapter-body">
            <p className="eyebrow">San Gabriel → West Point → Stockholm</p>
            <h2>He rehearsed greatness<br />before he had earned it.</h2>
            <div className="chapter-columns">
              <p className="lead">
                Born on November 11, 1885, into a California family steeped in military memory,
                Patton grew up measuring himself against heroes. He spent a year at VMI, entered
                West Point in 1904, repeated his first year after academic trouble, and graduated in 1909.
              </p>
              <div className="body-copy">
                <p>
                  At twenty-six he represented the United States in the first Olympic modern pentathlon.
                  He finished fifth—after a disputed shooting result—and then studied swordsmanship in
                  France. His thrusting cavalry saber design became the U.S. Model 1913.
                </p>
                <div className="inline-sources">
                  <Source href={sources.timeline} />
                  <Source href={sources.olympics} label="Olympic record" />
                </div>
              </div>
            </div>

            <div className="origin-ledger" aria-label="Early career milestones">
              <div><strong>1909</strong><span>West Point graduate</span></div>
              <div><strong>1912</strong><span>5th · modern pentathlon</span></div>
              <div><strong>1913</strong><span>“Patton saber” adopted</span></div>
              <div><strong>1916</strong><span>Pershing’s Mexico expedition</span></div>
            </div>

            <div className="private-file">
              <div>
                <p className="eyebrow">THE PRIVATE FILE</p>
                <h3>Beatrice, letters, and the life behind the uniform</h3>
              </div>
              <p>
                Patton married Beatrice Banning Ayer in 1910. Their marriage, three children, and a lifetime
                of unusually candid letters formed the private counterweight to his public performance.
                Those letters show ambition and tenderness, tactical analysis and insecurity—often on the same page.
              </p>
              <p>
                He also wrote poetry, read military history compulsively, and believed he had lived as a warrior
                in earlier ages. The theatricality was sincere: Patton did not merely play a part for others;
                he organized his own identity around it.
              </p>
              <Source href={sources.diaries} label="Family papers & diaries" />
            </div>

            <aside className="field-note">
              <span className="note-label">FIELD NOTE / THE MOTOR AGE ARRIVES</span>
              <p>
                In Mexico, Lieutenant Patton used Dodge touring cars to lead a raid against men tied to
                Pancho Villa. The episode was small, violent, and revealing: he already saw speed as a weapon.
              </p>
              <Source href={sources.mexico} label="Campaign history" />
            </aside>
          </div>
        </article>

        <article className="chapter chapter-tanks" id="tanks">
          <div className="chapter-meta">
            <span className="chapter-no">02</span>
            <p>TRANSFORMATION<br />1917—1939</p>
          </div>
          <div className="chapter-body">
            <figure className="chapter-photo tank-photo">
              <Image
                src={assetPath("/archive/patton-tank.jpg")}
                alt="George Patton standing near an M2 light tank in North Africa"
                width={1279}
                height={1600}
                unoptimized
              />
              <figcaption>MECHANIZATION / THE OLD CAVALRYMAN EMBRACES THE ENGINE</figcaption>
            </figure>
            <div className="chapter-text-overlay">
              <p className="eyebrow">France, 1917</p>
              <h2>The cavalryman<br />climbs into a tank.</h2>
              <p className="lead">
                Patton became the first officer detailed to the new American Tank Corps in France,
                organized the light tank school at Langres, and led the 1st Provisional Tank Brigade
                at Saint-Mihiel and in the Meuse-Argonne.
              </p>
              <p>
                On September 26, 1918, he was badly wounded while moving forward with his tanks near
                Cheppy. The wound became part of his legend. The larger lesson was more important:
                armor worked only when crews, infantry, artillery, fuel, maintenance, and command moved together.
              </p>
              <Source href={sources.meuse} label="WWI record" />
            </div>

            <div className="interwar-panel">
              <div>
                <span className="panel-number">21</span>
                <p>years between wars</p>
              </div>
              <div>
                <h3>The long preparation</h3>
                <p>
                  In an underfunded peacetime Army, Patton returned to cavalry, attended staff schools,
                  wrote on surprise and mechanization, and studied alongside Dwight Eisenhower. He was not
                  a lonely prophet inventing armored warfare—but he was among the officers who kept asking
                  how mobility could break open a modern battlefield.
                </p>
              </div>
              <blockquote>
                <span>THE USEFUL CORRECTION</span>
                “Natural genius” makes a good movie. The archive shows a compulsive student who prepared for decades.
              </blockquote>
            </div>
          </div>
        </article>

        <article className="chapter chapter-war" id="world-war">
          <div className="chapter-meta">
            <span className="chapter-no">03</span>
            <p>COMMAND<br />1940—1944</p>
          </div>
          <div className="chapter-body">
            <p className="eyebrow">A general at fifty-five</p>
            <h2>When the hour came,<br />he accelerated.</h2>
            <p className="lead wide-lead">
              Patton rose from colonel to major general in under three years. He helped build the
              2nd Armored Division, ran the Desert Training Center in California, and then received
              the combat commands that made his name: Morocco, Tunisia, Sicily, and finally Third Army.
            </p>

            <div className="command-cards">
              <article>
                <span>08 NOV 1942</span>
                <h3>Operation Torch</h3>
                <p>His Western Task Force landed in Morocco and secured Casablanca after fighting Vichy French forces.</p>
              </article>
              <article>
                <span>06 MAR 1943</span>
                <h3>II Corps</h3>
                <p>After Kasserine Pass, he imposed discipline and helped restore confidence; Bradley soon succeeded him.</p>
              </article>
              <article>
                <span>10 JUL 1943</span>
                <h3>Sicily</h3>
                <p>Seventh Army captured Palermo and reached Messina on August 17—an operational success shadowed by scandal.</p>
              </article>
              <article className="warning-card">
                <span>AUG 1943</span>
                <h3>The line he crossed</h3>
                <p>He assaulted two hospitalized soldiers suffering battle fatigue. Eisenhower formally rebuked him and ordered apologies.</p>
              </article>
            </div>
            <div className="phantom-note">
              <figure>
                <Image
                  src={assetPath("/archive/patton-france.jpg")}
                  alt="Patton speaking with another American soldier in France in August 1944"
                  width={1224}
                  height={901}
                  unoptimized
                />
                <figcaption>PATTON IN FRANCE · 25 AUG 1944 / U.S. ARMY SIGNAL CORPS</figcaption>
              </figure>
              <div>
                <p className="eyebrow">THE PHANTOM COMMAND</p>
                <h3>His reputation became a weapon.</h3>
                <p>
                  Before he returned to combat, Patton was the conspicuous face of the fictitious First U.S.
                  Army Group in southeast England. German planners expected the Allies’ main blow near Calais;
                  because they rated Patton so highly, his presence helped make Operation Fortitude’s deception credible
                  even after D-Day.
                </p>
                <Source href={sources.wwii} label="Fortitude record" />
              </div>
            </div>
            <Source href={sources.wwii} label="Campaign biography" />
          </div>
        </article>
      </section>

      <section className="campaigns" id="campaigns" aria-labelledby="campaign-title">
        <div className="campaign-heading">
          <div>
            <p className="section-code">OPERATIONS TABLE / INTERACTIVE</p>
            <h2 id="campaign-title">Follow the velocity</h2>
          </div>
          <p>
            Select a theater. Watch the mission change—from landing force to corps repairman,
            deception asset, pursuit commander, and winter counterattacker.
          </p>
        </div>

        <div className="campaign-selector">
          <input defaultChecked type="radio" name="campaign" id="campaign-torch" />
          <input type="radio" name="campaign" id="campaign-tunisia" />
          <input type="radio" name="campaign" id="campaign-sicily" />
          <input type="radio" name="campaign" id="campaign-france" />
          <input type="radio" name="campaign" id="campaign-bulge" />
          <input type="radio" name="campaign" id="campaign-germany" />

          <div className="campaign-tabs" role="group" aria-label="Choose a campaign">
            <label htmlFor="campaign-torch"><span>01</span>Torch</label>
            <label htmlFor="campaign-tunisia"><span>02</span>Tunisia</label>
            <label htmlFor="campaign-sicily"><span>03</span>Sicily</label>
            <label htmlFor="campaign-france"><span>04</span>France</label>
            <label htmlFor="campaign-bulge"><span>05</span>Bulge</label>
            <label htmlFor="campaign-germany"><span>06</span>Germany</label>
          </div>

          <div className="campaign-stage">
            <div className="campaign-map" aria-hidden="true">
              <div className="map-grid" />
              <div className="route route-west"><i /><i /><i /><i /><i /><i /></div>
              <span className="map-city casablanca">Casablanca</span>
              <span className="map-city tunis">Tunis</span>
              <span className="map-city palermo">Palermo</span>
              <span className="map-city avranches">Avranches</span>
              <span className="map-city bastogne">Bastogne</span>
              <span className="map-city pilsen">Pilsen</span>
            </div>

            <article className="campaign-panel torch-panel">
              <p className="op-code">OPERATION / TORCH</p><h3>Morocco</h3><time>8—11 NOV 1942</time>
              <p>Patton commanded the Western Task Force, landing around Casablanca in the first major U.S. offensive of the European war.</p>
              <dl><div><dt>Problem</dt><dd>Amphibious assault, uncertain French resistance</dd></div><div><dt>Result</dt><dd>Casablanca secured; a combat reputation begins</dd></div></dl>
            </article>
            <article className="campaign-panel tunisia-panel">
              <p className="op-code">FORMATION / II CORPS</p><h3>Tunisia</h3><time>MAR—APR 1943</time>
              <p>Assigned after the Kasserine defeat, Patton tightened standards and pushed II Corps back onto the offensive at Gafsa and El Guettar.</p>
              <dl><div><dt>Problem</dt><dd>Confidence, coordination, readiness</dd></div><div><dt>Result</dt><dd>A rehabilitated corps passed to Omar Bradley</dd></div></dl>
            </article>
            <article className="campaign-panel sicily-panel">
              <p className="op-code">OPERATION / HUSKY</p><h3>Sicily</h3><time>10 JUL—17 AUG 1943</time>
              <p>Seventh Army landed, defended the Allied flank, then struck west to Palermo and east to Messina. Axis forces escaped across the strait.</p>
              <dl><div><dt>Strength</dt><dd>Speed, improvisation, naval fire support</dd></div><div><dt>Shadow</dt><dd>Coalition friction and the hospital assaults</dd></div></dl>
            </article>
            <article className="campaign-panel france-panel">
              <p className="op-code">OPERATION / COBRA EXPLOITATION</p><h3>France</h3><time>1 AUG—SEP 1944</time>
              <p>Third Army became operational after the Normandy breakout and raced through Avranches into Brittany and east across France.</p>
              <dl><div><dt>Method</dt><dd>Bypass, encircle, keep moving</dd></div><div><dt>Constraint</dt><dd>Fuel, ports, stretched supply lines</dd></div></dl>
            </article>
            <article className="campaign-panel bulge-panel">
              <p className="op-code">COUNTERSTROKE / ARDENNES</p><h3>Bastogne</h3><time>19—26 DEC 1944</time>
              <p>Third Army disengaged from its eastern attack, wheeled major forces north, and opened a corridor to Bastogne when 4th Armored made contact.</p>
              <dl><div><dt>Distance</dt><dd>Roughly 125 winter road miles for 4th Armored</dd></div><div><dt>Truth</dt><dd>Relief—not rescue; the defenders never stopped fighting</dd></div></dl>
            </article>
            <article className="campaign-panel germany-panel">
              <p className="op-code">FINAL DRIVE / CENTRAL EUROPE</p><h3>Germany</h3><time>MAR—8 MAY 1945</time>
              <p>Third Army crossed the Rhine at Oppenheim, drove through Germany, entered Austria and Czechoslovakia, and reached Pilsen before the halt.</p>
              <dl><div><dt>Advance</dt><dd>Rhine → Bavaria → Austria → Pilsen</dd></div><div><dt>Encounter</dt><dd>Ohrdruf revealed the machinery of Nazi mass murder</dd></div></dl>
            </article>
          </div>
        </div>
        <div className="campaign-source"><Source href={sources.thirdArmy} label="Third Army narrative" /></div>

        <div className="deep-files">
          <div className="deep-files-title">
            <span>EXPERT LAYER</span><strong>OPEN THE OPERATIONAL FILES</strong>
          </div>
          <details>
            <summary><span>01</span><strong>Lorraine: where speed met friction</strong><i>+</i></summary>
            <p>
              The August pursuit did not continue forever. In September, fuel shortages, rain, German recovery,
              the fortress belt around Metz, and shifting Allied priorities slowed Third Army. Victory at Arracourt
              showcased mobile combined arms; the costly failure to take Fort Driant by direct assault showed that
              Patton’s army was far less comfortable in a fortified, attritional fight.
            </p>
          </details>
          <details>
            <summary><span>02</span><strong>Tempo was an information system</strong><i>+</i></summary>
            <p>
              Patton’s speed was not simply a demand to drive faster. Forward reconnaissance, disciplined radio use,
              staff estimates, deception, traffic control, maintenance, and rapid decisions let Third Army exploit
              information before the enemy could rebuild a coherent picture.
            </p>
          </details>
          <details>
            <summary><span>03</span><strong>The numbers require footnotes</strong><i>+</i></summary>
            <p>
              Third Army’s final claims became part of the legend, but prisoner and casualty totals differ among
              wartime reports, provost records, and later histories. The safest conclusion is comparative: the army
              covered extraordinary distance and processed enormous surrenders, while exact totals depend on what,
              where, and when a recorder counted.
            </p>
          </details>
          <Source href={sources.operationalArt} label="Operational analysis" />
        </div>
      </section>

      <section className="bastogne-section" aria-labelledby="bastogne-title">
        <div className="bastogne-map-wrap">
          <Image
            src={assetPath("/archive/bastogne-map.jpg")}
            alt="Official U.S. Army map of the Bastogne defensive perimeter, December 24, 1944"
            width={1000}
            height={890}
            unoptimized
          />
          <div className="map-vignette" />
          <span className="map-stamp">MAP 4 / BASTOGNE / 24 DEC 44</span>
        </div>
        <div className="bastogne-copy">
          <p className="section-code">DECISIVE MOMENT / WINTER 1944</p>
          <h2 id="bastogne-title">The turn north</h2>
          <p className="lead">
            Patton’s staff had already studied northward options. At the December 19 conference,
            he said three divisions could attack in two days. The counterstroke began on the 22nd;
            the corridor opened on the 26th.
          </p>
          <div className="turn-sequence" aria-label="Sequence of the Bastogne counterattack">
            <div><time>16 DEC</time><span>German offensive erupts</span></div>
            <div><time>19 DEC</time><span>Eisenhower’s Verdun conference</span></div>
            <div><time>22 DEC</time><span>Third Army attacks north</span></div>
            <div><time>26 DEC</time><span>4th Armored reaches Bastogne</span></div>
          </div>
          <div className="correction-box">
            <span>LEGEND CHECK</span>
            <p>
              Patton did not single-handedly “save” Bastogne. The 101st Airborne, Combat Command B of
              the 10th Armored Division, artillery, engineers, and scattered units held the perimeter.
              Creighton Abrams’s tankers opened a ground corridor; brutal fighting continued.
            </p>
          </div>
          <Source href={sources.bastogne} label="Official Army history" />
        </div>
      </section>

      <section className="army-section" aria-labelledby="army-title">
        <div className="army-heading">
          <p className="section-code">THE SCALE / NEVER ONE MAN</p>
          <h2 id="army-title">An army moved with him.</h2>
          <p>
            Patton set tempo and direction. Hundreds of thousands made movement possible—tank crews,
            infantry, engineers, medics, mechanics, artillerymen, airmen, clerks, and truck drivers.
          </p>
        </div>
        <div className="army-stats">
          <article><strong>281</strong><span>days of continuous combat claimed in Third Army’s final order</span></article>
          <article><strong>8</strong><span>major campaigns under Patton’s Third Army command</span></article>
          <article><strong>125 mi</strong><span>the 4th Armored winter road movement toward Bastogne</span></article>
          <article><strong>82,000+</strong><span>square miles claimed liberated or captured in the final order</span></article>
        </div>
        <p className="stats-note">Wartime and postwar tallies vary by counting method; these are presented as reported figures, not immutable measurements.</p>

        <div className="people-grid">
          <article className="people-feature">
            <p className="eyebrow">THE BLACK PANTHERS</p>
            <h3>761st Tank Battalion</h3>
            <p>
              The first African American tank unit committed to combat joined Third Army in late 1944,
              fought through entrenched racism and enemy fire, and served in 183 days of combat across Europe.
              Its story makes a necessary correction to any “great man” version of the war.
            </p>
            <Source href={sources.blackPanthers} label="Unit history" />
          </article>
          <article>
            <p className="eyebrow">THE SUPPLY LINE</p>
            <h3>Red Ball Express</h3>
            <p>
              Convoys manned largely by African American soldiers drove fuel and ammunition east.
              When supply failed to match pursuit, even Patton stopped.
            </p>
            <Source href={sources.redBall} label="Logistics history" />
          </article>
          <article>
            <p className="eyebrow">THE AIR-GROUND TEAM</p>
            <h3>XIX Tactical Air Command</h3>
            <p>
              Otto Weyland’s airmen worked with Third Army, attacking transport and strongpoints while
              reconnaissance helped the ground advance see beyond the horizon.
            </p>
          </article>
        </div>
      </section>

      <section className="record-section" id="record" aria-labelledby="record-title">
        <div className="record-heading">
          <p className="section-code">THE WHOLE RECORD / NO PEDESTAL</p>
          <h2 id="record-title">Great command does not<br />erase grave failure.</h2>
          <p>
            Patton’s flaws were not charming rough edges. They harmed people, distorted judgment,
            and at times endangered his career and his troops.
          </p>
        </div>

        <div className="record-cases">
          <article className="case-file">
            <header><span>CASE 01</span><time>AUG 3 &amp; 10 · 1943</time></header>
            <h3>The hospital assaults</h3>
            <p>
              In two separate Sicilian hospitals, Patton struck and berated soldiers whose illnesses
              included battle fatigue. Their condition was real; his conduct was an abuse of authority.
              Eisenhower’s rebuke and forced apologies followed before the story became public.
            </p>
            <p className="verdict"><span>ASSESSMENT</span> A failure of empathy, discipline, and command climate.</p>
            <Source href={sources.wwii} />
          </article>

          <article className="case-file">
            <header><span>CASE 02</span><time>JUL 14 · 1943</time></header>
            <h3>Biscari and command language</h3>
            <p>
              U.S. soldiers killed prisoners near Biscari, Sicily. At one trial, the defense invoked
              Patton’s pre-invasion rhetoric. Investigators did not find a literal order to kill prisoners,
              but the case shows how a commander’s words can travel farther than intended.
            </p>
            <p className="verdict"><span>ASSESSMENT</span> Aggressive rhetoric carries legal and moral consequences.</p>
            <Source href={sources.biscari} label="Army legal history" />
          </article>

          <article className="case-file case-baum">
            <header><span>CASE 03</span><time>MAR 26 · 1945</time></header>
            <h3>Task Force Baum</h3>
            <p>
              Patton sent a small armored force deep behind German lines toward a POW camp believed to hold
              his son-in-law. The raid failed: an Army account lists 304 men, 26 killed, only 35 returning,
              with the rest captured and every vehicle lost or destroyed.
            </p>
            <p className="verdict"><span>ASSESSMENT</span> A poorly resourced gamble compromised by a personal conflict.</p>
            <Source href={sources.baum} label="Army staff ride" />
          </article>

          <article className="case-file case-postwar">
            <header><span>CASE 04</span><time>SEP—OCT · 1945</time></header>
            <h3>Occupation and prejudice</h3>
            <p>
              As military governor in Bavaria, Patton resisted parts of denazification policy and compared
              ordinary Nazi Party membership to routine political affiliation. His private diary used openly
              antisemitic and racist language about Jewish displaced persons. He was removed from Third Army
              and assigned to Fifteenth Army.
            </p>
            <p className="verdict"><span>ASSESSMENT</span> Operational brilliance did not confer moral clarity.</p>
            <Source href={sources.postwar} label="Read the 1945 diary" />
          </article>
        </div>

        <div className="diary-strip">
          <div>
            <p className="eyebrow">PRIMARY SOURCE / HANDLE WITH CARE</p>
            <h3>The diaries are the unfiltered man.</h3>
            <p>
              Patton’s wartime notebooks record plans, fears, vanity, perceptive self-criticism, profanity,
              and disturbing prejudice. They are indispensable because they resist a simple verdict.
            </p>
            <Source href={sources.diaries} label="Explore 3,281 transcribed pages" />
          </div>
          <figure>
            <Image
              src={assetPath("/archive/patton-diary-1945.jpg")}
              alt="A typed and annotated page from Patton's 1945 diary"
              width={700}
              height={890}
              unoptimized
            />
            <figcaption>LIBRARY OF CONGRESS · PATTON PAPERS · 1945</figcaption>
          </figure>
        </div>
      </section>

      <section className="endgame" aria-labelledby="endgame-title">
        <figure className="endgame-photo">
          <Image
            src={assetPath("/archive/patton-bridge.jpg")}
            alt="Patton inspecting a pontoon bridge during the advance through Europe"
            width={575}
            height={752}
            unoptimized
          />
          <figcaption>BRIDGE INSPECTION · 1944 / U.S. ARMY</figcaption>
        </figure>
        <div className="endgame-copy">
          <p className="section-code">THE LAST ADVANCE / 1945</p>
          <h2 id="endgame-title">Victory—and what<br />victory uncovered.</h2>
          <p className="lead">
            Third Army crossed the Rhine at Oppenheim in March and drove into central Germany.
            On April 4, its soldiers liberated Ohrdruf, a Buchenwald subcamp—the first concentration
            camp liberated by U.S. troops.
          </p>
          <p>
            Patton toured Ohrdruf with Eisenhower and Bradley on April 12. He ordered nearby German civilians
            to see what had been done in their name. The encounter belongs in his story beside his postwar
            prejudice because history rarely gives us clean, comfortable people.
          </p>
          <Source href={sources.wwii} label="Ohrdruf record" />
        </div>
        <div className="final-order">
          <span>MAY 1945</span>
          <p>
            Third Army reached Austria and Pilsen, Czechoslovakia. Germany surrendered on May 8.
            Patton’s 281-day European campaign was over.
          </p>
        </div>
      </section>

      <section className="death-section" aria-labelledby="death-title">
        <div className="death-copy">
          <p className="section-code">CODA / HEIDELBERG</p>
          <time>21 · XII · 1945</time>
          <h2 id="death-title">The warrior dies<br />after the war.</h2>
          <p>
            On December 9, Patton’s Cadillac collided with an Army truck near Mannheim. A broken neck
            left him paralyzed. He died twelve days later at Heidelberg, age sixty, and was buried on
            Christmas Eve at the Luxembourg American Cemetery among soldiers of Third Army.
          </p>
          <div className="inline-sources">
            <Source href={sources.death} label="Final days" />
            <Source href={sources.grave} label="Luxembourg cemetery" />
          </div>
        </div>
        <figure className="death-photo">
          <Image
            src={assetPath("/archive/patton-accident.jpg")}
            alt="Patton's damaged Cadillac after the December 1945 collision"
            width={568}
            height={674}
            unoptimized
          />
          <figcaption>THE ACCIDENT SCENE · 9 DEC 1945</figcaption>
        </figure>
      </section>

      <section className="legacy-section" id="legacy" aria-labelledby="legacy-title">
        <div className="legacy-intro">
          <p className="section-code">AFTERLIFE / HISTORY BECOMES MEMORY</p>
          <h2 id="legacy-title">Patton became<br />three different men.</h2>
        </div>
        <div className="three-pattons">
          <article>
            <span className="roman">I</span>
            <h3>The commander</h3>
            <p>
              A master of pursuit, preparation, morale, and operational tempo—most effective when a front
              had opened and movement could compound enemy collapse.
            </p>
          </article>
          <article>
            <span className="roman">II</span>
            <h3>The self-creation</h3>
            <p>
              Helmet, pistols, tailored uniform, theatrical speeches: a deliberately built persona intended
              to make an army believe speed and victory were normal.
            </p>
          </article>
          <article>
            <span className="roman">III</span>
            <h3>The movie</h3>
            <p>
              George C. Scott’s 1970 performance fused the first two into an indelible folk hero.
              The film won seven Academy Awards—and became many people’s first, and only, Patton.
            </p>
          </article>
        </div>

        <div className="movie-record">
          <div className="movie-title">
            <span>1970</span><strong>PATTON</strong><small>THE FILM / THE RECORD</small>
          </div>
          <div className="movie-comparisons">
            <article><span>ON SCREEN</span><p>The opening speech looks like one event.</p><span>IN THE RECORD</span><p>It is a composite drawn from multiple speeches.</p></article>
            <article><span>ON SCREEN</span><p>The lone genius bends battle by force of personality.</p><span>IN THE RECORD</span><p>Staff work, logistics, air support, and subordinate initiative made speed possible.</p></article>
            <article><span>ON SCREEN</span><p>The contradiction is the drama.</p><span>IN THE RECORD</span><p>The contradictions were real—and their human costs were not cinematic texture.</p></article>
          </div>
          <div className="inline-sources">
            <Source href={sources.film} label="AFI catalog" />
            <Source href={sources.filmLegacy} label="History vs. myth" />
          </div>
        </div>

        <blockquote className="legacy-verdict">
          <p>
            “The truth is better than fiction” is the right way to remember Patton—not smaller than the legend,
            but more disciplined, more collective, more troubling, and far more interesting.
          </p>
          <cite>Interpretive synthesis, after the archival record</cite>
        </blockquote>
      </section>

      <section className="sources-section" id="sources" aria-labelledby="sources-title">
        <div className="sources-heading">
          <p className="section-code">READING ROOM / OPEN THE FILES</p>
          <h2 id="sources-title">Go beyond this dossier.</h2>
          <p>
            The strongest Patton story is the one you can interrogate. Start with his own words,
            then test them against unit histories, institutional scholarship, and the experience of soldiers.
          </p>
        </div>
        <div className="source-library">
          <a href={sources.diaries} target="_blank" rel="noreferrer"><span>PRIMARY SOURCES</span><strong>Patton Papers: Diaries, 1910—1945</strong><small>Library of Congress · digitized and transcribed</small><i>↗</i></a>
          <a href={sources.thirdArmy} target="_blank" rel="noreferrer"><span>UNIT HISTORY</span><strong>Third Army in World War II</strong><small>U.S. Army Central · official narrative and timeline</small><i>↗</i></a>
          <a href={sources.bastogne} target="_blank" rel="noreferrer"><span>CAMPAIGN HISTORY</span><strong>The Ardennes: Battle of the Bulge</strong><small>U.S. Army Center of Military History</small><i>↗</i></a>
          <a href={sources.wwii} target="_blank" rel="noreferrer"><span>BIOGRAPHY</span><strong>General George S. Patton</strong><small>The National WWII Museum</small><i>↗</i></a>
          <a href={sources.baum} target="_blank" rel="noreferrer"><span>CASE STUDY</span><strong>Task Force Baum Staff Ride</strong><small>U.S. Army · decisions, losses, controversy</small><i>↗</i></a>
          <a href={sources.blackPanthers} target="_blank" rel="noreferrer"><span>THE SOLDIERS</span><strong>761st Tank Battalion</strong><small>U.S. Army · 183 days in combat</small><i>↗</i></a>
        </div>
        <p className="method-note">
          <strong>Editorial method.</strong> Dates and career milestones follow the Library of Congress chronology.
          Campaign claims are checked against Army histories and museum scholarship. Disputed or variable figures
          are identified as reported totals. Heroic language is treated as interpretation, not evidence.
        </p>
      </section>

      <footer>
        <div className="footer-mark"><Image src={assetPath("/favicon.svg")} alt="Third Army insignia" width={54} height={54} unoptimized /><div><strong>PATTON</strong><span>THE VELOCITY OF COMMAND</span></div></div>
        <p>
          An independent educational experience. Archival photographs are U.S. government public-domain works
          accessed through Wikimedia Commons, the Library of Congress, and official Army histories. Third Army insignia is public domain.
        </p>
        <a href="#top">Return to top ↑</a>
      </footer>
    </main>
  );
}
