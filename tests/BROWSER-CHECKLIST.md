# V64 browser release checks

**Use this checklist only when the user explicitly requests browser testing.** Interface changes, implementation requests and releases do not authorise browser testing. Static validation remains the default.

When explicitly requested, run against localhost and the built artifact. Use separate test projects, never live tour data.

| Check | Chrome/Chromium | Firefox | Safari |
| --- | --- | --- | --- |
| V64 Power: trace a supply to multiple distros, check RCBO ways and cable keys on paper, and compare internal borders in Power Calcs and Fan Outs | Required | Required | Required |
| V63 Fixture Patch: check groups with empty and assigned colours, Col 3 on the owner and shared viewer, and matching PDF columns | Required | Required | Required |
| V60 accounts: separate projects/tabs, complete local saves, template defaults and updates, reviewed Add/Replace and Cancel, local/online conflicts, recovery, expired sign-in, offline reopening at the public address and preserved guest storage | Required | Required | Required |
| V58 Project Settings: always open on Project Info; all six icon-and-name toolbar buttons switch pages and highlight the current page; no nested sidebar expansion; Project Owner/contact/footer settings save and reload; Version edits update Revision Summary without changing older revisions | Required | Required | Required |
| V57 Truck Pack: case add/edit/import, metric/imperial conversion, trailer presets/custom details, 1/2/4 views, all camera presets/cube, drag and cancel, castors/end rotation/lifter stacking, collision/bounds rejection, save/reload and reset | Required | Required | Required |
| V56 fixture images, mode/channel information, no wheel display, GDTF-free MVR export and imported attachment round trip | Required | Required | Required |
| V55 PDF settings order, first-header/preview collapse and independent remaining-header and footer font/size/style/colour | Required | Required | Required |
| V55 three-part filenames, custom characters, global/per-document structures, preview saved choices and all seven PDF download names | Required | Required | Required |
| V55 Tour Logo stacks scaled to 1.7 stay centred and clear of document content in settings, preview and export | Required | Required | Required |
| Sidebar page routes, dynamic Patch/Rack sub-pages, active states, compact preference and keyboard focus | Required | Required | Required |
| V53 compact hover: no Home heading, inactive groups show destinations, sub-pages show only their name, single-patch shortcut is not duplicated in rail or flyout | Required | Required | Required |
| Active sub-page highlighting; switching page groups closes the previous group in both sidebar modes; Looms and label-with-R icons | Required | Required | Required |
| Home → Project Settings works from expanded/compact navigation and is absent from Menu | Required | Required | Required |
| Help above Menu describes each current page/sub-page; close, Escape, backdrop, focus return and mobile drawer behaviour | Required | Required | Required |
| Loom cards start collapsed; opened cards survive navigation and reload; collapsing parent closes extensions; denied storage does not break controls | Required | Required | Required |
| Welcome renders from JSON and with JSON loading unavailable; content matches in both cases; retired walkthrough is absent | Required | Required | Required |
| Errors control appears only for active errors, closes when errors are cleared or ignored, and remains accessible through the sidebar Menu; preserve count and acknowledgement behaviour | Required | Required | Required |
| Mobile drawer: open/close, Escape, outside click, focus containment and return; sidebar-only scrolling | Required | Required | Required |
| Expanded/compact sidebar content fitting and unchanged print/PDF geometry | Required | Required | Required |
| Fixture Patch sidebar destinations, Home universe routes, populated Menu and empty Import action | Required | Required | Required |
| Universe selection, green footprints, # IDs, hover/focus details, Shift selection and reviewed moves | Required | Required | Required |
| Drag across wrapped/scaled universe grid; green/red validity; Escape, pointer cancellation, outside drop and review cancellation retain original data | Required | Required | Required |
| PDF session column buttons reflect empty columns, isolate live preferences, preserve per-type omissions and show Qty / relocated page toggles | Required | Required | Required |
| Welcome: current site/email links, large arrow to Open Help, reduced-motion handling, focus containment and dismissal; walk-through stays disabled | Required | Required | Required |
| At a 1500px viewport, verify 200px expanded / 60px compact navigation, full remaining workspace width and 10px header/app-shell padding; repeat at narrow widths with no document-level horizontal overflow | Required | Required | Required |
| Fixture Patch, Power Calcs, Device Config, Rack Layout and Front/Rear Labels fill the sheet, preserve transformed height and recalculate after resizing | Required | Required | Required |
| Home, Control, Network, Looms, Table View, Errors, Positions, Universe Detail and Project Settings stay within the page while controls wrap at their normal size | Required | Required | Required |
| Unified Control shows Consoles then NPUs in Card and Table views, including empty sections and shared add/expand/collapse actions | Required | Required | Required |
| Control Table location groups collapse independently, sorting keeps child rows attached, and spreadsheet navigation/copy/paste/drag-fill works | Required | Required | Required |
| Control Location cells mirror matching Position Summary colours and Power Position styling; card position names use the Project Font | Required | Required | Required |
| Print, PDF preview and exported documents retain their document geometry without live responsive transforms | Required | Required | Required |
| Project Settings page navigation, linked Project/Production fields and mandatory Tour Logo PDF output | Required | Required | Required |
| Project Font, units, custom voltage and Project Info owner settings save/load and refresh the app without changing application-control fonts | Required | Required | Required |
| Export defaults initialise each preview; preview changes remain session-only | Required | Required | Required |
| Page Title styling, linked line 2, footer presets/custom templates, remaining-header inheritance and reserved footer areas render correctly | Required | Required | Required |
| Vendor and 2nd Logo visibility/export controls persist and update the live first-page header preview | Required | Required | Required |
| Home customisation keeps stats fixed, Revision Summary last/Big and Big Fixture Summary in two columns | Required | Required | Required |
| Position Summary Name, Colour and Manual ordering persist and arrow controls reorder correctly | Required | Required | Required |
| Position Summary Rectangle/Box default and custom PDF grids protect headers and footers | Required | Required | Required |
| Fixture picker with apostrophes in names | Required | Required | Required |
| Add Fixtures duplicate-ID warning remains in-flow with both resolution actions visible | Required | Required | Required |
| Patch Fixture closes Patch Options; Patch & Add More returns to the retained manufacturer after normal and duplicate-ID saves | Required | Required | Required |
| Fixture Patch PDF starts each fixture type on a new page, hides empty columns per type, fits both orientations and repeats continuation headers | Required | Required | Required |
| Fixture Patch PDF Fixture Summary and Patch Revision Notes toggles persist and page/footer totals update | Required | Required | Required |
| Unlocked Fixture Patch navigation crosses every editable field and skips read-only or hidden columns | Required | Required | Required |
| Fixture Summary matches Home, closes on outside click/Escape, and refreshes after edits | Required | Required | Required |
| Fixture information overrides survive save/load and affect every mode and newly added matching fixtures | Required | Required | Required |
| Add GDTF File accepts a matching fixture and rejects mismatched fixture identity or mode data | Required | Required | Required |
| Unpatch retains fixture rows with blank Universe and Address; delete removes only selected fixture rows | Required | Required | Required |
| Errors group by page; Ignore and Restore move selected errors and update the active badge | Required | Required | Required |
| 2,300 W fixture on 230 V circuit reports 10 A | Required | Required | Required |
| Unknown watts show incomplete circuit and phase totals | Required | Required | Required |
| Add, resize and delete first/middle distros; preserve other labels | Required | Required | Required |
| Save/reload and portable project round trip | Required | Required | Required |
| Malformed project leaves current work unchanged | Required | Required | Required |
| Storage denied/full shows recovery action; second tab pauses writes | Required | Required | Required |
| ZIP/GDTF import, corrupt ZIP rejected, built GDTF thumbnail | Required | Required | Required |
| Device Config single-port parent promotion, multi-port children and full-width tables | Required | Required | Required |
| Device Config VLAN Setup and Global Subnet controls open, close and refresh correctly | Required | Required | Required |
| Device Config + Device picker filters Manufacturer and Device lists, shows Info & Setup, and saves preconfigured network devices | Required | Required | Required |
| DMX Node Quick Config fills consecutive universes; Select All and ±1/5/10 controls update only selected ports | Required | Required | Required |
| Looms build, save, reload, edit and delete cable rows; Christie Lites catalogue selection and manual cable entry both remain available | Required | Required | Required |
| Loom Cable List aggregates category, cable type and length totals and returns to category choices with Back | Required | Required | Required |
| Multi-network-port DMX Nodes show front/rear VLAN controls in Rack Layout and no VLAN value on the Device Config parent row | Required | Required | Required |
| Generic, Luminex and Pathway VLAN templates detect project devices, preserve custom edits and retain VLAN status and assignments | Required | Required | Required |
| Device Config Shift ranges, list drag-fill, Facing column and constrained directions | Required | Required | Required |
| Device Config tables sort independently; first and Delete columns stay aligned across Console and device tables | Required | Required | Required |
| Network Port Configuration sub-tab saves on device-tab changes and Cancel discards the current unsaved form | Required | Required | Required |
| Global Subnet overlays all page content and closes by button, outside click and Escape | Required | Required | Required |
| Device Config PDF repeats the VLAN grid, supports Location and per-row visibility, preview-only tree collapse and footer-safe continuation pages | Required | Required | Required |
| DMX Node and Network Switch management fields remain on parent rows | Required | Required | Required |
| Filters start collapsed; location groups expand, collapse and delete safely; Global Subnet defaults new devices and applies only on command | Required | Required | Required |
| `+ Supply` loads JSON labels, starts blank and cancels cleanly if loading fails | Required | Required | Required |
| Power and label PDF preview/download; inspect physical dimensions | Required | Required | Required |
| Power Calcs, Fan Outs and conditional Phase Totals navigation | Required | Required | Required |
| Power Calcs compound Fix IDs resolve every supported separator, mixed fixture types, positions, watts and duplicate warnings | Required | Required | Required |
| Power and Fan Outs PDF exports start each distro with full headers/logos, fit both orientations and protect footer space | Required | Required | Required |
| Power PDF summaries follow the final Socapex; omit final Totals for exactly one Supply and retain them for zero/multiple Supplies | Required | Required | Required |
| Labels distro navigation and Front/Rear/Table controls | Required | Required | Required |
| Labels starts in Table View before generation; generated Front/Rear labels persist, freeze Power updates, update on command and export correctly | Required | Required | Required |
| Network Device Config tabs and actions share one toolbar | Required | Required | Required |
| 1,000-fixture project editing, navigation and exports | Required | Required | Required |

`node tests/release-regressions.cjs` covers calculation, migration, import and storage failures plus a 10,000-fixture data round trip. This is not a claim that the browser matrix or large-project rendering has passed. Record browser/version and actual outcomes when publishing.

## V54 global interface checks

- Home: compact Edit Home control, no Project Info button, title centred between unequal-width logos.
- Project Settings: all six sections available in the settings toolbar; all Job Types offer the three new subtypes.
- Production Contacts: add Job Title and Name inline, rename, edit, reorder by drag or Up/Down, toggle visibility and reload; linked values and contact IDs remain intact.
- Vendor fields: no add-contact buttons; existing contacts and uploads still work.
- Header previews: current logo settings, full-width unscaled first-page preview below its settings, no first-page footer, later-page footer retained.
- Patch: sidebar sheet selection, Add/Unpatch left, Export right; saved hidden columns survive immediate reload and project reopening.
- Merge control: spaced-dot default, saved custom separators retained, review/cancel still protects address edits.
- Patch widths: Type/Mode and wrapped text receive spare width; fixed columns and PDF width limits remain unchanged.
- Universe Detail: statistic replaces heading toolbar; hover/focus highlights full footprints; Move Selected and Move All remain available.
- Power/Fan Outs: no page-tab strip; name mode follows Power in live and PDF views; solid internal borders.

## V60 account page

- Account appears below Menu in expanded and compact sidebar navigation. It opens a main page, not a dialog or overlay. Other sidebar pages remain usable.
- Verify signed-out sign-in, verified-email sign-up and required Name validation. Check Job Role, County, Country and referral fields.
- Save profile details, reload, and verify persistence. Referral appears at sign-up only. Verified email is read-only.
- Open Account Details in two tabs. Save one, then attempt a stale save in the other; retain its entered text and show a conflict.
- Create/open a project through the portal, return using Account, and reopen the same project without changing its data.
- Check the account page at desktop and narrow widths, including keyboard focus and no horizontal overflow.

## V61 sharing and account removal

- Home opens without sign-in or an Account sidebar button. Legacy `?portal=signin` links also open Home.
- Create a share from a local project; copy the viewer link. Verify the owner credential stays in the creating browser and outside the project download.
- Open the viewer in a second window: no fixture editing, adds or removal; filters, Hero statistics, summaries and PDF remain available.
- Name and job role are mandatory for notes. Each note has an attributed header and a light background.
- Owner sees notes in the Notes column and an unread sidebar badge. Mark notes read clears only the acknowledged notes.
- Ordinary saves do not change the shared snapshot. Explicit publication replaces it. Stale note submissions keep their draft and request a refresh.
- Revoking the viewer link removes viewer access. Test invalid links and unavailable API without overwriting local work.
- Reopen the project in its creating browser and verify publication, deletion and revocation. A viewer link in another browser provides only viewer controls.
- Menu > Recover saved projects downloads earlier local project copies without sign-in or modifying the originals.
- Reopen the owner project after using a viewer; fixture rows, other paperwork and settings are unchanged.
