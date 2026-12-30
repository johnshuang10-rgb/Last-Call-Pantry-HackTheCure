# Last Call Pantry

HackTheCure 2026, Nutrition & Food Security track. Solo project by Johnson Huang, built Dec 27-30, 2026.

Live demo: https://last-call-pantry-acme-7749.vercel.app/

Free closing-time surplus food, only if it fits your health needs. Shops post unsold closing-time food, the tool matches it three ways: safe for your health needs, fills a nutrient gap, and available near you tonight. Unsafe food is blocked with the reason named, a safe swap is offered, and pickup uses a QR pass with a PIN. It is a tool, not a game. No characters, no storyline, the only story is how it helps people.

## Run it

Binary image assets are stored base64-encoded (`*.b64.txt`) because this repo was pushed through a text-only API. Decode once, then serve the folder with any static server:

    python3 scripts/decode-assets.py
    python3 -m http.server 8000

Then open http://localhost:8000/. The live demo above needs no setup. Map tiles load from OpenStreetMap online; a bundled offline tile cache is not included in this repo.

## Honest sample data

All drops, portions, prices, shops and pickup times in the demo are sample data, labelled in the app. This is not real inventory, there is no live pantry or shop partnership, and no order or payment is placed. All eight Markham dishes match actual public Uber Eats Markham menu items checked Dec 29-30, 2026: Boardwalk Classic Burger $13.12, Smashed Chickpea Salad Wrap $9.99, Red Split Lentil Dahl Bowl $12.99, Mediterranean-Spiced Chicken Bowl $24.15, Spinach Feta and Cage Free Egg White Wrap $7.15, Parfait Rise & Shine Dairy $7.99, Fruit Bowl $6.00, Garden Salad (Mixed Green Salad) $10.00. Prices change, Uber cannot preset cart or customization from a link, so the app copies a customization checklist and opens the exact store/item page for manual apply. No partnership with any shop or Uber is claimed.

## Safety

This tool does not give medical advice and does not replace checking the food label. Unknown ingredients are treated as not safe. Passed expiration is blocked. Health needs are stored only on the device, location is coarse area only, no GPS or exact address is stored or sent. Food photos are sample/demo images; rights to confirm before any judged or commercial use.

## AI disclosure

Built with AI assistance (coding, generated sample food imagery, research) under Johnson's direction and final decisions. Safety matching is deterministic rules in code, not a model guessing. Patterns were studied from MIT-licensed repos SaveTheServe and ZeroWasteLink; no code was copied. Gallery and ingredient-builder interaction formats were inspired by reference templates only; all code and assets here are original or credited below.

## Credits

Three.js (MIT, bundled in chunks under assets/three). qrcode-generator by Kazuhiko Arase (MIT, assets/qrcode.min.js). OpenStreetMap contributors for map tiles and data. NASA Earth Observatory Blue Marble Next Generation imagery for the globe, credited in the location sheet. Evidence stats in the app: York Region Public Health (22.1% of York Region households food insecure in 2024), Statistics Canada, Second Harvest, Health Canada, Diabetes Canada.

---

HackTheCure Nutrition. Diet-matched closing-time surplus tool. No game, no characters, no models. 5 health filters, blocked reasons, QR pickup pass, merchant tray demo, evidence, impact counter.
Patterns studied from MIT repos SaveTheServe (raktim2022) and ZeroWasteLink (parthksingh1), no code copied. AI assisted, Johnson final decisions.
Dec 27 rebuild: original Three.js walkthrough ring hall inspired by gallery walkthrough format only. No template code or images copied. Framed food boxes both walls, brass lamps flicker on approach, scroll/drag walk, click step closer, click again open, claim QR pass. Health filters dim blocked boxes.
Three.js r160 is bundled locally at assets/three.module.js (MIT, licence header kept in file) so the gallery does not depend on a CDN.

## Dec 28 judge, community, accessibility, region, proof update
First load starts unfiltered with Jazz and Voice off. Plaque states York Region purpose and sample drops. Who choice Senior/Family/Student, nutrient gap badges and receipt gap line, community pilot triangle with York Region 2024 stat and sample impact counter. Ten languages, Senior mode without sliders, guided coach, Help assistant, sample map in York Region. Region picker Markham/York, Scarborough, Toronto, America example with local equivalent shops, unavailable dishes showing closest safe equivalent or Request a drop. Huge SAFE FOR YOU / NOT SAFE proof with tap-why sheet. Source split into index.html plus assets/main.js, assets/data.js, assets/audio.js. Three.js r160 MIT bundled as 24 base64 chunks in assets/three, reconstructed at runtime, no CDN dependency.

## Dec 28 declutter update
Tiny side rail: language globe+code, world area button, age profile, Map/Help/Pilot. Location sheet has world map pinpoint + search, coarse sample areas only, closest sample shops update. Starting UI asks age with Child/Teen/Adult/Senior pictures, optional age slider and Female/Male/Prefer not say for rough calorie aim, derives Senior/Family/Student. Top filters/jazz/voice/goal/plaque minimized in one clean row, Senior targets stay large. SAFE proof banner compact. Finish/Start over clear of tray desktop and phone.

## Dec 28 globe + age transform update
Location sheet is an actual spinning 3D Earth (Three.js, original procedural continent texture, no map tiles or copied assets). Drag rotates with inertia, tap pinpoints nearest of 32 sample areas across North America, South America, Europe, Africa, Asia and Oceania, globe stops and zooms to the region, continent chips fly to each continent, search overrides continent filter. Sample shops/dishes update with local equivalent templates, coarse area only.
Age start UI replaces stick figures with Johnson-supplied male and female transform videos, compressed and chunked under assets/age-male and assets/age-female for deploy size, assembled as blob URLs, muted inline, poster fallback, scrubbed by age slider/buttons with nonlinear age-to-time mapping and height scale. Prefer-not-say currently uses male asset; AGE_ASSETS in main.js is swap-ready for a supplied neutral video.

## Dec 28 Earth, plate, portion, Uber handoff update
Globe uses NASA Earth Observatory Blue Marble Next Generation July 2004 equirectangular imagery, credited in the location sheet, resized to 3072x1536 WebP and chunked under assets/earth-day. Derived bump/specular ocean maps, subtle procedural clouds, atmosphere rim shader, stars and terminator lighting. Pins use existing accurate lat/lon for 32 sample areas.
All bowl dishes use Johnson-supplied top-view wooden plate, checker background removed by circular mask, chunked under assets/wooden-plate, ingredients arranged in visible sections on top. Safe banner and receipt sit below top filter UI. Gallery sector word shrunk/wrapped left, Your goal pill moved bottom-right. Dish/ingredient/shop sample names translate for major languages where dictionary coverage exists.
Portion scale beside dish: ruler cm/inches, plate plus hand visual, Small/Regular/Large, grams on receipt and scale, updates on add/remove.
Finish opens Uber handoff summary with kept/removed/swapped ingredients, safe proof, portion, shop, PIN, checked Dec 28 courier estimate example in York Region, prices change, no booking made. Big Buy on Uber demo button advances tracking states. Honest note: demo handoff, real Uber cart injection not available, courier cannot buy food, item must be paid/ready at shop.

## Dec 28 regional menus update
Globe location now changes the food, not only shop names. Eleven regional menus, 8 dishes each: Canada/York, Japan, China, Korea, India/South Asia, Middle East, Europe, Latin America, Africa, Southeast Asia, Oceania. Each dish has matching original generated food photography (36 new regional dish images sliced from 4 original sprite sheets under assets/regional), builder ingredients, health tags, nutrient gap badges, portion/receipt and Uber handoff. Sample shops are local equivalents, one dish per region shows not near you with closest safe equivalent or Request a drop. Deep link ?region=tokyo&open=3 opens a dish builder. Just-added guide toast moved below dish title area, compact. Bowl plate ingredients centered and larger, filling the plate.

## Dec 29-30 final update
Free food tonight sheet with crossed regular price to $0 tonight sample, portions left, expiry countdown, shop-confirmed sample proof. + More needs in top filter row (allergy, vegetarian, vegan, kosher check, soft food, low potassium, pregnancy check, no pork, no spicy). Why safe proof frontmost, How is this free explains closing surplus not charity, sample drops labelled not real inventory. Real OpenStreetMap 2D street map (attribution in sheet), movable, click coarse location, animated route to closest safe, no GPS stored. 3D map removed. Boardwalk Classic Burger $13.12 checked Dec 29 2026 on public Uber Eats menu, exact item link opens with copied customization checklist, Uber cannot preset cart/customization from a link, no partnership, no order placed. Real scannable QR pickup pass (qrcode-generator by Kazuhiko Arase, MIT, bundled assets/qrcode.min.js) encoding dish and PIN. Language revert restores original English. Coach hides while any sheet is open.
Credits: Three.js MIT, qrcode-generator MIT, OpenStreetMap contributors for map tiles, NASA Earth Observatory Blue Marble imagery credited in location sheet. Food photos are sample/demo images, rights to confirm before judged submission.
