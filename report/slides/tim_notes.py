"""Speaker notes for Tim's slides (1, 2, 7, 9, 10, 11). Written to be talked through, not read.

Applied by: python3 tim_notes.py  (replaces the s.addNotes(...) of each block in build_deck.js)
"""
import json

NOTES = {
"// ================================================================== 1. Title": """Presenter: Tim. About 30 seconds. Just set the scene.

WHAT TO SAY
"Hi everyone. We looked at the Airbnb market in Broward County, Florida: that's Fort Lauderdale, Hollywood, Pompano Beach and the towns around them. It's one of the biggest short-term rental markets in the state.

We pulled four snapshots of every Broward listing from Inside Airbnb, December 2025 through September 2026, plus more than 835,000 guest reviews. Then we added five outside sources: home values, actual home sales, mortgage rates, rents and ZIP code maps. And we built a live dashboard, which I'll show you at the end."

TIP
Don't read the numbers on the right. They're there so the room sees the scale while you talk.""",

"// ================================================================== M2. Question and data": """Presenter: Tim. About 1 minute. This slide sets up the whole talk, so take your time.

WHAT TO SAY
"The first thing that jumped out at us is how concentrated this market is. Hosts with ten or more listings, we call them pros, are only 11% of the host accounts. But they run almost half of all the listings, 49%.

So we asked the question from the point of view of the little guy: an independent host, or someone thinking about becoming one. Three questions. One: who's actually winning, the pros or the independents? Two: if you're independent, how do you compete? Three: is it still worth getting in at all?

Each of us took a piece, and the chapters line up with those three questions.

Everything runs on one shared data build, on the right. Every chapter uses the same listings and the same definitions, so the numbers add up across the talk. One thing to keep in mind the whole time: Airbnb doesn't publish actual bookings. So nights and revenue are estimates built from reviews, and the same goes for everyone who studies this data."

IF ASKED
"How do you know who's a pro?" Airbnb lists how many listings each host account has, anywhere in the world. 10 or more is a pro, 2 to 9 is a small host, 1 is a single host.
Backup file: slide 2 shows the data build in detail.

HAND-OFF
"Harper's going to start with what the market looks like.\"""",

"// ================================================================== M7. Ch5 World Cup": """Presenter: Tim. About 1 minute 15 seconds. This is your chapter, so tell it like a story.

WHAT TO SAY
"Big events are the number one reason people give for buying a vacation rental: there's a big game coming, I'll make my money back. Last summer Hard Rock Stadium, just south of the county line, hosted World Cup matches, so we used that as a stress test.

The chart shows how many summer nights were already booked back on December 28, about three weeks after the World Cup draw. The orange bars are listings within 10 miles of the stadium, the light bars are 20 miles or more away. On a normal night, near and far look the same, about 11%. On match nights, near the stadium jumps to 18%, while far away stays at 11%.

Comparing that gap before and during the tournament, near-stadium listings had about 3.6 points more of their tournament nights taken. So the demand was real.

But it was small, and it came early. Only about 1% of reviews in that window even mention the World Cup. There was no last-minute rush. And 464 listings put 'World Cup' in their title, and it made basically no difference: about plus 1%, which could easily be zero.

So the takeaway is simple: don't buy or price a property around a one-off event. It gives you a few good nights, not a year of income."

IF ASKED
"How do you know it's not just summer?" We ran the same comparison on ordinary summer weeks with no matches. Those only moved 1 to 2 points, so the 3.6 is real.
"What's difference-in-differences?" We compare how much things changed near the stadium with how much they changed far away. Whatever happened to everyone cancels out.
Backup file: slides 9 and 10.

HAND-OFF
"Chris is going to bring it home with the money question: is it worth buying in?\"""",

"// ================================================================== 15. Answers": """Presenter: Tim. About 1 minute. Slow down here. This is the payoff of the whole talk.

WHAT TO SAY
"So, putting all six chapters together. Our three answers.

Who wins? Honestly, neither side, at least on bookings. Pros look worse at first, but that's because they're packed into the crowded beachfront condo towers. Once you compare similar listings, single hosts and pros book about the same.

How does an independent compete? On the stay itself. Guests write warmer reviews for independents and complain about half as often. And the complaints are about things you can fix: the AC, cleanliness, missing supplies. Add easy check-in, parking, and a price that's close to similar listings, and you're competitive.

Is it still worth getting in? Rarely, if you need a mortgage. Only about a quarter of established listings cover their costs, and brand-new ones do worse. For a condo, just renting it out on a regular 12-month lease does as well. A top-quarter house is the one case that works."

TIP
Point at each column as you go. Pause for a second after "Rarely, if you need a mortgage." It lands better.""",

"// ================================================================== 16. Recommendation": """Presenter: Tim. About 45 seconds, then the demo (3 minutes max).

WHAT TO SAY
"So what would we tell our client?

If you already own a place: compare yourself to listings like yours, not the whole market. Price close to them. Offer self check-in, parking and a workspace. Fix the unit before guests write about it. And plan for September, it's the slow month.

If you're thinking of buying: we wouldn't buy a Broward condo to run as an Airbnb with a mortgage in 2026. A house can work, but only if you can run a top-quarter listing or put a lot more than 20% down. Check what a normal lease would get you first, and budget for HOA and a hurricane deductible.

And the nice part is you don't have to take our word for it. We built a tool anyone can use, so let me show you."

DEMO (switch to the browser; tabs already open on Overview, Demand map, What guests say and Our story)

1. OVERVIEW, about 20 seconds
"This is the dashboard. It's live at the link on the slide, so anyone can use it after today. It's built on the same data as every chapter."
Click a city in the filters, then Host type: Pro.
"Everything updates for whatever you pick. Here's just Fort Lauderdale, just the pros. And if a number isn't obvious, hover over it." Hover the Median yearly revenue card. "It tells you in plain words how we estimated it."

2. DEMAND MAP, about 40 seconds
Press Play and let it run 3 or 4 months, then pause around September.
"This is guest demand month by month. Watch it build toward March and drain out by September. That's the seasonality Harper talked about."
Click a hexagon near the beach.
"Each of these is a small area, about a quarter mile. Click one and you see what's inside: how many condos versus houses, pros versus independents. You can see the beachfront is mostly pros."

3. WHAT GUESTS SAY, about 25 seconds
Switch Complaints from between Pro and Single.
"This is Matthew's chapter. Flip between host types and you see where the complaints come from and what they're about. Most of it is stuff any host can fix."

4. OUR STORY, THE CALCULATOR, about 60 seconds. This is the big moment, take your time.
Start on 1BR condo, Typical.
"This is Chris's break-even model, but live. A typical one-bedroom condo bought today with 20% down: you're short about a thousand dollars a month." Point at the lease card. "Rent the same condo out on a normal lease and you roughly break even. So the Airbnb doesn't win."
Switch to 3BR house, then Top quarter.
"Now a three-bedroom house, run really well, top quarter. That one finally comes out ahead."
Drag the down payment slider up.
"And if you're the newcomer, plug in your own down payment, rate or HOA and get your answer in seconds."

5. CLOSE, about 15 seconds
"So the report gives you the answer, and this lets any host or buyer test it against their own situation. Thanks." Back to the slides.

IF SHORT ON TIME
Skip step 3. Overview plus the calculator carries the message.

IF THE WIFI BLOCKS THE SITE
Double-click start_dashboard.bat in 2_Presentation_Day\\Offline_Dashboard. Same dashboard, no internet. The map just has a plain dark background.

IF ASKED
"Why does it say 51% pros and the slide said 49%?" The dashboard only counts short-term listings, stays under 30 nights. The slide counts all listings.
"Where's the World Cup?" Scroll down on Our story, it's right below the calculator.""",

"// ================================================================== 17. Limits, more data, questions": """Presenter: Tim. About 30 seconds, then questions.

WHAT TO SAY
"Quickly, what would make this better. The biggest limit is that Airbnb doesn't publish real bookings, so nights and revenue are estimated from reviews. The calendar can't tell a booked night from one the host blocked. We only see Airbnb, not Vrbo. And everything we found is a strong association, not proof of cause.

If we kept going, the first thing we'd get is actual booking and revenue data, from a service like AirDNA or from hosts directly. Then nightly prices for every date, HOA budgets, and real insurance quotes. That would tighten the money answer the most.

Thanks everyone, happy to take questions."

FOR QUESTIONS
Open the Backup Slides file. Each chapter has two detail slides in the same order as the talk.""",
}

p = "build_deck.js"
s = open(p).read()
for marker, text in NOTES.items():
    a = s.index(marker)
    b = s.index("s.addNotes(", a)
    e = s.index(");\n", b) + 2
    s = s[:b] + "s.addNotes(" + json.dumps(text, ensure_ascii=False) + ");" + s[e:]
open(p, "w").write(s)
print("updated", len(NOTES), "slides")
