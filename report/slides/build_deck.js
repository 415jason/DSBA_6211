// Builds report/Broward_Airbnb_Presentation.pptx  (run: node report/slides/build_deck.js from the repo root)
// Every number comes from the combined report; the chapter is named in each slide's notes.
const path = require("path");
const pptxgen = require("pptxgenjs");
const { applyTheme } = require(process.env.PPTX_SKILL + "/scripts/apply_theme.js");

const ROOT = path.resolve(__dirname, "..", "..");
const DECK = process.env.DECK || "main"; // "main" = the 11-slide talk, "backup" = detail slides for questions
const OUT = path.join(ROOT, "report", DECK === "backup" ? "Broward_Airbnb_Backup_Slides.pptx" : "Broward_Airbnb_Presentation.pptx");
const IMG = (p) => path.join(ROOT, p);

// Coastal palette: deep Atlantic teal dominates, sunset coral is the one sharp accent
const INK = "1B2A33", DEEP = "0B3C49", TEAL = "127C8A", SEA = "7FB8C0", MIST = "EEF4F5",
      CORAL = "E4572E", SAND = "F2B84B", SLATE = "5D7480", WHITE = "FFFFFF", PALE = "B9D9DD";
// host-type colors used on every chart: single, small, pro
const C_SINGLE = TEAL, C_SMALL = SEA, C_PRO = CORAL;

const THEME = {
  name: "Broward Coast",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: { dk1: INK, lt1: WHITE, dk2: DEEP, lt2: MIST, accent1: TEAL, accent2: CORAL, accent3: SAND,
            accent4: SEA, accent5: SLATE, accent6: DEEP, hlink: TEAL, folHlink: SLATE },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.33 x 7.5
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = "Who Wins Broward County's Airbnb Market?";
pres.author = "Harper Clark, Tim Goncharov, Jason Labrecque, Matthew Sweeney, Chris Weihrauch";

const W = 13.333, M = 0.6;

// ------------------------------------------------------------------ layouts
pres.defineSlideMaster({
  title: "DARK",
  background: { color: DEEP },
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: M, y: 0.55, w: 12, h: 0.4, fontSize: 13, bold: true, color: SAND, charSpacing: 2, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: M, y: 1.0, w: 12, h: 1.1, fontSize: 40, bold: true, color: WHITE, fontFace: "Cambria", margin: 0, valign: "top", align: "left" }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "TITLE",
  background: { color: DEEP },
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: M, y: 0.8, w: 7.4, h: 0.4, fontSize: 13, bold: true, color: SAND, charSpacing: 2, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: M, y: 1.3, w: 7.4, h: 1.9, fontSize: 44, bold: true, color: WHITE, fontFace: "Cambria", margin: 0, valign: "top", align: "left" }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "CONTENT",
  background: { color: WHITE },
  margin: [0.5, 0.6, 0.6, 0.6],
  objects: [
    { placeholder: { options: { name: "kicker", type: "body", x: M, y: 0.32, w: 12, h: 0.32, fontSize: 12, bold: true, color: CORAL, charSpacing: 2, margin: 0 }, text: "" } },
    { placeholder: { options: { name: "title", type: "title", x: M, y: 0.66, w: 12.1, h: 0.75, fontSize: 30, bold: true, color: DEEP, fontFace: "Cambria", margin: 0, valign: "top", align: "left" }, text: "" } },
    { text: { text: "Broward County Airbnb Market  |  DSBA 6211 Group Project", options: { x: M, y: 7.0, w: 8, h: 0.3, fontSize: 10, color: SLATE, margin: 0 } } },
  ],
  slideNumber: { x: 12.2, y: 7.0, w: 0.6, h: 0.3, fontSize: 10, color: SLATE, align: "right" },
});

// ------------------------------------------------------------------ helpers
function head(slide, kicker, title) {
  slide.addText((BACKUP ? "BACKUP  |  " : "") + kicker, { placeholder: "kicker" });
  slide.addText(title, { placeholder: "title" });
}
function card(slide, x, y, w, h, fill = MIST, name = "card") {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: fill }, rectRadius: 0.08, objectName: name });
}
// big number + label in a card
function stat(slide, x, y, w, h, big, label, color = DEEP, fill = MIST, bigSize = 30) {
  card(slide, x, y, w, h, fill, "stat " + big);
  slide.addText(big, { x: x + 0.2, y: y + 0.12, w: w - 0.4, h: h * 0.48, fontSize: bigSize, bold: true, color, fontFace: "Cambria", margin: 0, valign: "bottom", isTextBox: true });
  slide.addText(label, { x: x + 0.2, y: y + 0.14 + h * 0.48, w: w - 0.4, h: h * 0.52 - 0.24, fontSize: 13, color: INK, margin: 0, valign: "top", isTextBox: true });
}
// short message box at the foot of a slide
function takeaway(slide, text, y = 6.2, x = M, w = 12.1) {
  card(slide, x, y, w, 0.62, DEEP, "takeaway");
  slide.addText(text, { x: x + 0.25, y, w: w - 0.5, h: 0.62, fontSize: 16, bold: true, color: WHITE, margin: 0, valign: "middle", isTextBox: true });
}
function caption(slide, text, x, y, w, h = 0.3) {
  slide.addText(text, { x, y, w, h, fontSize: 10.5, italic: true, color: SLATE, margin: 0, isTextBox: true });
}
const AX = { catAxisLabelColor: INK, valAxisLabelColor: SLATE, catAxisLabelFontSize: 12, valAxisLabelFontSize: 11,
  catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", dataLabelFontFace: "+mn-lt", legendFontFace: "+mn-lt", titleFontFace: "+mn-lt",
  valGridLine: { color: "DCE6E8", size: 0.75 }, catGridLine: { style: "none" }, dataLabelFontSize: 12, dataLabelColor: INK,
  titleColor: INK, titleFontSize: 14, legendFontSize: 12, legendColor: INK, catAxisLineShow: true, valAxisLineShow: false };
const CHART_DIR = path.join(__dirname, "charts");
const SPECS = [];
// Charts are drawn as images by render_charts.py: Google Slides drops the labels of native PowerPoint charts
function chart(s, type, data, o) {
  const key = (DECK + "_" + o.objectName).replace(/[^A-Za-z0-9]+/g, "_");
  SPECS.push({ key, type, data, o: { ...o, valGridLine: undefined, catGridLine: undefined } });
  if (process.env.SPECS_ONLY) return;
  s.addImage({ path: path.join(CHART_DIR, key + ".png"), x: o.x, y: o.y, w: o.w, h: o.h, altText: o.title || o.objectName, objectName: o.objectName });
}
const sections = {};
let BACKUP = false;
function slideIn(master, section) {
  if (BACKUP) section = "Backup (for questions)";
  if (!sections[section]) { pres.addSection({ title: section }); sections[section] = true; }
  return pres.addSlide({ masterName: master, sectionTitle: section });
}

if (DECK === "main") {
// ================================================================== 1. Title
{
  const s = slideIn("TITLE", "Opening");
  s.addText("DSBA 6211 GROUP PROJECT  |  FALL 2026", { placeholder: "kicker" });
  s.addText("Who Wins Broward County's Airbnb Market?", { placeholder: "title" });
  s.addText("Professional operators, independent hosts, and whether it is still worth getting in", { x: M, y: 3.35, w: 7.2, h: 0.9, fontSize: 20, color: PALE, margin: 0, valign: "top", isTextBox: true });
  s.addText([
    { text: "Harper Clark, Tim Goncharov, Jason Labrecque,", options: { breakLine: true } },
    { text: "Matthew Sweeney, Chris Weihrauch", options: { breakLine: true } },
    { text: "Dr. Kexin Zhao  |  December 7, 2026", options: { color: SEA } },
  ], { x: M, y: 5.3, w: 7.2, h: 1.3, fontSize: 15, color: WHITE, margin: 0, valign: "top", isTextBox: true });
  const nums = [["17,630", "Broward listings, September 2026"], ["835,772", "guest reviews analyzed"], ["4 + 5", "Airbnb scrapes + outside data sources"]];
  nums.forEach(([b, l], i) => {
    const y = 1.35 + i * 1.75;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.55, y, w: 4.2, h: 1.5, fill: { color: "124B5A" }, line: { color: "124B5A" }, rectRadius: 0.08, objectName: "title stat " + i });
    s.addText(b, { x: 8.8, y: y + 0.12, w: 3.8, h: 0.75, fontSize: 36, bold: true, color: SAND, fontFace: "Cambria", margin: 0, valign: "bottom", isTextBox: true });
    s.addText(l, { x: 8.8, y: y + 0.9, w: 3.8, h: 0.45, fontSize: 14, color: WHITE, margin: 0, valign: "top", isTextBox: true });
  });
  s.addNotes("Tim. About 25 seconds.\n\nWHAT TO SAY\n\"Hi everyone, I'm Tim, and with me are Harper, Jason, Matthew and Chris. Our project is Who Wins Broward County's Airbnb Market?\n\nBroward is Fort Lauderdale, Hollywood, Pompano Beach and the towns around them, with about 17,600 Airbnb listings. We wanted to know who's winning there, the big professional hosts or regular people with one or two places, and whether it's still worth getting in.\n\nWe used four snapshots of every listing from December 2025 to September 2026, over 835,000 guest reviews, and outside data like home values, mortgage rates and rents. We also built a live dashboard that I'll show you at the end.\"");
}

// ================================================================== M2. Question and data
{
  const s = slideIn("CONTENT", "Opening");
  head(s, "THE QUESTION AND OUR DATA", "Pros run half the market with a tenth of the hosts");
  stat(s, M, 1.6, 3.6, 1.55, "49%", "of the 17,630 listings are run by pros (10+ listings)", CORAL, MIST, 34);
  stat(s, M, 3.3, 3.6, 1.55, "11%", "of the 6,524 host accounts are pros", CORAL, MIST, 34);
  s.addText("Our client: an independent host, or someone thinking of becoming one", { x: M, y: 5.0, w: 3.6, h: 0.85, fontSize: 13.5, bold: true, color: DEEP, margin: 0, valign: "top", isTextBox: true });
  const qs = [["1", "Who wins: the pros or independent hosts?", "Chapters 1 and 2"], ["2", "How can an independent host compete?", "Chapters 3 and 4"], ["3", "Is it still worth getting in?", "Chapters 5 and 6"]];
  qs.forEach(([n, q, ch], i) => {
    const y = 1.6 + i * 1.42;
    card(s, 4.45, y, 4.25, 1.27, MIST, "question " + n);
    s.addShape(pres.shapes.OVAL, { x: 4.65, y: y + 0.33, w: 0.6, h: 0.6, fill: { color: TEAL }, line: { color: TEAL }, objectName: "number " + n });
    s.addText(n, { x: 4.65, y: y + 0.33, w: 0.6, h: 0.6, fontSize: 20, bold: true, color: WHITE, align: "center", valign: "middle", margin: 0, isTextBox: true });
    s.addText([{ text: q, options: { bold: true, breakLine: true } }, { text: ch, options: { color: SLATE, fontSize: 12 } }], { x: 5.45, y: y + 0.08, w: 3.1, h: 1.1, fontSize: 15, color: INK, margin: 0, valign: "middle", isTextBox: true });
  });
  card(s, 8.95, 1.6, 3.75, 4.25, DEEP, "data card");
  s.addText([
    { text: "One shared data build", options: { bold: true, fontSize: 17, color: SAND, breakLine: true } },
    { text: " ", options: { fontSize: 5, breakLine: true } },
    { text: "4 Inside Airbnb scrapes, Dec 2025 to Sep 2026", options: { bullet: true, breakLine: true } },
    { text: "835,772 guest reviews", options: { bullet: true, breakLine: true } },
    { text: "Zillow values and rents, Florida home sales, Freddie Mac rate, HUD rents, Census ZIPs", options: { bullet: true, breakLine: true } },
    { text: "15,698-listing standard sample; every decision logged", options: { bullet: true } },
  ], { x: 9.15, y: 1.75, w: 3.4, h: 4.0, fontSize: 13.5, color: WHITE, margin: 0, valign: "top", paraSpaceAfter: 6, isTextBox: true });
  takeaway(s, "Bookings and revenue are Inside Airbnb estimates built from reviews; Airbnb does not publish bookings", 6.05);
  s.addNotes("Tim. 45 seconds.\n\nWHAT TO SAY\n\"We split hosts into three groups: single hosts with one listing, small hosts with 2 to 9, and pros with 10 or more. Pros are only 11% of hosts, but they run 49% of all listings.\n\nSo we looked at it from the side of a regular host, or someone thinking about buying in, and asked three questions: Who wins, pros or independents? How can an independent compete? Is it still worth getting in?\n\nOne thing to know up front: Airbnb doesn't share booking details, like how many nights a place was actually booked or how much the host made. So nights booked and revenue are our estimates, based on reviews.\"\n\nHAND-OFF\n\"Harper will start with the market.\"");
}

// ================================================================== M3. Ch1 market
{
  const s = slideIn("CONTENT", "Chapters");
  head(s, "CHAPTER 1  |  MARKET OVERVIEW", "Demand peaks in March; crowded beach towers book the least");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const idx = [99.7, 100.1, 130.6, 112.8, 103.6, 90.2, 100.0, 86.5, 73.6, 92.7, 97.5, 112.7];
  chart(s, "bar", [{ name: "Seasonal index", labels: months, values: idx }], {
    x: M, y: 1.55, w: 6.9, h: 4.35, barDir: "col", barGapWidthPct: 45,
    chartColors: idx.map((v, i) => (i === 2 || i === 8 ? CORAL : TEAL)),
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0", valAxisMinVal: 0, valAxisMaxVal: 140, valAxisMajorUnit: 20,
    showTitle: true, title: "Seasonal index of guest reviews, 2023 to 2025 (100 = average month)", showLegend: false, ...AX, objectName: "season chart",
  });
  stat(s, 7.75, 1.6, 2.4, 1.35, "+7.3%", "net listing growth, Dec to Sep", DEEP, MIST, 26);
  stat(s, 10.3, 1.6, 2.4, 1.35, "26%", "of listings left within 9 months", CORAL, MIST, 26);
  const sub = [["Beachfront towers", "Hallandale Beach: 79% pros, 24 nights", CORAL], ["Established markets", "Fort Lauderdale: 53% pros, 90 nights", SLATE], ["Inland neighborhoods", "Wilton Manors 96, Dania Beach 102 nights", TEAL]];
  sub.forEach(([a, b, c], i) => {
    const y = 3.1 + i * 0.95;
    card(s, 7.75, y, 4.95, 0.82, MIST, "submarket " + i);
    s.addShape(pres.shapes.OVAL, { x: 7.92, y: y + 0.25, w: 0.32, h: 0.32, fill: { color: c }, line: { color: c }, objectName: "dot " + i });
    s.addText([{ text: a + "   ", options: { bold: true } }, { text: b, options: { fontSize: 12.5 } }], { x: 8.4, y, w: 4.2, h: 0.82, fontSize: 14, color: INK, margin: 0, valign: "middle", isTextBox: true });
  });
  takeaway(s, "Income is concentrated December to May, and listings 1 to 3 miles inland book best", 6.05);
  s.addNotes("Presenter: Harper (about 1 minute 15 seconds).\n\nSupply grew 7.3% from December to September, to 17,630 listings, but a quarter of the December listings were gone nine months later and pros made more than half of the new ones. Reviews grew 22% year over year, but so did the number of listings reviewed, so the typical listing is no busier than before: the median active listing books about 72 nights a year.\n\nDemand is strongly seasonal: March peaks at 131, September bottoms at 74, the peak of hurricane season. December through May runs about 10% above average.\n\nThe county splits into three submarkets. Beachfront towers like Hallandale Beach are the most crowded and most professionalized and book the fewest nights. Inland neighborhoods one to three miles from the coast, led by independents, book the most. Source: report Chapter 1. Backup file: slides 3 and 4.");
}

// ================================================================== M4. Ch2 who wins
{
  const s = slideIn("CONTENT", "Chapters");
  head(s, "CHAPTER 2  |  HOST COMPETITION", "Among similar listings, single hosts book as well as pros");
  chart(s, "bar", [
    { name: "Raw difference", labels: ["Single hosts", "Small hosts (2 to 9)"], values: [4.16, 6.42] },
    { name: "Comparing similar listings", labels: ["Single hosts", "Small hosts (2 to 9)"], values: [0.05, 2.07] },
  ], {
    x: M, y: 1.6, w: 7.2, h: 4.25, barDir: "col", barGapWidthPct: 60, chartColors: [PALE, TEAL],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "+0.00", valAxisMinVal: 0, valAxisMaxVal: 8, valAxisMajorUnit: 2,
    showTitle: true, title: "Occupancy advantage over pros, percentage points of the year", showLegend: true, legendPos: "b", ...AX, objectName: "occupancy gap chart",
  });
  stat(s, 8.15, 1.6, 4.55, 1.45, "+0.05 pts", "single-host gap after controls (likely range -1.8 to +1.9 points): no real difference");
  stat(s, 8.15, 3.2, 4.55, 1.45, "+2.1 pts", "small hosts keep a modest lead, about 8 nights a year", TEAL);
  s.addText("Controls: same city, room type, size, distance to the beach and amenities. No host type wins on both occupancy and revenue per bedroom.", { x: 8.15, y: 4.8, w: 4.55, h: 1.05, fontSize: 12.5, color: SLATE, margin: 0, valign: "top", isTextBox: true });
  takeaway(s, "Pros cluster in crowded beachfront towers; that, not scale, explains their lower bookings", 6.05);
  s.addNotes("Presenter: Jason (about 1 minute 15 seconds).\n\nAt first glance independents look stronger: single-listing hosts fill 4.2 more percentage points of the year than pros, about 15 nights, and small hosts lead by more.\n\nBut pros and independents rent different things in different places. Comparing similar listings, with regression controls for city, room type, size, beach distance and amenities, the single-host advantage drops to 0.05 points, with an interval from minus 1.8 to plus 1.9: no meaningful difference. Small hosts with two to nine listings keep a modest lead of about 2 points. Revenue per bedroom tells the same story: no host type wins on both measures. Scale alone does not win this market. Source: report Chapter 2, Figure 2.1.");
}

// ================================================================== M5. Ch3 guests
{
  const s = slideIn("CONTENT", "Chapters");
  head(s, "CHAPTER 3  |  WHAT GUESTS SAY", "Independents get warmer reviews and half the complaints");
  const tiers = ["Single", "Small (2 to 9)", "Pro (10+)"];
  chart(s, "bar", [{ name: "Average sentiment", labels: tiers, values: [0.819, 0.800, 0.758] }], {
    x: M, y: 1.6, w: 5.6, h: 4.0, barDir: "col", barGapWidthPct: 55, chartColors: [C_SINGLE, C_SMALL, C_PRO],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.000", valAxisMinVal: 0.70, valAxisMaxVal: 0.85, valAxisMajorUnit: 0.05,
    showTitle: true, title: "Average review sentiment per listing (VADER, -1 to +1)", showLegend: false, ...AX, objectName: "sentiment chart",
  });
  const topics = ["Amenities", "Communication", "Cleanliness", "Location", "Value"];
  const shares = [48.2, 39.0, 33.8, 24.3, 11.7];
  chart(s, "bar", [{ name: "Share of negative reviews", labels: topics.slice().reverse(), values: shares.slice().reverse() }], {
    x: 6.5, y: 1.6, w: 6.2, h: 4.0, barDir: "bar", barGapWidthPct: 45, chartColors: [SLATE, SLATE, SLATE, SLATE, CORAL],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0\"%\"", valAxisMinVal: 0, valAxisMaxVal: 60, valAxisMajorUnit: 10,
    showTitle: true, title: "Topics in the 10,542 negative reviews (% mentioning)", showLegend: false, ...AX, objectName: "negative topics chart",
  });
  takeaway(s, "Pros: 3.5% of reviews negative vs 1.7% for single hosts. Top complaints are things any host can fix", 6.05);
  caption(s, "Based on the 399,691 English reviews (of 835,772); each listing with 5+ reviews counts once. Sentiment axis starts at 0.70.", M, 5.65, 12.1, 0.3);
  s.addNotes("Presenter: Matthew (about 1 minute 15 seconds).\n\nFor Chapter 3, I looked at almost 400,000 Airbnb guest reviews in Broward County to see how customer experiences differed across host types.\nI used a sentiment analysis tool called VADER, which scores reviews from negative one to positive one based on the language used.\nLooking at the chart on the left, single-listing hosts had the highest average sentiment score at 0.819, followed by smaller hosts at 0.800 and professional hosts at 0.758. Professional hosts also had about twice the percentage of negative reviews compared to single-listing hosts, 3.5% versus 1.7%.\nOn the right, I looked at the most common topics mentioned in negative reviews. Amenities came up the most at 48%, followed by communication at 39% and cleanliness at about 34%.\nSome common complaints included broken air conditioning, dirty rooms, missing supplies, and unexpected parking fees.\nOverall, the results suggest that independent hosts can compete with larger operators by focusing on the guest experience, particularly cleanliness, maintenance, and communication.\n");
}

// ================================================================== M6. Ch4 drivers and price
{
  const s = slideIn("CONTENT", "Chapters");
  head(s, "CHAPTER 4  |  PERFORMANCE DRIVERS", "Location, check-in, parking and price drive bookings");
  const iw = 7.6, ih = iw / 2.88;
  const occ = [["Distance to beach", 1.46], ["Self check-in", 1.45], ["Distance to stadium", 0.69], ["Distance to airport", 0.50], ["Host type", 0.45], ["Hot tub", 0.38]];
  const rev = [["Self check-in", 0.273], ["City", 0.110], ["Distance to stadium", 0.105], ["Property type", 0.095], ["Room type", 0.083], ["Distance to beach", 0.059]];
  const imp = (rows, x, title, fmt, name) => chart(s, "bar", [{ name: title, labels: rows.map((r) => r[0]).reverse(), values: rows.map((r) => r[1]).reverse() }], {
    x, y: 1.55, w: 3.85, h: 3.35, barDir: "bar", barGapWidthPct: 40, chartColors: [TEAL], showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: fmt,
    valAxisMinVal: 0, valAxisMaxVal: rows[0][1] * 1.25, showTitle: true, title, showLegend: false, ...AX, objectName: name });
  imp(occ, M, "Occupancy model", "0.00", "importance occupancy chart");
  imp(rev, M + 3.95, "Revenue per bedroom model", "0.000", "importance revenue chart");
  caption(s, "Bars: how much each model's error grows when that trait is scrambled (bigger = matters more). Tested on hosts the model never saw; it explains about a quarter of the differences in occupancy. Parking and workspace effects come from the regression.", M, 4.95, 7.8, 0.75);
  stat(s, 8.55, 1.6, 4.15, 1.3, "+4.2 pts", "occupancy with advertised free parking", TEAL, MIST, 28);
  stat(s, 8.55, 3.05, 4.15, 1.3, "+2.3 pts", "with a dedicated workspace", TEAL, MIST, 28);
  card(s, 8.55, 4.5, 4.15, 1.35, DEEP, "price stat");
  s.addText([{ text: "-7.5 nights", options: { fontSize: 28, bold: true, color: SAND, fontFace: "Cambria", breakLine: true } }, { text: "a year when priced 20% above similar listings", options: { fontSize: 13, color: WHITE } }], { x: 8.75, y: 4.55, w: 3.8, h: 1.25, margin: 0, valign: "middle", isTextBox: true });
  takeaway(s, "What an independent controls: easy check-in, parking, the right location, and a price near similar listings", 6.05);
  s.addNotes("Presenter: Jason (about 1 minute 15 seconds).\n\nTo find what drives performance we used two indicators, estimated occupancy and revenue per bedroom, so different-size properties compare fairly. We compared several models with cross-validation, always testing on hosts the model never saw, and a random forest did best. Distance to the beach and self check-in lead for occupancy; self check-in, city and stadium distance lead for revenue. The model explains about a quarter of occupancy, so it is a benchmark, not a forecast. In the regression, free parking goes with about 4.2 more points of occupancy and a workspace with 2.3.\n\nOn price: a listing priced 20% above the median of look-alike listings books about 7.5 fewer nights a year, and gains almost nothing in ratings. We found no reliable price sweet spot. Source: report Chapter 4, Figures 2.2 and 2.3. Backup file: slides 7 and 8.");
}

// ================================================================== M7. Ch5 World Cup
{
  const s = slideIn("CONTENT", "Chapters");
  head(s, "CHAPTER 5  |  WORLD CUP CASE STUDY", "The World Cup brought early bookings, not a windfall");
  const cats = ["Ordinary night", "Other tournament night", "Match night"];
  chart(s, "bar", [
    { name: "Within 10 mi of the stadium", labels: cats, values: [11.3, 15.1, 18.2] },
    { name: "20+ mi away", labels: cats, values: [10.9, 11.2, 11.4] },
  ], {
    x: M, y: 1.6, w: 7.2, h: 4.3, barDir: "col", barGapWidthPct: 55, chartColors: [CORAL, PALE],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0", valAxisMinVal: 0, valAxisMaxVal: 20, valAxisMajorUnit: 5,
    showTitle: true, title: "Out of every 100 summer 2026 nights, how many were booked by Dec 28, 2025", showLegend: true, legendPos: "b", ...AX, objectName: "world cup nights chart",
  });
  stat(s, 8.15, 1.6, 4.55, 1.3, "18 of 100", "match nights near the stadium already booked by late December, vs 11 on a normal night", CORAL, MIST, 28);
  stat(s, 8.15, 3.05, 4.55, 1.3, "56 of 100", "remaining tournament nights near the stadium still open on June 29 (51 farther away)", CORAL, MIST, 28);
  stat(s, 8.15, 4.5, 4.55, 1.3, "$294", "median nearby price during the tournament, about 5% below spring; farther away prices fell about 10%", DEEP, MIST, 28);
  takeaway(s, "Near the stadium, World Cup money came from fans who booked months ahead, not a last-minute rush", 6.05);
  s.addNotes("Tim. About 1 minute 15 seconds.\n\nWHAT TO SAY\n\"For this part we looked at the 2026 World Cup. Hard Rock Stadium, just past the Broward line in Miami Gardens, hosted seven games: Brazil, Portugal, Colombia, Uruguay, Argentina in the knockout round, and England twice. All seven were close to full, about 450,000 fans in total. So did the World Cup actually help Airbnb hosts nearby?\n\nFirst, fans booked early. This is the summer calendar in late December, six months before kickoff. Orange is within 10 miles of the stadium, light is 20 miles or more. On a normal summer night, about 11 out of every 100 nights were already booked on both sides. On match nights near the stadium it was 18. Brazil vs Scotland got the biggest jump.\n\nSecond, the late rush never came. In the middle of the tournament, 56 out of every 100 remaining World Cup nights near the stadium were still open. Farther away it was 51.\n\nThird, prices. Nearby hosts held their prices at about $294 a night, while prices farther away dropped about 10%. But the nearby hosts who raised prices more than 5% filled fewer nights. And the 464 listings that put 'World Cup' in their title got nothing extra from it.\n\nSo the World Cup gave hosts near the stadium a real but small boost, and it came from fans who booked months ahead. It wasn't a windfall. If you host near a stadium, open your game dates early at a fair price, and don't hold out for a last-minute rush.\"\n\nHAND-OFF\n\"Chris will cover whether it's worth buying in.\"\n\nIF ASKED\n\"Did fans wait for the draw?\" The match dates were public since 2024, the draw on December 5 set the teams, and our first snapshot is December 28, so we can't tell which bookings came before or after the draw. Brazil vs Scotland had the most extra early bookings, 10 out of 100, Saudi Arabia vs Uruguay the fewest, 3. Knockout nights, when nobody knew the teams yet, still had 5 to 7 (July 3 is also July 4th weekend). From December to March, match nights only picked up 1 to 3 more out of every 100 open nights.\n\"What about Argentina?\" That matchup was known only about a week ahead, and July 3 is also July 4th weekend. From March to our June snapshot, 72 out of 100 open nights near the stadium got taken, versus 75 farther away. So no sign of a rush, but that's one night.\n\"Why compare prices with spring, not September?\" September is the slowest month, so any summer price looks high next to it. And our price is the one on the listing page on the snapshot day, not what each night sold for.\n\"Compared with last year?\" We don't have last year's calendars. Reviews near the stadium grew only about 2 out of 100 more than usual. AirDNA, for Miami and Fort Lauderdale together: game-night bookings up 12%, rates up 24%, revenue up 27%, mostly from higher prices.\n\"Why didn't nearby places fill up?\" Fans may have stayed in Miami-Dade, closer to the stadium. Our data stops at the county line.\n\"Booked or blocked by the host?\" The calendar can't tell. But from December to March, nearby hosts reopened fewer of those nights than far hosts, so they look like real bookings.\n\"Does booking early lock the price?\" Yes. Hosts can set a price for each date, and a price change only applies to new bookings.\n\"Isn't that just summer?\" We compare near with far on the same nights. Normal summer weeks moved only 1 to 2 out of 100.");
}

// ================================================================== M8. Ch6 worth it
{
  const s = slideIn("CONTENT", "Chapters");
  head(s, "CHAPTER 6  |  IS IT WORTH STARTING?", "Bought today with a mortgage, most listings lose money");
  chart(s, "bar", [{ name: "Short each month", labels: ["1BR condo ($245K)", "2BR condo ($405K)", "3BR house ($547K)"], values: [980, 2060, 1530] }], {
    x: M, y: 1.6, w: 6.6, h: 4.3, barDir: "col", barGapWidthPct: 55, chartColors: [CORAL, CORAL, CORAL],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "\"$\"#,##0", valAxisMinVal: 0, valAxisMaxVal: 2500, valAxisMajorUnit: 500, valAxisLabelFormatCode: "\"$\"#,##0",
    showTitle: true, title: "Monthly shortfall at median revenue, 6.86% rate, 20% down, before HOA", showLegend: false, ...AX, objectName: "shortfall chart",
  });
  stat(s, 7.55, 1.6, 2.5, 1.55, "22% to 25%", "of established listings cover costs", CORAL, MIST, 22);
  stat(s, 10.2, 1.6, 2.5, 1.55, "1 in 4", "listings new in Dec 2025 were earning 9 months later", CORAL, MIST, 22);
  card(s, 7.55, 3.3, 5.15, 2.55, MIST, "lease note");
  s.addText([
    { text: "Versus a plain 12-month lease", options: { bold: true, color: DEEP, breakLine: true } },
    { text: "Condo: even a top-quarter Airbnb does no better", options: { bullet: true, breakLine: true } },
    { text: "3BR house run in the top quarter: the one case that covers its costs", options: { bullet: true } },
  ], { x: 7.75, y: 3.4, w: 4.8, h: 2.35, fontSize: 14.5, color: INK, margin: 0, valign: "middle", paraSpaceAfter: 8, isTextBox: true });
  takeaway(s, "Break-even takes 129 to 153 nights a year; the median established listing books 36 to 96", 6.05);
  s.addNotes("Presenter: Chris (about 1 minute 15 seconds).\n\nSo the last question is the one a newcomer would ask: if I buy a place today and put it on Airbnb, will it pay for itself? We looked at three typical starter properties: a one-bedroom condo, a two-bedroom condo, and a three-bedroom house, each priced for its own ZIP code. With today's 6.86% mortgage rate and 20% down, a typical established listing still comes up short every single month. That's about $980 for the one-bedroom, $2,060 for the two-bedroom, and $1,530 for the house, and that's before you even pay HOA fees. Only about a quarter of established listings actually cover their costs.\n\nAnd that's the good news, because those are the ones that survived. If we look at brand-new listings from last December, only about one in four was earning anything nine months later. We also asked whether you'd be better off just renting it out on a regular one-year lease. For a condo, even a top-performing Airbnb doesn't beat that. The one case that works is a house run as a top-quarter listing.\n\nSource: report Chapter 6. Backup file: slides 11 and 12.");
}

// ================================================================== 15. Answers
{
  const s = slideIn("DARK", "Answers and close");
  s.addText("OUR ANSWERS", { placeholder: "kicker" });
  s.addText("Good stays beat size; buying rarely pays", { placeholder: "title" });
  const a = [["Who wins?", "Neither side, on bookings.", "Once similar listings are compared, singles and pros book the same. Pros look worse because they crowd into beachfront towers."], ["How can an independent compete?", "On the stay itself.", "Warmer reviews, half the complaints. Keep the unit in repair, make check-in and parking easy, price near similar listings, stay off the crowded beachfront."], ["Is it still worth getting in?", "Rarely, with a mortgage.", "Only 22% to 25% of listings cover costs; newcomers do worse. A 12-month lease on a condo does as well; only a top-quarter house works."]];
  a.forEach(([q, ans, why], i) => {
    const x = M + i * 4.1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.45, w: 3.85, h: 4.2, fill: { color: "124B5A" }, line: { color: "124B5A" }, rectRadius: 0.08, objectName: "answer " + i });
    s.addText(q, { x: x + 0.25, y: 2.65, w: 3.35, h: 0.75, fontSize: 15, bold: true, color: SEA, margin: 0, valign: "top", isTextBox: true });
    s.addText(ans, { x: x + 0.25, y: 3.4, w: 3.35, h: 1.0, fontSize: 24, bold: true, color: SAND, fontFace: "Cambria", margin: 0, valign: "top", isTextBox: true });
    s.addText(why, { x: x + 0.25, y: 4.5, w: 3.35, h: 2.0, fontSize: 14, color: WHITE, margin: 0, valign: "top", isTextBox: true });
  });
  s.addNotes("Tim. 45 seconds. Slow down here.\n\nWHAT TO SAY\n\"So, our three answers.\n\nWho wins? Neither side, on bookings. Pros look worse at first, but that's because they're packed into the beachfront condo towers. When you compare similar listings, single hosts and pros book about the same.\n\nHow do independents compete? On the stay. Guests rate independents higher and complain half as often, mostly about things you can fix: AC, cleanliness, missing supplies. Add easy check-in, parking and a fair price.\n\nIs it worth getting in? Rarely, if you need a mortgage. Only about a quarter of listings cover their costs, and new ones do worse. A condo makes about the same on a regular 12-month lease. The one case that pays is a 3-bedroom house that books better than 3 out of 4 similar listings.\"");
}

// ================================================================== 16. Recommendation
{
  const s = slideIn("CONTENT", "Answers and close");
  head(s, "RECOMMENDATION", "Compete if you already own; think twice before buying");
  const col = (x, title, color, items, name) => {
    card(s, x, 1.6, 5.9, 4.3, MIST, name);
    s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: 1.82, w: 0.42, h: 0.42, fill: { color }, line: { color }, objectName: name + " dot" });
    s.addText(title, { x: x + 0.8, y: 1.75, w: 4.9, h: 0.55, fontSize: 19, bold: true, color: DEEP, margin: 0, valign: "middle", isTextBox: true });
    s.addText(items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1 } })), { x: x + 0.3, y: 2.5, w: 5.35, h: 3.3, fontSize: 15.5, color: INK, margin: 0, valign: "top", paraSpaceAfter: 9, isTextBox: true });
  };
  col(M, "Already own a property", TEAL, ["Price close to similar listings, not the whole market", "Offer self check-in, parking and a workspace", "Fix the unit before guests write about it", "Plan for the September slump", "Near a stadium: open event dates early, at a fair price"], "own column");
  col(6.8, "Thinking of buying", CORAL, ["Do not buy a condo to run as an Airbnb with a mortgage in 2026", "A house can work only at top-quarter performance or with far more than 20% down", "Compare against a 12-month lease first", "Budget for HOA fees and a hurricane deductible"], "buy column");
  takeaway(s, "Live demo: timagonch.github.io/DSBA_6211  (break-even calculator on the Story page)", 6.05);
  s.addNotes("Tim. 30 seconds, then the demo (3 minutes max).\n\nWHAT TO SAY\n\"So based on what we saw in the data, here's what we'd recommend.\n\nIf you already own a place: price close to similar listings, because those are the places you're really competing with. Offer self check-in and parking, since those go with more bookings. Fix the AC, cleaning and supplies before guests complain, because that's what most bad reviews are about. Plan for a slow September. And if you're near a stadium, open game dates early at a fair price.\n\nIf you're thinking of buying: at today's mortgage rates, the numbers don't work for a typical Broward condo on Airbnb. A 3-bedroom house can work if it books better than 3 out of 4 similar listings, or if you put down a lot more than 20%. Either way, check what a regular 12-month lease would bring first, because for a condo it's about the same.\n\nWe built a tool so anyone can test this with their own numbers. Let me show you.\"\n\nDEMO (tabs open: Overview, Demand map, What drives performance, What guests say, Our story)\n\n1. OVERVIEW, 20 seconds\n\"This is our dashboard. It's live online, runs on the same data as the report, and puts all five of our parts in one place.\"\nPoint at the short answer under the title.\n\"Up top is our answer in one line.\"\nClick Host type: Pro.\n\"Every number and chart updates with the filters. If you're not sure what a number means, hover it.\"\nHover the Median yearly revenue card.\n\"It tells you in plain words how we estimated it.\"\nClick Clear filters.\n\n2. DEMAND MAP, 35 seconds (Harper's part)\nPress Play. Pause around September.\n\"This is demand month by month across the county. Watch it build toward March and fade by September.\"\nClick a hexagon on the beach in Fort Lauderdale.\n\"Click any area and it shows what's there. Right on the beach it's mostly condos run by pros, the crowded towers that book the least.\"\n\n3. WHAT DRIVES PERFORMANCE, 35 seconds (Jason's part)\nPoint at the \"About zero\" card.\n\"When you compare similar listings, single hosts and pros book about the same. Size doesn't win, the listing does.\"\nPoint at the top of the traits chart.\n\"These are the traits that go with more bookings: self check-in, a verified host, parking.\"\nPoint at the price chart.\n\"And price matters. Listings priced 20% above similar places book about 7 or 8 fewer nights a year.\"\n\n4. WHAT GUESTS SAY, 20 seconds (Matthew's part)\nPoint at the negative reviews chart.\n\"Pros get about twice the share of negative reviews, 3.5% versus 1.7% for single hosts.\"\nPoint at Amenities in the complaints chart.\n\"And the complaints are about the unit. Amenities like the pool, parking and wifi come up in a quarter of all reviews, but in almost half of the negative ones. That's something any host can fix.\"\n\n5. OUR STORY, about 65 seconds (Chris's part)\nStart on 1BR condo, Typical.\n\"This is Chris's model, live. Start with the cheapest way in, a one-bedroom condo. Bought today with 20% down, a typical one comes up about $980 short every month. It needs 129 booked nights a year to break even, and by our estimate from reviews a typical one books about 60.\"\nPoint at the lease card.\n\"Put the same condo on a regular 12-month lease and you about break even.\"\nClick 3BR house.\n\"Houses do best on Airbnb, but even a typical three-bedroom house is still about $1,500 short a month.\"\nClick Top quarter.\n\"It only makes money when it books better than 3 out of 4 similar houses, about $270 a month.\"\nDrag the down payment slider.\n\"And anyone can put in their own down payment, rate or HOA and get their own answer.\"\n\n6. CLOSE, 10 seconds\n\"So the report gives the answer, and this lets anyone, a host or someone thinking of buying, check it for their own situation.\"\nBack to slides for the limits and questions slide.\n\nSHORT ON TIME\nSkip step 4. Matthew already covered it.\n\nWIFI BLOCKED\nDouble-click start_dashboard.bat in 2_Presentation_Day\\Offline_Dashboard.\n\nIF ASKED\n\"Only 60 nights a year?\" It's an estimate from reviews, so it could be low. The Bookings slider tests that: at double our estimate, a typical condo is still about $110 a month short.\n\"Why 51% pros here, 49% on the slide?\" The dashboard counts short-term listings only.\n\"Where's the World Cup?\" Bottom of Our story.");
}

// ================================================================== 17. Limits, more data, questions
{
  const s = slideIn("DARK", "Answers and close");
  s.addText("LIMITS AND NEXT STEPS", { placeholder: "kicker" });
  s.addText("What would sharpen the answer", { placeholder: "title" });
  const box = (x, title, items, name) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 2.3, w: 5.9, h: 3.6, fill: { color: "124B5A" }, line: { color: "124B5A" }, rectRadius: 0.08, objectName: name });
    s.addText(title, { x: x + 0.3, y: 2.45, w: 5.3, h: 0.55, fontSize: 18, bold: true, color: SAND, margin: 0, valign: "middle", isTextBox: true });
    s.addText(items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1 } })), { x: x + 0.3, y: 3.1, w: 5.35, h: 2.7, fontSize: 15, color: WHITE, margin: 0, valign: "top", paraSpaceAfter: 8, isTextBox: true });
  };
  box(M, "Limits", ["Bookings and revenue are estimated from reviews", "Calendars cannot separate booked from blocked nights", "Airbnb only, not Vrbo or other platforms", "Associations with controls, not proof of cause"], "limits");
  box(6.8, "Data we would collect next", ["Actual bookings and revenue (AirDNA or host exports)", "Nightly prices for every date", "HOA budgets and building rental rules", "Property-level insurance and flood-zone quotes"], "next data");
  s.addText("Thank you. Questions?", { x: M, y: 6.25, w: 12.1, h: 0.6, fontSize: 24, bold: true, color: WHITE, fontFace: "Cambria", margin: 0, valign: "middle", isTextBox: true });
  s.addNotes("Tim. 20 seconds, then questions.\n\nWHAT TO SAY\n\"A few limits. Bookings are estimated from reviews, the calendar can't tell a booked night from one the host blocked, and we only see Airbnb, not Vrbo.\n\nNext we'd want real booking data, plus real costs like HOA and insurance.\n\nThanks, happy to take questions.\"\n\nFOR QUESTIONS\nOpen the Backup Slides file.");
}

// ================================================================== Backup slides (detail for Q&A)
BACKUP = true;
} // end main deck

if (DECK === "backup") {
// ================================================================== Backup divider
{
  const s = slideIn("DARK", "Backup");
  s.addText("BACKUP SLIDES", { placeholder: "kicker" });
  s.addText("Detail for questions", { placeholder: "title" });
  s.addText("Not presented. Who Wins Broward County's Airbnb Market? Detail slides for each chapter, in report order, for answering questions.", { x: M, y: 2.3, w: 9, h: 0.6, fontSize: 18, color: PALE, margin: 0, isTextBox: true });
  s.addNotes("End of the talk. These slides are only for answering questions.");
}
// ================================================================== 3. Data and methods
{
  const s = slideIn("CONTENT", "Opening");
  head(s, "DATA AND METHODS", "One shared data build feeds every chapter");
  const src = [["Inside Airbnb", "4 scrapes: Dec 2025, Mar, Jun, Sep 2026"], ["Zillow", "home values and rents by ZIP"], ["Florida Dept. of Revenue", "actual home sales"], ["Freddie Mac", "30-year mortgage rate"], ["HUD", "fair market rents by bedroom"], ["Census", "ZIP code boundaries"]];
  src.forEach(([a, b], i) => {
    const y = 1.6 + i * 0.73;
    card(s, M, y, 3.6, 0.62, i === 0 ? DEEP : MIST, "source " + a);
    s.addText([{ text: a, options: { bold: true, breakLine: true } }, { text: b, options: { fontSize: 11 } }], { x: M + 0.18, y, w: 3.3, h: 0.62, fontSize: 13, color: i === 0 ? WHITE : INK, margin: 0, valign: "middle", isTextBox: true });
  });
  s.addShape(pres.shapes.RIGHT_ARROW, { x: 4.35, y: 3.5, w: 0.6, h: 0.5, fill: { color: SEA }, line: { color: SEA }, objectName: "arrow 1" });
  card(s, 5.1, 1.6, 3.4, 4.3, DEEP, "shared build");
  s.addText([
    { text: "Shared data build", options: { bold: true, fontSize: 18, color: SAND, breakLine: true } },
    { text: " ", options: { fontSize: 6, breakLine: true } },
    { text: "15,698-listing standard sample", options: { bullet: true, breakLine: true } },
    { text: "Host type: single, small (2 to 9), pro (10+)", options: { bullet: true, breakLine: true } },
    { text: "ZIP code and distance to beach, airport, port and stadium", options: { bullet: true, breakLine: true } },
    { text: "Bad prices flagged, reviews deduplicated", options: { bullet: true, breakLine: true } },
    { text: "Every decision logged so results replicate", options: { bullet: true } },
  ], { x: 5.3, y: 1.75, w: 3.05, h: 4.0, fontSize: 13.5, color: WHITE, margin: 0, valign: "top", paraSpaceAfter: 6, isTextBox: true });
  s.addShape(pres.shapes.RIGHT_ARROW, { x: 8.65, y: 3.5, w: 0.6, h: 0.5, fill: { color: SEA }, line: { color: SEA }, objectName: "arrow 2" });
  const tech = [["Regression with controls", "Ch 2, 4, 5"], ["Random forest, cross-validation", "Ch 4, 5"], ["Sentiment and topic analysis", "Ch 3"], ["Difference-in-differences", "Ch 5"], ["Break-even cost model", "Ch 6"], ["Interactive dashboard", "all"]];
  tech.forEach(([a, b], i) => {
    const y = 1.6 + i * 0.73;
    card(s, 9.4, y, 3.33, 0.62, MIST, "technique " + i);
    s.addText([{ text: a, options: { bold: true } }, { text: "   " + b, options: { color: SLATE, fontSize: 11 } }], { x: 9.55, y, w: 3.1, h: 0.62, fontSize: 13, color: INK, margin: 0, valign: "middle", isTextBox: true });
  });
  caption(s, "Bookings and revenue are Inside Airbnb estimates built from reviews; Airbnb does not publish actual bookings.", M, 6.4, 12.1, 0.35);
  s.addNotes("Presenter: Tim (about 1 minute).\n\nEverything starts from one shared data build, so every chapter uses the same listings and the same definitions. On the left are our sources: the four Inside Airbnb scrapes plus five outside sources for home values, actual sales, mortgage rates, rents and ZIP code boundaries.\n\nThe build cleans and joins them into a standard sample of 15,698 listings, labels each host as single, small or pro, and adds location measures like distance to the beach and to Hard Rock Stadium. Every judgment call is written down in a decisions log so someone else can reproduce our numbers.\n\nOn the right are the techniques the chapters use. One caveat for the whole talk: Airbnb does not publish bookings, so nights and revenue are Inside Airbnb's estimates from reviews. Source: report Data and methods.");
}

// ================================================================== 4. Ch1 supply and demand
{
  const s = slideIn("CONTENT", "Chapter 1: Market overview");
  head(s, "CHAPTER 1  |  MARKET OVERVIEW", "Supply grew 7%, but one in four listings left");
  const st = [["+7.3%", "net listing growth, December 2025 to September 2026"], ["26%", "of December listings were gone by September"], ["54%", "of the 5,485 new listings came from pros"], ["72", "median nights booked a year by an active listing"]];
  st.forEach(([b, l], i) => stat(s, M + (i % 2) * 2.75, 1.6 + Math.floor(i / 2) * 2.05, 2.6, 1.85, b, l, i === 2 ? CORAL : DEEP));
  s.addImage({ path: IMG("report/build/assets/ch1_1.png"), x: 6.25, y: 1.65, w: 6.45, h: 6.45 / 2.208, altText: "Guest reviews and listings reviewed per month, January 2019 to August 2026", objectName: "ch1 reviews chart" });
  caption(s, "Reviews rose 22% year over year, but so did the number of listings reviewed: reviews per listing stayed at about 2.6 a month.", 6.25, 4.65, 6.45, 0.55);
  takeaway(s, "Demand is growing, but supply grows almost as fast, so the typical listing is no busier than two years ago", 5.9);
  s.addNotes("Presenter: Harper (about 1 minute).\n\nOn supply: Broward went from 16,424 listings in December to 17,630 in September, up 7.3%. But that net number hides a lot of turnover. 26% of the December listings were gone nine months later, at about the same rate for every host type, and 5,485 new ones came in. More than half of the new listings came from professional operators.\n\nOn demand: guest reviews, our proxy for stays, grew 22% year over year. But the number of listings getting reviews grew just as fast, so reviews per listing stayed flat at about 2.6 a month. The median active listing books an estimated 72 nights a year. Source: report Chapter 1.");
}

// ================================================================== 5. Ch1 seasonality and neighborhoods
{
  const s = slideIn("CONTENT", "Chapter 1: Market overview");
  head(s, "CHAPTER 1  |  MARKET OVERVIEW", "Demand peaks in March and bottoms in September");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const idx = [99.7, 100.1, 130.6, 112.8, 103.6, 90.2, 100.0, 86.5, 73.6, 92.7, 97.5, 112.7];
  chart(s, "bar", [{ name: "Seasonal index", labels: months, values: idx }], {
    x: M, y: 1.55, w: 7.0, h: 4.3, barDir: "col", barGapWidthPct: 45,
    chartColors: idx.map((v, i) => (i === 2 || i === 8 ? CORAL : TEAL)),
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0", valAxisMinVal: 0, valAxisMaxVal: 140, valAxisMajorUnit: 20,
    showTitle: true, title: "Seasonal index of guest reviews, 2023 to 2025 average (100 = average month)", showLegend: false, ...AX, objectName: "season chart",
  });
  s.addText("Three submarkets", { x: 8.0, y: 1.55, w: 4.7, h: 0.45, fontSize: 18, bold: true, color: DEEP, margin: 0, isTextBox: true });
  const sub = [["Beachfront condo towers", "Hallandale Beach: 79% pros, median 24 nights", CORAL], ["Established mixed markets", "Fort Lauderdale: 53% pros, median 90 nights", SLATE], ["Inland neighborhoods", "Wilton Manors 96 and Dania Beach 102 nights, about a third pros", TEAL]];
  sub.forEach(([a, b, c], i) => {
    const y = 2.1 + i * 1.25;
    card(s, 8.0, y, 4.7, 1.1, MIST, "submarket " + i);
    s.addShape(pres.shapes.OVAL, { x: 8.2, y: y + 0.37, w: 0.36, h: 0.36, fill: { color: c }, line: { color: c }, objectName: "dot " + i });
    s.addText([{ text: a, options: { bold: true, breakLine: true } }, { text: b, options: { fontSize: 12.5 } }], { x: 8.75, y, w: 3.85, h: 1.1, fontSize: 14.5, color: INK, margin: 0, valign: "middle", isTextBox: true });
  });
  takeaway(s, "Income is concentrated December to May, and listings 1 to 3 miles inland book best", 6.05);
  s.addNotes("Presenter: Harper (about 1 minute).\n\nDemand is strongly seasonal. Using 2023 to 2025 reviews, March peaks at 131, which is spring break, the end of snowbird season and often Easter. September is the low at 74, the peak of hurricane season. December through May runs about 10% above average and June through November about 10% below.\n\nThe county also splits into three submarkets. Beachfront condo towers like Hallandale Beach are the most crowded and most professionalized, and they book the fewest nights. Fort Lauderdale is a mixed, established market. Inland neighborhoods one to three miles from the coast, led by independents, perform best: a median of 90 or more nights. Source: report Chapter 1, Figure 1.2 and Table 1.1.");
}

// ================================================================== 7. Ch3 sentiment
{
  const s = slideIn("CONTENT", "Chapter 3: What guests say");
  head(s, "CHAPTER 3  |  WHAT GUESTS SAY", "Guests write warmer reviews for independent hosts");
  const tiers = ["Single", "Small (2 to 9)", "Pro (10+)"];
  chart(s, "bar", [{ name: "Average sentiment", labels: tiers, values: [0.819, 0.800, 0.758] }], {
    x: M, y: 1.6, w: 5.9, h: 4.2, barDir: "col", barGapWidthPct: 55, chartColors: [C_SINGLE, C_SMALL, C_PRO],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.000", valAxisMinVal: 0.70, valAxisMaxVal: 0.85, valAxisMajorUnit: 0.05,
    showTitle: true, title: "Average review sentiment per listing (VADER, -1 to +1)", showLegend: false, ...AX, objectName: "sentiment chart",
  });
  chart(s, "bar", [{ name: "Negative share", labels: tiers, values: [1.68, 2.22, 3.50] }], {
    x: 6.8, y: 1.6, w: 5.9, h: 4.2, barDir: "col", barGapWidthPct: 55, chartColors: [C_SINGLE, C_SMALL, C_PRO],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.0\"%\"", valAxisMinVal: 0, valAxisMaxVal: 4, valAxisMajorUnit: 1,
    showTitle: true, title: "Share of reviews classified as negative (%)", showLegend: false, ...AX, objectName: "negative share chart",
  });
  caption(s, "399,691 English reviews; 11,812 listings with 5+ reviews, each weighted equally. The pro gap shows up in every month, January 2025 to August 2026.", M, 5.85, 12.1, 0.35);
  takeaway(s, "96% of reviews are positive overall, but pros get twice the share of negative ones", 6.3);
  s.addNotes("Presenter: Matthew (about 1 minute).\n\nWe scored the tone of almost 400,000 English reviews with VADER, a rule-based sentiment tool that rates text from minus 1 to plus 1. Most Airbnb reviews are positive, about 96%, so the differences are at the margin, but they are consistent.\n\nWeighting each listing equally, single-listing hosts average 0.819, small hosts 0.800 and pros 0.758. Pros also get about twice the share of negative reviews: 3.5% against 1.7% for single hosts. The ranking holds in every month we plotted. This describes the language of reviews, not proof that host size causes it. Source: report Chapter 3, Figures 3.1 and 3.3.");
}

// ================================================================== 8. Ch3 complaints
{
  const s = slideIn("CONTENT", "Chapter 3: What guests say");
  head(s, "CHAPTER 3  |  WHAT GUESTS SAY", "Complaints are mostly about the unit, not the host");
  const topics = ["Amenities", "Communication", "Cleanliness", "Location", "Value"];
  const shares = [48.2, 39.0, 33.8, 24.3, 11.7];
  chart(s, "bar", [{ name: "Share of negative reviews", labels: topics.slice().reverse(), values: shares.slice().reverse() }], {
    x: M, y: 1.6, w: 7.2, h: 4.35, barDir: "bar", barGapWidthPct: 45, chartColors: [SLATE, SLATE, SLATE, SLATE, CORAL],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0\"%\"", valAxisMinVal: 0, valAxisMaxVal: 60, valAxisMajorUnit: 10,
    showTitle: true, title: "Topics mentioned in the 10,542 negative reviews", showLegend: false, ...AX, objectName: "negative topics chart",
  });
  s.addText("What guests actually wrote", { x: 8.2, y: 1.6, w: 4.5, h: 0.45, fontSize: 17, bold: true, color: DEEP, margin: 0, isTextBox: true });
  card(s, 8.2, 2.15, 4.5, 3.75, MIST, "examples");
  s.addText([
    { text: "Broken air conditioning", options: { bullet: true, breakLine: true } },
    { text: "Dirty rooms and windows", options: { bullet: true, breakLine: true } },
    { text: "Damaged fixtures, missing supplies", options: { bullet: true, breakLine: true } },
    { text: "Listing did not match the photos", options: { bullet: true, breakLine: true } },
    { text: "Surprise parking fees", options: { bullet: true, breakLine: true } },
    { text: "Hard access, slow replies", options: { bullet: true } },
  ], { x: 8.4, y: 2.3, w: 4.1, h: 3.5, fontSize: 15, color: INK, margin: 0, valign: "top", paraSpaceAfter: 8, isTextBox: true });
  takeaway(s, "An independent competes on the stay itself: a well-kept unit and fast answers", 6.15);
  s.addNotes("Presenter: Matthew (about 1 minute).\n\nWe also screened reviews for five topics using keyword lists. Across all reviews, communication and location come up most. But in the 10,542 negative reviews the ranking changes: amenities lead at 48%, then communication at 39% and cleanliness at 34%.\n\nReading a sample of negative reviews, the complaints are concrete: broken air conditioning, dirty rooms, damaged fixtures, missing supplies, misleading descriptions, surprise parking fees. Most of these are about the unit, which is exactly what an independent host can control. Source: report Chapter 3, Figure 3.2 and text.");
}

// ================================================================== 9. Ch4 drivers
{
  const s = slideIn("CONTENT", "Chapters 2 and 4: Competition and drivers");
  head(s, "CHAPTER 4  |  PERFORMANCE DRIVERS", "Location, self check-in and parking drive bookings");
  const iw = 8.0, ih = iw / 2.88;
  s.addImage({ path: IMG("report/build/assets/ch24_2.png"), x: M, y: 1.65, w: iw, h: ih, altText: "Six leading permutation-importance signals for occupancy and revenue random forests", objectName: "importance chart" });
  caption(s, "Permutation importance from random forests tested on hosts the model never saw. Indicators: occupancy and revenue per bedroom.", M, 1.7 + ih, iw, 0.5);
  stat(s, 8.95, 1.6, 3.75, 1.3, "+4.2 pts", "occupancy with advertised free parking", TEAL, MIST, 28);
  stat(s, 8.95, 3.05, 3.75, 1.3, "+2.3 pts", "with a dedicated workspace", TEAL, MIST, 28);
  stat(s, 8.95, 4.5, 3.75, 1.3, "24%", "of occupancy the best model explains: a benchmark, not a forecast", DEEP, MIST, 28);
  s.addText("Host type adds little once the listing itself is known.", { x: M, y: 5.0, w: iw, h: 0.5, fontSize: 15, bold: true, color: DEEP, margin: 0, isTextBox: true });
  takeaway(s, "What an independent controls: easy check-in, parking, a workspace, and choosing the right location", 6.05);
  s.addNotes("Presenter: Jason (about 1 minute).\n\nTo find what drives performance we used two indicators: estimated occupancy and revenue per bedroom, so small and large properties compare fairly. We compared several models with cross-validation, splitting by host so the model is always tested on hosts it never saw. A random forest did best.\n\nDistance to the beach and self check-in lead for occupancy; self check-in, city and stadium distance lead for revenue. In the regression, advertised free parking goes with about 4.2 more points of occupancy and a workspace with 2.3. Host type adds little once you know the listing.\n\nThe model explains about a quarter of occupancy for unseen hosts, so it is a benchmark, not a precise forecast. Source: report Chapter 4, Figure 2.2.");
}

// ================================================================== 10. Ch4 pricing
{
  const s = slideIn("CONTENT", "Chapters 2 and 4: Competition and drivers");
  head(s, "CHAPTER 4  |  PRICING", "Pricing above look-alike listings costs bookings");
  const iw = 8.0, ih = iw / 2.865;
  s.addImage({ path: IMG("report/build/assets/ch24_3.png"), x: M, y: 1.75, w: iw, h: ih, altText: "Adjusted September relative-price associations with booked nights and rating", objectName: "price curve chart" });
  caption(s, "Each listing's price compared with the median of look-alike listings (same city, room type, size, location, amenities). Shading: 95% intervals.", M, 1.8 + ih, iw, 0.5);
  card(s, 8.95, 1.6, 3.75, 3.0, DEEP, "price stat");
  s.addText([{ text: "-7.5 nights", options: { fontSize: 38, bold: true, color: SAND, fontFace: "Cambria", breakLine: true } }, { text: "a year when priced 20% above look-alike listings", options: { fontSize: 15, color: WHITE } }], { x: 9.15, y: 1.75, w: 3.35, h: 2.7, margin: 0, valign: "middle", isTextBox: true });
  s.addText([
    { text: "Holds in March, June and September", options: { bullet: true, breakLine: true } },
    { text: "Ratings barely change (+0.01)", options: { bullet: true, breakLine: true } },
    { text: "No reliable price sweet spot", options: { bullet: true } },
  ], { x: 8.95, y: 4.75, w: 3.75, h: 1.2, fontSize: 14, color: INK, margin: 0, valign: "top", paraSpaceAfter: 4, isTextBox: true });
  takeaway(s, "Price close to the listings guests compare you with; a premium buys fewer nights, not better reviews", 6.05);
  s.addNotes("Presenter: Jason (about 1 minute).\n\nWe compared each listing's price with the median price of look-alike listings: same city, room type, size, location and amenities. A price 20% above that peer median goes with about 7.5 fewer estimated nights a year, with an interval from 6 to 9 nights. The pattern holds in March, June and September.\n\nThe higher price buys almost nothing in ratings, about one hundredth of a point. We looked for a pricing sweet spot, but the curve's shape was not stable across checks, so we do not claim one. These are associations, not a demand curve. Source: report Chapter 4, Figure 2.3.");
}

// ================================================================== 11. Ch5 demand
{
  const s = slideIn("CONTENT", "Chapter 5: World Cup");
  head(s, "CHAPTER 5  |  WORLD CUP CASE STUDY", "World Cup demand was real, early and local");
  const cats = ["Ordinary night", "Other tournament night", "Match night"];
  chart(s, "bar", [
    { name: "Within 10 mi of the stadium", labels: cats, values: [11.3, 15.1, 18.2] },
    { name: "20+ mi away", labels: cats, values: [10.9, 11.2, 11.4] },
  ], {
    x: M, y: 1.6, w: 7.4, h: 4.3, barDir: "col", barGapWidthPct: 55, chartColors: [CORAL, PALE],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "0.0\"%\"", valAxisMinVal: 0, valAxisMaxVal: 20, valAxisMajorUnit: 5,
    showTitle: true, title: "Share of June to September nights already taken on December 28, 2025", showLegend: true, legendPos: "b", ...AX, objectName: "world cup nights chart",
  });
  stat(s, 8.35, 1.6, 4.35, 1.3, "3 to 10", "extra early bookings per 100 match nights near the stadium, depending on the game", CORAL, MIST, 28);
  stat(s, 8.35, 3.05, 4.35, 1.3, "about 4 of 100", "extra tournament nights already booked near the stadium, beyond the usual near vs far gap", DEEP, MIST, 28);
  stat(s, 8.35, 4.5, 4.35, 1.3, "about 1%", "of reviews in the tournament window mention the World Cup", DEEP, MIST, 28);
  takeaway(s, "Total reviews near the stadium did not grow more than usual: fans may have replaced some summer stays, or reviewed less", 6.05);
  s.addNotes("Presenter: Tim (about 1 minute).\n\nHard Rock Stadium, just south of the county line, hosted seven World Cup matches last summer. We treat it as a case study of one event at one stadium.\n\nWe compared listings near the stadium with listings far away, on tournament nights versus ordinary nights. By December 28, our first snapshot, near-stadium listings already had about 4 more out of every 100 tournament nights booked than far listings, beyond the usual gap, and more on match nights. Ordinary summer weeks tested the same way moved only 1 or 2, so this stands out. The draw was December 5, so we can't tell whether these bookings came before or after it.\n\nFans were about 1 out of every 100 reviews, and total reviews near the stadium did not grow more than usual. Source: report Chapter 5, Table 1 and Section 5.2.");
}

// ================================================================== 12. Ch5 payoff
{
  const s = slideIn("CONTENT", "Chapter 5: World Cup");
  head(s, "CHAPTER 5  |  WORLD CUP CASE STUDY", "No late rush, and a World Cup title showed no clear payoff");
  const iw = 6.3, ih = iw / 1.795;
  s.addImage({ path: IMG("notebooks/figures/ch5/5_3_prices.png"), x: M, y: 1.6, w: iw, h: ih, altText: "Nightly price index for the same listings, March to September, by distance to the stadium", objectName: "price index chart" });
  caption(s, "Same listings' prices, March = 100. Near-stadium hosts held prices into the tournament, then cut them furthest.", M, 1.65 + ih, iw, 0.5);
  const ls = [["No late rush", "From March to June, near-stadium hosts filled no more of their open tournament nights than far hosts."], ["Rebranding showed no payoff", "464 listings put the World Cup in their title. They were already growing faster before, and we found no extra gain during the event."], ["One event, a few good nights", "In this case, the World Cup added some good nights, not a year of income."]];
  ls.forEach(([a, b], i) => {
    const y = 1.6 + i * 1.45;
    card(s, 7.25, y, 5.45, 1.3, i === 2 ? DEEP : MIST, "lesson " + i);
    s.addText([{ text: a, options: { bold: true, fontSize: 16, color: i === 2 ? SAND : DEEP, breakLine: true } }, { text: b, options: { fontSize: 13, color: i === 2 ? WHITE : INK } }], { x: 7.45, y, w: 5.05, h: 1.3, margin: 0, valign: "middle", isTextBox: true });
  });
  takeaway(s, "For a host near a venue: open event dates early, at a fair price", 6.05);
  s.addNotes("Presenter: Tim (about 1 minute).\n\nAfter December, little changed. There was no late rush of bookings near the stadium into June. Near-stadium hosts held prices up into the tournament, and those who raised prices more than 5% filled fewer of their open nights. By September their prices had fallen further than far listings'.\n\n464 listings put the World Cup in their title. They did get more reviews, but they were already ahead before the tournament, and we found no extra gain during it.\n\nIn this case, the event added some good nights, not a year of income. For a host near a venue: open event dates early, at a fair price. Source: report Chapter 5, Sections 5.3 to 5.5.");
}

// ================================================================== 13. Ch6 costs
{
  const s = slideIn("CONTENT", "Chapter 6: Is it worth starting?");
  head(s, "CHAPTER 6  |  IS IT WORTH STARTING?", "With a mortgage, the typical listing loses money monthly");
  chart(s, "bar", [{ name: "Short each month", labels: ["1BR condo ($245K)", "2BR condo ($405K)", "3BR house ($547K)"], values: [980, 2060, 1530] }], {
    x: M, y: 1.6, w: 7.2, h: 4.3, barDir: "col", barGapWidthPct: 55, chartColors: [CORAL, CORAL, CORAL],
    showValue: true, dataLabelPosition: "outEnd", dataLabelFormatCode: "\"$\"#,##0", valAxisMinVal: 0, valAxisMaxVal: 2500, valAxisMajorUnit: 500, valAxisLabelFormatCode: "\"$\"#,##0",
    showTitle: true, title: "Monthly shortfall at the median established listing's revenue, before HOA fees", showLegend: false, ...AX, objectName: "shortfall chart",
  });
  stat(s, 8.15, 1.6, 4.55, 1.3, "6.86%", "30-year rate, September 2026, with 20% down", DEEP, MIST, 28);
  stat(s, 8.15, 3.05, 4.55, 1.3, "22% to 25%", "of established listings earn enough to cover these costs", CORAL, MIST, 28);
  stat(s, 8.15, 4.5, 4.55, 1.3, "129 to 153", "nights a year needed to break even; the median listing books 36 to 96", DEEP, MIST, 28);
  takeaway(s, "Costs: mortgage, tax, insurance, flood cover, Airbnb fee. Revenue scaled to full-year prices.", 6.05);
  s.addNotes("Presenter: Chris (about 1 minute).\n\nChapter 6 asks the newcomer's question: if I buy a place today and list it, does it pay? We built a break-even model for three starter properties: a 1BR condo, a 2BR condo and a 3BR house, each priced in its own ZIP with Zillow values.\n\nAt the September rate of 6.86% with 20% down, the median established listing falls short every month even before HOA fees, cleaning and repairs: about $980 for the 1BR condo, $2,060 for the 2BR condo and $1,530 for the house. Only 22% to 25% of established listings cover these costs. Breaking even takes 129 to 153 nights a year. Revenue here is scaled from the September scrape to a full-year price level. Source: report Chapter 6, Table 6.1 and Figure 6.1.");
}

// ================================================================== 14. Ch6 newcomer odds
{
  const s = slideIn("CONTENT", "Chapter 6: Is it worth starting?");
  head(s, "CHAPTER 6  |  IS IT WORTH STARTING?", "New listings face worse odds; a lease often does as well");
  const g = ["Established (1+ year)", "First year", "No reviews yet"];
  chart(s, "bar", [
    { name: "Earning", labels: g, values: [64.4, 59.5, 23.8] },
    { name: "Still no bookings", labels: g, values: [15.2, 6.3, 41.4] },
    { name: "Gone", labels: g, values: [20.4, 34.2, 34.8] },
  ], {
    x: M, y: 1.6, w: 7.2, h: 4.3, barDir: "bar", barGrouping: "percentStacked", barGapWidthPct: 45, chartColors: [TEAL, SAND, "C9D3D7"],
    showValue: true, dataLabelPosition: "ctr", dataLabelFormatCode: "0\"%\"", valAxisMaxVal: 1, valAxisLabelFormatCode: "0%",
    showTitle: true, title: "Where December 2025 listings were by September 2026", showLegend: true, legendPos: "b", ...AX, objectName: "newcomer odds chart",
  });
  stat(s, 8.15, 1.6, 4.55, 1.95, "1 in 4", "listings with no reviews in December was earning nine months later", CORAL, MIST, 32);
  card(s, 8.15, 3.7, 4.55, 2.2, MIST, "lease note");
  s.addText([
    { text: "Condo: even a top-quarter Airbnb does no better than a 12-month lease", options: { bullet: true, breakLine: true } },
    { text: "3BR house run in the top quarter: the one case that covers its costs", options: { bullet: true } },
  ], { x: 8.35, y: 3.8, w: 4.2, h: 2.0, fontSize: 14.5, color: INK, margin: 0, valign: "middle", paraSpaceAfter: 8, isTextBox: true });
  takeaway(s, "Established listings are survivors; a brand-new listing starts with worse odds than the medians suggest", 6.05);
  s.addNotes("Presenter: Chris (about 1 minute).\n\nThose medians come from established listings, which are survivors. So we tracked listings from December to September. Of the listings that had no reviews yet in December, about a third were gone nine months later, 41% still had no bookings, and only about one in four was earning.\n\nWe also compared Airbnb with simply renting the unit on a 12-month lease, using HUD fair market rents adjusted to each ZIP. For a condo, even a top-quarter Airbnb does no better than a lease. A 3BR house run in the top quarter is the one case that covers its costs. Source: report Chapter 6, Figures 6.3 and 6.5.");
}

} // end backup deck

(async () => {
  require("fs").mkdirSync(CHART_DIR, { recursive: true });
  require("fs").writeFileSync(path.join(CHART_DIR, "specs_" + DECK + ".json"), JSON.stringify(SPECS, null, 1));
  if (process.env.SPECS_ONLY) { console.log("wrote chart specs", SPECS.length); return; }
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
