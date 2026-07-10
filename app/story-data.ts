export type SourceKind =
  | "Primary source"
  | "Official history"
  | "Museum"
  | "Legal history"
  | "Film record"
  | "Moving images"
  | "Sound recording";

export type SourceRecord = {
  id: string;
  kind: SourceKind;
  title: string;
  publisher: string;
  href: string;
  supports: string;
  limitation?: string;
};

export type ChapterMeta = {
  id: string;
  number: string;
  short: string;
  label: string;
  years: string;
};

export type TimelineCategory =
  | "formation"
  | "combat"
  | "command"
  | "controversy"
  | "legacy";

export type TimelineEvent = {
  id: string;
  year: number;
  date: string;
  category: TimelineCategory;
  title: string;
  summary: string;
  sourceId: string;
};

export type Campaign = {
  id: "torch" | "tunisia" | "sicily" | "france" | "lorraine" | "germany";
  label: string;
  dates: string;
  place: string;
  problem: string;
  method: string;
  result: string;
  cost: string;
  sourceId: string;
};

export type ArtifactRecord = {
  id: string;
  name: string;
  date: string;
  mark: string;
  significance: string;
  record: string;
  provenance: string;
  sourceId: string;
  image?: string;
  imageAlt?: string;
};

export const chapters: ChapterMeta[] = [
  { id: "inheritance", number: "01", short: "Inheritance", label: "The ancestors in the room", years: "1885—1903" },
  { id: "officer", number: "02", short: "The officer", label: "Building the officer", years: "1903—1914" },
  { id: "mexico", number: "03", short: "Mexico", label: "Speed enters the story", years: "1914—1916" },
  { id: "tanks", number: "04", short: "The Tank Corps", label: "Into the tank", years: "1917—1919" },
  { id: "apprenticeship", number: "05", short: "Apprenticeship", label: "The twenty-year rehearsal", years: "1920—1939" },
  { id: "armored-force", number: "06", short: "Armored force", label: "Making an armored army", years: "1940—1942" },
  { id: "mediterranean", number: "07", short: "Mediterranean", label: "Victory, rivalry, abuse", years: "1942—1943" },
  { id: "third-army", number: "08", short: "Third Army", label: "The ghost and the machine", years: "1944" },
  { id: "victory", number: "09", short: "The turn north", label: "Ardennes to victory", years: "1944—1945" },
  { id: "after", number: "10", short: "After the guns", label: "The contested afterlife", years: "1945—NOW" },
];

export const sources: SourceRecord[] = [
  {
    id: "loc-timeline",
    kind: "Primary source",
    title: "George S. Patton, 1885–1945: Chronology",
    publisher: "Library of Congress",
    href: "https://www.loc.gov/collections/george-s-patton-diaries/articles-and-essays/timeline/",
    supports: "Dates, postings, education, marriage, commands, promotions, and death.",
  },
  {
    id: "loc-papers",
    kind: "Primary source",
    title: "George S. Patton Papers",
    publisher: "Library of Congress",
    href: "https://findingaids.loc.gov/repositories/19/resources/2299",
    supports: "Family letters, diaries, speeches, maps, photographs, military papers, and writings.",
    limitation: "Only part of the collection is digitized; item-level rights and transcription still require checking.",
  },
  {
    id: "nara-file",
    kind: "Primary source",
    title: "Official Military Personnel File: George S. Patton",
    publisher: "National Archives",
    href: "https://catalog.archives.gov/id/57302258",
    supports: "The official service record, assignments, promotions, awards, and administrative actions.",
  },
  {
    id: "museum",
    kind: "Museum",
    title: "The Patton Collection",
    publisher: "General George Patton Museum of Leadership",
    href: "https://generalpatton.org/exhibits/",
    supports: "Surviving personal objects including Olympic sabers, revolvers, journals, letters, and the 1938 Cadillac.",
    limitation: "The Foundation website is not the U.S. Army museum and its photographs are not presumed reusable.",
  },
  {
    id: "olympics",
    kind: "Official history",
    title: "Patton and the Modern Pentathlon",
    publisher: "U.S. Army",
    href: "https://www.army.mil/article/185645/patton_receives_union_internationale_de_pentathlon_moderne_hof_induction",
    supports: "The 1912 event, fifth-place finish, disputed shooting score, and later recognition.",
  },
  {
    id: "mexican-expedition",
    kind: "Official history",
    title: "The Mexican Expedition, 1916–1917",
    publisher: "U.S. Army Center of Military History",
    href: "https://history.army.mil/portals/143/Images/Publications/catalog/77-1.pdf",
    supports: "The Punitive Expedition, automobile patrol, San Miguel Ranch fight, and Pershing’s command.",
  },
  {
    id: "mexico-photo",
    kind: "Primary source",
    title: "Field headquarters near Casas Grandes",
    publisher: "Library of Congress",
    href: "https://www.loc.gov/item/95510043/",
    supports: "A 1916 group portrait including Pershing and Lieutenant Patton.",
  },
  {
    id: "meuse",
    kind: "Primary source",
    title: "Patton diary on the eve of Meuse–Argonne",
    publisher: "Library of Congress",
    href: "https://www.loc.gov/exhibitions/world-war-i-american-experiences/about-this-exhibition/over-there/meuse-argonne/eve-of-the-offensive/",
    supports: "Patton’s Tank Corps experience and September 1918 diary record.",
  },
  {
    id: "bonus-army",
    kind: "Official history",
    title: "The 1932 Bonus Army",
    publisher: "National Park Service",
    href: "https://www.nps.gov/articles/the-1932-bonus-army.htm",
    supports: "The eviction of veterans and Patton’s role as a 3rd Cavalry executive officer.",
  },
  {
    id: "maneuvers",
    kind: "Official history",
    title: "The U.S. Army GHQ Maneuvers of 1941",
    publisher: "U.S. Army Center of Military History",
    href: "https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/U%20Pdf/CMH_Pub_70-41-1.pdf",
    supports: "Large-scale maneuver doctrine, logistical problems, and Patton’s armored command.",
  },
  {
    id: "desert",
    kind: "Official history",
    title: "Patton’s World War II Training Ground in the Mojave",
    publisher: "National Park Service",
    href: "https://www.nps.gov/articles/pattonmojave.htm",
    supports: "The Desert Training Center’s creation, scale, harshness, and lasting landscape effects.",
  },
  {
    id: "wwii-biography",
    kind: "Museum",
    title: "General George S. Patton in World War II",
    publisher: "The National WWII Museum",
    href: "https://www.nationalww2museum.org/war/articles/general-george-s-patton-world-war-ii",
    supports: "Torch, Tunisia, Sicily, Fortitude, Third Army, controversies, and command legacy.",
  },
  {
    id: "sicily",
    kind: "Official history",
    title: "Sicily and the Surrender of Italy",
    publisher: "U.S. Army Center of Military History",
    href: "https://history.army.mil/Publications/Publications-Catalog/Sicily-and-the-Surrender-of-Italy/",
    supports: "Coalition operations, Palermo, Messina, Axis evacuation, and campaign context.",
  },
  {
    id: "biscari",
    kind: "Legal history",
    title: "The Biscari Massacre",
    publisher: "The Army Lawyer",
    href: "https://tjaglcs.army.mil/Periodicals/The-Army-Lawyer/tal-2020-issue-5/Post/4637",
    supports: "Two prisoner-killing episodes, court outcomes, and the command-language dispute.",
  },
  {
    id: "third-army",
    kind: "Official history",
    title: "Third Army in World War II",
    publisher: "U.S. Army Central",
    href: "https://www.usarcent.army.mil/About/History/Extended/sa/D/source/editors/ust/1695230637647582/usg/AOvVaw3Zf05c9k_qYkL98lRsMaUi/",
    supports: "Third Army activation, pursuit, campaigns, staff, and final reported totals.",
    limitation: "Victory-order figures are wartime claims and vary by counting method.",
  },
  {
    id: "lorraine",
    kind: "Official history",
    title: "The Lorraine Campaign",
    publisher: "U.S. Army Center of Military History",
    href: "https://history.army.mil/Publications/Publications-Catalog/The-Lorraine-Campaign/",
    supports: "Fuel, ammunition, weather, terrain, German recovery, Metz, Arracourt, and Fort Driant.",
  },
  {
    id: "ardennes",
    kind: "Official history",
    title: "The Ardennes: Battle of the Bulge",
    publisher: "U.S. Army Center of Military History",
    href: "https://www.ibiblio.org/hyperwar/USA/USA-E-Ardennes/USA-E-Ardennes-19.html",
    supports: "The Verdun conference, Third Army turn, Bastogne corridor, and wider battle.",
  },
  {
    id: "761st",
    kind: "Official history",
    title: "The 761st Tank Battalion",
    publisher: "U.S. Army",
    href: "https://www.army.mil/article/181586",
    supports: "The Black Panthers’ 183 days in combat and service in Patton’s Third Army.",
  },
  {
    id: "baum",
    kind: "Official history",
    title: "Task Force Baum Staff Ride",
    publisher: "U.S. Army",
    href: "https://www.army.mil/article/185124/staff_ride_gives_company_command_teams_opportunity_to_shine",
    supports: "The Hammelburg raid, losses, planning failures, and personal conflict of interest.",
  },
  {
    id: "postwar-diary",
    kind: "Primary source",
    title: "Patton diary, September–December 1945",
    publisher: "Library of Congress",
    href: "https://www.loc.gov/resource/mss35634.00313/?st=gallery",
    supports: "Occupation concerns, displaced persons, antisemitic and racist private language, and final months.",
    limitation: "The diary reveals worldview but was not itself the public trigger for removal from Third Army.",
  },
  {
    id: "occupation",
    kind: "Official history",
    title: "The Occupation of Germany: The Upper Echelons",
    publisher: "U.S. Army Center of Military History",
    href: "https://webdoc.sub.gwd.de/ebook/p/2005/CMH_2/www.army.mil/cmh-pg/books/wwii/occ-gy/ch21.htm",
    supports: "Denazification administration, the September press conference, and the command change.",
  },
  {
    id: "funeral",
    kind: "Primary source",
    title: "Report on the Funeral of General Patton",
    publisher: "National Archives",
    href: "https://text-message.blogs.archives.gov/2015/12/21/the-funeral-of-general-george-s-patton-jr/",
    supports: "The December 24, 1945 funeral and burial ceremony.",
  },
  {
    id: "grave",
    kind: "Official history",
    title: "Patton at Luxembourg American Cemetery",
    publisher: "American Battle Monuments Commission",
    href: "https://www.abmc.gov/news-events/news/general-george-s-patton-jr-buried-luxembourg-american-cemetery/",
    supports: "Accident, death, burial wishes, original grave, and later relocation within the cemetery.",
  },
  {
    id: "film",
    kind: "Film record",
    title: "Patton (1970)",
    publisher: "AFI Catalog",
    href: "https://catalog.afi.com/Film/23463-PATTON",
    supports: "Production history and the film’s shaping of popular memory.",
  },
  {
    id: "newsreel-bulge",
    kind: "Moving images",
    title: "United News: Battle of the Bulge & Bastogne, December 1944",
    publisher: "Internet Archive",
    href: "https://archive.org/details/ARC-39153",
    supports: "Contemporary film of the Ardennes fighting, aerial resupply, and the Bastogne relief.",
    limitation: "A wartime government newsreel: the footage is primary evidence, but the narration is period propaganda and should be heard critically.",
  },
  {
    id: "newsreel-funeral",
    kind: "Moving images",
    title: "United News: General Patton Laid to Rest in Luxembourg",
    publisher: "Internet Archive",
    href: "https://archive.org/details/GeneralPattonLaidToRest",
    supports: "Film of the Heidelberg hospital, the funeral procession, and the burial at Hamm.",
  },
  {
    id: "la-speech",
    kind: "Sound recording",
    title: "Radio recording: Patton speaks in Los Angeles, 1945",
    publisher: "Internet Archive",
    href: "https://archive.org/details/GeneralGeorgeS.PattonSpeechLosAngelesMay1945",
    supports: "Patton’s own surviving voice, recorded live from local radio during the 1945 homecoming ceremony he shared with General Doolittle.",
    limitation: "A rough off-air recording of a public ceremony; audio quality is poor and the archive’s catalog dating is imprecise.",
  },
  {
    id: "society-recordings",
    kind: "Sound recording",
    title: "The Patton Society recordings collection",
    publisher: "Patton Society Research Library",
    href: "http://general-george-patton-research-library.free.nf/sounds.html",
    supports: "A catalog of surviving Patton broadcasts—Messina 1943, VE-Day, Boston, Los Angeles—and the chain of staged performances of “the Speech” from Edward G. Robinson in 1945 to George C. Scott in 1970.",
    limitation: "A private collector’s site: use it as a listening index. The vintage broadcast recordings are not confirmed public domain and are linked, not copied, here.",
  },
  {
    id: "big-picture",
    kind: "Moving images",
    title: "The Big Picture: The General George S. Patton Story (1963)",
    publisher: "U.S. Army via Wikimedia Commons",
    href: "https://commons.wikimedia.org/wiki/File:The_Big_Picture_-_The_General_George_S._Patton_Story_c3MEt7xcvso.webm",
    supports: "A public-domain Army television documentary with extensive wartime footage of Patton and Third Army.",
    limitation: "An official Army production from 1963: valuable footage inside an institutional, celebratory frame.",
  },
];

export const sourceById = Object.fromEntries(sources.map((source) => [source.id, source])) as Record<string, SourceRecord>;

export const timeline: TimelineEvent[] = [
  { id: "born", year: 1885, date: "11 NOV 1885", category: "formation", title: "Born in San Gabriel", summary: "George Smith Patton Jr. entered a prosperous California family that treated military ancestry as a living inheritance.", sourceId: "loc-timeline" },
  { id: "vmi", year: 1903, date: "1903—1904", category: "formation", title: "One year at VMI", summary: "He began formal military education in Virginia before transferring to West Point.", sourceId: "loc-timeline" },
  { id: "west-point", year: 1909, date: "11 JUN 1909", category: "formation", title: "Graduates West Point", summary: "After repeating his first year because of academic difficulty, he graduated and joined the cavalry.", sourceId: "nara-file" },
  { id: "marriage", year: 1910, date: "26 MAY 1910", category: "formation", title: "Marries Beatrice Ayer", summary: "Beatrice became confidante, correspondent, archivist, and the private audience for his public ambitions.", sourceId: "loc-papers" },
  { id: "olympics", year: 1912, date: "JUL 1912", category: "formation", title: "Fifth at Stockholm", summary: "Patton competed in the first Olympic modern pentathlon; a disputed pistol score became part of his personal legend.", sourceId: "olympics" },
  { id: "saber", year: 1913, date: "1913", category: "formation", title: "The Model 1913 saber", summary: "After study at Saumur, his thrusting cavalry saber was adopted by the Army—an object poised between horse warfare and mechanization.", sourceId: "museum" },
  { id: "mexico-event", year: 1916, date: "14 MAY 1916", category: "combat", title: "Automobiles at San Miguel Ranch", summary: "A fifteen-man patrol in three touring cars fought men associated with Pancho Villa, including Julián Cárdenas.", sourceId: "mexican-expedition" },
  { id: "tank-corps", year: 1917, date: "10 NOV 1917", category: "command", title: "Joins the Tank Corps", summary: "Patton left cavalry for a weapon whose real challenge was organizational: crews, fuel, maintenance, artillery, infantry, and communications.", sourceId: "meuse" },
  { id: "wounded", year: 1918, date: "26 SEP 1918", category: "combat", title: "Wounded near Cheppy", summary: "During Meuse–Argonne, Patton was shot while moving forward. Sergeant Joe Angelo protected and helped recover him.", sourceId: "meuse" },
  { id: "bonus", year: 1932, date: "28 JUL 1932", category: "controversy", title: "The Bonus Army eviction", summary: "As 3rd Cavalry executive officer, Patton participated in the forceful removal of World War I veterans from Washington.", sourceId: "bonus-army" },
  { id: "surprise", year: 1937, date: "1937", category: "formation", title: "Writes on surprise", summary: "His study considered a Japanese surprise attack on Hawaii, evidence of rigorous scenario work—not a precise prophecy of Pearl Harbor.", sourceId: "loc-papers" },
  { id: "armored", year: 1940, date: "15 JUL 1940", category: "command", title: "The Armored Force", summary: "Promoted into the new armored establishment, he helped turn decades of study into large-scale training.", sourceId: "maneuvers" },
  { id: "dtc", year: 1942, date: "30 APR 1942", category: "command", title: "Desert Training Center opens", summary: "At Camp Young and across the Mojave, soldiers and equipment were tested against heat, dust, distance, and breakdown.", sourceId: "desert" },
  { id: "torch", year: 1942, date: "8 NOV 1942", category: "combat", title: "Operation Torch", summary: "Patton’s Western Task Force landed around Casablanca in America’s first major European-theater offensive.", sourceId: "wwii-biography" },
  { id: "ii-corps", year: 1943, date: "6 MAR 1943", category: "command", title: "Takes II Corps", summary: "Arriving after Kasserine, he restored standards and confidence during six weeks before Omar Bradley succeeded him.", sourceId: "wwii-biography" },
  { id: "sicily-event", year: 1943, date: "10 JUL—17 AUG 1943", category: "combat", title: "Sicily", summary: "Seventh Army captured Palermo and entered Messina as a major Axis evacuation across the strait concluded.", sourceId: "sicily" },
  { id: "assaults", year: 1943, date: "3 & 10 AUG 1943", category: "controversy", title: "Hospital assaults", summary: "Patton struck and berated Charles Kuhl and Paul Bennett in separate hospitals—an abuse of vulnerable soldiers that nearly ended his command career.", sourceId: "wwii-biography" },
  { id: "fortitude", year: 1944, date: "JAN—JUL 1944", category: "command", title: "A phantom army", summary: "His reputation became one signal in Fortitude’s larger deception system of agents, radio traffic, geography, and German assumptions.", sourceId: "wwii-biography" },
  { id: "third", year: 1944, date: "1 AUG 1944", category: "command", title: "Third Army becomes operational", summary: "After the Cobra breakout, the army drove through Avranches and exploited the open flank with extraordinary speed.", sourceId: "third-army" },
  { id: "lorraine-event", year: 1944, date: "SEP—DEC 1944", category: "combat", title: "Lorraine imposes friction", summary: "Fuel and ammunition, rain, terrain, German recovery, Metz, and Patton’s decisions turned pursuit into a hard campaign.", sourceId: "lorraine" },
  { id: "verdun", year: 1944, date: "19 DEC 1944", category: "command", title: "The Verdun conference", summary: "Patton promised a northward attack in two days because Oscar Koch and the Third Army staff had already studied the contingency.", sourceId: "ardennes" },
  { id: "bastogne-event", year: 1944, date: "26 DEC 1944", category: "combat", title: "The corridor opens", summary: "The 4th Armored Division reached Bastogne. The defenders had held; the corridor was narrow and the battle continued.", sourceId: "ardennes" },
  { id: "baum-event", year: 1945, date: "26—28 MAR 1945", category: "controversy", title: "Task Force Baum", summary: "A small force raided Hammelburg, where Patton’s son-in-law was held. It was destroyed as an effective formation.", sourceId: "baum" },
  { id: "ohrdruf", year: 1945, date: "4 & 12 APR 1945", category: "combat", title: "Ohrdruf", summary: "Third Army troops liberated the first Nazi concentration camp reached by U.S. forces; Patton toured it with Eisenhower and Bradley.", sourceId: "wwii-biography" },
  { id: "victory-event", year: 1945, date: "8 MAY 1945", category: "combat", title: "Victory in Europe", summary: "Third Army had reached Austria and Pilsen when Germany’s surrender became effective.", sourceId: "third-army" },
  { id: "removal", year: 1945, date: "22 SEP—5 OCT 1945", category: "controversy", title: "Occupation and removal", summary: "Weak denazification and a disastrous press conference precipitated removal; his private diary separately exposes vicious prejudice.", sourceId: "occupation" },
  { id: "death", year: 1945, date: "9—24 DEC 1945", category: "legacy", title: "Accident, death, burial", summary: "A road collision left Patton paralyzed. He died twelve days later and was buried among American war dead at Luxembourg.", sourceId: "grave" },
  { id: "film-event", year: 1970, date: "4 FEB 1970", category: "legacy", title: "Patton becomes a movie", summary: "George C. Scott’s performance fused commander and self-created persona into the image millions remember.", sourceId: "film" },
];

export const campaigns: Campaign[] = [
  { id: "torch", label: "Torch", dates: "8—11 NOV 1942", place: "Morocco", problem: "Land an untested American force against uncertain Vichy French resistance.", method: "Three landing groups converged on Casablanca while command navigated political and coalition uncertainty.", result: "Casablanca was secured and Patton gained his first high-command combat experience.", cost: "The operation exposed amphibious confusion and the moral ambiguity of fighting French forces.", sourceId: "wwii-biography" },
  { id: "tunisia", label: "Tunisia", dates: "6 MAR—15 APR 1943", place: "II Corps", problem: "Restore confidence, readiness, and coordination after the Kasserine defeat.", method: "Patton enforced standards and pushed the corps forward while Bradley prepared to take over.", result: "II Corps recovered; Bradley led it through the final Tunisian battles.", cost: "The familiar claim that Patton personally ‘saved North Africa’ erases other commanders and the campaign’s chronology.", sourceId: "wwii-biography" },
  { id: "sicily", label: "Sicily", dates: "10 JUL—17 AUG 1943", place: "Seventh Army", problem: "Protect the Allied flank, then exploit west and east across difficult terrain.", method: "Amphibious movement, naval gunfire, and aggressive ground maneuver carried Seventh Army to Palermo and Messina.", result: "The island fell, but roughly 60,000 German troops escaped across the strait.", cost: "Hospital assaults, Biscari, coalition rivalry, and prisoner killings shadowed the victory.", sourceId: "sicily" },
  { id: "france", label: "Pursuit", dates: "1 AUG—31 AUG 1944", place: "France", problem: "Exploit the Cobra breakout before German forces could rebuild a line.", method: "Reconnaissance, road control, staff tempo, air support, maintenance, and subordinate initiative kept columns moving.", result: "Third Army drove through Avranches, into Brittany, and east toward the Seine and Meuse.", cost: "Distance stretched fuel, repair, communications, and men; Falaise and Brittany remain subjects of operational debate.", sourceId: "third-army" },
  { id: "lorraine", label: "Lorraine", dates: "SEP—18 DEC 1944", place: "Metz & the Moselle", problem: "Attack a recovering enemy behind rivers, rain, forests, and a fortress belt.", method: "River crossings and mobile defense at Arracourt alternated with costly assaults around Metz and Fort Driant.", result: "Metz fell in November, but the campaign was slow and attritional rather than a continuation of August’s pursuit.", cost: "Fuel mattered, but so did ammunition, weather, terrain, German recovery, and Third Army’s own choices.", sourceId: "lorraine" },
  { id: "germany", label: "Germany", dates: "DEC 1944—8 MAY 1945", place: "Ardennes to Pilsen", problem: "Turn north into the Bulge, then resume the advance through Germany.", method: "Staff preparation enabled the December turn; later crossings at Oppenheim opened the central German drive.", result: "Third Army reached Austria and Czechoslovakia and encountered Ohrdruf before victory.", cost: "Task Force Baum revealed how personal motive and optimism could corrupt judgment; exact final totals remain reported claims.", sourceId: "ardennes" },
];

export const artifacts: ArtifactRecord[] = [
  { id: "saber", name: "Olympic & Model 1913 sabers", date: "1912—1913", mark: "01 / EDGE", significance: "The athlete and weapons student becomes a systems designer at the twilight of cavalry.", record: "The Fort Knox museum preserves Patton’s Olympic sabers and personal effects. The Model 1913 emphasized the thrust and became popularly associated with him.", provenance: "Object record: General George Patton Museum of Leadership. No museum image reproduced here.", sourceId: "museum" },
  { id: "pistols", name: "Revolvers and helmet", date: "1940s", mark: "02 / PERSONA", significance: "Equipment became theater: instantly recognizable, carefully staged, and intended to communicate command.", record: "Patton’s famous revolvers had ivory—not pearl—grips. The polished helmet, tailored uniform, and pistols were a consciously built leadership image.", provenance: "Objects preserved by the Patton Museum; contextual portrait is a U.S. Army public-domain image.", sourceId: "museum", image: "/archive/patton-hero.webp", imageAlt: "Patton in uniform wearing his distinctive helmet" },
  { id: "diary", name: "Diaries and letters", date: "1910—1945", mark: "03 / PRIVATE", significance: "Ambition, affection, tactical insight, vanity, fear, and prejudice survive on the same pages.", record: "Beatrice preserved his letters and photographs. The archive lets readers compare the public commander with the private man without pretending either cancels the other.", provenance: "George S. Patton Papers, Library of Congress.", sourceId: "loc-papers", image: "/archive/patton-diary-1945.jpg", imageAlt: "Typed and annotated page from Patton’s 1945 diary" },
  { id: "map", name: "Marked campaign maps", date: "1906—1945", mark: "04 / ROUTE", significance: "Cartography turned study into anticipation—most famously in a March 1944 map close to Third Army’s later route.", record: "The Patton Papers contain situation maps, overlays, Third Army commemorative maps, and a campaign projection made before the advance.", provenance: "Maps series, George S. Patton Papers, Library of Congress.", sourceId: "loc-papers", image: "/archive/bastogne-map.webp", imageAlt: "Official Army map of the Bastogne perimeter" },
  { id: "camera", name: "Movie & still cameras", date: "1920s—1945", mark: "05 / WITNESS", significance: "Patton photographed and filmed his own campaigns and sent the record home so a future historian could test the legend.", record: "The hundreds of photographs and reels were private memory, operational evidence, and reputation management at once. At the Desert Training Center in 1942 he was photographed working a movie camera beside a light tank.", provenance: "Photograph albums and prints, George S. Patton Papers, Library of Congress. Contextual photograph: U.S. Army, 1942.", sourceId: "loc-papers", image: "/archive/patton-tank.jpg", imageAlt: "Major General Patton operating a movie camera in front of an M3 light tank in the California desert, 1942" },
  { id: "cadillac", name: "1938 Cadillac", date: "1938—1945", mark: "06 / FINAL RIDE", significance: "A command car became the physical witness to the sudden vulnerability of a man who had survived two wars.", record: "The museum identifies the Cadillac among its central Patton artifacts. It carried him on the day of the December 1945 collision.", provenance: "Object record: General George Patton Museum of Leadership. Accident photograph: U.S. Army.", sourceId: "museum", image: "/archive/patton-accident.jpg", imageAlt: "Patton’s damaged Cadillac after the December 1945 collision" },
];
