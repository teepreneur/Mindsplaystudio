# MindsPlay console: routes to a first device

Written 19 December 2026. Status: options for the team to decide on. Nothing here is committed.

## The short answer

**You do not have to go to China to start, and you should not start there.** Almost any device you sell will be made in or around Shenzhen, whichever route you pick. The question is only when you deal with a factory directly, and the answer is: when you are ordering 500 or more units of a device you have already proven with families.

The recommended path is four steps, each paying for the next:

1. **Now: make MindsPlay run as a console on Android.** One launcher app that holds every game, child profiles, offline play, full gamepad control. No hardware bought.
2. **Next: a 20 to 50 unit pilot** built from devices bought off the shelf, with your launcher loaded and your box around it. Sold or lent to families you already have.
3. **Then: a white-label run of 500 to 1,000 units** from a Shenzhen maker, with your logo, colours, boot screen and packaging on a design they already build. This is the first point a trip to China is worth it.
4. **Later: your own design**, then your own platform.

The reason this order works: a console is 20% box and 80% the software, the games and the shop behind it. The first step builds the 80% and it carries over to every later device.

## What we already have that matters

| Fact | Why it matters for a console |
| --- | --- |
| All six games are built in Unity, shipping on Windows, Mac and the browser | Unity builds for Android with the ordinary licence. That makes Android hardware the cheap, practical route. |
| Games are 90 to 220 MB each | Six games fit in under 1.5 GB. Even a 64 GB device holds many years of releases. |
| Games already support gamepads, and there is a touch control layer for phones | A handheld with built-in sticks and buttons, or a TV box with a controller, both work without redesigning the games. |
| Parent accounts, child profiles, skills reporting and payments already exist behind api.mindsplaystudiogh.com | This is the part most hardware start-ups have to build from nothing. The console is another client of the same system. |
| Pricing today is GHS 30 a game a month, or GHS 1,200 a year for everything | The console can be sold with a year included, so the device is the way in and the subscription is the business. |
| Ages run from 6 to 17 across the six games | One device has to suit a six-year-old's hands and not embarrass a sixteen-year-old. That argues against a toy look. |

One technical limit decides a lot: **Unity on Linux for ARM chips (Raspberry Pi and similar boards) is only offered under the Unity Industry and embedded deployment licences**, which are priced for car makers. Android on the same chips is a normal build target. So "build our own Linux box on a Pi" is not a sensible product route for these games, though a Pi or mini PC is fine for a desk prototype.

## The proof that this can work

Nex Playground is the closest comparison: a small family console that runs an Android-based system, plugs into a TV, and sells games by subscription. It sold about 5,000 units in 2023, about 150,000 in 2024 and more than 650,000 in 2025, and for one week of Black Friday 2025 it outsold Xbox in the United States. It launched at US$199 and is now US$249 or more, with a yearly games pass of about US$89. It did not compete on graphics. It competed on being safe, active and something parents approve of.

That is the position open to MindsPlay: not "a cheaper PlayStation" but **"the console parents say yes to, because it teaches the school curriculum and shows them what their child learned."** Nobody in Ghana or West Africa owns that position.

## The routes

Costs below are estimates from supplier listings and general industry figures, not quotes. Treat every number as something to confirm before spending.

### Route 1. Console in software (no hardware)

Build the MindsPlay launcher for Android: one app that starts on power-up, shows the game library, handles sign-in once and then plays offline, switches child profiles, and is fully usable with a controller. Build all six games for Android.

- **Cost:** development time only.
- **Time:** roughly 6 to 10 weeks, mostly testing each game's performance on cheap chips.
- **China trip:** no.
- **What you get:** MindsPlay on every Android tablet, phone and TV box families already own, and the software every later route needs.
- **Weakness:** it is not a product you can put in a box under a tree.

This is not optional. Every other route depends on it.

### Route 2. Pilot kit from off-the-shelf devices

Buy finished Android devices in small numbers, load the launcher, lock them to MindsPlay, and put them in your own box with a printed quick-start card.

Three shapes to try, a few of each:

| Shape | What it is | Rough device cost |
| --- | --- | --- |
| Handheld | Android handheld with built-in sticks and buttons, 5 to 6 inch screen | US$100 to 190 each in ones and tens |
| Tablet and controller | 8 inch tablet in a tough case, plus a Bluetooth controller | US$60 to 100 for the pair |
| TV box and controllers | Small Android box for the family TV, plus two controllers | US$50 to 90 for the set |

- **Cost:** about US$2,000 to 6,000 for 20 to 50 units including shipping and duty.
- **Time:** 4 to 6 weeks after Route 1 works.
- **China trip:** no. Order online or through an importer in Accra.
- **What you get:** real answers. Which shape do children pick up? Does it survive a term? Will parents pay, and how much? Does the battery matter during a power cut?
- **Weakness:** high cost per unit, someone else's logo on the device, no real margin.

### Route 3. White-label from a Shenzhen maker (the first real product)

Choose a device a factory already makes and have them produce it as yours: your logo moulded or printed on the shell, your colours, your boot animation, your launcher preloaded as the only home screen, your packaging.

- **Minimum order:** commonly 500 to 1,000 units; some makers go as low as 100 for an existing design.
- **Unit cost:** a basic 8 inch kids tablet is listed around US$40 to 50 at 1,000 units. A capable handheld is listed around US$137 at 500 units. A mid-range handheld that runs the games well will likely land between US$70 and 130 depending on chip and memory.
- **Total to budget:** roughly US$50,000 to 130,000 for 1,000 handhelds once freight, duty, certification, packaging and spare units are added. A tablet-based product would be about half that.
- **Time:** 3 to 5 months from first sample to stock in Accra.
- **China trip:** recommended once, before paying the main deposit. See "Do we have to go to China?" below.
- **What you get:** a product that is recognisably the MindsPlay console, at a cost that leaves a margin.
- **Weakness:** the shape is not unique. Another brand can buy the same shell.

### Route 4. Your own design, made by an ODM

You design the outside (shape, colours, button layout, perhaps a feature nobody else has), and the factory fits a proven circuit board inside it.

- **Minimum order:** usually 3,000 to 5,000 units.
- **One-off costs:** industrial design, plastic tooling and engineering, commonly US$40,000 to 150,000 before the first unit.
- **Time:** 9 to 14 months.
- **China trip:** yes, more than once, or a paid representative on the ground.
- **What you get:** a device nobody else can sell, and the start of real intellectual property in hardware.
- **Weakness:** a large fixed bet. Only worth it once Route 3 units have sold out.

### Route 5. Assemble in Ghana

Import the parts as kits and assemble, test and box them locally. Ghana has encouraged local assembly of phones and similar devices, and import treatment for kits can be better than for finished goods.

- **Worth it when:** volumes are in the thousands, and the made-in-Ghana story helps sales to schools, government and donors.
- **Not worth it first:** it adds a factory to manage on top of a product to prove.
- **Good middle step:** do final loading, testing, boxing and repairs in Accra from day one. That builds the skills without the risk.

### Route 6. Institutional route: schools first

Sell a classroom set (for example a TV box or a trolley of tablets with the launcher and a teacher view) to private schools, churches and NGOs before selling to homes. Class codes already exist in the account system.

- **Why consider it:** one sale moves 10 to 40 units, the buyer cares about curriculum more than about brand, and children then ask for the same thing at home.
- **Weakness:** slow buying cycles and term-time deadlines.

This can run alongside Route 2 and uses the same devices.

### Route 7. A real platform (the Xbox, PlayStation, Nintendo level)

What makes those three what they are is not the factory. It is: their own operating system and shop, tools that let other studios make games for them, a catalogue families want, and enough units sold that others want to build for it. Hardware is made for them by contract manufacturers, the same way yours would be.

The steps toward that, in order:

1. A catalogue big enough to justify a device (around 15 to 20 games across subjects and ages).
2. An installed base in the tens of thousands.
3. A kit that lets other African and educational studios publish on MindsPlay, with a revenue share.
4. Custom hardware generations on a regular cycle.

Routes 1 to 4 are the first rungs of exactly this ladder.

## Routes side by side

| Route | Units | Rough outlay | Time | China trip | Risk |
| --- | --- | --- | --- | --- | --- |
| 1. Software console | 0 | Team time | 6 to 10 weeks | No | Low |
| 2. Pilot kit | 20 to 50 | US$2k to 6k | 4 to 6 weeks | No | Low |
| 3. White-label | 500 to 1,000 | US$50k to 130k (handheld) | 3 to 5 months | Once, recommended | Medium |
| 4. Own design (ODM) | 3,000+ | US$250k and up | 9 to 14 months | Yes | High |
| 5. Ghana assembly | 2,000+ | Depends on partner | 6 to 12 months | Yes | High |
| 6. Schools first | 10 to 40 a sale | As Route 2 or 3 | Alongside | No | Low to medium |
| 7. Full platform | 50,000+ | Millions | Years | Standing presence | Very high |

## Do we have to go to China?

- **For Routes 1 and 2: no.** There is nothing to see that a sample in your hands does not show you.
- **For Route 3: go once, or pay someone to go for you.** The trip is for three things: meeting two or three shortlisted factories so you can judge who is real, agreeing the software customisation face to face with their engineers, and seeing the production line. A week in Shenzhen costs far less than one bad batch. The alternative is a sourcing agent plus a third-party inspection company that checks the goods before the final payment; this works, but you learn less.
- **For Route 4 and beyond: yes, repeatedly.** Custom hardware is not managed well by email.

Good times to go: the Hong Kong electronics fairs in April and October, when hundreds of these makers are in one hall and you can compare devices in an afternoon.

Rules that protect you whichever way you do it:

- Always buy and test samples (three or more) before any order.
- Pay in stages, commonly 30% deposit and 70% after inspection, never all up front.
- Put the software requirements in the contract: launcher as the only home screen, your signing keys, no preloaded third-party apps, and the ability to update devices over the air from your own server.
- Order 3 to 5% extra units as replacements, because sending faulty units back is not practical.

## Which shape should the device be?

My recommendation to test first is the **handheld**, with a way to connect to a TV as a later step.

- It is personal, which is what a child asks for and what a parent gives as a gift.
- It has its own battery and screen, so it works through power cuts and does not compete for the family TV.
- The games already work with sticks and buttons.
- It looks like a games console, not a school tablet. That matters most for the 11 to 17 group.

The tablet is cheaper and better for the youngest children, and the TV box is best for schools and siblings playing together. The pilot in Route 2 exists to test this guess instead of trusting it.

## What parents are actually buying

The device should be sold on things a phone or a PlayStation cannot claim:

- **Only learning games.** No browser, no video apps, no strangers, no adverts.
- **A weekly report** of what the child practised and mastered, sent to the parent's phone. The skills tracking is already built.
- **Works without internet** after the first sign-in, and uses little data when it does connect.
- **Follows the school curriculum**, with subjects named the way report cards name them.
- **Parent controls:** play-time limits, a homework-first lock, bedtime.
- **Tough and repairable,** with a local warranty in Accra.
- **New games arrive** through the year, so it does not go stale by February.

Suggested offer to test: the console with 12 months of every game included, then the normal yearly plan. The device is priced near cost; the subscription carries the profit.

## Costs and risks to plan for

- **Memory prices.** Memory chip prices rose very sharply through 2026 and makers have been raising prices or cutting memory. Quotes go stale quickly; ask how long each quote is valid.
- **Performance on cheap chips.** The games were made for PCs. Each must be tested on the target chip before choosing a device, and some will need lighter graphics settings. This is the single biggest technical unknown and Route 1 answers it.
- **Unity licensing.** Android builds fall under the normal Unity plans. Check which plan the studio's revenue and funding put it in before shipping hardware.
- **Ghana approvals.** Devices with Wi-Fi or Bluetooth need type approval from the National Communications Authority before import or sale. Imported electronics also go through the Ghana Standards Authority's conformity programme, charged as a small percentage of the shipment value with a minimum fee of a few hundred dollars. Start both early; they take weeks.
- **Duty and taxes.** I could not confirm the current rate for this kind of device. Sources give anything from 0% to 20% duty, plus VAT and levies, on the cost including freight. Get a clearing agent to quote against the exact customs code before fixing a retail price.
- **Batteries.** Devices with lithium batteries need shipping test papers from the factory. Ask for them with the sample.
- **Returns.** Plan for 3 to 5% faults and a repair desk in Accra.
- **Children's product rules.** Ghana first; selling in the UK, EU or US later brings stricter child safety and data rules. Worth knowing now so the design does not rule it out.

## The next 90 days

1. **Weeks 1 to 2.** Buy three test devices, one of each shape, at different chip levels. Build Xed and GranED Prix for Android and measure how they run.
2. **Weeks 2 to 8.** Build the launcher: library, child profiles, offline play, controller-only navigation, updates. Bring the other four games across.
3. **Weeks 6 to 10.** Assemble 20 to 50 pilot kits. Place them with existing subscriber families and one or two schools. Collect play time, breakages and what parents say they would pay.
4. **Weeks 8 to 12.** Send a written specification to eight to ten Shenzhen makers and compare samples and quotes. Start the NCA and GSA enquiries.
5. **Week 12.** Decide: shape, price, order size, and whether someone travels to Shenzhen before the deposit.

## Decisions for the team

1. Handheld, tablet or TV box as the first shape, or let the pilot decide?
2. What retail price would a parent in Accra pay for the console with a year of games? This sets the device budget, not the other way round.
3. Homes first, schools first, or both?
4. How much can be put at risk on a first production run, and is outside funding wanted before Route 3?
5. Who owns hardware day to day? It is a full job from Route 3 onward.

## Sources

- Nex Playground sales, pricing and system: [Wikipedia](https://en.wikipedia.org/wiki/Nex_Playground), [Fast Company](https://www.fastcompany.com/91460531/nex-playground-console-christmas-toy-gaming), [GamesRadar](https://www.gamesradar.com/hardware/a-machine-youve-almost-certainly-never-heard-of-just-spent-a-week-beating-the-ps5-as-the-second-best-selling-games-console-in-the-us-behind-the-switch-2), [TweakTown](https://www.tweaktown.com/news/109244/ps5-tops-black-friday-console-sales-while-xbox-was-outsold-by-the-nex-playground/index.html), [Naavik](https://naavik.co/digest/nex-playground-and-motion-gamings-second-act/), [Game Developer](https://www.gamedeveloper.com/business/-our-ambitions-are-as-big-as-the-wii-the-heady-dreams-powering-the-nex-playground)
- Unity embedded Linux licensing: [Unity embedded solutions](https://unity.com/en/solutions/embedded), [Unity support](https://support.unity.com/hc/en-us/articles/30686337343764-Where-can-I-find-more-information-about-Embedded-Linux-or-HMI-Human-Machine-Interface)
- Device listings and minimum orders: [Global Sources handhelds](https://www.globalsources.com/Handheld-game/Retro-Handheld-Game-Console-1221307467p.htm), [Global Sources Android 15 kids tablet](https://www.globalsources.com/Android-tablet/Android-15-Tablet-1227562553p.htm), [Alibaba Android handhelds](https://electronics.alibaba.com/product/android-gaming-handheld)
- Memory prices: [The Register](https://www.theregister.com/2026/02/02/dram_prices_expected_to_double/), [TrendForce](https://trendforce.com/news/2026/01/26/news-samsung-readies-new-price-hikes-consumer-dram-ssd-reportedly-doubled-nand-set-for-50-rise), [Bloomberg](https://www.bloomberg.com/graphics/2026-ai-boom-memory-chip-shortage/)
- Ghana approvals and duty: [NCA type approval](https://nca.org.gh/type-approval-conformance/), [GSA EasyPass data sheet](https://gsa.gov.gh/wp-content/uploads/2026/07/DATA-SHEET.pdf), [US Commercial Service: Ghana import tariffs](https://www.trade.gov/knowledge-product/ghana-import-tariffs)
