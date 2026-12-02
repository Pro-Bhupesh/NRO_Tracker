// Master data for the NRO tracker. Edit here to change the activity template, phases or mappings.
export const PHASES = [["Site preparation", 15], ["Structures", 15], ["Tank and pipeline", 25], ["Electrical and automation", 15], ["Drainage and driveway", 20], ["Branding and commissioning", 10]];
export const OWN = { P: "Consultant", D: "Dealer", C: "Contractor", CD: "Contractor / Dealer", S: "Signage vendor" };
// [activity, phase index, owner in CC, owner in DC]
export const ACTS = [["Marking / line out for dealer", 0, "P", "P"], ["Demolition", 0, "D", "D"], ["Site cutting", 0, "D", "D"], ["Filling", 0, "D", "D"], ["Levelling", 0, "D", "D"], ["Compaction", 0, "D", "D"], ["Retaining wall", 0, "D", "D"], ["Compound wall", 0, "D", "D"], ["Water connection", 0, "D", "D"], ["Electrical connection / transformer", 0, "D", "D"], ["Marking for contractor", 0, "P", "P"], ["Canopy foundation (4 nos)", 1, "C", "D"], ["Sales building", 1, "C", "D"], ["Tank installation", 2, "C", "C"], ["Tank testing", 2, "C", "C"], ["ID signage foundation", 1, "C", "C"], ["Pipeline work", 2, "C", "C"], ["Pipeline testing", 2, "C", "C"], ["Pump installation", 2, "C", "C"], ["STP installation", 2, "C", "C"], ["MLD fixing", 2, "C", "C"], ["Pump island", 2, "C", "C"], ["Nosing / tiling", 2, "C", "C"], ["Pipe for electrical & chambers", 3, "C", "C"], ["Pipe for automation cables & chambers", 3, "C", "C"], ["Pipe for canopy drain & chambers", 4, "C", "D"], ["Main drain - culvert RCC", 4, "C", "D"], ["Open drain", 4, "C", "D"], ["Septic tank & soak pit", 4, "C", "D"], ["GSB / WMM", 4, "C", "D"], ["Driveway pavers", 4, "C", "D"], ["Approach pavers", 4, "D", "D"], ["Buffer", 4, "C", "D"], ["Kerb wall - BBM / kerb stone", 4, "D", "D"], ["Panel", 3, "C", "C"], ["Electrical cabling and finishing", 3, "CD", "CD"], ["Earthing", 3, "CD", "CD"], ["GI strips", 3, "CD", "CD"], ["UPS", 3, "C", "C"], ["Stabilizers", 3, "C", "C"], ["Light poles", 3, "D", "D"], ["ID signage installation", 5, "S", "S"], ["Canopy", 5, "D", "D"], ["RVI", 5, "D", "D"], ["DU stamping", 5, "D", "D"], ["Nozzle sales", 5, "D", "D"], ["Landscaping / gardening", 5, "D", "D"], ["Compressor & air tower", 5, "D", "D"], ["FE & EN buckets", 5, "D", "D"], ["DG", 5, "D", "D"], ["Misc items", 5, "D", "D"], ["All finishing / handover to company", 5, "CD", "CD"]];
export const SALES_GROUPS = ["236", "960", "235", "573", "953"];
export const DISTRICTS = ["Belagavi", "Dharwad", "Haveri", "Gadag", "Bagalkot"];
export const DRAW_SLOTS = [["ro", "RO layout"], ["elec", "Electrical layout"], ["earth", "Earthing layout"], ["prod", "Product line layout"], ["drive", "Driveway layout"], ["canopy", "Canopy layout"]];
// Slots no longer asked for; still shown on a site if a file was uploaded there before
export const DRAW_LEGACY = [["found", "Foundation layout"]];
export const TERRITORY = "Belgaum Retail Territory";
export const LETTER_PREFIX = "BRT/ENG/NRO";
export const TARGET_DAYS = 60;      // default completion target per NRO
export const STALL_DAYS = 5;        // an in-progress activity with no change for this many days is flagged
export const UPDATE_DAYS_PER_WEEK = 3;
export const UPDATE_DAY_NEEDS_PHOTO = true; // true: only an update with a photo counts as an update day; false: any saved update counts
export const SITE_RADIUS_M = 300;   // check-in within this distance of the site counts as "at site"
export const ID_DOMAIN = "nro-tracker.local"; // User IDs are stored in Firebase Auth as <id>@<this domain>; do not change after users exist
export const APP_VERSION = "3.0.3"; // shown on the sign-in page and in the account menu, so you can tell which version a device is running
// Bar chart (Gantt) for NRO construction: [work, standard days, standard start day counted from the work start date, enclosures]
// Standard 60-day plan as per the BPCL bar chart. Each site can change its own dates on the Timeline tab.
export const GANTT = [
  ["Initial levels & finalisation of FDL", 1, 1, "Level layout"],
  ["Earth pit (HD) tank works", 10, 2, "Photos"],
  ["Canopy foundation", 7, 2, "Photos, cube test report"],
  ["Culvert (drain)", 18, 2, "Photos, test report"],
  ["Sales building", 55, 2, "Photos, test report"],
  ["Construction of pump island", 4, 31, ""],
  ["PVC pipe laying (electrical & rain water)", 4, 31, "Testing certificate"],
  ["MPD & STP installation", 3, 34, ""],
  ["Product pipeline works", 5, 36, "Photos, testing certificate"],
  ["Yard light", 4, 16, "Photos"],
  ["BM inspection chambers", 4, 36, ""],
  ["Driveway WBM / WMM", 15, 15, "Photos"],
  ["Kerb wall, buffer & monolith foundation", 7, 31, "Photos"],
  ["Laying cables", 3, 39, "Testing certificate"],
  ["Approach cutting & WBM / WMM", 8, 42, ""],
  ["Pump island finishing", 3, 42, ""],
  ["Panel board commissioning", 4, 45, ""],
  ["Driveway CC pavers", 10, 40, ""],
  ["Approach finishing", 8, 46, ""],
  ["Painting work", 8, 50, ""],
  ["Site clean", 2, 59, ""]
];
export const GANTT_DAYS = 60;

// ---------------- Site Order Book registers (v3.0) ----------------
// Daily progress report: manpower by trade and machinery on site
export const TRADES = ["Mason", "Carpenter", "Bar bender", "Welder / fabricator", "Electrician", "Plumber", "Painter", "Helper / labour"];
export const MACHINES = ["JCB / excavator", "Roller", "Concrete mixer", "Vibrator", "Tipper / tractor", "Crane / hydra", "Water tanker", "DG set"];
export const WEATHER = ["Clear", "Cloudy", "Rain, work continued", "Rain, work stopped", "Extreme heat"];
// Material register: [item, default unit]
export const MATERIALS = [["Cement", "bags"], ["Steel / TMT bars", "kg"], ["Sand", "cum"], ["20 mm aggregate", "cum"], ["40 mm aggregate", "cum"], ["GSB", "cum"], ["WMM", "cum"], ["Ready-mix concrete", "cum"], ["Bricks / blocks", "nos"], ["Paver blocks", "sqm"], ["Kerb stones", "nos"], ["PVC / HDPE pipe", "m"], ["GI pipe", "m"], ["Product pipeline", "m"], ["Electrical cable", "m"], ["Underground tank", "nos"], ["MPD / dispenser", "nos"], ["Other", "nos"]];
// Hindrance register: who is responsible for the hold-up
export const HIND_BY = ["Dealer", "Contractor", "BPCL", "Statutory / approvals", "Weather", "Land / local issue", "Material shortage", "Other"];
// Test register: [test, unit, rule] rule: "min" = result must be at least the specified value, "max" = at most, "" = judged by the tester
export const TESTS = [["Cube test, 7 days", "N/mm²", "min"], ["Cube test, 28 days", "N/mm²", "min"], ["Slump test", "mm", ""], ["Tank pressure / hydro test", "kg/cm²", ""], ["Pipeline pressure test", "kg/cm²", ""], ["Earthing resistance", "Ω", "max"], ["Insulation resistance (megger)", "MΩ", "min"], ["Field density / compaction", "%", "min"], ["Leak / water-tightness test", "", ""], ["Other", "", ""]];
// Documents kept for each site
export const DOC_CATS = ["Work order / LOI", "Approvals & NOC", "PESO licence", "BOQ / estimate", "RA bills & invoices", "Test certificates", "TPIA / inspection", "Handover / commissioning", "Correspondence", "Photographs", "Other"];
export const DPR_GAP_DAYS = 2; // flag an active, started site with no daily report for more than this many days
export const FORMATS = ["Highway", "Urban", "Rural"];

// Sites carried over from the old PMC portal (NRO Status.xlsx). Used once by Reports > Import NRO list.
// [CC code, RO name, location, district, format, sales area, commissioning date]
export const PMC1_SITES = [
  ["256060", "SHILEDAR PETROLEUMS", "KODNI", "Belgaum", "HIGHWAY", "Desur 2 Retail", "2025-04-30"],
  ["256796", "A.R.SAVANT PETROLEUM", "NIPPANI", "Belgaum", "HIGHWAY", "Desur 2 Retail", "2025-04-30"],
  ["258065", "SHREE OMKAR PETROLEUMS", "NAGNUR", "Belgaum", "HIGHWAY", "Desur 2 Retail", "2025-05-31"],
  ["258183", "UNITED ENERGY AND FUELS", "MODAGA", "Belgaum", "URBAN", "Desur Retail", "2025-05-01"],
  ["258749", "VAYUPUTRA PETROLEUMS", "MODAGA", "Belgaum", "HIGHWAY", "Desur Retail", "2025-06-01"],
  ["258748", "JAI MATRUBHOOMI PETROLEUMS", "JALIBER", "Bagalkot", "HIGHWAY", "Bagalkot Retail", "2025-06-01"],
  ["258703", "SHIVASHAKTI ENTERPRISES", "BU.HULIKATTI", "Dharwad", "HIGHWAY", "Dharwad Retail", "2025-06-01"],
  ["259016", "VEERABHADRESHWAR PETROLEUM", "SOMSAGAR", "Haveri", "RURAL", "Haveri Retail", "2025-07-01"],
  ["259777", "S D APTEKAR PETROLEUMS", "PEERANWADI", "Belgaum", "URBAN", "Desur Retail", "2025-08-01"],
  ["259895", "VAKRATUNDA PETROLEUMS", "KHAJJIDONI", "Bagalkot", "HIGHWAY", "Bagalkot Retail", "2025-08-01"],
  ["259808", "M/s SOUMYA PETROLEUM", "Banavasi to Malgi", "Uttar Kannada", "HIGHWAY", "Dharwad Retail", "2025-08-01"],
  ["259879", "SRI DEVI ENERGY STATION", "TOTADAYALLAPUR", "Haveri", "HIGHWAY", "Haveri Retail", "2025-08-01"],
  ["261178", "ADHYOM PETROLEUM", "HEBBAL", "Belgaum", "HIGHWAY", "Desur 2 Retail", "2025-10-01"],
  ["261179", "YATTINAHALLI PETROLEUM", "KOPPAGONDANAKOPPA", "Haveri", "HIGHWAY", "Haveri Retail", "2025-10-01"],
  ["261146", "SRINIVASA FUEL PARK", "KONNUR", "Gadag", "HIGHWAY", "Haveri Retail", "2025-10-01"],
  ["260516", "GOKAVI PETROLEUM", "SHIGLI VILLAGE", "Gadag", "RURAL", "Haveri Retail", "2025-10-01"],
  ["262016", "RENUKA PETROLEUM", "TIMMAPUR", "Belgaum", "HIGHWAY", "Desur Retail", "2025-11-01"],
  ["261972", "MAHALAXMI PETROLEUM", "HANCHINAL", "Belgaum", "HIGHWAY", "Desur 2 Retail", "2025-11-01"],
  ["262020", "KAKI HIGHWAY FUELING PLAZA", "KAMADOD", "Haveri", "HIGHWAY", "Haveri Retail", "2025-11-01"],
  ["262797", "BALIRAJA PETROLEUM", "BELGAUM", "Belgaum", "URBAN", "Desur 2 Retail", "2025-12-01"],
  ["262798", "BHAIRAVNATH PETROLEUM", "NIPPANI", "Belgaum", "HIGHWAY", "Desur 2 Retail", "2025-12-01"],
  ["262814", "SHRI KARISIDDESHWAR PETROLEUMS", "KUDACHI", "Belgaum", "HIGHWAY", "Desur 2 Retail", "2025-12-01"],
  ["261912", "NIMBANNAVAR FUELS", "KALGHATGI", "Dharwad", "HIGHWAY", "Dharwad Retail", "2025-12-01"],
  ["263353", "SBG GROUP MALLADI PETROLEUM", "KUDACHI", "Belgaum", "HIGHWAY", "Desur 2 Retail", "2026-02-01"],
  ["264344", "HALSIDHNATH PETROLEUM", "APACHEWADI", "Belgaum", "RURAL", "Desur 2 Retail", "2026-02-01"],
  ["265090", "BHARATI PETROLEUM", "YAMAGURNI", "Belgaum", "HIGHWAY", "Desur 2 Retail", "2026-03-01"],
  ["264574", "SIMBA SABEEL YAVAGAL PETROLEUM", "TEVARAMELLIHALLI", "Haveri", "HIGHWAY", "Haveri Retail", "2026-03-01"],
  ["265004", "H.M.S PETROLEUM", "HURALIKUPPI", "Haveri", "RURAL", "Haveri Retail", "2026-03-01"],
  ["265926", "SHRI RENUKA PETROLEUM", "Yaraganvi, Yaragatti", "Belgaum", "HIGHWAY", "Desur Retail", "2026-04-01"],
  ["265876", "DEVANK PETROLEUM", "KANAGINAHAL", "Gadag", "RURAL", "Haveri Retail", "2026-04-01"],
  ["266578", "SHREE RENUKA DEVI PETROLEUM", "Uppin Betageri", "Dharwad", "HIGHWAY", "Dharwad Retail", "2026-06-01"]
];
