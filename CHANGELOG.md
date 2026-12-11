## V64.42 — Large project saves before reload

- Save the complete project in IndexedDB when the browser cannot fit the full snapshot in local storage, including projects without embedded GDTFs.
- Verify the stored snapshot before switching saves. Prevent repeated update clicks and scheduled saves from interrupting Save & reload.

## V64.41 — ETC fixture photos and Resolume Arena icon

- Use the three approved representative images for ETC Desire Fresnel 5 Daylight HDR, Desire Fresnel 7 Daylight HDR and Desire Studio HD.
- Show Resolume’s Arena 7 app icon for Arena 7 and Arena 7 Mini in the Fixture Library and Fixture Information.

## V64.40 — Fixture photos and Fuze Profile+ identification

- Restore the Fine Art FINE 1700 LH ISPOT and Antari HZ-500 Hazer photos.
- Keep Elation Fuze Profile+ and Fuze Profile separate in Fixture Information, including their images, product pages, modes, quantities and project edits.

## V64.39 — Approved fixture image links

- Apply approved photos to 64 fixtures across eight manufacturers in the Fixture Library and Fixture Information. Keep product links and saved project references intact.

## V64.38 — Generic fixture artwork

- Use the verified Transcension dimmer and Lowel Omni-light photos and the approved Generic RGB and RGBW colour swatches.

## V64.37 — Robe 800 LEDWash SW photo

- Use Robe’s transparent fixture photo for the 800 LEDWash SW.

## V64.36 — Solaris Flare XL photos

- Use the verified transparent photos for the Solaris Flare XL 36 and XL 72.

## V64.35 — Approved fixture photos

- Add approved fixture photos from manufacturer and lighting supplier galleries.

## V64.34 — Fixture Information product page links

- Link Fixture Information to model-specific manufacturer and supplier pages, including fixtures with shared photos or no photo.

## V64.33 — Generic Mole blinder photos

- Add verified supplier photos for the 2-Lite, 4-Lite Linear, 4-Lite and 8-Lite Mole blinders.

## V64.32 — Approved fixture photo updates

- Add 29 approved photos from the manufacturer and lighting supplier galleries for ARRI, ETC, GLP, Robe and Roxx, including Robe MolyPATT, onePATT, picklePATT, Scan 575XT and SilverScan.
- Replace superseded thumbnails and keep existing project image references working in the fixture library and Fixture Information.

## V64.31 — Additional approved fixture photos

- Add 11 approved fixture photos from manufacturer and lighting supplier galleries.

## V64.30 — Reviewed fixture photo links

- Use approved manufacturer and supplier photos in the fixture library and Fixture Information. Keep the existing artwork when a proposed replacement is pending, rejected or unavailable from the app.

## V64.29 — Robert Juliat and Roxx fixture definitions

- Extract 38 modes and fixture details from six validated manufacturer profiles: Robert Juliat 771SX CW and VW, and Roxx Show Daylight, FC, Tungsten and TWPlus.
- Retain the existing fixture names, DMX mode names, footprints, console parameter counts, watts and weights. Keep source parameter counts (including virtual controls), thumbnails and provenance separately; do not store the downloaded GDTF archives.
- Show the reviewed hardware count in Fixture Information when a stored profile also contains virtual controls.

## V64.28 — MA hardware parameter counts

- Add grandMA3 coarse parameter counts for 139 fixture modes across six manufacturers. Fixture Patch keeps each mode’s existing DMX footprint for addressing.

## V64.27 — Fixture photos for previously unlinked entries

- Add 100 manufacturer fixture photos across 16 libraries, including individual Robe optics that share a fixture definition.

## V64.26 — Ayrton fixture photos

- Use verified manufacturer photos for 16 additional Ayrton fixtures.

## V64.25 — Martin fixture photos

- Add 57 fixture photo candidates from Martin Professional Japan’s product galleries.

## V64.24 — Verified fixture parameter counts

- Record verified MA output parameter counts for 37 Elation, GLP and Robe fixture modes.

## V64.23 — Ayrton fixture photos

- Use verified manufacturer photos for 13 additional Ayrton fixtures.

## V64.22 — Ayrton Argo 6 FX photo

- Use the verified manufacturer photo for the Argo 6 FX.

## V64.21 — Astera fixture photos

- Load verified manufacturer photos for 18 additional Astera fixtures.

## V64.20 — Astera Helios Tube photo

- Load the Helios Tube photo from Astera’s website.

## V64.19 — Fixture photo replacements

- Add manufacturer photos for fixtures that lacked a candidate and replace rejected photos for review.

## V64.18 — Fixture catalogue additions

- Add 12 fixtures from Clay Paky, Elation, GLP and Robe with manufacturer photos and documented DMX footprints.

## V64.17 — Manufacturer fixture photos

- The Fixture Library, NEW! details and Fixture Information can display verified manufacturer photos. If a photo cannot load, fixture details remain available.

## V64.16 — 72-way input breaker description

- The 72-way Powerlock input lists a 400 A variable MCCB. The residual-current field is empty.

## V64.15 — Single entry per distro input connector

- Distro Settings reads the input choices from the connector names under `inputBreakers`. Each connector and its protection can be maintained together.

## V64.14 — Distro input breakers and fixture library notices

- Define breaker protection separately for each distro input connector. The Power Schematic shows the selected input’s protection.
- Load the fixture catalogue and its comparison baseline for the running release so an older offline cache cannot hide a library update.

## V64.13 — Fixture library baseline location

- Load the Fixture Patch update baseline from the fixture catalogue directory.

## V64.12 — Fixture library updates

- Fixture Patch flags new and changed library fixtures and modes. Browse by manufacturer to see the changed values.

## V64.11 — Ayrton MagicBlade Neo Extended footprint

- Reserve 175 DMX channels when patching the Ayrton MagicBlade Neo in Extended mode.

## V64.10 — 72-way protection in saved projects

- Show current catalogue protection for recognised older 72-way distro entries, including the 63A output’s variable RCD with key switch. Preserve custom breaker ratings in saved projects.

## V64.9 — 72-way distro 63A output protection

- List the variable RCB with key switch alongside the 63A Type C MCB (3P+N) for the active 63A three-phase output.

## V64.8 — 72-way distro breaker data

- Show the six auxiliary breakers and single 32A output breaker separately from the 72 Socapex ways, with each rating’s unit printed once.

## V64.7 — Breaker Type field

- Rename the breaker curve field to `Type` in the distro catalogue. The Power Schematic also reads the previous field in saved projects.

## V64.6 — Distro breaker specifications

- Add editable input and output breaker specifications to every distro model. Show installed Socapex way protection at the selected 10A or 16A rating alongside manual breaker notes in the Power Schematic.

## V64.5 — Active power schematic

- Use a full-width supply-to-distro drawing with cable-keyed lines to active Socapexes, auxiliary loads and connected outputs on screen and in print.

## V64.4 — Colour-only Socapex fields

- Paint each Power Calcs Socapex swatch separately from its editable colour name, including during selection and clearing.

## V64.3 — Socapex colour swatches

- Show only the selected colour in Power Calcs Socapex swatches, including while the colour picker is open.

## V64.2 — Schematic branches and PDF table borders

- Draw each distro’s breakers and outgoing cables directly on the feed diagram, with a cable-key letter on each cable line.
- Use the approved Power Calcs and Fan Out internal borders in PDF previews and downloads.

## V64.1 — Power Schematic feeds and breaker lists

- Draw shared Powerlock feeds in supply order with labelled loop outputs. Distro settings support a separate feed and a custom breaker list.
- Show protection and outlets on the schematic and printed plan. Load tables stay in Power Calcs.

## V64 — Power Schematic

- Trace supplies and downstream distros, review RCBO ways and additional outlets, and print the plan with a cable key.
- Apply the approved internal borders to the Power Calcs and Fan Out fixture columns.

## V63.15 — PDF preview section order and note spacing

- Place Add Note and Update Notes on one row in Fixture Patch, with 4px above the buttons and the revision-notes toggle.
- Place Header Sizes directly after Print Settings in the other six PDF previews.

## V63.14 — Wrapping and deleting Fixture Patch PDF notes

- Give each Fixture Patch PDF note 90% of its row, wrap long entries and add a delete button beside each field. Front-page notes use bullet points.

## V63.13 — PDF header controls and Fixture Patch note fields

- Place Main and Sub Header Size side by side in every PDF preview.
- Start Fixture Patch note fields at 60% width and expand them with their text. Remove the visible numbered labels and use a 30px minimum height with 4px padding.

## V63.12 — PDF preview print settings and sidebar layout

- Rename Output Options to Print Settings and move header sizes into Front Page for Fixture Patch and Header Sizes for the other previews.
- Reorder the Fixture Patch sidebar and size sidebar buttons to match PDF Logos, with room for longer labels. Add 10px below export action buttons.

## V63.11 — Restore PDF zoom and logo controls

- Restore the compact zoom controls and the previous Vendor Logo and Personal Logo button sizes in PDF previews.

## V63.10 — Compact PDF preview controls

- Show the generated PDF filename at 12px with a smaller Change button and a single section heading in every export preview.
- Size all preview sidebar buttons to match Change, including zoom, logo and sheet controls.

## V63.9 — Consistent PDF export windows

- Use the Fixture Patch header actions, compact zoom controls, Output Options panel and side buttons throughout PDF previews.

## V63.8 — Complete project saves

- Warn before Open Project replaces truck, network or loom work.
- Keep embedded GDTFs available after browser saves, project downloads and reopening, including when they exceed localStorage capacity.

## V63.7 — Loom-only cable catalogue compatibility

- Accept catalogue cable types that have only loom-specific lengths, while requiring at least one valid length overall.
- Hide exclusively loom-stocked cable types and empty stock categories from individual cable selection; retain pre-made loom templates and manual entry.
- Preserve existing vendor stock data and validation of invalid, duplicate, overlapping and missing loom lengths.

## V63.6 — Page-specific fixture columns in Power and Fan Out PDFs

- Size each printed page to the most fixture groups used on any one of its ways. Single-fixture pages use the compact table, even when another page has several fixtures per way.

## V63.5 — Aligned Power Calcs and Fan Out PDF pages

- Print up to four complete Socapexes per page under one set of column headings. Keep column positions consistent throughout each export.
- Scale header logos to 85% of their previous size and align them to the outer print margins to give the title more room.

## V63.4 — Socapex print layouts

- Choose the compact, two- or multi-fixture table from the fixtures on each Socapex. Keep matching layouts aligned in Power Calcs and Fan Outs PDFs.
- Match printed row and label proportions to the approved examples, keep Socapex codes and amp values intact, and reserve room for position names.

## V63.3 — Power and Fan Out PDF layout

- Align Socapex columns throughout Power Calculations and Fan Outs exports, give fixture names room before wrapping, and keep single-fixture tables compact.
- Keep Fixture Patch export buttons in the preview header above the options.

## V63.2 — Faster paperwork views

- Reuse circuit calculations, reduce repeated Fixture Patch measurements and viewer refresh work, and combine Truck Pack redraws during camera movement.

## V63.1 — Continuous colour stripes

- Align the diagonals in Power Calcs and Fan Outs position cells and across each six-way strip of front RCBO labels, including PDF output.
- Use 12 px text and a 12 px top margin for the Universes Patched, Parameters Required and Parameters Available labels on Home.

## V63 — Three Fixture Patch colours

- Assign a third colour to patched fixtures. Each fixture table shows only the colour columns used by its rows. The shared viewer, PDF and spreadsheet use the same per-group visibility.
- Col 3 carries through fixture imports, saved projects, linked labels, positions and Power Calcs.

## V62.16 — Fixture Patch empty Notes column sizing

- When a fixture group has no notes, Type, Mode, Position and Notes share the available width. Longer values get room to stay on one line when space permits.

## V62.15 — Fixture Patch control layout

- Keep the five patch filters and their actions together on desktop in the main app and shared viewer, including when a fixture type is selected.

## V62.14 — Individual viewer link management

- Name or delete individual viewer links in Share Fixture Patch. Existing links keep their URLs, notes and expiry dates.
- Expired and deleted links show distinct messages directing viewers to the project owner.
- The latest approved extension appears beneath its link’s expiry with the approval date and time.
- Expiry controls appear after link creation. Each link has its own section and a compact clear-date button.

## V62.13 — Viewer links and expiry extensions

- Create up to three links to the same patch, each with its own expiry. Publish edited dates with Make current patch live.
- Viewers see a countdown during the last 12 hours and can request an extension for the owner to approve.
- The merged address control now shows Un-Merge Universe & Address.

## V62.12 — Shared patch link expiry and project tab names

- Owners can set or clear a shared patch link’s expiry date. Viewer access ends at the start of the selected date in the time zone used to set it.
- The main app tab shows the project name. The shared viewer keeps its full project and Fixture Patch title in Safari.

## V62.11 — Distinct editor and shared viewer tab titles

- Named editor tabs show “Editor ~ Project Name” so Safari can keep “Project Name ~ Fixture Patch” visible when the same project is open in the viewer.

## V62.10 — Shared viewer patch and release updates

- Load updated patch checks the published viewer version and restores your place, filters, visible columns and note drafts when the viewer needs a newer release. Clicks during a background patch check now wait for the check and load the update.

## V62.9 — Fixture Patch table grouping

- The patch sheet and shared viewer now group fixtures by manufacturer, full fixture name, visible mode and channel count. Hidden GDTF mode differences no longer split a table.

## V62.8 — Fixture names, portrait logos and viewer filtering

- Fixture group titles and summaries always show full fixture names. The export name selector controls the Type column.
- Portrait patch PDFs use smaller header logos. The fixture name selector matches the other export controls.
- The viewer Fixture Summary fits its column contents. Select a fixture type to filter the patch.

## V62.7 — Fixture Patch portrait export and viewer summary

- Choose full or short fixture names in the export. Main and sub header sizes also set the fixture group title and quantity line.
- Portrait uses full-width cover tables, a single totals row above notes and smaller table text.
- The patch viewer uses the PDF Fixture Summary table and supports clicking outside How it works to dismiss it.

## V62.6 — Inline shared note actions and viewer tab titles

- Edit and reply directly on shared notes. Owner deletion takes one click, and action labels stay on one line.
- Opening a viewer link in an existing Lampy tab loads the shared project and its tab title.

## V62.5 — Shared note management and viewer columns

- Share a viewer link and manage the patch directly from its owner browser.
- Edit or delete your own viewer notes, reply at any level and keep one highlight colour per viewer. Owners can remove notes and review activity newest first in a side pane.
- Compose general notes separately and apply column choices with Done.

## V62.4 — Fixture Patch PDF column sizing and page sharing

- Start viewer PDFs with the published patch columns. Size headings, addresses and mode names from their text in both exporters.
- Place complete fixture groups together when they fit and start larger groups on a fresh page.
- Allow general notes and fixture notes to be exported independently.

## V62.3 — Fixture Patch PDF pagination and General Notes

- Keep fixture text and row spacing at their print size when adding shared notes. Continue large groups on the next page.
- Keep each fixture type together within the selected filters and sort order.
- Add a General Notes export toggle and reduce spacing around the note cards.

## V62.2 — Fixture Patch PDF controls, notes and viewer tab title

- Keep the preview on the current page when changing shared notes or columns. Add an expandable column list and compact zoom controls.
- Export visible shared notes and replies as note cards, including general notes on the final pages.
- Dismiss the sharing and viewer notes dialogs by clicking outside. Keep the project name and Fixture Patch in the shared viewer tab.

## V62.1 — Fixture Patch column widths and viewer update notice

- Keep Fix IDs on one line at 16 pt and fill each fixture table to the available width. Allow room for shared notes and indented replies.
- Keep the shared patch update notice at the top of the viewer while scrolling.

## V62 — Fixture Patch viewer and shared-note PDF export

- Size fixture identifiers and addressing columns to their content and label the merged column Uni/Add. Preserve viewer columns and reading position when loading a published patch.
- Always show available tour, vendor and personal logos in the viewer header, independently of the owner’s header settings. Use Project Name ~ Fixture Patch for the header and browser tab, and show the published project revision and date below the header title.
- Pin update notices above the sheet and hide the floating note control behind open summaries and PDF export.
- Add collapsible Notes, compact Output Options, step zoom, shared-note author filters, coloured note cards and a final General Notes section to Fixture Patch PDF export.

## V61.5 — Patch columns and viewer notes

- Size Type, Mode and Position to each group’s content when Notes is visible. Share spare space between those columns when Notes is hidden.
- Centre fixture note bubbles and add short dates and individual Hide/Show controls. Owner replies use the same author header as viewer replies.
- Open general notes from the viewer toolbar, soften the floating + Note button to 85% opacity and use the release notice layout for published patch updates.

## V61.4 — Shared app header and viewer introduction

- Keep the actual app header in the shared viewer, including its white background, logo dividers, page title and responsive title fitting.
- Preserve the shared patch name and project logo visibility. Reuse bounded original logo images without repeated lossy compression.
- Ask for name and job role in the opening guidance dialog; remember them for this viewer session and remove the fields from the page.
- Apply the main app responsive table layout to shared patch rows and preserve group-heading geometry without exposing editing controls.
- Size Type and Mode to their text within each fixture group. Let Notes grow for that group’s notes without widening unrelated tables.
- Keep Fix ID text at 16 pt in every row, including shared viewers and PDF previews; skip individual ID font shrinking.
- Add Copy buttons below both sharing links and show unread notes as a red number badge floating over the unchanged sidebar Patch icon.
- Add a floating + Note button with a compact composer for general patch notes. Keep drafts when the composer closes.
- Show Reply on note hover or keyboard focus. Thread viewer and owner comments beneath the original note with name, job role and highlight colour. Include viewer replies in unread notifications.
- Add migration 0003-patch-note-replies.sql before deploying the updated sharing Worker. Existing notes and account data remain intact.
- Existing links need Make current patch live after the updated sharing Worker is deployed to receive the patch name and logo visibility.

## V61.3 — Viewer header, rows and PDF parity

- Use the main app header grid, logo positions, title typography and responsive layout for shared viewers.
- Close either summary side pane when the viewer clicks outside it.
- Keep the inline Notes editor within the cell so empty editors do not increase Fixture Patch row height.
- Preserve the owner's PDF paper, DPI, header/footer styling and content, cover choices, logo choices, project revision and selected filename structure through sharing.
- Continue using the main app PDF preview and export functions. Only selected PDF output is shared; unrelated account/project data stays excluded.
- The updated sharing Worker and Make current patch live are required to publish PDF settings to existing viewer links.

## V61.2 — Shared patch layout and inline notes

- Reuse the main Fixture Patch layout, formatting, control toolbar and statistics in shared viewers.
- Open Fixture Summary and Position Summary in side panes without replacing the patch.
- Enter viewer notes directly in Notes cells; send on Enter or blur, retain failed drafts and support Shift+Enter for new lines.
- Measure Notes columns from individual note lines and names, without allocating spare table width to Notes.
- Show AI-Lampy and all project logos in the viewer header; retain Lampy Paperwork branding in the footer.
- Share compressed project logos, Console Info, cover notes and Fixture Patch revision notes, including PDF export data.
- Existing links need “Make current patch live” after the updated sharing Worker is deployed to receive the new snapshot fields.

## V61.1 — Reliable sharing controls

- Open Share patch immediately while its API request loads. Keep errors and retry controls inside the dialog.
- Explain an outdated account backend without asking the user to sign in. Preserve owner credentials when retrying.
- Keep closed dialogs closed when a delayed request finishes.

## V61 — Shared Fixture Patch and local projects

- Remove sign-in, account portal and cloud project synchronisation. Preserve local project import, export and autosave.
- Add read-only recovery downloads for earlier projects stored in this browser.
- Share a Fixture Patch snapshot using separate viewer and private owner-management links. Publish changes explicitly, or revoke viewer access.
- Viewers can filter, export PDF, view summaries and add named, colour-highlighted notes. Owners receive unread-note notifications.
- Preserve readable Fixture Patch PDF pagination across continuation pages.

## V60.5 — Readable Fixture Patch pagination

- Start every fixture group on a new PDF page.
- Continue large groups across additional pages with repeated headings and column headers, preserving full width and the same text scale throughout the group.
- Remove height-based group shrinking so adding rows cannot reduce the entire table’s font size.

## V60.4 — Welcome message cache refresh

- Version the welcome-message request so an older active service worker cannot return previous release announcements after the page updates.
- Use the current page’s short, account-free welcome fallback when offline during an update.
- Keep Fixture Patch export tables at full page width when tall groups scale to fit above the footer. Preserve whole fixture groups, column proportions and consistent sizing across preview zoom levels.

## V60.3 — In-app email sign-in

- Add a branded AI-Lampy and Lampy Paperwork sign-in page with in-app email/code entry and sign-out. Public account registration remains closed.
- Keep signed-out Account navigation limited to sign-in; show Sign in/Account labels on sidebar hover.
- Add restricted Better Auth/D1 email authentication while retaining existing R2 owner identities. Cloudflare setup is required before publishing this release.
- Remove account promotion from the welcome message and its fallback.
- Move the service worker source into js/sw.js. The Pages build still emits sw.js at the app root for offline scope.

## V60.2 — Home startup and shorter welcome

- Shorten the welcome message to current essentials, Help, support and project backups. Remove historical release summaries and obsolete pilot information.
- Keep the built-in fallback identical to the welcome JSON.
- Open normal app loads on Home instead of automatically opening the account portal. Preserve explicit account links and the login page after logout.

## V60.1 — Account sign-out and registration notice

- Return to the Lampy sign-in page after Cloudflare logout using a fixed public callback. Preserve local project copies and flush pending edits before signing out.
- Show “Accounts are coming soon” when Create your account is pressed. Keep approved-account sign-in available.

## V60 — Account portal

- Add Account below Menu in the sidebar. Open a normal account page with Projects, Defaults & Templates and Account Details.
- Add email sign-in and verified-email sign-up with name, company, phone, job role, county, country and referral source. Keep private profiles separate from gig paperwork.
- Protect profile saves against competing edits and retain entries after failures. Preserve exact storage versions when CDN compression changes HTTP ETags.
- Publish the full V60 app at the public address without a separate testing deployment. Account sign-in remains restricted to the approved owner; device-only use remains available. Sharing gig paperwork remains a future addition.

## V59 — Private account pilot

- Add separate saved project workspaces with complete local snapshots, guarded concurrent editing and recovery copies.
- Add a private online sync API with authenticated ownership, conditional updates and verified uploads.
- Add reviewed cross-project imports and personal defaults/named templates. Template changes affect new projects only unless explicitly reviewed and applied to an existing project.
- Keep the public V58.4 release available during the isolated V59 pilot. Online activation and deployment verification remain release gates.

## V58.4 — Compact toolbar stats

- Name the Position Summary Home Hero Stat style compact and reuse it for Fixture Patch and Control toolbar stats.
- Automatically apply compact dimensions and typography to Home Hero Stats inside page toolbars, while keeping the main Home dashboard stats unchanged.

## V58.3 — Restore application navigation fonts

- Restore the previous Arial application font and original weights on page-toolbar buttons and sidebar navigation.
- Keep existing button sizes, colours, actions and the 8 px Position Summary gap.

## V58.2 — Sidebar navigation typography

- Match sidebar page names, sub-pages, compact hover menus, Help and Menu text to Cochin Bold. Preserve existing text sizes, colours, icons and navigation behaviour.

## V58.1 — Page toolbar typography and spacing

- Use Cochin Bold for all page-toolbar buttons, keeping their existing font size, scaling, colours and actions.
- Add an 8 px gap between the Position Summary toolbar controls.

## V58 — Project Settings navigation

- Open Project Settings on Project Info, including when reopening from the sidebar.
- Switch settings pages using an icon-and-name toolbar; remove the nested settings sidebar expansion.
- Move Project Owner, contact details and the PDF-footer option to Project Info without changing saved data.
- Link Version edits in Project Info to the current revision shown in Revision Summary, preserving earlier revisions and existing notes.
- Show the header Errors button only while active errors exist; keep Errors available in the sidebar Menu.

## V57.37 — Toolbar layout and Truck Pack wheel zoom

- Remove obsolete negative tab margins, give tabs real gaps and prevent page-toolbar buttons from shrinking below their contents. Keep Home, Position Summary and Universe Detail toolbar rows within their page width. Preserve button colours and states.
- Add scroll-wheel zoom over Truck Pack scenes using the existing zoom limits and camera settings. Leave page scrolling outside the scene and browser zoom shortcuts available.

## V57.36 — Preserve toolbar button styling

- Keep shared page-toolbar button dimensions while restoring each button’s original colours, font weight, border shape, hover, selected and disabled styling. Remove the shared state overrides introduced in V57.35.
- Leave button actions and compact viewer controls unchanged.

## V57.35 — Consistent page toolbar buttons

- Use the approved Truck Pack button dimensions and styling across page toolbars: 40px before 85% zoom, automatic text widths, regular 16px Arial, grey buttons and blue selected states. Remove compounded toolbar scaling and fixed action widths.
- Keep compact viewer zoom, undo/redo and scene controls unchanged. Scope the shared styling to live page toolbars.

## V57.34 — Phase Totals without toolbar

- Remove the empty toolbar from Phase Totals while keeping the Power Calcs and Fan Outs controls.

## V57.33 — Consistent page toolbar sizing

- Match Power Calcs, Fan Outs, Looms, Cable List and all Labels toolbars to Device Config with 10px by 12px padding, the same minimum single-row height and compact action buttons. Remove the extra inset around the Looms/Cable List tabs.
- Keep controls able to wrap on narrow screens and scope the sizing to live page toolbars so exported PDF headers retain their existing layout.

## V57.32 — Position toolbar sizing

- Match the Position Summary toolbar to Device Config with the same outer padding, border radius and control-row height. Place Sort By beside its selector and use compact button padding while preserving the requested control scales and zero action gap.

- Give Position Summary a dedicated location-pin icon under Home and Fixture Patch, including compact navigation. Display its live position count in a compact card using the Home stat colours, border and typography.

## V57.31 — Above-floor Truck Pack rotation

- Keep free rotation between 5° and 89° above the trailer floor, including the rotate tool, navigation cube and independent side viewers. Preserve unrestricted horizontal rotation, zoom and pan.
- Correct saved below-floor camera angles when opening a project without changing inventory, case dimensions or placements. Retain true side/front/rear elevations and top/plan presets.
- Add camera-loading and pointer-drag regressions at minimum, normal and maximum zoom, including independent side cameras and save/reopen checks.

- Compact the Position Summary toolbar with centred controls, zero action gap and the requested individual control scales; retain the live position count and current sort selection.

## V57.30 — Correct Truck Pack face visibility

- Replace average face-depth sorting with world-space partitioning and back-to-front drawing. Split overlapping face spans where required so distant case faces cannot cover nearer surfaces during free rotation, including independent side viewers.
- Clip split pieces from the original face artwork, preserving colours, patterns, labels, selection outlines and case interaction. Retain existing camera movement and 2D plan behaviour.
- Add independent depth-buffer comparisons for a valid mixed-size, stacked load with wheels and all case orientations. Verify both side viewers above and below the floor, and reproduce the old ordering failure in the same regression.

## V57.29 — Solid Truck Pack case rendering

- Add fixed face lighting to the full case geometry so adjacent faces show depth during free 3D rotation. Preserve opaque surfaces, assigned colour patterns, face-mounted labels and neutral unassigned cases; leave 2D plan rendering unchanged.
- Check visible outward faces through 480 camera and case-orientation combinations, including quarter turns, tipped, on-side and wheels-up cases, plus near/far drawing order and lighting stability during pan and zoom.

## V57.28 — Case inventory fill and viewer controls

- Scale the vertical scene tools to 0.8 and remove the single-case and shared Case Details save buttons. Keep automatic field-exit and Enter updates.
- Add drag-down fill handles to every editable Cases table column. Copy the source value into visible rows in the same column, highlight the range, auto-scroll at the table edge and commit the complete fill as one undoable change. Validate inventory and packed cases before writing; cancellation and invalid fills leave saved data unchanged.
- Remove decorative diagonal lines from Truss case images while retaining their solid faces, labels and assigned colours.
- Add Reassign W/L/H for swapping existing dimension columns across the entire inventory, with a before/after preview, Undo and validation of all affected truck placements.
- Point wheels toward the trailer rear when choosing Tipped / On End, including single and shared automatic edits; preserve subsequent explicit rotation.
- Add a subtle divider between Left and Right side views, simplify trailer captions to Front and Rear, and use fixed ruler ticks at 2500 mm or 8 ft according to project units. Keep actual internal dimensions marked at the ruler endpoints.

## V57.27 — Case editing and independent side views

- Apply single-case and shared edits automatically when leaving an edited field or pressing Enter; Enter clears focus after a successful update. Preserve inspector scroll, the expanded Position section and the newly focused field. Reject invalid edits without changing the saved pack.
- Remove Duplicate row, Rotation, Selection clearances and Cases on this truck from Case Details. Keep Rotate 90° and hide Orientation while Ride on Wheels is Yes.
- Point wheels toward the trailer rear when choosing On-Side, while preserving subsequent manual rotation. Add smaller On-Side and Wheels-Up notes below case names.
- Default 3D View to Sides on the left and paired Top trailers on the right. Give Left and Right side views independent saved cameras, pan/rotate tools and navigation cubes; retain linked Top panning.
- Arrange scene tools vertically and bound grouped panning to the available viewing areas. Keep the full trailer visible at Fit; zoom remains available for close inspection.

## V57.26 — Grouped Truck Pack views and project titles

- Combine Left and Right perspectives into 3D Sides, with Left above Right in one viewer. Split 3D Top into grouped bottom-row and raised-case trailers with shared pan and zoom.
- Enable rotation from Top and Sides, keep the trailer centre and orbit scale fixed, and render visible case faces as solid surfaces.
- Show outside internal-height rulers on side and end views. Use the project dimension units for every trailer ruler and include ruler labels in Fit calculations.
- Keep Front and Rear captions visible outside the trailer and aligned with its orientation. Remove the Cases dimension-entry hint.
- Display the current Project Name in the browser tab, updating it when opening or renaming a project; retain the application title for unnamed projects.

## V57.25 — Truck Pack 3D views and fitting

- Reuse the Device Config table delete-button styling for Cases inventory rows.
- Separate Undo/Redo from zoom controls with additional spacing and a divider.
- Default 3D View to 3D Top and 3D Left when entering the layout; remove 2D Top/Plan from its perspective selectors and convert legacy plan cameras to 3D perspectives on opening.
- Fit 3D viewers to the projected trailer, captions and outside ruler using their actual viewport size, replacing excessive fixed margins. Keep Fit independent per viewer and exclude Waiting cases from its bounds.

## V57.24 — Truck Pack viewer and inventory controls

- Place trailer ruler baselines, ticks and labels outside the projected trailer, with fitting space for the ruler.
- Move Undo/Redo to compact icon controls in the viewer toolbars; keep all copies in sync. Show status messages only when non-empty, as an overlay that reserves no space and does not shift the page.
- Rename the two-view layout to 3D View and let viewers fill the available width when Case Details is hidden. Preserve the paired plan and four-view layouts.
- Add a dimension-unit selector to manual case entry, including castor height; remember the selected unit for subsequent entries in the session and preserve explicitly supplied units.
- Add live Cases inventory search and replace row Delete buttons with accessible ❌ buttons in a narrow column.

## V57.23 — Truck Pack orientations, measurements and editing

- Add on-wheels, tipped, side and wheels-up case orientations with matching dimensions, castors and face artwork; support all four quarter-turn rotations and shared orientation edits.
- Add a metric trailer ruler, free loading length from the rear and selected-case clearances to neighbours and trailer boundaries, with a Measurements toggle.
- Add session undo/redo, duplicate selected rows, rotate selections and move selected cases to another truck's Waiting area. Preserve collision, boundary and stacking validation.
- Keep both 2D Top/Plan viewers fixed to plan view; perspective selection and 3D orbit remain available in the two- and four-view layouts.

## V57.22 — Truck Pack floor and lifter plans

- Align Waiting cases beside their next available loading rows without changing saved placements.
- Show paired 2D Top/Plan viewers: floor cases on the left and cases actually stacked above the floor on the right.
- Share plan pan, zoom and Fit controls; keep selection and dragging limited to visible layers.
- Restore Case Details to the far-right column in the plan layout.

## V57.21 — Position Summary navigation

- Add Position Summary to both Home and Fixture Patch navigation menus.
- Keep the Home entry outside the collapsible Project Settings group.
- Highlight and return to the menu used to open Position Summary.

## V57.20 — Stable Truck Pack viewer and Fit

- Keep status and inspector layout space stable during case selection and dragging to prevent page movement.
- Limit the single-view viewport to 350px wide and rename its Views option to 2D Top/Plan.
- Fit the truck to the actual viewport dimensions rather than a fixed landscape canvas or off-truck Waiting cases.
- Keep pointer coordinates aligned with the resized view and update the fit when the viewport changes size.

## V57.19 — Truck Pack group controls

- Drag any selected case to move the whole selection, preserving relative positions and validating the complete move before saving.
- Add shared Ride on Wheels, Move to Waiting and Remove controls for selected truck cases.
- Allow lifters dragged off a stack to return to the floor, including group moves.
- Increase the main viewer height to clamp(700px, 58vh, 800px) and keep Case Details visible without a selection in single view.

## V57.18 — Whole-word case labels

- Wrap case labels only between whole words, reducing the font size until the longest word and all lines fit inside the case face.
- Keep label layout fixed during pan, zoom and rotation.

## V57.17 — Fixed Truck Pack case artwork

- Anchor case colour patterns to each physical face so they move with the case during pan, zoom and rotation.
- Keep case text size, wrapping, orientation and position fixed on each face instead of refitting it as the camera moves.
- Apply the same face mapping in plan and 3D views, including rotated cases, cases stood on end and Waiting cases.

## V57.16 — Power export phase totals

- Show only the current distro’s phase-total card beside its Power Calcs, instead of repeating its entire supply overview.
- Show the combined supply and distro overview once at the end of the export, including projects with a single supply.

## V57.15 — Deployment retry

- Reissue V57.14 with synchronised release markers for a fresh manual GitHub Pages deployment attempt.
- Keep application behaviour unchanged.

## V57.14 — Padlock edit review

- Keep unlocked Fixture Patch edits in a draft, including address entry, merged universe/address cells, paste and drag-fill.
- Show one combined review when the padlock is pressed to finish editing; confirm saves and locks the group, while Cancel keeps the draft open.
- Flush the current cell before review, retain address validation and save the confirmed edit session as one undo operation.

## V57.13 — Stable Project Settings navigation

- Keep Project Settings child pages out of the compact sidebar so entering settings does not expand or rearrange the rail.
- Open those child pages from the settings icon hover/focus menu, and preserve manual disclosure choices in expanded navigation.
- Restore the compact sidebar spacing from before V57.12.

## V57.12 — Compact sidebar sizing

- Keep compact navigation icons within their buttons when Project Settings makes the sidebar scroll.
- Reserve scrollbar space to prevent navigation widths shifting between pages, while retaining vertical scrolling.

## V57.11 — Patched fixture picker

- Resolve saved display names and mode aliases to the fixture library's internal mode key before advancing from the Patched tab.
- Match the selected channel count so identically named modes cannot silently switch footprints.
- Explain how to select a replacement in the Library tab when a saved mode cannot be matched.

## V57.10 — Truck Pack lifter controls

- Always show Lifter in Case Details and allow shared Yes/No edits for multiple selected cases, preserving untouched mixed values.
- Keep the lifter setting independent of Ride on Wheels, including save/load and supported stacking.
- Allow lifters to stack on their wheels while retaining collision, trailer bounds and full-support checks.
- Keep case positions unchanged when changing only lifter status.

## V57.9 — Truck Pack snap grid

- Add a saved Snap to grid toggle for each truck and a four-column floor grid, using square cells based on the trailer width.
- Snap case placement from the front of the trailer while retaining real case dimensions, rotation, collision and support checks.
- With snapping enabled, add cases left to right from the front toward the rear; cases without space remain in Waiting.
- Keep existing placements unchanged when toggling the grid or editing case metadata.

## V57.8 — Shared Truck Pack colour rules

- Use the shared colour presentation for case labels: white text with a black outline on colours, and black text without an outline on white or uncoloured cases.
- Deduplicate assigned colours, use the configured diagonal stripe width and outline white bands in multicolour fills.
- Retain fitted multiline labels in plan and 3D views.

## V57.7 — Truck Pack case appearance

- Show cases without assigned colours as plain white, retaining outlines and selection feedback.
- Wrap case labels across multiple lines and fit their text size within each case face in plan and 3D views.

## V57.6 — Truck Pack selection and inventory

- Keep identification colours on truck instances only, and rename Windows to Views.
- Add drag-box and Shift-click selection with shared colour and department edits that preserve untouched mixed values.
- Match the details pane height to the view grid, move Save Details to the top, and collapse position controls by default.
- Highlight cube faces on hover and keyboard focus; clicking or activating a face selects its view.
- Add Delete all inventory; inventory deletion also removes all corresponding truck instances and moves unsupported remaining cases to Waiting.

## V57.5 — Cases table width

- Fit the Cases table to the available width, removing oversized input minimums and tightening the three colour columns and cell padding.

## V57.4 — Truck Pack toolbar, cube and import corrections

- Scale all toolbar buttons to 85% with compact layout spacing, and move the window selector beside the action buttons.
- Align rotation-cube labels with their projected faces.
- Identify invalid imported dimensions by field and value, and allow corrections in the import window without changing the source file.

## V57.3 — Truck Pack workspace controls

- Add per-view Select, Pan and Rotate tools, with saved pan offsets and Fit reset.
- Show case details only for the selected case and clear selection when clicking elsewhere.
- Add three case identification colours to inventory, imports and individual truck cases, shown in 2D and 3D.
- Move truck selection into toolbar buttons, replace inline inventory/quantity controls with a searchable Add case menu, and scale action buttons to 0.85.

## V57.2 — Truck Pack navigation sub-tabs

- Show saved trucks and Cases in the Truck Pack sidebar menu and icon hover flyout, with direct navigation and current selection.
- Refresh the menu when trucks are added, renamed or deleted, or the selected truck or sub-tab changes.

## V57.1 — Case import dimension units

- Add a dimension-unit selector for case imports with plain numeric dimensions, including castor height. Preserve units already included in individual values.

## V57 — Truck Pack

- Add case and truss inventory with CSV/Excel import and project-unit conversion.
- Plan multiple preset or custom trucks with independent 2D/3D views, staging, case details, orientation and supported stacking.
- Save Truck Pack inventory, truck details, placements and view settings with the project.

## V56.3 — Centred Device Config PDF review

- Centre scaled Device Config preview pages within their wrappers and fit Review content to the available width without horizontal scrolling.

## V56.2 — Faster loading and Device Config group ordering

- Show fixture metadata and images before full channel data finishes loading. Reuse loaded definitions and build channel tables only when a mode is expanded.
- Avoid repeating project validation during saved-project import while retaining validation before replacement.

- Add up/down controls to Device Config group headings. Save the group order with the project and use it in Device Config PDFs and the IP sheet; retain hidden groups when filters are active.

## V56.1 — Organised fixture definitions

- Organise stored fixture definitions into manufacturer folders with readable fixture names. Preserve shared definitions, source provenance and all definition contents.
- Update catalogue references and maintenance validation for the organised folders.

## V56 — Stored fixture data and MVR attachments

- Organise fixture images into manufacturer folders with readable names and lossless compression.
- Store fixture modes, channel details, images and source provenance independently of GDTF archives. Preserve catalogue names, channel counts, watts and weight.
- Export MVR without library GDTFs; retain and re-export matching attachments imported with an MVR.
- Preserve fixture identity and mode information in MVR user data for Lampy round trips.
- Preserve Universe 1 when importing MVR absolute addresses, including universe boundary addresses.

## V55.37 — Alphabetical Patch PDF fixture summary

- Sort the Patch PDF Fixture Summary alphabetically by its displayed manufacturer and fixture name, then mode and channel count. Use case-insensitive, natural numeric ordering without changing patch order or grouped quantities.

## V55.36 — Source and folder cleanup

- Remove retired walkthrough markup, styles and event hooks, plus unused helpers and the superseded Universe detail side-pane renderer. Keep the active Universe Detail page and Help unchanged.
- Remove Finder metadata and a redundant image-folder placeholder. Preserve catalogues, saved-project compatibility assets, review data, workbooks and handovers.

## V55.35 — Rack labels and VLAN tooltips

- Move Detailed Rack Layout device names beside the left rack rail, removing U size and U position from the labels. Reserve label space without changing device image proportions or rack slots.
- Keep switch VLAN colours on the sockets, but show VLAN names through port hover tooltips instead of beneath the ports. Include front/rear and half-width composite drawings.

## V55.34 — Rack switch VLAN indicators

- Colour network-switch sockets using their assigned VLAN and display the VLAN name below each socket in Detailed Rack Layout.
- Cover front/rear sockets and single/paired half-width switch drawings. Fit labels within each device and between neighbouring ports.
- Use per-port VLANs for managed switches and the switch-wide VLAN for unmanaged switches. Refresh open rack windows after port configuration saves.
- Preserve DMX port presentation, saved connections and VLAN settings.

## V55.33 — Approved Device Config borders

- Tighten scaled Control/Network navigation button spacing. Keep the shared Network toolbar identical across tabs, with Port Config device selection in its own toolbar.
- Apply the approved border settings to live Device Config tables: 2px location outlines and heading dividers, 20px corners, 2px vertical and 1px horizontal header borders.
- Use 1px dashed #bababa vertical body borders, 1px solid #9b9b9b horizontal body borders and 2px #111111 parent-device separators. Keep the table’s own outer border off.
- Scope these rules to Device Config, preserving other views.

## V55.32 — Unmanaged switch port mapping

- Scale controlNetworkTabs buttons to 0.85.
- Include unmanaged switches in Network and Rack Layout Port Configuration.
- Map connected devices and specific ports with the same reciprocal links, availability filtering, Clear and Save behaviour as managed switches.
- Preserve the unmanaged switch’s single VLAN; do not offer per-port VLAN, Protocol, IP or Subnet settings.

## V55.31 — Clear device port configuration

- Add Clear to each device’s Port Configuration, including the Rack Layout editor.
- Clear switch partner connections without changing VLANs; clear DMX port Names, Universes and Positions without changing Direction or other settings.
- Keep clearing in the unsaved form until the existing save workflow applies it. Preserve explicitly cleared DMX names when saving and reopening.

## V55.30 — Available partner devices

- Hide devices with no free network ports from managed-switch Connected Device lists, while retaining the current connection.
- Refresh device choices after unsaved port changes and restore devices when a connection is released.

## V55.29 — Unmanaged switch VLAN assignment

- Remove protocol controls and protocol display from unmanaged switches.
- Assign one VLAN to the entire unmanaged switch and inherit it across all network ports, including Device Config and PDF rows.
- Keep managed switch port VLAN assignments independent. Hide partner ports already used by another connection or unsaved selection, retaining the current connection when editing.

## V55.28 — Identify port connection conflicts

- Name the attempted switch port, selected partner device/port and existing connection when a partner port is occupied.
- Distinguish saved connections from duplicate selections in unsaved changes, explain the one-connection limit and confirm that failed saves apply nothing.

## V55.27 — Stay in Port Configuration after saving

- Save Configuration keeps the user on the selected Network Port Configuration device without navigating back to Device Config or rebuilding the page.
- Preserve scroll, device selection and existing save validation for managed switches and DMX nodes.

## V55.26 — Switch settings and replacement sizing

- Let the replacement dialogue and its library grow and shrink with expanded categories, scrolling only at the viewport limit.
- Hide managed-switch Protocol and overall VLAN settings; retain independently editable management IP/subnet and per-port VLAN configuration.
- Automatically select the partner port when the connected device has exactly one network port.

## V55.25 — Managed switch port configuration

- Add managed switches to Port Configuration in Rack Device Settings and Network, retaining the DMX-node workflow.
- Assign a VLAN and a connected project device/port to each switch port; save stable reciprocal connections with the project.
- Validate occupied, duplicate, unavailable and same-switch partners before saving; Cancel leaves data unchanged and stale switch edits are rejected.
- Keep management IP/subnet data separate from port configuration and save once per confirmed configuration.

## V55.24 — Managed switch catalogue flags

- Add explicit managed booleans to all nine network switches: Luminex and Pathway true, Swisson false.
- Use the catalogue flag for IP/subnet controls and assignment, retaining compatibility with older catalogue entries.

## V55.23 — Rack settings corrections

- Scale Rack Settings action buttons to 0.85.
- Hide IP Address and Subnet fields for the unmanaged Swisson switch in Rack Device Settings, and suppress legacy address text on its rack card.
- Start every replacement Device Library category collapsed; search still opens matching categories.

## V55.22 — Replace rack devices

- Add Replace to Device Settings with a searchable Device Library picker and cancellation.
- Keep rack position, face and selection; validate height, width, collisions and depth before replacing, and save once without jumping the page.
- Preserve the removed device’s linked project equipment and reject stale selections or devices already placed elsewhere.

## V55.21 — Unmanaged Swisson switch

- Disable IP Address and Subnet assignment for the Swisson 8-Port Switch in device editors, tables and PDF output.
- Exclude the unmanaged switch from global subnet assignment and IP validation while retaining its eight ports and rack placement.

## V55.20 — Exclude rack labels from Position Summary

- Exclude generated rack-name/location labels, including existing saved entries, from Home Position Summary and its PDF output.
- Retain actual shared positions such as FOH and SR Dimmers, and preserve stored Position data and rack assignments.

## V55.19 — Rack window controls and Position Summary

- Scale rack panel-restore controls to 0.85.
- Omit rack-only locations from Position Summary without deleting saved Positions or hiding locations shared with fixtures/devices.
- Add independent Zoom Out, Fit and Zoom In controls to rack pop-out windows, including Dual View.

## V55.18 — Remember Device Config sorting

- Save each Location/table’s sort column and direction with the project and restore them after reload or project loading.
- Keep table sorting independent across page switches, other tables and Control; older projects default to Name ascending.

- Place Rack Layout view/display controls together at 0.85 scale with a divider; move panel-restore controls left and remove the header inventory summary.

## V55.17 — Shared PDF header spacing

- Apply Fixture Patch first-page top spacing, logo margins, title spacing and divider gap to all PDF previews and exported pages.
- Match other title containers to Fixture Patch padding and line spacing; remove Position Summary’s separate minimum header height.
- Preserve document-specific heading content, independent Main/Sub Header Size values and remaining-page templates.

## V55.16 — Remember Device Config PDF collapse

- Save collapsed PDF devices with the project and restore them when reopening Device Config export or reloading the project.
- Use stable device identities so moving a device to another Location preserves its PDF collapse preference.
- Save expansion changes without changing individual row exclusions; older projects start expanded.

## V55.15 — Device Config PDF collapse parity

- Honour devices collapsed in Review in Print Preview and downloaded Device Config PDFs.
- Expanding a device restores its individually included child rows without changing saved row visibility choices.
- Recalculate pagination and page totals from the same collapse state while keeping complete device trees together.

## V55.14 — Whole-device PDF pagination

- Keep each Device Config device and its included ports/interfaces together on one PDF page in Review, Print Preview and downloads.
- Move complete device trees to the next page when necessary; scale an oversized tree to fit within the reserved header, VLAN and footer area.
- Preserve row exclusions, independent Review collapse and repeated Location/table headings.

## V55.13 — PDF filename examples

- Show an example filename below the default filename fields and each document-specific structure in Settings → Exports.
- Use current project values and the same sanitisation, blank-field handling and PDF extension as downloads; refresh examples when field options, custom text or document choices change.

## V55.12 — Fixture Patch PDF spacing

- Reduce first-page top padding and accumulated header margins for Fixture Patch PDFs.
- Extend summary-total cards to the right printable edge even when tables need scaling, retaining the gap beside the tables.
- Remove Parameters Available tick/cross markup, styles and vector drawing; retain the numeric total.
- Preserve bottom notes, compact table headers and the conditional vendor divider.

## V55.11 — Fixture Patch PDF layout corrections

- Keep Parameters Available and its capacity indicator together on one line in preview and PDF output.
- Fit the fixture-total text to its existing card on one line without widening the card or moving tables.
- Prevent the PDF vendor-logo wrapper shrinking beneath its image, keeping the conditional divider outside the logo.
- Reduce Fixture Summary and Console Info header padding and line height while retaining compact NPU rows.

## V55.10 — Approved Fixture Patch front page

- Anchor front-page notes above the footer with Console Info on or off; use four equal columns filled across each row, 10px text and a 14px heading.
- Fit Fixture Summary and Console Info columns to their contents; retain compact headers, totals, editable notes and bullet/numbered lists.
- Show a green capacity tick when Parameters Available meets or exceeds Parameter Count, or a red cross below it, including vector PDF output.
- Reserve space for notes before fitting tables and totals, keeping the front page clear of its footer.

## V55.9 — PDF export defaults and header sizes

- Add Main Header Size and Sub Header Size controls to every PDF exporter, retaining Fixture Patch controls and saving other document sizes independently.
- Add per-document paper, orientation and resolution defaults, with inheritance from the standard PDF Page Settings.
- Keep Remaining-page Preview inside its header card so they expand and collapse together.

## V55.8 — Linked Loom expansion

- Expanding a feeder opens all its linked Extensions, matching the existing linked collapse behaviour.
- Save the linked open/closed state for reloads while preserving independent Extension controls and unrelated loom states.
- Replace inline cable colour fields with a compact floating three-colour picker. Shift-click adds rows, Shift-drag adds ranges, and the picker waits for Shift release. Preserve table geometry and draft-only Save/Cancel.
- Align cable stripe backgrounds to a shared table origin across adjacent rows and columns, including PDF previews and captured exports.

## V55.7 — Device Config PDF saved visibility and sizing

- Open Device Config exports in Print Preview. Save row exclusions and Location visibility with the project; retain exclusions by device/port identity across Location moves.
- Use live-sized cells and uniformly scale content-sized tables to the selected paper, keeping measured wrapper heights and continuation widths consistent.

## V55.6 — Conditional PDF Vendor Logo divider

- Add the grey Vendor Logo divider only when both Vendor and Personal logos are displayed in PDF headers and settings previews.
- Preserve centred logos and include the divider in captured and vector PDF exports.
- Device Config PDFs reuse the app VLAN legend. Review fills the preview workspace with a Finish action, hides empty columns per device, and supports drag/Shift ranges for row inclusion without changing project data.

## V55.5 — PDF logo centre alignment

- Align Vendor, Personal and Tour logos on one horizontal centre line in the shared PDF header, including settings previews and all exports.
- Centre logo content inside the taller Tour Logo container while preserving the 1.7 scale, logo dimensions and existing spacing.

## V55.4 — Pathway VLAN catalogue correction

- Correct JSON quotation marks in the new Pathway Uplink entry (ID 0, White, #FFFFFF). Preserve the supplied VLAN names and colours.
- Validate the 11-entry Pathway template and its Uplink row.

## V55.3 — MA Lighting software versions

- Add Mode 3 versions 2.5.1.1 and 2.5.1.0, paired with Mode 2 version 3.9.63.11 on supported grandMA3 consoles.
- Add 3.9.63.11 to grandMA2 consoles; retain older releases and mode-specific support. NPUs continue using their Master console software version.

## V55.2 — Loom cable colours and Box It

- Add three-colour editing for individual loom cables with a compact right-side Save/Cancel rail. Keep colour changes temporary until confirmed and preserve other editor changes.
- Save cable colours by stable cable ID, render shared contrast and stripe rules in live tables and Looms PDFs, and preserve colours when editing loom quantities.
- Add Box It travel instructions below Ends Together in live tables and PDF output.

## V55.1 — PDF header spacing

- Apply the revised PDF header spacing: 10 px centre top margin, 24 mm right-logo minimum height without added padding, and 8 px top margins on both logo columns.
- Remove the conflicting logo-column alignment override so the requested top alignment applies.

## V55 — PDF settings and filenames

- Fix the empty Exports page by binding Remaining-page Header controls to the existing saved settings. Add full renderer and settings-update regressions.

- Add independent font, size, bold, italic, underline and colour controls to the Remaining-page Header card alongside the existing independent Footer controls.

- Remove the retired walkthrough file and embedded guide; keep page-specific Help available.

- Reorder Exports settings as PDF Page Settings, PDF File Names, First-page Header with its collapsible preview, Remaining-page Header, Remaining-page Preview and Footer.
- Configure three-part PDF filenames globally or per document, with safe custom text, project-version prefixes and export dates. Preview structure choices persist as the document default and every PDF download uses the displayed naming policy.
- Keep footer typography independent from remaining-page headers; support 5 pt footers and two-line, styled vector footer text.
- Scale Tour Logo stacks to 1.7 and centre them in the right header area across settings, PDF previews and exports, reserving space for the enlarged logo.

## V54.37 — GLP JDC mode display names

- Import 18 corrected GLP JDC Burst 1 and six JDC1 mode display names from the reviewed workbook.
- Preserve internal mode identities, channel counts, parameters, GDTF mappings and all other fixture data.

## V54.36 — Hazer and fog machine wattages

- Set Martin JEM ZR45 to 2100 W and Reel EFX DF-50 and DF-50 DMX to 437 W.
- Preserve mode names, channel counts, parameters, GDTF mappings and other fixture data.

## V54.35 — GLP fixture mode display names

- Import four corrected GLP impression FR10 Bar mode display names from the reviewed workbook.
- Preserve internal mode identities, channel counts, parameters, GDTF mappings and all other fixture data.

## V54.34 — FINE 407 WASH DMX profile repair

- Rebuild the empty FINE 407 WASH STND profile from Fine Art's official DMX table: 20 slots and 13 logical parameters, preserving the seven coarse/fine pairs and reserved control slot.
- Correct the library mapping, power to 330 W and weight to 6.8 kg. Preserve the internal STND mode identity and existing manufacturer assets.
- Record the manual's tilt discrepancy: the channel table specifies 220 degrees, while the technical specification states 230 degrees. The profile follows the channel table.

## V54.33 — Fixture mode display names

- Import 13 corrected COLORado PXL Curve 12 mode display names and the Martin AF 1 Fan display name from the reviewed workbook.
- Preserve internal mode identities, channel counts, parameters, GDTF mappings and all other fixture data.

## V54.32 — Non-DMX fixtures and Reel EFX GDTF update

- Support explicit zero-channel fixtures in the library, picker, patch, project validation and GDTF/MVR import and export. Non-DMX fixtures retain weight and power data but receive no universe or DMX address.
- Add the standard Reel EFX DF-50 with a zero-channel Non-DMX mode and link DF-50 DMX to the updated GDTF. Correct inherited profile metadata and the invalid original revision date.
- Preserve zero parameter counts, including the existing empty FINE 407 WASH mode, and add non-DMX regression coverage.

## V54.31 — GDTF validation and Martin wiring names

- Add repeatable, version-aware GDTF validation with corrected gamut support and logical network offsets above 512.
- Give wiring objects unique names in the four Exterior Linear Pro Cove/Graze CTC profiles, preserving all control data and embedded assets.
- Preserve MAC Aura Raven XIP unchanged and add validator regression coverage.

## V54.30 — Rack devices and DMX port display

- Render custom devices with the same simple card presentation in Detailed view.
- Preserve the full U height of half-width devices in Side view; show their left/right identity and retain depth and mounting position.
- Add Duplicate Device for custom rack devices with a fresh identity, valid-space placement, one save and retained page position.
- Split two-colour DMX port overlays equally and show assigned universe numbers beneath ports, within the device footprint.

- Audit corrections: keep both overlapping half-width Side labels selectable and draggable, block duplication of unresolved library devices, and measure universe text within border-aware, non-overlapping port label slots.

## V54.29 — Martin JEM ZR45 GDTF revision

- Link JEM ZR45 to the validated v1-1 GDTF revision with its embedded thumbnail.
- Preserve the one-channel mode, parameter count and curated fixture data; remove the superseded InitialV1 archive.

## V54.28 — Fixture Patch PDF front-page controls

- Moved the committed notes editor into its own Notes card and grouped Fixture Summary, Console Info, Universe Total and Notes visibility under Front Page.
- Made universe totals and populated notes independently selectable without the fixture summary.
- Changed the first-page header to Tour Name, then Fixture Patch - Version; moved Parameter Count above the fixture total with matching rounded borders and weight 800.
- Matched Merge Universe & Address button height, font and padding to Clear Filters.
- Preserved note drafts, list formatting, the approved stacked layout and preview/captured/vector export parity.

## V54.27 — Fixture Patch front-page control summary

- Apply the approved stacked cover: optional console tables below Fixture Summary, protocol names as headings, IP-only cells, compact NPU/parameter rows and fitted Console Type text.
- Show bordered totals and notes on the right with Control enabled; without Control, place totals side by side below the summary and notes beneath them.
- Provide three note fields, Add Note, bullet/numbered lists and an explicit Update Notes action. Retain older notes and save the committed entries and list style with the project.
- Fill four displayed note lines per column, expanding to two then three columns when Control is off. Keep all cover sections on the first page and preserve captured/vector rendering.

## V54.26 — PDF page packing and Power fitting

- Share Fixture Patch PDF pages between complete fixture-type tables; move tables intact and fit oversized tables above the footer.
- Pair standalone feeder looms in both PDF columns while keeping extension groups together.
- Remove live responsive wrappers from Power and Fan-Out export copies, avoiding stale heights, nested transforms and clipped tables. Measure core column widths without live transform scaling.

## V54.25 — Grouped Looms PDF layout

- Match the app’s two-column layout: feeder on the left and its extensions stacked on the right.
- Keep each feeder group together on one page, sharing pages where space permits and scaling oversized groups as a unit.
- Label PDF extensions “Extension” and match the red Ends Together text.

## V54.24 — Looms PDF export

- Add Looms PDF Export using shared paper, orientation, DPI, logo, header and footer controls.
- Include all loom cards expanded, with feeders, extensions, colours, cable rows and Ends Together information; exclude Cable List.
- Pack complete loom cards onto shared pages without splitting tables; scale an oversized card to fit one page and retain preview geometry in downloads without changing live card state.

## V54.23 — Reel EFX library registration

- Register Reel EFX in the fixture-library manifest so DF-50 DMX loads in the app.
- Add DF-50 DMX to the mode-review workbook and CSV while retaining existing review edits.
- Reject unregistered fixture catalogues, duplicate manifest entries and manufacturer mismatches during release validation.

## V54.22 — Reel EFX DF-50 GDTF

- Add the Reel EFX DF-50 DMX diffusion hazer to the fixture library.
- Add a schema-valid one-channel GDTF profile with proportional 100-second duty-cycle control.
- Record the official 16 kg weight and body dimensions; leave wattage blank because Reel EFX publishes voltage and current rather than a watt rating.

## V54.21 — NPU Master software versions

- Derive NPU software versions from the unique Master console with the same manufacturer and software mode.
- Show the inherited read-only version in Control and Device Config tables, cards, Rack Settings and shared export rendering.
- Keep versions current after Master edits or reassignment without duplicating saved version data; leave unmatched or ambiguous Masters unresolved.

## V54.20 — Network Device Config NPU tables

- Render NPUs in their own Device Config table with Mode and Parameters, using the shared Control table renderer.
- Keep NPU parent IP, Subnet and protocol values visible with multiple Ethernet ports.
- Preserve independent table sorting, port rows and saved device data.

## V54.19 — NPU catalogue schema alignment

- Align grandMA NPU records with the Pathway devices and port-direction structure.
- Identify Ethernet ports as network connections while preserving device identities, capacities and physical data.
- Accept the shared devices list in the NPU loader while retaining legacy npus and processingUnits support.

## V54.18 — Device Config address column sizing

- Measure the full four-octet IP/Subnet inputs, including dots, gaps, padding and borders.
- Remove the fixed address-column cap and retain measured readable widths when fitting narrow tables.
- Use the full cell width for segmented inputs without changing Control tables or saved addresses.

## V54.17 — Shared page scroll protection

- Preserve page position across same-page refreshes throughout the app, including direct Home/Power and Project Settings section refreshes.
- Restore search-field focus without scrolling in Device Config, Fixture Picker and import matching.
- Discard delayed restoration after navigation, newer refreshes, focus changes or intentional scrolling. Preserve deliberate keyboard/error navigation and the approved layouts.
- Repair JSON quoting in the Purple/Lavender colour names without changing the listed aliases.

## V54.16 — Rack action scroll protection

- Protect all existing Rack Layout refreshes, including movement, deletion, clearing devices, settings, view changes and Zoom/Fit.
- Preserve page, library and settings scroll positions through responsive fitting, with guards against stale restoration after navigation.
- Retain settings-panel scroll when deselecting a device. Keep the approved workspace widths and single/dual behaviour unchanged.

## V54.15 — Rack selection scroll retention

- Preserve page, library and settings scroll positions when selecting a rack device or rack settings.
- Retain the approved single/dual workspace layout and library search during selection refreshes.

## V54.14 — Responsive single and dual rack workspace

- Apply the approved preview: closing either side panel opens Front and Rear views; restore both panels to return to Front.
- Allow Front, Rear, Side and Dual views without reopening hidden panels. Redistribute single-view widths and use 520px dual cards with panels, or 700px cards with both panels hidden.
- Fit the full workspace down on narrow screens without enlarging controls, preserving rack interactions and detached windows.

## V54.13 — Stable rack panel scaling

- Keep Rack Layout at the same scale when the Device Library or Rack Settings panel is minimised.
- Continue fitting the workspace to the available browser width without enlarging the remaining panels.

## V54.12 — Rack addition scroll retention

- Retain page, library and settings scroll positions when adding rack devices or accessories.
- Keep the library search through the refresh and prevent delayed scroll restoration after navigation.

## V54.11 — Filtered Fixture Type Options

- Show only fixtures visible under the current Patch filters when opening Fixture Type Options.
- Keep selection, Position filtering and bulk actions restricted to those visible fixtures.

## V54.10 — Fixture Patch scroll retention

- Keep the page and sheet scroll position when toggling fixture locks or committing cell edits.
- Protect the existing Patch view through rebuilds and responsive fitting, without restoring stale scroll positions after navigation.
- Preserve address-review confirmation, keyboard navigation and undo behaviour.

## V54.9 — Power colour scroll retention

- Preserve page and pane scroll positions while Socapex colour changes rebuild Power Calcs.
- Return focus from the colour picker without scrolling the selected field into view.
- Retain shared label updates, saved colours and responsive fitting.

## V54.8 — Home submenu navigation

- Open the selected Project Settings page from every Home sidebar submenu link, including the compact hover menu.
- Highlight a Settings sub-page only while its page is open, and expand the Settings group on navigation.
- Add behavioural coverage for all six destinations from Home, Patch, Power, Network, Looms and Settings.

## V54.7 — Reviewed fixture mode names

- Import three Chroma-Q Color Force II 12 display-name corrections from the mode review workbook.
- Accept unique outer-whitespace-only workbook identities without changing library keys; reject ambiguous and duplicate resolved matches.
- Preserve channel counts, GDTF mappings and other fixture data.

## V54.6 — Fixture mode-name import workflow

- Add update-fixture modes to import reviewed display names from the mode-name workbook.
- Match stable manufacturer, fixture and internal mode identities; reject stale or invalid rows before writing.
- Preserve channel counts, GDTF mappings and other fixture metadata. Blank corrections leave names unchanged.

## V54.5 — Home production contact order

- Use the saved Production Contacts order for Home personnel, including custom contacts.
- Preserve visibility settings, attached contact details and the separate vendor row.

## V54.4 — GLP JDC1 profile update

- Replace the limited JDC1 GDTF with the complete six-mode profile.
- Use the GDTF mode names, channel footprints and parameter counts for every JDC1 mode.

## V54.3 — GLP fixture library update

- Add the GLP impression FR10 Bar with its four GDTF modes, 740 W maximum load and 24 kg weight.
- Link the new fixture to the supplied GLP GDTF and refresh the fixture Short Name workbook.

## V54.2 — Vendor details and Project Settings controls

- Preserve saved vendor address/phone details when a catalogue omits them and refresh the Lighting Vendor pane after loading.
- Rename General to Project Settings with a gear icon and nested settings disclosure.
- Delete custom production contacts with confirmation; show completed job titles as headings.
- Align app and PDF header logos by their vertical centres.

## V54.1 — Settings, contacts and layout corrections

- Give each settings section a distinct sidebar icon and rename Production Contacts. Add inline Job Title/Name contacts and a saved, numbered drag/keyboard reorder pane.
- Restore full-width, unscaled first-page previews without footers.
- Simplify the patch merge control to one button; restore left-aligned Add/Unpatch sizing.
- Compact the universe statistic and keep hovered footprints readable with type, mode and position details.

## V54 — Global interface refinement

- Compact Home editing and centre the app title between logos.
- Move Project Settings sections into the sidebar; add shared job subtypes and saved custom production fields with visibility and linked values.
- Remove Vendor add-contact controls while retaining saved contacts; share PDF header rendering across settings previews and place the 130px footer-free first-page preview below its controls.
- Save patch column preferences in autosaves, move Add/Unpatch left, remove redundant sheet tabs, and add a separate merge control with a spaced-dot default.
- Expand live patch columns to fill available width, prioritising Type, Mode and wrapped content while retaining PDF sizing.
- Simplify Universe Detail heading controls and highlight complete footprints on hover/focus without changing move/review actions.
- Remove Power page tabs; Fan Outs inherits Power fixture-name mode and solid internal borders.
- Update major-release guidance and regressions. Walk-through remains disabled.
- Audit correction: refresh export previews after Tour/Personal logo replacement or removal, and refresh custom production headings and contact labels after renaming.

## V53 — Navigation and page help

- Refresh the welcome for ailampy.com/paperwork/ and info@ailampy.com, highlight page Help with a large flashing arrow and direct Help action, temporarily disable walk-through entry points, and use a cog for Project Settings.

- Refresh Welcome, Walk-through, browser checklist and matching fallback content for V53. Gate releases on major-version documentation, fallback parity and latest changelog/version consistency, with negative regression cases.

- Highlight active sub-pages and limit compact hover groups to inactive pages; suppress the Home hover name and duplicate single-patch shortcut.
- Move Project Settings beneath Home, add page-specific Help above Menu, and refresh Looms and Rear Labels icons.
- Start individual loom cards collapsed and remember opened cards in browser storage across reloads and navigation.
- Suppress the duplicate single-patch shortcut in compact hover menus and use the label outline with an R for Rear Labels.
- Add 6px left padding to the Errors control. Preserve sidebar group closing and content-height layout.

## V52.11 — Sidebar reopening correction

- Reopen expanded navigation with the current page’s sub-pages, clearing stale expanded groups from previously visited pages.
- Close the previous sub-page group when selecting another group in either sidebar mode or opening another disclosure.
- Prevent expanded submenu rows stretching by using explicit content-sized grid tracks.
- Apply the same reset when reopening the mobile drawer while preserving manual collapse controls.
- Retain V52.10 header logo dividers and error acknowledgement behaviour.

## V52.10 — Header logo dividers and error alerts

- Add the requested Vendor and Tour Logo dividers and padding in the app header.
- Pulse the Errors button red for new active errors until clicked, retaining the error count and respecting reduced-motion preferences.
- Keep acknowledgements in session memory and restart attention for new or recurring errors.

## V52.9 — Minimised sidebar selection

- Keep only the current page’s sub-pages visible in minimised navigation, with explicit hidden-menu styling.
- Apply white active-page borders and 4px submenu padding only to the minimised sidebar.
- Show sub-page names immediately on hover or keyboard focus in minimised navigation.

## V52.8 — Sidebar sub-pages and header actions

- Open sub-pages when selecting a page; show the active page’s sub-page icons in the minimised sidebar.
- Replace Universe Detail, Fan Outs, Port Configuration and Looms icons.
- Move Report Issue into Menu and place Errors to the right of the Tour Logo.

## V52.7 — Sidebar width and sub-page icons

- Set the top header’s inner right padding to 10px.

- Set expanded navigation to 200px and apply the requested white text, black disclosure arrows and grey submenus.
- Show hover navigation only in the collapsed sidebar and add icons to every sub-page.

## V52.6 — Saving and navigation controls

- Show the save-status bar briefly after a successful save; keep storage/recovery failures in a separate warning.
- Save a complete browser project snapshot every 15 minutes, retaining existing recovery saves and protecting in-progress editors and conflicting tabs.
- Move Menu to the bottom of the navigation sidebar and make Vendor/Tour header logos open Home.

## V52.5 — Sidebar colours and white pages

- Apply the requested grey sidebar, black divider, padding and light page-tab text.
- Give live pages solid white backgrounds while preserving coloured content and print/PDF styling.

## V52.4 — Workspace spacing

- Set live header and application shell left/right padding to 10px.
- Set the footer to 98% width with a 10px left margin, capped to prevent narrow-screen overflow. Preserve print/PDF spacing.

## V52.3 — Sidebar hover navigation

- Move the project save-status bar to the bottom-right corner.

- Show the page name and current sub-pages in a clickable flyout when hovering over or focusing sidebar page icons.
- Keep flyouts within the viewport, allow pointer movement into them and support keyboard entry and Escape dismissal.
- Preserve mobile tap navigation and keep flyouts out of print/PDF output.

## V52.2 — Full-width application workspace

- Remove the outer page gutters and sheet-wrapper padding in the live app so pages fill the space from the sidebar to the right edge.
- Retain internal card/control spacing, responsive fitting and existing print/PDF geometry.

## V52.1 — Refined navigation sidebar

- Isolate navigation from the old toolbar centring and wrapping rules so tabs start directly beneath the compact header.
- Align the logo and collapse control on one row; use consistent line icons, lighter controls, inset sub-pages and smooth hover/drawer states with reduced-motion support.
- Preserve page routes, compact preferences, keyboard navigation and print/PDF isolation.

## V52 — Application navigation sidebar

- Store release metadata in js/app-version.json; update polling and release validation to use this location.

- Update the Welcome Message, Walk-through and browser checklist for the V52 navigation.

- Replace the horizontal page navigation with an icon-and-label sidebar using Paperwork styling, collapsible sub-pages and a compact icon rail.
- Add a narrow-screen navigation drawer with keyboard focus handling; retain existing page routes and browser-only sidebar preferences.
- Fit live content to the remaining workspace and exclude navigation from print and PDF output.

## V51.23 — Save and reload update notices

- Check published release metadata every five minutes and when returning to the app; show a non-blocking Save & reload notice for newer versions.
- Preserve project and settings in browser storage before refreshing, and refuse reload during editing, file operations, storage conflicts or incomplete saves.
- Support both GitHub Pages and /paperwork/ without changing deployment or routing. Existing V51.22 tabs need one manual refresh to receive the watcher.

## V51.22 — Category-first Looms picker

- Rename Catalogue Looms to Looms and replace the expanded stock lists with a category-first field and menu matching the cable builder.
- Show loom lengths after category selection, with Back navigation and direct project addition.
- Preserve custom drafts, saved connector metadata and side-pane scroll containment.

## V51.21 — Christie Lites 32A cable alias

- Add 32A 3Ph as an alias for the Christie Lites 32A 3ø cable without changing loom members or stock availability.
- Verify canonical and alias loom references retain identical quantities, lengths and connector metadata.

## V51.20 — Cable aliases

- Resolve nested and legacy loom member references through canonical cable names or declared aliases, ignoring case and surrounding whitespace.
- Reject aliases shared by different cables or conflicting with another cable’s canonical name, regardless of catalogue order.
- Validate alias arrays and retain canonical cable names, directions, connectors and length checks when adding looms.

## V51.19 — Nested catalogue loom categories

- Recognise Stock / Pre-Made Looms and FOH Snake entries as looms within the cable category structure; preserve direct additions and category names.
- Keep the 20 individual cables and six looms separate, without restoring removed adaptors.
- Correct 32A loom references, restore the 504 ft Whirlwind loom-only length and sort catalogue lengths.
- Validate nested loom identities, quantities, members and available lengths instead of accepting them as ordinary cables; retain legacy top-level loom support.

## V51.18 — Grouped stock looms

- Group catalogue looms under Pre-Made/Stock and FOH Snakes in the side pane.
- Add the selected stock loom and length directly to the project with one save, preserving unfinished custom drafts.
- Retain cable directions, connector data and extension-parent links for stock additions.

## V51.17 — Compact Looms tables

- Remove connector descriptions from the main Looms tables and Cable List.
- Preserve cable direction and connector metadata in saved projects and cable grouping.
- Remove unused connector-description markup and styling.

## V51.16 — Cable picker presentation and scrolling

- Remove connector descriptions from cable-type rows in the Loom side pane while retaining saved metadata.
- Keep the cable menu inside the scrolling side pane and prevent background-page scrolling while the pane is open.
- Bound live-table cable menus to the viewport with contained scrolling.

## V51.15 — Cable picker and length corrections

- Preserve existing cable length units when selecting a cable type or entering a numeric length; explicit unit suffixes still change units.
- Refresh length suggestions after typed, selected, pasted and filled cable-type changes, using the catalogue’s actual units.
- Keep cable values and connector metadata unchanged while browsing picker categories or using Back.

## V51.14 — Cable catalogues and preset looms

- Load vendor cable catalogues independently and show unavailable status for missing catalogues while retaining custom entry.
- Add catalogue loom presets to the draft editor, with length selection and quantity expansion only when saved.
- Preserve and display cable directions and start/end connectors in saved looms and the Cable List.
- Correct cable references, sort lengths and distinguish the 504 ft Whirlwind loom-only length from individual cable availability.
- Validate available catalogues and explicitly optional manifest entries during release checks.
- Correct Lighting Vendor logo paths and accept omitted catalogue contact details as blank.

## V51.13 — Paperwork branding and information

- Use the supplied Lampy Paperwork logo in a compact document-style footer; remove Tool Tracker and the copied navigation columns.
- Add Paperwork-specific disclaimers, privacy/storage information and copyright/third-party credits in keyboard-accessible information dialogs.
- Add a working sitemap for application pages, settings, imported patch comparisons and project racks.
- Keep the footer and information dialogs outside print and PDF documents.

## V51.12 — Compact application footer

- Reduce footer padding, heading sizes, logo size and divider spacing.
- Arrange each link group in two columns and remove repeated descriptive text while retaining all navigation and help links.
- Keep responsive wrapping, keyboard focus and print/PDF exclusion.

## V51.11 — Footer styling correction

- Match the footer to Paperwork’s white panels, grey borders, rounded corners, App Font and blue interaction states.
- Align it with the existing page gutters and use the app’s connector mark instead of separate footer branding.
- Retain grouped links, responsive stacking, keyboard navigation and print/PDF exclusion.

## V51.10 — Application footer

- Add a dark green footer with lime accents, inspired by AI-Lampy Tool Tracker.
- Group Paperwork navigation, production pages and help links with keyboard focus styling and responsive columns.
- Keep the current version and copyright visible, and exclude the footer from print and document exports.

## V51.9 — Distro button text fitting

- Keep Distro action labels on one line within their 35px buttons using 14px, weight-800 text.
- Use compact output and P/Lock labels while retaining full accessible names and hover descriptions.
- Align the P/Lock button with Input Connector and allow footer actions to wrap on narrow screens.

## V51.8 — Power pane and feed presentation

- Use 35px, weight-800 Distro action buttons and add Aux outlets in groups of three with connector-specific table headings.
- Change unsaved Distro types without confirmation and show inline feed/adaptor guidance for project Supplies and Distro outputs.
- Show parent Distro and connector details in live and PDF feed summaries.
- Omit the final Power PDF Totals page when exactly one Supply exists, retaining per-Distro summaries and page totals.

## V51.7 — Individual output deletion and rating order

- Correct 3ø deletion to remove only the selected output row, preserving other labels and feed connections.
- Display 3ø output groups from smallest to largest rating without reordering saved data.
- Add a delete control to each group of three Aux outlets and remove its matching Power rows.
- Retain scroll position, confirmation, feed-disconnection warnings and PDF exclusion of delete controls.

## V51.6 — Power output deletion and scroll retention

- Add a delete button to the right of each 3ø Output table, retaining confirmation and downstream-feed disconnection checks.
- Preserve page and side-pane scroll positions when adding optional outputs or toggling Aux inclusion in Power Calcs.
- Exclude output delete controls from PDF previews and downloads.

## V51.5 — Distro side-pane layout

- Apply the shared two-column layout to Add Distro and Distro Settings, with full-width Name, Supply and RCBO controls.
- Group catalogue-driven Aux and three-phase output additions beneath Additional Outputs.
- Hide extra configuration fields and metadata while preserving saved values, feed validation and draft/save behaviour.
- Stack the pane controls on narrow screens.

## V51.4 — Catalogue-driven Distro options and feeds

- Apply the new Distro catalogue to creation and settings, including fixed quantities, optional connector batches, phase mappings and saved hardware details.
- Add stable, validated multi-level Distro feeds with adaptor confirmation and inclusive phase totals.
- Share nested feed summaries, numbered connections and overload warnings across live Power views and PDF exports.
- Preserve existing configurations, custom outputs and generated-label snapshots.

## V51.3 — Production contacts, Vendor tab and logo fitting

- Added Add contact details tooltips and red delete buttons for saved and new child contacts.
- Moved Lighting Vendor into its own Project Settings tab and synchronised its logo controls with Logos.
- Fit Tour Logos to the app-header slot without cropping, distortion or changing saved images and PDF logo sizing.

## V51.2 — Fixture Patch toolbar refinement

- Reordered Fixture Patch navigation to Patch, imported comparisons and Universe Detail.
- Moved page tabs left and statistics to the toolbar centre; retained wrapping and existing action sizes.
- Added a circular three-line menu with Delete Patch, returned Export to the toolbar and retained empty-patch Import and Oops access.

## V51.1 — Oops patch history

- Replaced the patch Undo buttons with Oops immediately after Delete Patch, showing the five latest committed data operations.
- Added coalesced field edits, bulk changes, fixture creation/removal, imports, reviews, Fixture Information and manual GDTF history; complete patch deletion is now undoable.
- Restoring an older entry reverses it and newer patch operations while preserving unrelated project changes. History stays in session memory and resets on project load/clear.

## V51 — Fixture Patch and Universe Detail

- Added Fixture Patch / Universe Detail navigation, selection buttons for columns and a populated-patch action menu.
- Added fixture footprint selection, numbered Fix ID labels, Position tooltips and reviewed single-fixture address dragging and selected/all-fixture universe moves.
- Isolated PDF column choices to each export session, retained per-type empty-column removal, displayed Qty and moved additional-page controls beside Hidden Columns and PDF Logos.

## V50.13 — Production contact fields

- Add a manual Rep Email field beside Vendor Rep, including its existing document-visibility control.
- Add a + button beside every Production Info field title to create saved Mobile/Email contact rows with independent visibility.
- Clear Vendor Rep, Rep Email and their child contacts when switching vendors; preserve other production contacts. Expose contacts to Home and linked PDF fields without changing catalogue data.

## V50.12 — Production Info field sizing

- Set Production Info fields to 300px, visibility buttons to 100px and the grid to three columns with 10px × 24px gaps.
- Align the visibility heading with the updated 300px/100px row layout. Preserve visibility-button behaviour and active styling.

## V50.11 — Vendor address and contact fields

- Rename Vendor Details to Vendor Address and populate it from the vendor catalogue address; add Vendor Contact from phoneNumber.
- Keep Vendor Rep as manually entered project data, never populated or cleared by vendor catalogue selection.
- Refresh catalogue-linked address/contact values for existing selected vendors while preserving unmatched saved details and existing address template references.
- Include Vendor Contact in document visibility, Home and PDF template fields.

## V50.10 — Audit optimization candidate

- Removed 12 unused legacy helpers, including the retired Position Summary vector-rendering path; regression checks now cover the current application routes.

- Consolidate repeated CSS declarations while retaining cascade order and responsive/print conditions.
- Share position text-outline styling, preserving the separate Home/PDF stroke size.
- Remove the unused stripe variable and superseded position-shadow declarations.
- Retain the V50.8 JavaScript audit changes in this isolated candidate.

## V50.8 — Project Settings refinement

- Add saved Job Type and Subtype selections, displayed first in Home project details.
- Arrange collapsible Tour, Vendor and Personal logo cards around the full-width Header Preview with an 8px responsive grid.
- Combine linked Project, Production and custom fields in two-line header/footer templates. Preserve saved templates, owner visibility and shared PDF rendering.
- Add project-saved custom fields with stable references, missing-field warnings and immediate preview updates.

## V50.7 — Fixture Summary totals and notes

- Show the exported fixture quantity above Patched Universes, keeping both totals with the final summary row.
- Add project-saved Fixture Summary Notes and a Show Notes preference in PDF Output Options; empty notes remain hidden.
- Paginate wrapped notes below the totals and onto continuation pages without shrinking the summary table or overlapping footers. Share the same lines between preview, captured PDF and vector PDF.
- Add regressions for totals, notes persistence and visibility, wrapping, pagination and export parity without browser testing.

## V50.6 — Fixture Summary and merged patch columns

- Size and centre PDF Fixture Summary columns from their content within the requested percentage limits; show manufacturer first, DMX Channels and a visually blank Quantity heading.
- Group summary quantities by manufacturer, fixture, mode and footprint. Show the exported selection's distinct patched-universe count with the final summary row, within the reserved footer area.
- Add a saved optional Universe / Address column with a required custom separator, separate live inputs and matching PDF/Excel values. Preserve independent column visibility when unmerging.
- Stage combined address edits, paste and fill through address review; preserve keyboard navigation, filtering and underlying project fixture fields.
- Validate summary sizing/pagination, separator parsing, merged editing, address-review cancellation and export parity without browser testing.

## V50.5 — GDTF mode parameter counts

- Show both DMX channels and parameter counts for every mode in Fixture Information.
- Expand GDTF geometry references when counting logical parameters, including nested pixel instances and virtual dimmers, without counting coarse/fine offsets twice.
- Refresh matched fixture-library parameter metadata using the same parser as the application. Sceptron XB 1000 mm PixelMap 100 Pixels now reports 400 parameters per fixture (15,200 for 38 fixtures).
- Add reproducible library-count validation and regressions for geometry instances, mode isolation, virtual attributes, fine channels and the Sceptron totals. Preserve channel footprints, project data and label snapshots.

## V50.4 — Remove PDF Patch Import

- Removed the highlight-based PDF Patch Import workflow, its review interface, session handling and PDF/OCR dependencies.
- Retained CSV/Excel and MVR patch imports, all PDF exports and the V50.3 fixture-address review workflow.
- Removed obsolete PDF-import tests and added release checks for the retained import paths and removed assets.

## V50.3 — Fixture address review

- Added Position filtering and a 95vh height limit to Fixture Type Options.
- Readdress selected fixtures in numeric Fix ID order using their current or proposed mode footprints, without requiring Mode selection.
- Stage unlocked address edits, paste and drag-fill in a shared review, including later-addressed fixtures across types on the same universe.
- Show editable green/red address proposals with collision and footprint errors. Confirm once to apply valid values and clear only unresolved invalid addresses; cancel leaves the patch unchanged.
- Added stale-proposal protection and one-step undo for confirmed address reviews.

## V50.2 — Highlight-based PDF Patch Import

- Added local PDF import with page thumbnails, zoom, rotation and labelled column highlights.
- Read selected text or recognise scanned selections with bundled English OCR; keep all extraction and review data in session memory.
- Added editable row review, source highlighting, adjustable row guides, confirmed mode filling and reviewed Position/colour-code splitting.
- Require library/mode resolution and review of OCR, duplicate IDs and address/footprint conflicts before final import.
- Stage new fixture definitions until confirmation and preserve the existing Master/comparison patch workflow.

## V50.1 — Complete Device Config corrections

- Resolve Device Config widths by column identity, retaining fixed 20px Expand/Collapse and 34px Delete columns.
- Add independent Console-table sorting for Location, Role, Mode, SW and Capacity using displayed values.
- Complete Device Config integration with shared PDF paper, orientation, DPI, zoom, logo and status controls.
- Use display-only export rows and preserve Location fonts, outlines and multi-colour capture backgrounds.
- Add Review and Print Preview modes with shared row inclusion; Print Preview and download reuse the same paginated pages.
- Wait for fonts and header images before pagination, protect headers, repeated VLAN grids and footers, and discard stale render requests.

## V50 — Device Config update

- Matched Device Config toolbar and Location-cell presentation to the shared Power and Control rules.
- Added independent session sorting for every Location table with fixed Expand/Collapse and Delete columns.
- Moved Port Configuration to its own Network sub-tab with compatible-device tabs and save-on-switch behaviour.
- Moved Global Subnet into a viewport-level overlay so it remains above table and responsive layout layers.
- Added Device Config PDF preview and export with Location visibility, per-row inclusion, preview-only tree collapse, repeated VLAN settings and paginated headers and footers.

## V49.5 — Power Socapex two-colour pattern

- Updated two-colour Socapex cells in Power Calcs and Fan Outs to use the requested offset 6mm/7mm stripe geometry.
- Matched captured and vector PDF rendering, including the 0.3mm black edges around white bands.

## V49.4 — Position Summary PDF colours

- Restored two- and three-colour Position Summary backgrounds in captured PDF exports.
- Added Position Summary colour metadata to the PDF capture layer so exported stripes retain the live 30px geometry and 0.5mm white-band edges.

## V49.3 — Position colour-field outlines

- Applied the shared colour text stroke to Position Card View and every editable colour field.
- Restored the 0.5mm black outline on white text over Yellow and other non-white colours while keeping single-White fields black without an outline.

## V49.2 — Unified Position colour rendering

- Unified Position and Location colour text: blank and single-white backgrounds use black text without an outline; every other coloured background uses white text with the required black outline.
- Applied the specified text-outline and white-band edge widths across Position Summary, Power, Fan Outs, Control, Device Config, Fixture Patch, Looms and Labels.
- Standardised Home Position Summary and Rear Socapex, Aux and 3ø labels on exact 30px colour bands with 0.5mm white-band edges.
- Matched DOM, captured preview, canvas and vector PDF rendering while preserving the RCBO Front Label structure and Spare/VLAN rules.

## V49.1 — Control Location text colour

- Set coloured Control Table Location text to white with the existing black outline.
- Kept black text without an outline when the Position Summary background is white alone.
- Applied the rule to editable and rack-managed Location values.

## V49 — Unified Control page

- Merged Consoles and NPUs into one Control page with separate, always-visible sections in Card View and Table View.
- Matched Control Table location groups, table interactions and responsive sizing to Device Config while keeping independent session sorting and collapse state.
- Applied Position Summary colours to Control Location cells using Power Position styling and the Project Font to card-position names.
- Removed the Console/NPU sub-tabs and Control navigation submenu while retaining shared add, expand and collapse actions.

## V48.4 — Power widths and PDF phase summaries

- Removed the remaining temporary Aux and 3ø column-width adjusters and fixed their reviewed column widths.
- Added the linked Supply-to-Distro phase-summary layout to Power PDF previews and downloads, including centred single and branched connectors.
- Added matching vector connector lines and arrowheads while retaining standalone cards for unassigned Distros.

## V48.3 — Power Distro tabs

- Applied the Project Font to Power Distro tabs and their settings controls.
- Added 2 px black borders, 8 px corner radii and a blue active-tab background.

## V48.2 — Phase-summary connector alignment

- Made linked Power phase-summary groups fit tightly around their Supply and Distro cards.
- Centred Supply lines and every branch arrow from the cards' rendered positions, including stacks with differing card heights.
- Recalculated live connectors after summary updates, Project Font loading and responsive resizing while keeping PDF summaries unchanged.

## V48.1 — Power phase-summary cards

- Removed the Distro phase caption and assigned-Distro metadata from the shared Power summary cards while retaining Supply names and Input Supply details.
- Applied the project-selected font to Supply and Distro phase-summary cards in the live app and PDF output.
- Added live Supply-to-Distro connector arrows, including branched links for Supplies assigned to multiple Distros.
- Stacked assigned Distro phase cards to the right of their Supply on Power Calcs and Phase Totals.

## V48 — Global browser-width layout

- Added responsive outer and sheet gutters, producing a 1450 px page wrapper and 1410 px usable sheet at a 1500 px viewport.
- Constrained every live application page to the browser width while allowing toolbars, cards, filters and control groups to wrap at their existing control sizes.
- Made Fixture Patch, Power Calcs, Device Config, Rack Layout and label layouts fill the available sheet width with measured scaling and reserved transformed heights.
- Extended live containment to Control, Network, Looms, Rear Labels, Table View, Errors, Positions, Universe Detail and Project Settings.
- Recalculated responsive layouts after rendering, resizing and font loading while leaving print, PDF preview and export geometry unchanged.

## V47.14 — Aux colour retention

- Preserved all three Aux colour-field values and their enabled states when Include is turned off or on.
- Committed the visible colour controls before rebuilding the Aux table so an in-progress valid colour edit is not lost.

## V47.13 — Aux and 3ø table styling

- Hid the Aux Way header text while retaining its accessible name and hover or keyboard-focus label, and reduced Way body text to 14 px.
- Added 30–12 px responsive fitting, 3 px padding and contrast-aware 1 mm outlines to Aux and 3ø label cells.
- Removed Aux Watts number steppers, standardised Aux body-cell padding and enlarged the shared outlet colour fields to 70 × 50 px.

## V47.12 — Aux and 3ø table width defaults

- Updated the Aux Way, Label, Watts, Amps, Include and Colours Min, Current and Max width defaults from the reviewed layout.
- Updated each 3ø Type, Label and Colours table width profile from the reviewed layout.
- Made the new Current values the live CSS fallbacks and Reset values while retaining session-only adjustment.

## V47.11 — Outlet colours and temporary widths

- Set the Aux Way column to 35 px without minimum or maximum width rules while retaining its 14 px header and 16 px body text.
- Replaced the outlet palette button with three inline colour fields sized to match the Include control.
- Added session-only Min, Current and Max width controls to the Aux tables and every 3ø Outlet table.

## V47.10 — Aux table sizing and colour controls

- Set the Aux Way column to 45 px with 14 px header text and 16 px body text.
- Limited Aux Label cells to 50–200 px and scaled Include controls to 0.7.
- Moved Aux and 3ø colour controls into a dedicated final column on every applicable row.

## V47.9 — Power setup and outlet colours

- Added shared Col 1, Col 2 and Col 3 controls to Power Calcs Aux and 3ø label cells, with matching live, Labels and PDF colour rendering.
- Changed Add Distro and Add Supply to draft-based side panes with explicit Save actions and discard-on-close behaviour.
- Renamed the Aux first column to Way and simplified 3ø Output tables to Type and Label columns.
- Combined each Distro's Aux and 3ø Output sections onto one footer-safe PDF page.

## V47.8 — Power PDF spacing and table fitting

- Refined shared PDF header and logo spacing and increased Power document-heading spacing to 5 px.
- Reserved the rendered footer area when fitting Power PDF content so tables cannot obscure page chrome.
- Expanded visible Power Fix ID, Fix Type and Position columns proportionally on sparse table pages.

## V47.7 — Power PDF page fitting

- Added 2 px spacing between the Power PDF title, Distro heading and Supply heading.
- Expanded Power and Fan Out table pages with fewer visible data columns to fill the available page width.
- Hid the remaining-page header whenever a new Distro page displays the full page title and logos.

## V47.6 — Power table controls and header labels

- Removed the temporary Power Calcs column-width adjuster while retaining the reviewed V47.5 widths.
- Added reliable hover and keyboard-focus labels for the hidden Colour and Way column headings.

## V47.5 — Power widths and Supply cards

- Updated the Power Calcs Reset widths to the reviewed Colour, Socapex, Way, Fix ID, Fix Type, Position, Watts and Amps values.
- Changed Power Supply cards to intrinsic width and height across live summaries, Phase Totals and PDF output.
- Added 4 px bottom padding beneath Power Supply names.

## V47.4 — Export header and footer fields

- Added Left, Centre and Right token-template fields for headers on pages after the first.
- Limited Header and Footer custom templates to two lines across settings previews and PDF exports.
- Refined Export settings-card spacing and compacted the first-page logo controls.

## V47.3 — Power card and table refinement

- Changed Distro phase summaries to automatic dimensions with 8 px padding and added the requested Supply-summary divider treatment.
- Hid the Colour and Way header text while retaining accessible names and native hover labels.
- Set Power Calcs body text to 12 px for Way, 16 px for Fix ID and 14 px for Fix Type and Position across live and PDF output.

## V47.2 — Power column width limits

- Updated the temporary Power Calcs column controls to use the requested Min and Max widths for Colour, Socapex, Way, Fix ID, Fix Type, Position, Watts and Amps.
- Kept Current widths responsive within the revised limits for the live table and Power PDF output.

## V47.1 — Power widths and summary cards

- Added temporary Min, Current and Max width controls for every main Power Calcs column group, shared by repeated columns and Power PDF output without changing project files.
- Kept adjusted Power tables within the 1400 px and browser-width limits, with a Reset action for the V47 defaults.
- Matched Supply summary cards to the 275 × 100 px Distro phase-summary layout across Power Calcs, Phase Totals and PDF summaries.
- Removed Phase 1, Phase 2 and Phase 3 captions from Supply phase-total boxes while retaining the phase colours and amp totals.

## V47 — Power update

- Capped the Power Calcs toolbar and table at 1400 px, reduced the Colour column to 30 px and standardised the main Power action buttons.
- Kept all three phase values on one row inside each Distro phase summary card.
- Added compound Power Fix ID parsing for `&`, `+`, comma, `/`, `>`, and spaced-hyphen separators without changing saved project data.
- Combined fixture types, positions, wattage, amperage, duplicate checks, Fixtures Not Added results, RCBO labels and Fan Out output for every ID in a compound cell.
- Rebuilt Power and Fan Outs PDF output so each Distro begins on a new page with its own full header and enabled logos.
- Added the Power PDF Supply line, moved Supply and Distro phase summaries after each Distro's final Socapex and added a final grouped Totals page.
- Fitted Power and Fan Out PDF tables to the selected orientation while retaining reserved header and footer areas.

## V46 — Fixture Patch update

- Expanded the Fixture Patch workspace to 1400 px, standardised its main toolbar actions and made default fixture titles follow the Project Font.
- Added Patch Fixture and Patch & Add More workflows, including duplicate Fix ID continuation that preserves the selected action.
- Renamed Fixture Patch PDF Formatting Options to Output Options and added saved 8–30 pt Main Header and Sub-heading sizes.
- Rebuilt Patch PDF pagination so each fixture type starts on a new page, continuation pages repeat the title and table header, and empty columns hide independently per fixture type.
- Added width-aware portrait and landscape table scaling with top-left anchoring and scaled-height pagination to protect footers.
- Added optional Fixture Summary and Patch Revision Notes pages, enabled by default, with final page totals and footer tokens recalculated after assembly.

## V45 — Global Project Settings refinement

- Added Typewriter (American Typewriter), Baskerville, Audiowide, Comic Sans and Noteworthy to project and PDF font lists.
- Replaced separate Header, Sub-header and Body choices with one Project Font while keeping the three saved fields synchronised for compatibility.
- Kept navigation, toolbars, buttons, menus, side panes and settings controls on Arial so project fonts cannot change the application layout.
- Moved Project Owner, E-mail, Phone Number and the PDF-owner option into General, added the Production Info document-visibility heading and centred the Lighting Vendor logo.
- Added persistent Vendor Logo and 2nd Logo export controls to the first-page header settings.
- Combined first-page title styling, linked line 2 at 2 pt smaller, derived remaining-page headers from the Footer style and limited the supported title and footer sizes.
- Replaced raw footer fields with preset selectors plus Custom editing while preserving existing template strings and reserved footer space on every PDF page.
- Kept Home Hero and Home Grid cards, the Report Issue link, Power Supply cards, Console and NPU cards, Rack Device Library and Rack/Device Settings on the fixed Arial application font.

## V44.1 — Global Project Settings and table typography

- Replaced the Project Info modal with a full Project Settings page containing General, Project Info, Production Info, Logos and Exports.
- Added saved Header, Sub-header and Body typography defaults, kg/lb and Metric/Imperial display settings, and a project default voltage for new or blank distro voltages.
- Added project PDF defaults for paper, orientation and DPI, configurable first-page and later-page headers, token-based three-position footers, and live chrome previews.
- Kept the Tour Logo mandatory in PDF exports and moved Personal and Lighting Vendor logo controls into Project Settings.
- Added migration for older project data and retained existing page-specific formatting and generated-label snapshots.
- Added local Font Book family choices and waits for fonts to resolve before PDF capture.
- Applied project Header, Sub-header and Body fonts to table headings, table bodies and table controls throughout the app and PDF previews.
- Made every font-list option preview its own typeface independently of the current project font.

## V43.5 — Fixture Patch controls

- Removed the Format button from Fixture Patch.
- Placed Clear Filters before Show/Hide Columns in the Fixture Patch controls.
- Removed the Loom title outline when a Loom uses one white colour.

## V43.4 — Power PDF Position colours

- Preserved every Position colour background in Power Calcs and Fan Out PDF exports by rendering Position cells through the same high-resolution colour layer used by Socapex cells.

## V43.3 — Power and Fan Out stripe outlines

- Set Power Calcs and Fan Out multi-colour Position white-band outlines to 0.3 mm.
- Added the same 0.3 mm white-band outline to multi-colour Socapex cells and their PDF output.

## V43.2 — Shared white-stripe outlines

- Applied the same white-stripe outline to multi-colour Loom headings.
- Rebuilt Position Summary downloads from the prepared high-resolution preview pages so exported text, headers, logos and footers match the preview.

## V43.1 — Position white-stripe outlines

- Added a 0.5 mm black outline to every white band in multi-colour Position backgrounds.
- Applied the outlined white bands to live Position references, PDF preview and vector PDF export.

## V43 — Home and Position Summary

- Expanded Project Info to 1300 px and placed Home visibility controls beside their Production fields.
- Made uploaded Tour Logos mandatory on PDF previews and exports.
- Removed Home Stat heroes from customisation and fixed Revision Summary last at Big size.
- Added Small/Big summary controls and balanced two-column Fixture Summary content when Big.
- Added saved Name, Colour and Manual Position ordering with direct up/down controls.
- Added separate configurable Rectangle and Box PDF grids with fixed header and footer protection.
- Corrected Position Summary vector exports so labels use crisp single-pass outlined text, preview-matched sizing and rounded cards.

## V42.1 — Fan Out position rendering

- Matched Fan Out Position cells to the Power Calculations Position presentation, including backgrounds, contrast text and conditional outlines.
- Stopped Fixture Patch position typing from creating a saved Position Summary entry for every intermediate character.

## V42 — Fixture Summary and Patch Navigation

- Added a shared Fixture Summary side pane to Fixture Patch while retaining the same summary on Home.
- Added project-wide Short Name, Weight and Wattage overrides that update every mode, imported Patch sheets and future fixture additions.
- Added direct GDTF attachment from fixture information with fixture-identity and mode validation.
- Reworked unlocked Fixture Patch coordinates so keyboard navigation, selection and paste cross every editable field while skipping read-only columns.
- Removed the Project Errors page header and moved initial focus to the active Errors tab.
- Moved Fixture Patch Format and fixture-name mode controls into the filter/control bar and standardised the primary toolbar action sizes.

## V41.1 — Stable Loom Card Headers

- Kept Loom titles centred within equal reserved side columns so long names no longer move or resize the Feeder/EXT badge and action buttons.
- Prevented Loom header controls from shrinking or wrapping while retaining responsive title fitting between 30 px and 22 px and header growth up to 55 px.
- Added collapsible Project Error groups, combined errors for the same fixture into one selectable row, and moved bulk actions into the error-tab toolbar.
- Added an active-error count to the Active tab and enlarged the aligned row and group selection controls.
- Matched unlocked Fixture Patch keyboard navigation to the Loom table across text, colour and list cells, including Mode.

## V41 — Fixture Patch and Error Management

- Kept unpatched fixtures in the Master Patch by clearing their Universe and Address, with separate selected-fixture delete actions in Fixture Type Options.
- Preserved deliberately blank Universe and Address values through add, edit, import and save/load while continuing to report them in Project Errors.
- Corrected the duplicate Fix ID warning layout so both decisions remain visible without overlapping Add Fixtures.
- Grouped Project Errors by destination page and added saved Active/Ignored workflows with group selection, bulk Ignore and Restore actions, and active-only badge counts.
- Fitted Loom card titles between 30 px and 22 px, allowing individual headings to grow to 55 px, and completed the Loom delete-column dashed borders.

## V40.10 — Loom borders, Home Loom summary and Position colour syncing

- Refined Loom table borders and centred uploaded tour logos.
- Replaced the Home Socapexes statistic with a Loom count and renamed Fixture Summary.
- Made matching Position Summary colours authoritative for Fixture Patch rows.
- Hid Power colour names until their cells receive focus.

## V40.9 — Loom editor spacing and Extension ordering

- Refined Loom editor controls and alphabetised Extension Looms under each Feeder.

## V40.8 — Control text outlines and Loom type editing

- Added Control position outlines and editable Feeder or EXT Loom type selection.

## V40.7 — Loom pane and builder refinement

- Refined Loom headings, builder controls and cable selection.
- Set Fan Out Fix ID, Fix Type and Position body text sizes.
- Set Fan Out rows to 25px and the Power Colour column to 50px with a 12px header.

## V40.6 — Yellow headings and Loom card layout

- Added white, black-outlined text for the project Yellow in Position Summary and Loom headings.
- Refined Loom card heading layout and Ends Together row borders.

## V40.5 — Loom table refinement and Power project errors

- Refined Loom table rows and compacted Feeder actions.
- Added Power supply warnings to Project Errors, with direct navigation to the affected supply.

## V40.4 — Loom ends and Extension layout

- Added Loom end-orientation choices, Feeder and Extension headings, and persistent right-side Extension stacks.

## V40.3 — Loom extensions

- Added linked Extension Looms, grouped alongside their parent, with a parent-delete choice.
- Updated the Loom toolbar and card-heading spacing.

## V40.2 — Loom toolbar navigation

- Matched the Looms toolbar structure to other sub-tab pages and added Looms hover-menu routes.

## V40.1 — Loom toolbar and card layout

- Moved Looms and Cable List tabs into the Looms toolbar, equalised Cable List columns and compacted Loom header actions.
- Updated Loom Viewer table headers to #8d8d8d.

## V40 — Loom layout and Cable List

- Narrowed Loom cards and applied project Label fonts to compact Loom table bodies.
- Added category-menu Back navigation and the read-only, category-organised Cable List.

## V39.2 — Editable Loom builder and collapsible cards

- Added grouped existing-cable editing, builder-row removal and label/note-preserving quantity changes.
- Made Loom headings expand and collapse without affecting their edit and delete actions.

## V39.1 — Loom styling and cable picker correction

- Updated the Loom builder table, + Cable control and Loom Viewer delete-column styling.
- Kept catalogue cable choices open after selecting a category.
- Added the requested repeating two- and three-colour Loom heading backgrounds and heading text stroke.

## V39 — Looms base setup

- Added the Looms workspace between Rack Layout and Labels.
- Added saved project looms, vendor-catalogue cable selection, manual cable entry, quantity expansion and editable cable viewer tables.
- Added the Christie Lites UK cable-catalogue manifest and right-side Loom builder.

## V38.3 — Add Device information and controls

- Removed Notes from the pre-add Device Config Info & Setup panel while retaining it when editing an added device.
- Updated supplied library-card and form-control styling.

## V38.2 — Add Device form layout

- Updated the Add Device IP and subnet controls to the supplied compact segmented-field sizing.
- Reordered the setup fields to Name, Location, IP Address, Subnet, Protocol and Notes.

## V38.1 — Add Device menu correction

- Removed Port Configuration from the pre-add **+ Device** menu. Port Configuration remains available after the device has been added to the project.

## V38 — DMX Quick Config and Add Device

- Added sequential Quick Config, port selection and ±1/5/10 universe controls to every DMX Node Port Configuration table.
- Added a Device Config **+ Device** picker with Manufacturer, Device and combined Info & Setup columns so core network settings can be entered before a device is added. Port Configuration remains in its dedicated workflow after the device is added.
- Showed separate front/rear VLAN controls for multi-network-port DMX Nodes in Rack Layout and removed the ambiguous parent-row VLAN control from Device Config.
- Kept DMX port assignments synchronized with Device Config and Rack Layout without changing the project-file schema.

## V37.7 — VLAN activation and Device Config fill

- Load the current Generic VLAN template when VLANs are enabled for the first time.
- Made Device Config list-cell drag-fill track native VLAN selects reliably and commit the selected VLAN through the full dragged range.

## V37.6 — Device Config DMX port locations

- Added position-aware Location selectors to DMX Node child ports and synchronized them with Port Configuration.
- Added Device Config access to Port Configuration with Previous and Next navigation across eligible devices.

## V37.5 — Device Config interaction fixes

- Kept the VLAN Setup side pane above the Device Config toolbar and allowed the Global Subnet panel to escape the table scroll container.
- Corrected Device Config list drag-fill target detection under pointer capture.
- Restored Pathway DMX Node TX Protocol choices from the device reference protocols.

## V37.4 — VLAN Setup controls

- Moved Disable VLANs into the VLAN Setup side-pane header and made Generic the default visible template choice.

## V37.3 — Pathway network device metadata

- Removed Pathway processing-engine metadata. Pathway network devices now expose their supported protocols only.

## V37.2 — Global Subnet panel layering

- Raised the Device Config Global Subnet panel above page content so it remains visible when opened.

## V37.1 — Device Config list drag-fill

- Made the Device Config fill handle retain its vertical target while dragging and apply list values, including VLANs, to compatible target lists.

## V37 — Device Config locations and Global Subnet

- Moved Global Subnet to Device Config, added collapsible location groups and group deletion, and removed unused toolbar actions.
- Kept disabled VLAN columns and template controls out of Device Config and VLAN Setup, including rack-added LumiNode devices.

## V36.7 — VLAN column visibility

- Hide VLAN columns in Device Config and Control tables while VLANs are disabled, without changing saved device VLAN assignments.
- Removed the IP Address’ navigation tab. Existing network IP, subnet, protocol and VLAN values remain available in Device Config.
- Enforced hidden VLAN cells in Device Config, enabled Luminex DMX Node network-port VLANs, and placed physical network ports first in Device Config child rows.

## V36.6 — Home, Power, Device Config and Rack Layout

- Centred Home statistics and renamed the patched-universe statistic.
- Simplified Power and Phase Totals toolbars, leaving only the relevant actions in each view.
- Kept Device Config locations on parent device rows and styled the Rack Layout toolbar and workspace header.

## V36.5 — Control table and switch VLANs

- Removed Show/Hide Columns and Format from Control’s Table View toolbar.
- Added VLAN assignment to every visible Network Switch port. A single-port switch retains its VLAN selector on the promoted parent row.

## V36.4 — Device Config Mode width

- Corrected Device Config’s trailing-column width map: Role is compact and Mode now receives 110–180 px, preventing the Mode heading and values from wrapping.

## V36.3 — VLAN Setup controls

- Renamed the template field to VLAN Setup and refined the selector, Global Subnet, VLAN number and table controls.
- Removed VLAN-number steppers and set the supplied Colour, Use and toggle dimensions.
- Centred the VLAN Use toggle text and removed margins from the VLAN Setup card.
- Set the Device Config delete control to 32 × 20 px.

## V36.2 — VLAN Setup layout

- Removed VLAN Template helper text and tightened the VLAN Setup selector and table layout.
- Set the Colour and Use columns to 70 px and 45 px, retained the 72 px VLAN column, and made every table row 40 px high.

## V36.1 — VLAN selector and Power text fitting

- Added an always-visible VLAN Template selector with Automatic, Generic, Luminex and Pathway choices. Automatic uses the one detected supported brand, or Generic when neither or both are present.
- Removed the Global Subnet guidance line beneath Apply to all Devices.
- Limited Power Position text outlines to white text in the live table, PDF preview and exported PDF.
- Added centred Power Colour-cell text fitting down to 8 px.

## V36 — Brand-aware VLAN defaults

- Added JSON-driven Generic, Luminex and Pathway VLAN templates, including the full Luminex 0–20 and Pathway 1–10 ranges.
- Detects project network-device manufacturers and applies the matching template only when the VLAN setup is new, legacy-default or template-managed without edits.
- Preserves VLAN enabled state, selected VLAN toggles, device assignments and user-edited VLAN names and colours. When both supported brands are present, VLAN Setup asks you to choose and load a template.

## V35.14 — Position Summary white text outline

- Applied a 1.3 mm black outline to white Position Summary text in the live summary, preview and exported PDF only.
- Applied a separate 0.5 mm black outline to white text in the Power Calcs table.

## V35.13 — Multi-colour text contrast

- Applied a black text outline to every multi-colour value, including striped position displays and Position Summary exports.

## V35.12 — Power colour and position text readability

- Reworked Power Calcs colour and position text contrast so light colours use black text, dark colours use white text, and every value uses a single thin outline without layered shadows.
- Applied the same readable position treatment to Fan Outs.

## V35.11 — Shared page toolbars and Control capacity cards

- Standardised live-page toolbars with an RGB(185, 185, 185) background and a 2 px black border, without changing PDF previews or modal controls.
- Replaced Control’s underlined parameter text with Fixture Patch-style Home Stat cards for each available mode and universe capacity.

## V35.10 — Position and label colour contrast

- Applied the Position Summary text-colour rule to position references in Power, Fan Outs, Control, Device Config and Network fields.
- Applied the same background-based black or outlined-white text rule to Front, Rear, Aux and Output label previews and PDF output.
- Carried Position Colour 3 into Power position displays and labels linked from Fixture Patch positions.

## V35.9 — Shared colour-field text rule

- Standardised editable colour fields across the app: blank or white fields use black text without an outline.
- All other colour fields now use white text with a black outline, matching Position Summary output.
- Applied the same rule to Fixture Patch colour bubbles and their PDF output.

## V35.8 — Independent Socapex colour rendering

- Added Colour 3 to Rear Socapex Label backgrounds and their PDF colour-capture data.
- Allowed Colour 2 and Colour 3 to render when Colour 1 is blank in Power Calcs, Fan Outs and label backgrounds.
- Updated rear-label PDF stripe drawing to render every enabled Socapex colour.

## V35.7 — Power colour-cell readability

- Matched the live Power Calcs Colour column width to the Fix ID columns.
- Replaced the heavy same-colour text shadow with a clean contrasting letter outline.
- Removed placeholder text from empty Power colour fields so unselected cells remain blank.

## V35.6 — Editing and autosave performance

- Stopped repeatedly rebuilding normalised Fixture Patch rows during table rendering, validation and project summaries.
- Debounced full-project validation and duplicate-IP checks so rapid edits trigger one background pass after input settles.
- Delayed local autosave until the current edit burst finishes, reducing repeated multi-megabyte project serialisation.

## V35.5 — Power PDF and Fixture Patch bubble corrections

- Kept the Colour column in live Power Calcs only; Power PDF preview and export omit it.
- Applied the required 1 px black border directly to Fixture Patch Colour 1 and Colour 2 input bubbles.

## V35.4 — Labels and Power PDF corrections

- Standardised Distro Labels exports with the shared first-page title, project/version header, later-page header and clean distro headings.
- Kept the Power Sheet Colour column visible in PDF previews and exports, including its saved colour backgrounds and text.

## V35.3 — Power colour cells and generated timestamp

- Set Power Sheet Colour cells to a 70–90 px range and added a contrast outline to their colour names.
- Added a 1 px black border to live Fixture Patch colour bubbles.
- Changed generated-label headings to show `Labels Generated At - HH:mm, on dd/mm/yy`.

## V35.2 — Power colours and Labels panel

- Added three project-colour inputs per Socapex in Power Calcs, mapped to its master colours and preserved per-way overrides.
- Changed automatic Socapex names to `Soca X` within each Distro and retained custom names.
- Moved Label Format into a side pane, centred Show/Hide Columns controls, and corrected the requested Power and rear-label styles.
- Added rear Socapex colour capture so Distro Labels PDF exports match their previews.

## V35.1 — Labels styling

- Applied the requested rear Socapex text, per-Socapex angled two-colour backgrounds, label sizing and two-line wrapping behaviour.
- Updated Labels navigation, tab and button styling, including selected-tab appearance.

## V35 — Generated Labels and Network Toolbar

- Front RCBO Labels and Rear Labels now remain empty until labels are generated, while Table View remains live.
- Added saved Generate Labels and Update Labels actions, generated timestamps and frozen Power-derived label content.
- Combined the Network tab controls and Device Config actions into one toolbar.

## V34.1 — 8 September 2026

- Applied the shared Sheet Tabs, Labels navigation, distro-tab, button and heading styling.
- Limited the Labels hover menu to Front RCBO Labels, Rear Labels and Table View.
- Moved Front RCBO Labels expand/collapse controls into distro headings and removed the `+ Socapex` action.
- Made Labels follow the Power Calcs fixture-name mode.

## V34 — 8 September 2026

- Simplified Power navigation to Power Calcs, Fan Outs and conditional Phase Totals.
- Kept linked supply and phase-summary cards on one horizontal row with scrolling where needed.
- Renamed Distro Labels to Labels and moved distro selection above the three Label views.
- Standardised shared button and tab styling.
- Added a regression guard that verifies shared interface CSS remains in the active document stylesheet.
- Corrected the V34 shared toolbar CSS placement so the supplied page styling is active.
- Consolidated the V34 shared button, tab and Labels navigation rules; Sheet Tabs now align to the Labels content width and centre their buttons.
- Updated the V34 Welcome Message and Walk-through for the Power and Labels navigation.
- Simplified the README to app description, quick-start, saving/export guidance and project links; release history remains in this changelog.
- Removed the README release-version requirement; future releases update it only when its app guidance changes.

## V33.22 — 7 September 2026

- Renamed the top-level Power Calculations tab to Power and moved Fan Outs into its sub-tabs, using one selected distro across both views.
- Hide Phase Totals until a project has multiple distros or multiple supplies; retain multi-distro Power and Fan Out menu routes.
- Show all assigned distro phase cards beside a selected linked supply, retain the unassigned distro card, and remove the circuit-voltage hint.
- Render all four Fan Out units when no fixture assignments exist; apply the requested main Power Sheet header sizes and 2.5 px top borders.

## V33.21 — 7 September 2026

- Stop measuring every cell in the full Fixture Patch while a group is unlocked. The unlocked grid now uses its configured min/max widths and stays responsive during Mode edits; locked tables, previews and PDF exports retain measured content fitting.

## V33.20 — 7 September 2026

- Do not run the full locked-paperwork text-fitting pass while a Fixture Patch group is unlocked for editing.
- Keep unlocked large patches responsive during repeated Mode changes; text fitting resumes when the group is locked and remains active for PDF previews and exports.

## V33.19 — 7 September 2026

- Stop applying PDF-style per-cell text fitting to unlocked Device Config-style Fixture Patch tables.
- Remove the multi-second UI block after Mode changes on large patches while retaining the locked-table and PDF text-fitting rules.

## V33.18 — 7 September 2026

- Replace full Fixture Patch address repacking after an individual Mode change with a single-fixture address reconciliation.
- Preserve the edited fixture’s Universe and Address whenever its new channel count still fits without an overlap; find a valid slot only when necessary.
- Prevent repeated Mode edits from blocking large projects.

## V33.17 — 7 September 2026

- Fix Fixture Patch Mode changes freezing the app. Address repacking now checks only rows already placed during the repack, instead of treating every patch row as occupied including the row being evaluated.
- Reproduce and verify the fix with the supplied Melanie Martinez V33.6 project save.

## V33.16 — 7 September 2026

- Prevent unlocked Fixture Patch Mode selectors from entering spreadsheet-selection handling while their native option list opens.
- Ignore the duplicate Mode blur commit after the selector has already caused a table render, preventing the lock-up when editing a fixture mode.

## V33.15 — 7 September 2026

- Change Fixture Patch Position width to 90–260 px.
- Make unlocked Fixture Patch groups use the Device Config spreadsheet-editing pattern: transparent in-cell controls, selected-cell highlighting, Shift range selection, keyboard navigation, copy/paste and compatible vertical drag-fill.
- Keep locked Fixture Patch groups and PDF output in their existing paperwork presentation.

## V33.14 — 7 September 2026

- Apply the reviewed Fixture Patch column limits: #, Uni and Add 45–80 px; Type 80–220 px; Mode 90–280 px; Chan 45–80 px; Position 90–300 px; Notes 90–150 px.
- Remove the temporary live width editor. Col 1 and Col 2 remain fixed at 110 px in the live table and PDF output.

## V33.13 — 7 September 2026

- Move Fixture Patch temporary min/max column-width controls from Format to a compact row above the first visible table header, including the measured current width for each adjustable column.
- Retain fixed 110 px Col 1 and Col 2 indicators in the same row and keep all settings temporary to the browser session.

## V33.12 — 7 September 2026

- Add temporary, browser-session Fixture Patch column-width controls. Col 1 and Col 2 are fixed at 110 px; every other visible column has editable min/max widths shared by the live table and Fixture Patch PDF preview/export.
- Measure table content within those limits before assigning widths, replacing the former fixed percentage allocations.
- Reduce overflowing Fixture Patch text to 8 px first. Text that still does not fit uses its original size wrapped to three lines; longer text then reduces while wrapped to stay within that limit.
- Keep column-width choices outside project files and leave all fixture data and existing saved formats unchanged.

## V33.11 — 7 September 2026

- Hide the Fixture Patch tab bar when the project has only its master patch; imported comparison patches retain the Master Patch tab and comparison tabs.
- Add Project Owner, E-mail, Phone Number and an optional PDF-footer setting to Project Info, with backward-compatible project-file defaults.
- Add shared 7 px `#9A9A9A` footers to Fixture Patch, Position Summary, Power Calculations, Fan Outs and Distro Labels PDFs: page count at left, project/version in the centre and enabled owner details at right.
- Add a document-name header to every PDF page after the first and reserve header/footer space before pagination in previews and downloaded PDFs.

## V33.10 — 7 September 2026

- Apply the owner-reviewed ACME and ARRI fixture-mode labels from the first 3,679 review rows, replacing `DMX` with `CH` in corrected labels.
- Keep the raw GDTF mode and channel count as the internal identity, allowing distinct modes to share the same reviewed display label.
- Remove processed rows from the local mode-name review CSV, leaving the remaining entries ready for continued review.

## V33.9 — 7 September 2026

- Remove the non-application mode-name review register from the repository and release checks; Fixture Patch and GDTF matching do not depend on it.

## V33.8 — 6 September 2026

- Add clean Fixture Patch display names for Ayrton Domino LT and Rivale Profile Extended modes, and ACME Pixel Line Ip Mode 11, while retaining the exact GDTF mode names for matching and MVR export.
- Migrate saved and imported patch rows using the three former mode names without changing their channel counts, GDTF files or GDTF modes.

## V33.7 — 6 September 2026

- Match the exported Position Summary header to its PDF preview, including centred project title and version/date metadata.
- Resize and compress uploaded logos before saving, and retain a lightweight local project copy when embedded GDTF data would exceed browser storage.
- Give exported Fixture Patch Position cells more width by reducing the Type and Notes allocations, matching the usable web-table layout and avoiding unnecessary position wrapping.

## V33.6 — 6 September 2026

- Add a final blank Device Config action column with a confirmed red ❌ delete action on each parent device row.
- Remove deleted NPUs and network devices from any Rack Layout placements, while retaining the existing Console deletion confirmation.
- Use black text for single white or uncoloured Position Summary entries in the app and exported PDF.
- Keep Control Consoles table columns and project-file compatibility unchanged.

## V33.5 — 6 September 2026

- Merge matching position names case-insensitively across Fixture Patch, Control, Device Config physical ports and Rack Layout, using one canonical position name throughout the project.
- Merge duplicate Position Summary entries and retain the first entered name plus any missing saved position colours.
- Preserve the project-file schema and leave the major-release browser checklist unchanged.

## V33.4 — 6 September 2026

- Add a confirmed Fixture Patch Delete Patch action that clears master and imported patch rows, attached GDTF data, caches and matching patch positions while retaining unrelated project paperwork.
- Hide single-network-port child rows for every Device Config device type, including DMX Nodes and Network Switches.
- Use female connectors as Output defaults and male connectors as Input defaults for bidirectional and legacy ports, while retaining fixed JSON directions and saved values.
- Increase Device Config list drag-fill hit areas, prevent text selection while dragging and add keyboard access to parent expand and collapse controls.
- Hide redundant single-distro Power Calculations and Fan Outs top-menu choices.
- Recalculate Rack Layout Fit from the measured rack-card space rather than the old fixed width.
- Keep project-file compatibility and leave the major-release browser checklist unchanged.

## V33.3 — 5 September 2026

- Replace Fixture Patch import matching dropdowns with linked Manufacture and Fixture Type suggestions shown after three typed characters, including keyboard selection.
- Add Uni/Add column mapping with slash, comma, hyphen and period separators while preserving explicit Universe and Address values.
- Make Wattage and Weight optional for new fixtures created during import.
- Add a Position Summary PDF preview with paper, orientation, DPI, zoom, logo and saved Rectangle/Box layout controls.
- Preserve older project loading and the existing Position Summary PDF filename without updating the major-release browser checklist.

## V33.2 — 5 September 2026

- Fix Shift range selection and make vertical drag-fill work from list cells while skipping incompatible target options.
- Add a Device Config Facing column from device-reference metadata and constrain Port Direction to the JSON-defined choices.
- Move DMX Node management IP Address, Subnet, TX Protocol and VLAN to the parent row. Move Network Switch management IP Address and Subnet to the parent row without duplicating network child fields.
- Move Device Config filters into a separate collapsed session panel with an active-filter count.
- Reduce VLAN legend items to a 25 px minimum height with 16 px type and 6 px by 8 px padding.
- Remove the Global Subnet enable control. Use a non-empty subnet for new devices and update existing interfaces only through Apply to all Devices.
- Preserve the project-file schema, existing subnet inheritance fields, Control table layout and previous release history.

## V33.1 — 5 September 2026

- Promote a device's only physical network port to its Device Config parent row for consoles, NPUs and network devices, while retaining DMX and secondary logical-interface child rows where applicable.
- Keep multi-port network addressing on editable child rows, remove empty expand controls and synchronize physical-port edits with the canonical Control and IP Address' records.
- Remove the temporary Device Config width editor and actions. Distribute measured columns across each location group's full width without changing Control-table sizing.
- Keep VLAN Setup in Device Config, repair its panel boundary and refresh behaviour, and remove the duplicate action from IP Address'.
- Load `+ Supply` Input Supply choices from the unique labels in `json/power_supply.json`. Start new supplies blank, retain unavailable saved values and abort creation when the list cannot load.
- Preserve the project-file schema and existing saved device, VLAN, port, location, protocol and supply values.

## V33 — 5 September 2026

- Advance the application to V33, retaining the V32.5 engineering fixes and existing project-file compatibility.
- Build releases from GDTF files referenced by the active fixture library, excluding obsolete repository files and reporting the exact path of any invalid referenced archive.
- Update the welcome message, walkthrough and active release documentation for the major version.
- Update version assertions; validate using static checks and regression suites only.

## V32.5 — 5 September 2026

- Correct circuit-voltage defaults, phase allocation, selected-supply overload warnings and incomplete-load reporting. Preserve existing voltage selections for explicit review.
- Preserve distro/Socapex ownership through deletion and resizing, including legacy-project migration.
- Validate project imports before normalisation/commit; reject unsafe identifiers and keys. Add bounded ZIP extraction and CRC validation in a separate archive module.
- Replace supply inline actions with delegated events and encode legacy handler arguments for JavaScript context.
- Show save state/failure and provide recovery JSON downloads; retain manual GDTF data in local save attempts and pause writes after another tab changes the project.
- Track distro/label, output settings, positions, network configuration and GDTF changes in revisions; validate contiguous subnet masks; add visible welcome dismissal and form-label associations.
- Add shared project-rule, archive and UI support modules, release regressions, asset checks and an allowlisted deployment build. Compress deployment GDTF copies losslessly; preserve original archives.
- Remove the missing Road Hog Full Boar image reference.
- Restore custom-fixture picker modes from saved patch data after reload.
- Keep the existing manual deployment trigger and project-file formats.

# Lampy Paperwork Changelog

All notable fixes, cleanup work, and published version changes should be recorded here.

## V32.4 - 2026-09-04

- Added editable Device Config locations for devices, interfaces and physical ports, with rack-owned parent locations retained as read-only.
- Applied the final 12-column Device Config width profile and reduced table-select padding to 2 px 8 px.
- Extended compatible port records with optional locations while preserving legacy project loading.

## V32.3 - 2026-09-04

- Kept long project/page titles fully visible by repositioning first, shrinking to 8 px and wrapping only when necessary.
- Moved Network before Rack Layout; removed Device Config's column-visibility control, restored all 11 device columns and added VLAN Setup.
- Added a temporary session-only Min/Max/current-width editor for 11-column Device Config tables, with copy and restore controls.

## V32.2 - 2026-09-04

- Scaled console tables proportionally to available width, preserving base column limits and normal-scale scrolling on narrow screens.
- Updated report/error button styling, 4 px action gaps and the 165 px tour-logo slot; centred titles on the page wherever surrounding controls allow.
- Removed superseded header/console CSS, unused version/position helpers and a redundant table-width branch.
- Reserved stable header logo/action slots, centred and fitted long page titles, and retained stacked mobile headers.
- Set Rack Layout library/rack/settings widths to 375/690/360 px, including closed-panel layouts, without changing detached rack windows.
- Applied the final 16-column console width limits in Control and Device Config and removed the temporary width editor.
- Extended bounded text fitting to all console body cells and complete segmented addresses, retaining full-value tooltips.
- Added an accessible console-removal warning with a project-specific Do Not Show Again preference, saved only after confirmed deletion.
- Resolved pending deletions by console ID and cancelled them on project changes; retained other device data and refreshed project views/errors.

## V32.1 - 2026-09-04

- Removed Master-based software overrides and automatic copying; each console retains its own software version.
- Changed console-table SW cells to model/mode-specific dropdowns with unavailable legacy values preserved and invalid paste/fill rejected.
- Updated VLAN dropdown and cell colours immediately without collapsing devices.
- Added temporary session-only Min/Max controls above each console-table column, calculated widths, copy settings and restore controls.
- Shared the temporary profile across both console views and stopped distributing spare width into short console columns.

## V32 - 2026-09-04

- Grouped Device Config and IP Address under the new Network main tab while retaining existing destination routes.
- Added the Errors badge, five-item dropdown and full-page active network/Master Patch error review with links to affected fields.
- Added stable session-only error ordering, grouped duplicate counts and automatic removal of corrected issues.
- Applied 80 px TX Protocol/VLAN caps and bounded text fitting to both console tables; compacted Capacity values to numbers or Uni.
- Updated the major-release Welcome and Walk-through content and regression tests.

## V31.9 - 2026-09-04

- Standardised Home console summaries and reused Console position/role ordering.
- Scoped Master selection and compatible software-version synchronisation to each console manufacturer.
- Added the full 16-column Console table to Device Config, retaining 11 columns for other devices and independent expansion.
- Applied Device Config-only Port, IP/Subnet and TX Protocol limits; retained Console-tab widths.
- Removed Max Universes Required while preserving the remaining dashboard layout.
- Added project-wide duplicate-IP detection and red field warnings with floating device/interface notes in Control, Device Config and IP Address.
- Kept physical network-port values and legacy IP-page edits linked; corrected the final Notes keyboard-grid index.

## V31.8 - 2026-09-04

- Added Universes Available to Console and Home statistics using the Avolites Master's onboard capacity, or the highest non-backup capacity when no Avolites Master exists.
- Added Channel Count and Max Universes Required (channel count divided by 512, rounded up), with an estimate tooltip.
- Kept parameter statistics for mixed projects and replaced them for Avolites-only projects without changing saved visibility preferences.
- Added stable dashboard statistic IDs and legacy-layout placement while preserving console data and reference files.
- Extended regression checks for capacity selection, conditional statistics, channel totals and dashboard compatibility.

## V31.7 - 2026-09-03

- Removed console-strip grid placement from Home position boxes so each box occupies one of the four responsive columns.
- Preserved 90 px box height, position colours and fitted text without changing console position strips.
- Simplified Avolites console cards to one Onboard Processing line and Control table capacity cells to compact onboard universe counts.
- Kept full system-limit and TNP guidance in detailed console information, editing and Home summaries.

- Arranged Home Position Summary boxes in four equal columns, reducing to two or one on narrow cards.
- Separated Control and Device Config expansion state and scoped bulk expansion actions to their own view.
- Fixed IP Address and Subnet columns at 110 px and centred selected dropdown text.
- Added Avolites system/onboard universe capacity and TNP guidance to detailed console information, editing and Home summaries; cards and tables show onboard processing only.
- Excluded Avolites universe capacity and legacy parameter counts from parameter totals; retained saved-project compatibility without adding TNP assignments.

## V31.6 - 2026-09-03

- Reduced Home summary header and body padding to 8 px.
- Made 90 px-high position boxes fill each row, with responsive text fitting.
- Sized Control and Device Config columns from headings, parent values and expanded rows while enforcing column limits, including an 80 px Control Location maximum.
- Standardised Device Config cell text and segmented addresses at 12 px and matched shared Control headings without changing its 11-column structure.

## V31.5 - 2026-09-03

- Applied the requested Control Table column limits and matching Device Config constraints while retaining automatic sizing for other columns.
- Limited displayed console software versions to the selected software mode.
- Removed the duplicated title and device-count blocks from the Control, Device Config, and IP Address toolbars.
- Changed expanded Home Position Summary entries to 115 × 90 px boxes.
- Anchored console role buttons, action buttons, and position strips to consistent rows regardless of console information length.

## V31.4 - 2026-09-03

- Added manifest-defined manufacturer logos to the Add Console manufacturer list.
- Added compact manufacturer logos between console images and card actions without changing card dimensions.
- Replaced the expanded Home Position Summary table with rendered project position strips.

## V31.3 - 2026-09-03

- Changed Control and Device Config tables to content-aware automatic column sizing with compact, centred cells.
- Moved Control Table Notes to the final column while preserving Device Config's existing column structure.
- Matched Control Location cells to the card-view position strip colours and text styling.
- Changed the visible top title to show the project name and the most specific active page.

## V31.2 - 2026-09-03

- Added arrow-key, Home, End, Enter, Space, and Escape navigation to the Add Console library.
- Added physical network-port and port-specific protocol details to Console Info.
- Moved console network settings onto JSON-defined physical ports while mirroring the first two ports to legacy project fields.
- Listed console network ports before DMX ports and used JSON port names in the Control table.
- Limited Control table protocol choices to the protocols supported by each physical port.
- Added segmented IPv4 validation to Device Config and Control table IP and subnet cells.
- Updated Control table headings and applied project position colours to Location cells.

## V31.1 - 2026-09-02

- Split console references into manifest-listed manufacturer libraries under `json/consoles/`.
- Added and validated Avolites, ChamSys, ETC, High End Systems, and MA Lighting libraries containing 41 console references.
- Added manufacturer-neutral console software versions, port-derived protocols, JSON-defined DMX output counts, platform-safe Master/Backup version synchronisation, and graceful pending-image handling.
- Updated console image references to manufacturer folders and migrated the available Avolites, ChamSys, ETC, and MA Lighting assets.
- Corrected two JPEG-encoded rack-device images so their `.png` paths now contain valid PNG data.
- Validated project JSON, manifests, GDTF references, image casing, HTML, JavaScript, saved-project compatibility, and GitHub Pages deployment structure.

## V31 - 2026-09-01

- Added project-aware Home dashboard layouts with card ordering, sizing, visibility, collapsed state, drag-and-drop, accessible move controls, browser defaults, and factory reset.
- Redesigned the detailed Home summary panels while retaining the existing Home Stat appearance.
- Replaced the Positions modal with a full-page editor shared by Home and Fixture Patch.
- Propagated position renames and removals across fixtures, consoles, NPUs, network devices, and racks.
- Changed Control console ordering to group by position and sort Master, Backup, unassigned, then name.
- Updated the Welcome Message and Walk-through for the V31 workflows.

## V30.2 - 2026-09-01

- Restructured the lighting-console reference as a rack-library-style `devices` collection with shared physical, mounting, power, protocol, processing, and image fields.
- Preserved console IDs, software definitions, and JSON-defined multi-direction port capabilities.
- Added loader compatibility for both the new `devices` envelope and the legacy `consoles` envelope.

## V30.1 - 2026-09-01

- Reduced Home statistic cards to 115 × 90 px, tightened their spacing and padding, and changed their typography to Cochin.
- Reduced the Device Config status, port, patch, IP, subnet, and notes column widths.
- Added a compact percentage-based Control table layout that fits Console and NPU columns at standard desktop widths.
- Added physical port definitions to the console reference library and moved Console/NPU port capabilities to JSON-defined direction arrays.
- Made Console and NPU port direction capabilities read-only while retaining compatible saved port configuration data.
- Hid Fixture Patch hover and sheet sub-tabs until an imported comparison patch exists.

## V30 - 2026-09-01

- Added independent Home summary-card sizing, clickable project statistics, a Data Racks statistic, and a full-page Universe Detail view.
- Added generated hover sub-tab menus for project sheets, distros, Control devices, racks, and label views.
- Split Control into conditional Consoles and NPU sub-tabs with location grouping, deterministic sorting, and remembered Card/Table views.
- Reused the Device Config table editor in Control with Control-specific fields and expanded shared device-setting synchronisation across the project.
- Kept the Actions panel fully hidden until its menu button is activated.
- Updated the Welcome Message and Walk-through for the V30 major release and its new navigation, Home, Control, and synchronization workflows.

## V29.2 - 2026-09-01

- Anchored the Actions button and menu to the page header so they scroll away with the page.
- Changed the visible app title to the current project name, with an `Untitled Project` fallback.
- Moved the app version to the sheet footer and updated the release to V29.2.
- Collapsed Formatting Options by default whenever a PDF export preview opens.

## V29.1 - 2026-09-01

- Promoted the performance-refactored application candidate to the working release.
- Replaced linear label text fitting with bounded binary-search fitting and removed duplicate per-label fitting frames.
- Debounced Device Config search and batched interactive settings renders.
- Deferred project persistence and reference-library loading away from active input frames.
- Throttled Rack Layout pop-out synchronization and reduced unnecessary MutationObserver work.
- Reused compiled Device Config data and applied its table formatting through shared CSS variables.
- Batched PDF preview zoom measurements before style updates.
- Cached Distro Labels export source sections and limited repeated text fitting to newly added export blocks.
- Removed confirmed dead functions, unused CSS selectors, and redundant post-definition renderer wrappers.
- Added off-screen rendering containment to Device Config location groups.

## V29 - 2026-08-27

- Added the Device Config tree after Rack Layout for all network-capable project devices.
- Added collapsible device branches with physical Ethernet, fibre and XLR-5 DMX port rows, plus secondary logical IP interfaces where supported.
- Linked Device Config edits directly to Control, IP Address', Rack Layout, Home summaries, DMX port overlays, project persistence and revision tracking.
- Added spreadsheet navigation, range selection, copy/paste and vertical drag-fill to editable Device Config cells.
- Added Device Config search, location and type filters, parent-device sorting, Expand All, Collapse All, column visibility and font/alignment formatting.
- Kept rack devices grouped by rack and ordered by physical rack position.
- Hid the legacy Network Equipment interface while preserving its stored data and internal compatibility functions.
- Renamed the visible IP Addresses tab to IP Address'.
- Extended device normalization with stable per-port configuration and removed the legacy six-port limit for reference-defined DMX nodes.

## V28.8 - 2026-08-27

- Grouped rack-mounted Network Equipment devices by their rack instead of their previous standalone location.
- Updated linked Network Equipment locations from the rack location and kept them synchronized when rack settings change.
- Kept devices within each rack group ordered by their physical rack position.

## V28.7 - 2026-08-27

- Separated the main Control and Network Equipment sheets while preserving existing Control/Network project data.
- Made bundled rack-library devices repeatable, with independent project items and rack placements for each copy.
- Grouped rack-mounted IP devices by rack, used `Rack Name - Rack Location`, and synchronized their physical rack order.
- Added optional Global Subnet inheritance for new devices, manual per-interface exclusions, and an Apply to all Devices reset.
- Started Home summary panels collapsed on each app load.
- Opened Lighting Vendor details by default, expanded an existing 2nd Logo automatically, clarified Home production-field visibility controls, and added vendor-specific logo upload and restore controls.
- Validated and normalised the Clear-Com MS-702 rack-device reference, including its brand name, port metadata, power connector, manifest entry, and image paths.

## V28.6 - 2026-08-27

- Linked rack-mounted network devices and NPUs to their current rack location in the IP Addresses sheet.
- Grouped rack-mounted devices by rack and kept their IP sheet order synchronized with their rack positions.
- Made rack-managed IP location cells read-only so Rack Layout remains the single source of truth.

## V28.5 - 2026-08-17

- Updated the shared Show Unused Socas control styling in both Power Calculations and Fan Outs PDF previews.

## V28.4 - 2026-08-16

- Refined Fixture Patch PDF, Excel, and MVR action sizing for the export sidebar.
- Standardised PDF logo control sizing across every PDF preview and preserved it during dynamic rerenders.
- Simplified Fixture Patch sheet options by removing its heading and placing dynamic Hidden Columns above Show/Hide Columns.

## V28.3 - 2026-08-16

- Moved Zoom above Formatting Options across every PDF preview and placed all five zoom controls on one row.
- Simplified Fixture Patch Export by removing Add GDTF Files, grouping Hidden Columns with Sheet Options, and omitting its empty Preview Details section.
- Refined PDF logo and Fixture Patch export-action grids while preserving all existing export workflows.
- Added the cross-platform System UI stack to every shared font selector and PDF formatting workflow.

## V28.2 - 2026-08-16

- Unified Fixture Patch, Power Calculations, Fan Outs, and Distro Labels PDF previews in a 96vw × 94vh workspace with a fixed 340px right-hand controls pane.
- Moved formatting, sheet-specific options, PDF logos, preview details, and export actions out of the page preview area while preserving their existing behaviour.
- Aligned Fixture Patch filter actions with the Sort and Filter selects and retained imported-patch comparison controls.
- Renamed the colour, console, NPU, power-supply, and VLAN reference files to clearer production filenames and updated every active application and documentation path.
- Added reserved font colour, outline colour, and pixel line-weight metadata to every general colour option without changing current rendering or user formatting.
- Removed the obsolete `network_expansion_reference.json` fallback; the rack-device manifest and its split libraries are now the sole rack/network-device source.

## V28.1 - 2026-08-16

- Refined the Fixture Patch export formatting and action-control sizing, spacing, wrapping, and heading alignment.
- Renamed the user-facing Secondary Logo label to 2nd Logo while preserving existing saved project data.

## V28 - 2026-08-16

- Moved Show/Hide Columns from the main Fixture Patch toolbar into the Filter & Sort actions beside Clear Filters.
- Reorganised Fixture Patch Export into a collapsed Formatting Options panel and a separate actions, PDF logos, and hidden-columns row.
- Updated the Fixture Patch export modal dimensions and header spacing while retaining PDF, Excel, MVR, GDTF, DPI, zoom, logo, and automatic hidden-column workflows.
- Removed the redundant Fixture Patch PDF paper and page information line.
- Updated the V28 welcome message and walkthrough so every current-version reference and workflow description matches the release.
- Moved `welcome_message.json` and `walkthrough.json` into the root-level `info_txt/` folder and updated their application and documentation paths.

## V27 - 2026-08-16

- Added spreadsheet-style keyboard navigation to editable Power Calculations cells using the arrow keys, Enter, Shift+Enter, Tab, and Shift+Tab.
- Added a visible selected-cell state and fill handle for copying a value vertically through compatible cells in the same column.
- Extended keyboard and drag-fill editing to Fix IDs, Aux Outlet labels and watts, and 3ø Output labels while keeping calculated fixture, position, watts, amps, and warning cells protected.
- Kept the existing project data, calculation, RCBO label, revision, persistence, and PDF export workflows unchanged.
- Extended spreadsheet-style keyboard navigation and vertical drag-fill to editable Socapex, Aux, and Output cells in Distro Labels Table View.
- Removed the visible Colour Override column and redistributed its width without changing the 688px Socapex table size.
- Added the Full Name/Short Name selector to Table View for fixture-library-linked fixture types.
- Enlarged and centred the Patch Import modal and increased its data preview from 8 to 12 rows.
- Changed Distro Labels Table View colour cells so focusing or selecting a cell no longer opens the complete colour list; suggestions now appear only when typed text has matching colours.
- Kept Table View colour backgrounds visible during selection, cleared previous-table selections when moving between Socapex, Aux, or Output tables, and added Escape-key selection clearing.
- Applied `28px 8px` padding to both the Patch Import overlay and its existing V27 modal card.
- Updated the V27 welcome message and walkthrough, including the current 100mm rack cable-clearance requirement.

## V26.31 - 2026-08-15

- Scaled the Rack Window Front/Dual controls to 70% and anchored them to the far-right edge of the rack-card header.
- Added browser-window and screen-height allowances to detached rack sizing.
- Constrained the detached rack render scale by available screen height so the bottom U remains visible on 16U and larger racks.

## V26.30 - 2026-08-15

- Removed the separate Rack Window toolbar and all detached-window zoom controls.
- Moved the Front View and Dual View buttons into the first rack-card header where the popup zoom controls previously appeared.
- Reduced detached-window overhead so its automatic dimensions fit the displayed rack more closely.
- Moved Open Rack Window into the Rack Layout toolbar immediately before + Rack.

## V26.29 - 2026-08-15

- Sized the detached Rack Window from the active rack's U height and fitted display scale instead of opening every rack at a fixed size.
- Resized the detached window automatically when switching between Front and Dual View.
- Kept the window dimensions synchronised with Zoom Out, Fit, and Zoom In while respecting the available screen bounds.

## V26.28 - 2026-08-15

- Updated the detached Rack Window so its Front/Dual controls sit inside the rack-view grid above the displayed cards.
- Added the rack name to each detached Front and Rear card header while retaining the view label.
- Restored working Zoom Out, Fit, and Zoom In controls inside the detached window without re-rendering the main application.

## V26.27 - 2026-08-15

- Moved Dual View into the detachable Rack Window, where it switches between a single Front card and simultaneous Front and Rear cards.
- Kept the main Rack Layout, rack card, Device Library, Settings card, sidebar state, and selected rack view unchanged while the detached window is open.
- Increased the initial detached window width to accommodate its Front and Rear Dual View.

## V26.26 - 2026-08-14

- Standardised the Front, Rear, and Side rack outlines to solid 4 px black borders with matching dashed U separators and clean first/last rack-unit endpoints.
- Added an explicit Dual View control that displays the rack Front and Rear cards together without requiring either sidebar to be closed.
- Added a detachable Rack Window that presents a live Front view while the main Rack Layout retains the Device Library and Settings cards.
- Kept detachable-window and Dual View state temporary so project files and existing rack data remain unchanged.
- Corrected variable-height rack accessory handling to retain valid 5U placements.
- Restored the corrupted Distro Options reference file from the application defaults so distro setup data loads normally again.

## V26.25 - 2026-08-13

- Audited the complete application, JSON libraries, manifests, image references, and GDTF repository paths for production deployment.
- Removed uncalled legacy JavaScript helpers, Finder metadata, and four unreferenced console images that served no current application workflow.
- Deferred full-project revision comparison and local-storage serialisation until typing pauses, reducing synchronous work during data entry.
- Made rack-library loading fault-tolerant so one malformed library file cannot hide every other Rack or Network Equipment device.
- Restored the live Rack Device Library source after its short-lived cache caused incomplete device lists while reference files loaded asynchronously.
- Repaired the Rack Power JSON syntax that was preventing the rack-device manifest from loading.
- Extended legacy variable rack-accessory migration through 5U so current 5U placements remain compatible when older saved data is reopened.
- Kept project downloads and Revision Management fully synchronised by flushing pending changes before those workflows open.
- Confirmed all JSON files parse, every configured asset path resolves, and the embedded JavaScript remains valid.

## V26.24 - 2026-08-13

- Removed the Blank Panel, Vented Panel, Brush Panel, Draw, Shelf, and Door subtype menus from the Rack Device Library.
- Displayed those accessories directly inside Accessories while retaining the dedicated Patch Panels subgroup, size controls, and repeatable placement.
- Renamed the UPS rack-device library from `UPS.json` to `rack_power.json` and updated the rack-device manifest reference.
- Renamed the matching image directory from `images/UPS` to `images/rack_power` and updated its asset paths.
- Added the new 1U LED Rack Light, 1U Rack Draw, and 2U Mac Mini Shelf assets to the Rack Accessories library.
- Extended the adjustable Rack Draw family to 1U through 5U while retaining its Standard, Deep, and Deeper depth choices.
- Normalised the Rack Power library schema and added the new 1U six-outlet 13A rack strip.
- Repaired and revalidated the Rack Power JSON structure and top-level image references.

## V26.23 - 2026-08-13

- Made every Rack Accessory repeatable within the same rack and across multiple racks while retaining unique placement IDs.
- Added shared U-size controls for Blank Panels, Vented Panels, Brush Panels, Rack Shelves, Rack Draws, standard Rack Doors, and Vented Rack Doors.
- Registered the new 3U-to-5U Blank Panels, standard 4U Rack Door, and 2U-to-5U Vented Rack Door artwork.
- Grouped placed accessories in a dedicated collapsible Accessories section within Devices In Rack.
- Preserved legacy variable Blank Panel layouts while saving new accessories against their exact selected library records.

## V26.22 - 2026-08-13

- Added Standard (285 mm), Deep (385 mm), and Deeper (485 mm) depth options to every rack drawer, with Standard as the default.
- Added a Device Depth selector for drawer devices in Rack Layout and preserved the selected depth in saved projects.
- Applied the selected drawer depth to side views, rack clearance checks, placement validation, and device metadata.
- Repaired and validated the expanded 5U Rack Accessories section.

## V26.21 - 2026-08-13

- Added the selected Lampy release version to each manual GitHub Pages workflow-run title.
- Added a deployment guard that stops publishing when the entered version does not match `index.html`.
- Updated the publishing instructions for the version-labelled workflow.
- Restored the 5U Rack Accessories section and registered the bundled 5U rack-door image without changing existing accessory IDs.

## V26.20 - 2026-08-13

- Audited and normalised the rack-accessory library to the shared rack-device schema while preserving the existing Blank Panel ID for saved-project compatibility.
- Registered all clearly identified 1U-to-4U panel, drawer, shelf, and door artwork in data-driven Accessories subgroups.
- Extended adjustable Blank Panels and saved rack accessory variants from 1U-to-3U to 1U-to-4U.

## V26.19 - 2026-08-13

- Added a manual-only GitHub Pages deployment workflow with no automatic push trigger.
- Added an explicit confirmation checkbox before the live Pages deployment job can run.
- Added repository setup, publishing, approval, and rollback instructions in `DEPLOYMENT.md`.

## V26.18 - 2026-08-13

- Renamed the rack-device library directory to `json/rack_devices` to reflect its complete scope.
- Updated the application loader, manifest paths, library documentation, and project structure references.
- Renamed the manifest constant and loading messages from Network Device to Rack Device.
- Nested rack accessories under an Accessories library group with Blank Panels, Draws, and Shelves sub-groups.

## V26.17 - 2026-08-13

- Renamed the Generic rack library to `rack_accessories.json`.
- Split rack-accessory definitions into editable 1U, 2U, 3U, and 4U sections.
- Added Blank Panels, Draws, and Shelves sub-types within every U-size section and exposed them as Rack Library groups.
- Extended the network-device loader to flatten U-size groups into the existing Rack Library.

## V26.16 - 2026-08-13

- Added a repeatable Blank Panel rack-library item with circular 1U-to-3U size controls.
- Switched Blank Panel artwork automatically between the bundled 1U, 2U, and 3U images.
- Preserved the selected Blank Panel size and image in saved rack layouts and subsequent device edits.
- Updated the renderer to use the new case-sensitive 1U, 2U, and 3U rack-accessory folders.

## V26.15 - 2026-08-13

- Limited Network Equipment to rack and library devices that have network-capable ports.
- Kept power devices and accessories in Rack Layout without creating Network Equipment cards.
- Reconciled older rack-linked power/accessory records back to rack-only library devices.

## V26.14 - 2026-08-13

- Replaced the Fan Out PDF's legacy fixed-width, single-line heading with the shared full-width centred export header.
- Split the Fan Out PDF heading into the standard title and distro/type subtitle used by the other PDF exports.
- Preserved the selected Fan Out formatting font across both header lines in preview and downloaded PDF output.

## V26.13 - 2026-08-13

- Added independent PDF margins for Lighting Vendor, Secondary, and Tour logos and set the unified logo-grid gap to 8 px.
- Automatically hides Fixture Patch PDF columns that contain no exported data and lists all hidden columns in the preview controls.
- Removed zoom details from the Fixture Patch PDF information line while retaining all zoom controls.
- Centralised Arial, Helvetica, Cochin, Times New Roman, and Georgia as the application-wide formatting font list.
- Applied each sheet's selected formatting font to its PDF page header and fallback renderer.

## V26.12 - 2026-08-13

- Added the project version and calculated fixture parameter count to the Fixture Patch PDF header.
- Split the Power Calculations PDF header into a centred title and distro/type subtitle, while retaining Aux Outlet, 3ø Output, and supply-summary context.
- Enlarged every PDF preview card to 1500 px with compact 8 px vertical padding.
- Updated the vector PDF fallbacks to render the revised multi-line Fixture Patch and Power Calculations headers.

## V26.11 - 2026-08-13

- Updated the shared PDF logo columns to use 14 px bottom spacing without duplicate padding.
- Removed the centred Power Calculations and Fan Out toolbar borders while retaining their centred alignment.
- Replaced the Fixture Patch project strip with the shared centred export-header layout, including the Fixture Patch title, project name, version, and date range.
- Removed the Fixture Patch-specific 80 px logo clearance and top-border treatment so all PDF exports use consistent first-page spacing.

## V26.10 - 2026-08-13

- Resolved bundled vendor-logo paths against the application base so the 4 Wall Europe logo loads consistently locally and on GitHub Pages.
- Changed the shared PDF header to a full-width three-column layout with independent left/right logo grids, a responsive 650 px centre header, and a full-width bottom rule.
- Prevented Power Calculations and Fan Out fitting from shrinking the unified PDF header to the table width.

## V26.9 - 2026-08-12

- Added the bundled 4 Wall Europe vendor logo to the Lighting Vendor reference and project/PDF logo controls.

- Added a shared first-page PDF header with balanced left-logo, centred sheet-header, and right-logo columns for Fixture Patch, Power Calculations, Fan Outs, and Distro Labels.
- Centred Power Calculations and Fan Out export toolbars mathematically between the enabled project and Tour logos.
- Limited the shared export header and logos to the first page while retaining required sheet and distro context on later pages.
- Made the Fixture Patch top border and 80 px logo clearance conditional on first-page logos, with a borderless 1 px top margin when no logos are selected.
- Refit Power Calculations and Fan Out page content around the shared header so preview and captured PDF layout remain aligned.

## V26.8 - 2026-08-12

- Standardised Fixture Patch, Power Calculations, Fan Outs, and Distro Labels PDF previews around the same collapsible Formatting Options panel.
- Grouped Paper Size, Orientation, Export DPI, Zoom, and temporary Tour, Vendor, and Secondary logo controls consistently in every PDF preview.
- Added selectable 150, 300, and 450 DPI output to Fixture Patch and Distro Labels exports, matching the existing Power Calculations and Fan Outs workflow.
- Kept sheet-specific preview controls and export actions directly below the shared formatting panel.

## V26.7 - 2026-08-12

- Simplified Production Visibility buttons to field-name-only controls with fixed sizing and clear green/grey states.
- Resized the bundled Lighting Vendor logo preview within the collapsible vendor details card.
- Added temporary Tour, Vendor, and Secondary logo controls to Fixture Patch, Power Calculations, Fan Outs, and Distro Labels PDF previews without changing saved project defaults.
- Added the revised Fixture Patch PDF page-header border and spacing to both preview and downloaded output.
- Updated Detailed Rack Layout so either lone half-width device returns to its available Single front/rear artwork after a matching pair is split.

## V26.6 - 2026-08-12

- Reworked Production Info visibility controls as four-column On/Off buttons, defaulting fields to visible while preserving saved choices.
- Renamed Tour Lighting Director to Lighting Operator without changing the saved project-data key.
- Moved Lighting Vendor details into a collapsible Production Info section with bundled vendor-logo previews and independent project/PDF controls.
- Renamed the manual Vendor/Company Logo to Secondary Logo, added independent project/PDF controls, and retained legacy project compatibility.
- Centred the Lampy Paperwork header, added Vendor and Secondary logos to its left, and split first-page PDF logos between the top-left and existing Tour Logo position.
- Added the grandMA2 NPU front line image and the new GigaCore 18t and GigaCore 20t front/rear line images to their device references.
- Added optional front/rear Single and Double rack-image fields and populated them for the half-width GigaCore 10 and GigaCore 10t.
- Added Detailed Rack Layout composite rendering: a lone left device uses Single artwork, two matching half-width devices use Double artwork, and both devices retain independent controls.
- Kept lone right-hand, mixed-pair, missing-variant, and Network Equipment rendering on the existing standard line images.

## V26.5 - 2026-08-11

- Updated Simple rack devices to use 790 px full-width and 390 px half-width layouts, 75 px per rack unit, and a three-column network-information layout.
- Limited Simple-view IP address, subnet, protocol, and VLAN details to network-capable devices while retaining clean name-only Power device blocks.
- Set new Network Switch devices to sACN when it is available in their supported protocol list.
- Added confirmed per-location **Delete All Devices** actions to Network Equipment, including cleanup of linked rack placements.
- Renamed **Show Opposite Side Devices**, changed rack-unit separators to 4 px dashed grey lines, and removed rack depth from the Rack Layout header.

## V26.4 - 2026-08-11

- Updated Rack Layout Simple view with a white background, black border, editable device name, conditional JSON/library name, and available IP, protocol, and VLAN details.
- Made Rack Device Settings fields responsive so they resize cleanly when the Device Library sidebar is closed.
- Set the Device Library to 365 px when Device Settings is closed, while retaining 520 px dual rack cards and 700 px rack cards when both sidebars are closed.
- Restored both U-number rails on the Front and Rear rack cards when both sidebars are closed, while retaining the compact outer-rail layout when one sidebar remains visible.
- Centred rack zoom controls over the rendered rack aperture, including the offset created by compact asymmetric rails.

## V26.3 - 2026-08-09

- Set the remaining Rack Settings sidebar to 365 px and Rack Device Library sidebar to 310 px whenever the Front and Rear rack cards are displayed together.
- Expanded both rack cards to 700 px when both sidebars are closed and added the matching automatic Fit width.
- Replaced the text × controls with conventional left/right sidebar-close icons.
- Added the UPS network-device library from the updated manifest.
- Fixed invalid trailing-comma syntax in the UPS library that caused the complete network-device manifest load to fall back to the legacy reference.
- Corrected the APC UPS device type to **Power Distribution**.
- Verified the APC product image and front/rear line images, 2U rack metadata, dimensions, ports, and power data.

## V26.2 - 2026-08-09

- Reduced side-by-side Front and Rear rack cards to 520 px while leaving the standard single rack width unchanged, and set rack-card horizontal padding to 4 px.
- Removed the outer left rail from the dual Front card and the outer right rail from the dual Rear card, expanding the device area into the removed rail space.
- Updated automatic Fit scaling for the narrower side-by-side cards.
- Recalibrated LumiNode 12 port overlays to the actual XLR socket centres rather than internal socket pins.

## V26.1 - 2026-08-09

- Fixed the **Show opposite side devices** switch so it updates Rack Layout immediately, and changed its default to off.
- Reduced required rack cable clearance from 200 mm to 100 mm.
- Placed the Rack View and Display Mode controls on the same row.
- Made **Devices In Rack** collapsed by default and added a confirmed **Clear Rack** action.
- Added close controls to the Rack Device Library and Rack/Device Settings cards. Closing either card opens simultaneous Front and Rear rack cards without changing their existing dimensions.
- Added header controls to restore either closed sidebar; selecting Front, Side, or Rear returns to the normal single-rack workspace.
- Set rack DMX socket colour overlays to 50% opacity and a fixed 36.529412 px circle size.
- Recalibrated all twelve LumiNode 12 socket centres against its 2566 px front line image to remove cumulative overlay drift.

## V26 - 2026-08-08

- Added Front, Side, and Rear views to Rack Layout while retaining Simple and Detailed display modes.
- Added configurable rack depth, front/rear device mounting, and a default 700 mm depth for existing and new racks.
- Added depth-proportional Side view device blocks with vertical drag movement and custom-device depth settings.
- Enforced 200 mm rear cable clearance for single and opposing devices, blocking invalid placement, movement, mounting-face, and rack-depth changes.
- Added the option to show or hide opposite-side device backs in Front and Rear views.
- Updated Devices In Rack to show the user-defined name followed by the JSON library device name.
- Added JSON-driven DMX socket coordinates and position-colour overlays for rack-mountable LumiNode 4, LumiNode 12, Ethernet-DMX8 MKII, and Pathport Octo nodes.
- Migrated V25 rack data safely: existing devices mount from the front, racks default to 700 mm, and custom devices default to 300 mm deep.
- Updated the V26 welcome message, walkthrough, README, and application version references.
- Removed two unavailable optional GigaCore line-image paths and corrected stale compatibility-library image paths to prevent 404 responses.

## V25.15 - 2026-08-01

- Removed Rack Layout device background colours and colour blending.
- Detailed rack devices now display their original line images at full opacity.

## V25.14 - 2026-08-01

- Added the new rear line-image reference for the Pathport VIA 12.
- Added the new rear line-image reference for the Pathport Octo DMX Gateway.
- Added the new grandMA3 NPU rear line image to the NPU M, L, and XL library records.

## V25.13 - 2026-07-31

- Set all full-rack-width Network Equipment line images to 675 px while preserving half-width and non-rack device dimensions.
- Updated the Rack Layout header to fixed 475 px, 415 px, and 475 px columns.
- Restyled the rack inventory summary with left alignment and a 40 px height.
- Reordered Rack Layout Device Settings to show name, network addressing, protocol/VLAN controls, rack position, and notes.
- Set the inline Rack Layout Device Settings controls to 194 px and centred the Rack Position value.
- Added immediate VLAN colour fills to the Rack Layout VLAN selector.
- Added the device ID to Device Settings metadata.
- Resized the Rack Layout cards to 375 px for the Device Library, 600 px for the rack, and 425 px for settings.

## V25.12 - 2026-07-31

- Rebuilt the Rack Layout workspace header as three columns for inventory, rack information, and display-mode controls.
- Added a collapsible **Devices In Rack** group to Rack Settings, ordered by visual rack position.
- Added hover and keyboard-focus highlighting between the device list and rack canvas.
- Made device-list selection open the corresponding Rack Layout device settings.
- Added VLAN selection to compatible Rack Layout device settings whenever project VLAN support is enabled.

## V25.11 - 2026-07-31

- Fixed rack-device deselection by detecting the selected Rack Layout element directly instead of checking the routed sheet name.
- Updated segmented IP input sizing, borders, and corner radius.
- Made device network settings capability-based: only devices with network ports show IP address, subnet, and protocol fields.
- Excluded DMX Splitters from network configuration fields.
- Set sACN as the default protocol for DMX Nodes.
- Added NPU Mode and selected Software Version to Rack Layout device settings.
- Added NPU parameter totals to the Rack Layout device metadata.

## V25.10 - 2026-07-31

- Fixed Rack Layout device deselection using capture-phase pointer handling, while preserving Rack Library group state.
- Updated Rack Library scrolling and limited **Devices already in project** to unplaced devices only.
- Added IP address, subnet, protocol, and notes fields to compatible Rack Layout device settings.
- Renamed **Start Unit** to **Rack Position 'U'** and removed the unused device-colour setting.
- Centred rack inventory quantities and changed them to use library device names rather than user-assigned names.
- Removed Ports and Power metadata from Network Equipment cards.
- Added rack membership and saved device notes beneath Network Equipment device names.

## V25.9 - 2026-07-31

- Updated the LumiNode 1 Network Equipment line image to 180 × 90 px.
- Made the Rack Device Library independently scrollable and preserved every device-group open or closed state across Rack Layout re-renders.
- Added a dedicated **Devices already in project** library group, including clear already-placed status.
- Scaled detailed rack images to the complete device height at 80 px per rack unit.
- Made drag positioning and drop highlighting preserve the full height of multi-unit devices.
- Grouped Network Equipment cards into collapsible location sections and ordered rack-mounted devices by their visual rack order.
- Added one Rack Layout sub-tab per rack.
- Added per-device quantity summaries to the rack workspace header.
- Cleared rack-device selection when the user clicks outside the selected device and its settings.

## V25.8 - 2026-07-31

- Expanded the NPU reference schema with the same hardware metadata structure used by Luminex and Pathway devices.
- Added dimensions, weight, rack mounting, port, power, protocol, and line-image metadata for grandMA3 processing units M, L, XL and the grandMA2 NPU.
- Added `grandma3_NPU_line_front.png` to the grandMA3 NPU rack-library metadata.
- Updated NPU reference normalisation and Rack Device Library entries to use rack height, width, type, and line images from JSON.
- Restored the Pathport Octo DMX Gateway reference name so existing saved devices resolve its corrected front line image.
- Updated Network Equipment line-image sizing to 200 × 90 px for LumiNode 1 and 250 × 90 px for LumiNode 2.
- Replaced the inline Rack Layout DMX port table with a **Port Configuration** button and dedicated editing window.
- Kept the Rack Layout cards and rack canvas dimensions unchanged.

## V25.7 - 2026-07-31

- Set LumiNode 4 front and rear line images to 500 × 80 px.
- Moved Network Equipment Edit and Remove controls to the left of the main product image.
- Removed Location from Network Equipment card metadata and moved the device IP address to the top centre of each card.
- Added DMX-node Port Configuration using the actual XLR-5 port quantity from the device reference.
- Added editable Port, Name, Universe, Position, and Direction fields, with project positions and their colours available in the Position selector.
- Standardised rack-mountable half-width Network Equipment line images at 500 × 80 px while preserving the dedicated LumiNode 1 and LumiNode 2 sizes.
- Expanded the DMX-node Device Settings pane to 700 px.
- Replaced the Direction selector with exclusive **IN** and **OUT** buttons, defaulting new ports to **OUT**.
- Added the linked DMX-node Port Configuration to Rack Layout device settings without changing rack card or canvas dimensions.
- Corrected Pathway image filename casing and removed references to rear images that are not present.

## V25.6 - 2026-07-30

- Removed project-position colour backgrounds and blend effects from Network Equipment front and rear line images.
- Kept position colours in their dedicated strip beneath each device card.
- Changed standard Network Equipment line images to 690 px wide.
- Added model-specific line-image sizing for LumiNode 1 at 400 × 140 px and LumiNode 2 at 500 × 150 px.

## V25.5 - 2026-07-30

- Increased Fixture Patch colour inputs to 35 px high while retaining the compact row layout.
- Replaced Patch Format Bold, Italic, and Underline checkboxes with compact **B**, *I*, and <u>U</u> toggle buttons.
- Set Network Equipment full-width rack-device line images to 70 px high and half-width device line images to 110 px high.
- Added cached-reference compatibility matching by manufacturer and model so renamed library IDs can still resolve newly added line images.
- Changed reference JSON requests to revalidate cached files, allowing newly published image paths to become available without stale library data.
- Added project NPU and Network Equipment devices to the Rack Device Library and prevented a linked project device being placed more than once.
- Added every NPU reference to the Rack Device Library; placing one now creates its linked project NPU record automatically.
- Linked devices added from the rack reference library into Network Equipment before rack placement.

## V25.4 - 2026-07-30

- Completed a production audit and safe cleanup of the single-file application without changing its established layout or workflows.
- Consolidated embedded static styling and removed obsolete CSS and JavaScript from superseded rack, console, and network-device workflows.
- Removed eager console, NPU, and network-device image preloading so reference images load only when required.
- Cached repeated control/network normalisation, tour-logo markup, and root styling updates to reduce unnecessary startup and render work.
- Fixed the Rack Layout action immediately closing its settings pane after opening.
- Added deployment-safe `.DS_Store` ignore rules and removed existing macOS metadata files.
- Revalidated all JSON, inline handlers, GDTF references, main sheets, device pickers, rack workflows, PDF previews, and generated PDF files.
- Restyled the Fixture Patch Clear Filters control and increased its toolbar target height.
- Reduced Fixture Patch body rows to a compact 35 px height.
- Standardised Network Equipment line images at 700 px wide, with front and rear views arranged side by side.
- Moved Network Equipment position strips beneath the line images and resized them to 1400 × 40 px.

## V25.3 - 2026-07-29

- Removed internal padding from rack-device blocks so line images can use the complete device area.
- Removed fixed library metadata fields for Type, U Height, and Width from library-device settings.
- Added a per-rack **Reverse U Numbers** switch that places U1 at the top and reverses rack placement and drag targeting accordingly.
- Moved Rack Layout from the Control/Network sub-tabs to the main sheet tab bar immediately after Control/Network.

## V25.2 - 2026-07-29

- Tightened spacing beneath the rack workspace header and Control/Network tabs.
- Simplified rack zoom controls to Zoom Out, Fit, and Zoom In.
- Reduced zoom-button and rack-header height while centring the button labels.
- Moved Simple/Detailed rack display controls into the top-right of the rack settings card.
- Reduced rack-card vertical padding to maximise the available canvas area.
- Set the automatic and Fit scale for a 16U rack to 60% with the current rack-card dimensions.

## V25.1 - 2026-07-29

- Resized the Rack Layout workspace to 375 px library, 650 px rack, and 375 px settings columns with a compact 6 px gap.
- Moved the active rack name, location, and rack-unit details above all three workspace cards.
- Centred rack zoom controls and set Fit to restore the automatic scale; a 16U rack now defaults to 58%.
- Added a bottom-anchored **Add Custom Device** action to the Rack Device Library.
- Added custom-device settings for name, type, whole-number U height, and full/half rack width.
- Migrated legacy 0.5U entries to the one-unit, half-width device model used by the rack builder.
- Added 12 px spacing below the Control/Network tab bar.

## V25 - 2026-07-29

- Rebuilt Rack Layout as a three-column workspace with library, rack, and settings cards.
- Added a searchable rack-device library grouped by device type, alphabetically ordered, and collapsible.
- Replaced `+ Device` with direct library placement into the first suitable free rack unit.
- Replaced the Rack Settings button with an always-visible settings card for the rack or selected device.
- Changed rack cards to 650px wide and increased the rack-unit/device bay width from 800px to 802px while retaining 800px line images.

## V24.9 - 2026-07-29

- Increased rack-card width to 890px while retaining the existing 800px device bay.
- Changed custom rack-device Height U settings to positive whole numbers.
- Replaced preset Rack Units choices with an unrestricted positive whole-number field.
- Added vertical rack-device drag-and-drop with rack-unit snapping and bounds checking.

## V24.8 - 2026-07-29

- Increased Rack Layout cards to 820px high.
- Set the default fitted canvas area to 670 × 704 px, making a 16U rack display at 55%.
- Replaced solid side rails with open rack strips, serif unit numbers, and dashed unit marks.
- Automatically recalculates the fitted canvas scale whenever rack size changes.

## V24.7 - 2026-07-29

- Matched the default Rack Layout Fit spacing to the verified rack-card reference.
- Rack canvases now fit within a 670 × 676 px usable card area; a 16U rack defaults to 52.8%.

## V24.6 - 2026-07-29

- Moved `+ Rack` to the right end of the Control/Network tab bar when Rack Layout is active.
- Removed the rack legend from rack cards.
- Corrected Fit scaling to use the rack card's measured inner width and height without clipping or overflow.

## V24.5 - 2026-07-29

- Removed the separate Rack Layout toolbar and rack tabs; rack controls now live on each rack card.
- Rack canvases automatically scale inside 700 × 790 px cards and follow the main page scroll.

## V24.4 - 2026-07-29

- Removed fixture-position colour and stripe overlays from devices in Rack Layout.
- Detailed rack devices now show their equipment line image on the rack device colour only.
- Network Equipment position strips and port colours remain unchanged.
- Added Rack Layout zoom out, reset, zoom in, and Fit to Screen controls.

## V24.3 - 2026-07-29

- Added optional `lineImageUrlFront` and `lineImageUrlRear` network-device fields.
- Added labelled Front and Rear line-image views to Network Equipment cards when those assets are available.
- Retained single `lineImageUrl` support for devices with only one diagram.
- Allowed line-image views on switches and other network devices as well as DMX Nodes.
- Made Rack Layout Detailed mode prefer the front line image, then the general or rear line image.

## V24.2 - 2026-07-29

- Corrected the LumiSplit 1.6 width to 241 mm.
- Marked LumiNode 1 and LumiNode 2 as not rack mountable.
- Added `rack.mountable` support to the network-device schema and reference loader.
- Excluded non-rack-mountable Network Equipment from Rack Layout device choices.
- Displayed `Rack Mountable: No` in device information for non-rack devices.
- Corrected trailing commas in the updated Luminex device library.

## V24.1 - 2026-07-29

- Added a manifest-driven `json/rack_devices` library structure.
- Added separate editable Luminex, Pathway, and Generic manufacturer files.
- Migrated the existing seven network-device references into the new manufacturer libraries.
- Added schema fields for dimensions, weight, rack height and width, detailed ports, power connectors, PoE input, protocols, processing engines, and device images.
- Updated the app to load every manufacturer file listed in the network-device manifest.
- Retained `json/network_expansion_reference.json` as a compatibility fallback if the new manifest cannot be loaded.
- Expanded the Add Device information panel to display the new rack and technical metadata when populated.

## V24 - 2026-07-29

- Centred the active rack diagram on the Rack Layout page.
- Changed each rack unit to an 800 px device area by 80 px high.
- Sized Detailed-mode device line images to 800 × 80 px while retaining half-width behaviour where required.
- Removed device-location text from rack device labels, tooltips, and the rack-device settings summary.
- Added one Rack Layout sub-tab per rack and limited the page to displaying the selected rack.
- Automatically selects a newly created rack and chooses an adjacent rack tab after a rack is removed.

## V23 - 2026-07-28

- Removed consoles from Rack Layout device choices and removed legacy console placements from restored rack layouts.
- Added `U` height metadata to every bundled Network Equipment reference.
- Added support for 0.5U half-width devices, centred when used alone and paired left/right when two share a rack unit.
- Aligned rack-unit numbers, rack-space boundaries, and device positions to one rack-unit grid, with 1U defined as 44.45 mm.
- Made empty rack spaces clickable so a new device can be added directly at the selected U position.
- Prevented a project Network Equipment device from being placed in more than one rack.
- Added Simple rack display mode for device name/type and Detailed mode for line images and project-position colour overlays.
- Added line-image panels to all DMX Node cards when their Network Equipment reference supplies one.

## V22 - 2026-07-27

- Added origin tracking for network devices created in Control/Network and the IP Addresses table.
- Prevented Control/Network devices from being removed through the IP Addresses table.
- Limited IP-table removal controls to devices originally created in that table.
- Kept IP-created devices out of the Control/Network device-card list.
- Added the Control/Network `Rack Layout` sub-tab.
- Added locally stored rack definitions with names, project locations, and selectable rack heights.
- Added project-device and custom-device placement with configurable start unit, rack-unit height, label, and colour.
- Added visual front rack layouts with numbered rails, device images, clickable placements, and collision warnings.
- Added rack changes to automatic Control/Network revision tracking.

## V21.3 - 2026-07-27

- Refined Pathport Octo cards to show the device model without repeating the manufacturer.
- Removed the duplicated card-level port and location metadata because those details are already represented by the Octo diagram and position strip.
- Removed spacing between the Octo card sections and made the position strip sit flush with the device diagram.
- Adjusted the colour overlays and universe labels to align more precisely with the ports in the line image.

## V21.2 - 2026-07-27

- Added an eight-port A–H configuration table to Pathway Pathport Octo DMX Gateway settings.
- Added per-port universe and project-position selections, with the existing project position list used to prevent mismatched location names.
- Added the full-width Pathport Octo line image to added-device cards.
- Displayed each assigned universe beneath its corresponding port and coloured the port marker from the selected position colours.

## V21.1 - 2026-07-27

- Corrected Pathway network-device image paths to use the case-sensitive GitHub Pages `images/pathway` folder.
- Normalised network image paths when loading references, restoring saved devices, displaying previews, preloading images, and rendering project device cards.
- Ensured older project data containing `images/Pathway` paths is automatically resolved to the current lowercase folder.

## V21 - 2026-07-27

- Separated console library selection from console configuration.
- Kept console configuration fields hidden until Add Console is pressed, then opened the details form in the right-side pane.
- Changed Network Equipment so reference devices remain hidden until they are added to the project.
- Added a `+ Device` workflow with a three-column Manufacturer, Devices, and Info library.
- Added device information previews for image, type, protocols, ports, and power.
- Added a right-side device details form and project device cards with edit and remove actions.
- Added Pathway reference images for the bundled VIA 12 and Octo device records.
- Updated the Fixture Patch filter spacing and strengthened filter and format control borders.
- Updated Home hero and panel cards to use consistent 3px grey borders.
- Updated Distro Label navigation to use the shared bordered toolbar styling.

## V20.10 - 2026-07-27

- Limited Software Mode selection and mode listings to grandMA console products.
- Kept other console manufacturers focused on their available parameters and software versions without an unnecessary mode field.
- Added an Other software-version option with free text entry.
- Showed free software-version entry automatically when a console has no versions in the console reference JSON.

## V20.9 - 2026-07-27

- Replaced the VLAN native colour dropdown with a visible colour-only swatch picker.
- Repaired the malformed console reference JSON so the console library loads again.
- Rebuilt Add Console as a three-column Manufacturer, Devices, and Console Info picker.
- Added selected-console images, available modes, parameter counts, and software versions to the Console Info column.

## V20.8 - 2026-07-27

- Centred project-location selections within IP Address table cells.
- Expanded the IP re-order pane to show the same location groups as the main sheet.
- Added independent location-group ordering and device ordering within each location.
- Prioritised FOH, Front of House, and equivalent location-name variations as the first default group.
- Repaired the VLAN colour-reference JSON and allowed unnamed colour-only selections.

## V20.7 - 2026-07-27

- Replaced free-text IP-table locations with project-position selectors and grouped legacy location values case-insensitively.
- Hid the IP 2 column independently for each location group when none of its devices supports a second IP interface.

## V20.6 - 2026-07-27

- Grouped IP Address devices by project location and displayed each location in its own table.
- Updated IP Address table body borders to `1.5px dashed #b9b9b9`.
- Removed the old white device-group separator so bottom borders remain visible between every device row.
- Allowed empty IP address and subnet fields to display blank when no value is present.
- Kept the Global Subnet card visible and usable when VLAN support is disabled.
- Added saved subnet values to console cards in Control/Network.
- Limited NPUs and ordinary network equipment to one IP address while retaining two-interface support for consoles and devices identified as computers, PCs, onPC systems, laptops, servers, or workstations.
- Updated the IP Address table column proportions for Item, Name, Location, both IP fields, Subnet, VLAN, and Notes.

## V20.5 - 2026-07-26

- Updated Control/Network cards and toolbars to use 3px `#b9b9b9` borders.
- Updated console images to use 2px `#b9b9b9` borders.
- Added 8px corner rounding to console position strips.
- Reduced the Control/Network view spacing to 6px and added a 10px toolbar bottom margin.
- Removed the IP Addresses sheet’s nested scroll container so the wide sheet scrolls with the main page.

## V20.4 - 2026-07-26

- Kept VLAN Setup rows, selected VLAN choices, and the VLAN legend in ascending numerical VLAN order.
- Added `json/vlan_colour_reference.json` as a dedicated colour source for VLAN setup and removed VLAN-specific colours from the general lighting colour reference.
- Added a Global Subnet card to VLAN Setup with an Apply to all Devices action.
- Applied the Global Subnet value to every console interface, NPU, and custom network-device subnet field.
- Replaced IP address and subnet text fields with four numeric octet boxes.
- Limited each IP/subnet octet to three digits and values from 0–255.
- Added `xxx . xxx . xxx . xxx` blank placeholders, period-key navigation, automatic movement after three digits, backspace navigation, and dotted-address paste support.
- Applied the segmented IP editor to both the IP Addresses sheet and Control/Network console/NPU editors.

## V20.3 - 2026-07-26

- Added a Re-order button to the IP Addresses toolbar.
- Added a right-side device-order pane showing only the Item and Name for each console, NPU, and custom network device.
- Added selectable Move Up and Move Down controls for changing the shared IP Addresses device order.
- Saved the mixed device order in the Lampy project while preserving compatibility with older project files.

## V20.2 - 2026-07-26

- Changed VLAN legend items from equal-width columns to content-sized items that automatically fit their displayed VLAN number and name.
- Retained wrapping when the selected VLAN legend becomes wider than the available sheet space.

## V20.1 - 2026-07-26

- Updated Project Info and sheet-tab backgrounds to `#b9b9b9`.
- Added an IP Addresses Format side pane with Font and Alignment controls.
- Added a project-specific VLAN Setup side pane with 11 configurable VLAN rows numbered 0–10 by default.
- Added editable numeric VLAN IDs, VLAN names, colour-reference controls, and green Yes selection buttons.
- Added named sACN Pink, Art-Net Blue, and RoboCam Peach VLAN colours to the shared colour reference.
- Made VLAN support disabled by default, with an explicit Enable VLANs step on first use.
- Hid the IP table VLAN column and VLAN legend while VLAN support is disabled.
- Limited the VLAN legend and IP-table VLAN choices to rows selected in VLAN Setup.
- Preserved older project IP/VLAN values while adding V20.1 settings defaults.

## V20 - 2026-07-26

- Added the new IP Addresses sheet tab using the supplied VLAN and network-device table layout as its reference.
- Automatically compiles active consoles and NPUs from Control/Network into the IP Addresses sheet.
- Added project-specific network-device rows for switches, nodes, cameras, and other equipment that is in use.
- Added an Add to IP Addresses action to Control/Network reference equipment.
- Added dual IP-address fields, per-interface subnet and VLAN values, device names, locations, and notes.
- Added VLAN 0 Untagged/MGMT, VLAN 1 sACN, VLAN 2 Art-Net, and VLAN 3 RoboCam colour-coded references.
- Linked console and NPU IP information between Control/Network and the new IP Addresses sheet.
- Preserved compatibility with older Lampy project files that do not contain V20 network metadata.
- Included custom IP device changes in automatic Control/Network revision summaries.
- Updated the README, welcome message, and walk-through for the V20 workflow.

## V19.36 - 2026-07-26

- Increased the Power Aux number column width to 70px.
- Renamed Other Outputs to 3ø Outputs in the Power Calculations sheet and PDF heading.
- Matched the 3ø Output table's widths, typography, and group borders to the Aux Outlets table while keeping their separate table classes.

## V19.35 - 2026-07-26

- Increased the distro action grid and both action buttons to 185px columns with 2px borders.
- Expanded the Include Powerlock Adaptor button to 370px and retained its green enabled state.
- Updated distro action hints to the “3 x Aux Outlets • 1 x 3ø Output” format.
- Reduced the Power Aux number column to 57px and increased its body text to 20px.
- Made the Aux label column automatically size within a 100–260px range with a minimum 16px body font.
- Reduced the Include in Power Calcs button to 60px, increased it to 18px/800 weight, and made its enabled state green.
- Moved Include in Power Calcs to the final column of each Aux table.

## V19.34 - 2026-07-26

- Placed + Aux Outlets and + 3ø Output beside each other in distro settings.
- Moved the Aux/Output count hint onto its own line beneath both buttons.
- Renamed the P/Lock control to Include Powerlock Adaptor and added a green enabled state.
- Split the Power Calculations Aux Outlet and Other Output tables into distinct table classes so they can be styled independently.
- Retained a shared Power extra-table base class for common spacing without coupling their column formatting.

## V19.33 - 2026-07-26

- Increased Power Calculations Fix ID body text to a minimum of 20px without changing the column headers.
- Made Fix ID and Fix Type body cells bold by default while keeping Position body text at normal weight.
- Simplified the Power Calculations Format side pane to Font and Alignment controls only.
- Moved the Power Calculations Format button directly after Fixtures and before + Distro.
- Restored configured Aux Outlet tables to the live Power Calculations tab while continuing to hide blank Aux rows from PDF preview/export.
- Added configured Other Outputs to the Power Calculations tab and Power Calculations PDF workflow.

## V19.32 - 2026-07-26

- Power Calculations now hides blank Aux Outlet rows and omits the Aux section when it contains no active data.
- Added a Power Calculations Format side pane with font, font size, alignment, bold, italic, and underline options.
- Stored Power Calculations formatting in the Lampy project data so it remains available after reopening a project.
- Fan Out PDF preview and export now hide completely unused Socapexes by default.
- Enabled the same Show/Hide Unused Socas control for both Power Calculations and Fan Out PDF previews.
- Updated Power Calculations PDF logo positioning to use the same widest-table right-edge alignment as Fan Outs.

## V19.31 - 2026-07-26

- Fixed missing Socapex colours in Power Calculations and Fan Out PDF downloads.
- Socapex colour fills are now converted into export-safe stripe image layers during PDF capture, avoiding unreliable CSS gradient rendering without changing the on-screen sheets.
- Added selectable 150, 300, and 450 DPI output for Power Calculations and Fan Out PDF exports.
- Set 300 DPI as the default export quality for sharper text, borders, and table lines.
- Kept Fixture Patch and Distro Label PDF capture settings unchanged.

## V19.30 - 2026-07-25

- Fixed the actual cause of blank raster-backed PDF exports: an extra PDF dictionary closing token placed each page’s `/Contents` reference outside the page object.
- Corrected the shared PDF image-page builder used by Fixture Patch, Power Calculations, Fan Outs, and Distro Labels.
- Kept the DOM-aware renderer for layout and font fidelity, with a 12-second timeout and the local browser renderer as fallback.
- Browser-exported and independently rendered all four affected PDF types to confirm their page images and visible content are present.
- Verified Fan Outs at 3 pages, Power Calculations at 2 pages, Fixture Patch at 4 pages, and Distro Labels at 3 pages using the active test project.

## V19.29 - 2026-07-25

- Replaced the unreliable SVG `foreignObject` PDF capture path with an on-demand DOM-aware canvas renderer.
- Confirmed that the PDF binary builder was not the cause of the blank output; the browser SVG renderer was loading the outer page while omitting its embedded HTML.
- Added a renderer sentinel that verifies the actual preview DOM was painted before a page can be embedded in a PDF.
- Retained native and measured-vector fallbacks, while preventing either raster path from silently exporting an empty page.
- Applied the shared repair to Fixture Patch, Power Calculations, Fan Outs, and Distro Labels PDF exports.

## V19.28 - 2026-07-25

- Fixed the shared preview-capture regression that caused downloaded PDF exports to contain blank pages.
- Reduced each PDF capture to its frozen page styles instead of embedding the complete application stylesheet.
- Added a blank-page capture check so an empty render cannot silently be written into a PDF.
- Applied the repair to Fixture Patch, Power Calculations, Fan Outs, and Distro Labels exports.

## V19.27 - 2026-07-25

- Fixed Fan Out PDF exports silently falling back to the limited vector renderer.
- PDF export now uses an origin-safe capture of the preview so the selected Fan Out font family, font size, weight, alignment, and decoration are retained.
- Preserved the 3px Way right divider and 2px Position right divider in downloaded Fan Out PDFs.
- Browser-tested PDF capture using Cochin at 16px and 24px, and Arial at 18px.

## V19.26 - 2026-07-25

- Increased the Fan Out table’s Socapex header font size from 20px to 26px.

## V19.25 - 2026-07-25

- Fixed Fan Out PDF headers substituting the configured Cochin font with a PDF serif fallback.
- Fan Out export headers now use the project’s configured Fan Out font and are redrawn with the browser’s native font renderer during PDF capture.

## V19.24 - 2026-07-25

- Aligned the right edge of PDF export logos with the rendered table after content scaling.
- Updated Fan Out PDF headers to use the same resolved font family as the Fan Out table.

## V19.23 - 2026-07-25

- Increased Power and Fan Out PDF content width from 1400px to 1470px.
- Set exported Fan Out toolbars to 1250px wide with the requested top and bottom spacing.

## V19.22 - 2026-07-25

- Fixed Fan Out PDF exports recalculating table borders and fonts differently from the on-screen preview.
- PDF capture now preserves the preview’s resolved layout, typography, borders, spacing and colour styling.

## V19.21 - 2026-07-25

- Removed underlining from Fan Out table headers and increased header borders to two pixels.
- Refined Fan Out Way, Fix ID, Fix Type and Position column widths.
- Strengthened the Way and Position column dividers for clearer unit grouping.

## V19.20 - 2026-07-25

- Removed the global two-pixel border override from buttons, inputs, selects and textareas.
- Restored each control’s component-specific border styling while retaining shared typography inheritance.

## V19.19 - 2026-07-25

- Added a Show Unused Socas toggle to the Power Calculations PDF preview.
- The expanded preview includes every Socapex configured on each distro.
- Empty fixture, position and power columns remain visible in the expanded preview and downloaded PDF.
- The toggle is hidden from the shared Fan Outs export window.

## V19.18 - 2026-07-25

- Added a three-pixel grey border, padding and rounded corners around the Control/Network tabs.
- Expanded shared form-control font inheritance so buttons and fields consistently inherit all supported typography properties.
- Applied the requested two-pixel grey border to buttons, inputs, selects and textareas.

## V19.17 - 2026-07-25

- Increased the Power Calculations toolbar border to three pixels.
- Updated Power phase-summary and supply cards with matching three-pixel grey borders.
- Increased the Socapex table-cell border to 2.5 pixels and restored the requested 130-pixel column width.

## V19.16 - 2026-07-25

- Moved the main sheet-tab navigation outside the app shell.
- Applied the requested left spacing to the sheet navigation header.
- Added right-side spacing to the fixed Actions menu button.

## V19.15 - 2026-07-25

- Updated the Power Calculations toolbar border, spacing and sub-tab layout.
- Added consistent two-pixel grey borders to standard text, number, select and textarea controls.
- Removed the visible Fixture Names label while retaining an accessible label on each Full Name / Short Name selector.

## V19.14 - 2026-07-25

- Restores Socapex stripe colours in the Power Calculations vector PDF fallback.
- Removes completely empty six-way Socapex groups before PDF pagination so blank groups do not create unnecessary pages.
- Locks both the Socapex and Way column widths before export-only columns are hidden.
- Keeps distro phase totals on the first page for each distro and shows only combined supply totals on the final summary page.

## V19.13 - 2026-07-25

- Power Calculations downloads now capture the prepared preview first so browser font styling is preserved.
- Locks the measured Socapex column width before export-only columns are hidden or recalculated.
- Removes repeated identical phase-total cards and de-duplicates distro assignments in the final supply summary.
- Retains the vector PDF renderer as a safe fallback when direct preview capture is unavailable.

## V19.12 - 2026-07-25

- Centred fitted Fan Out content within the printable PDF page width.
- Distributes width left over from height-based scaling equally between the left and right margins.
- Keeps the existing Power Calculations PDF alignment unchanged.

## V19.11 - 2026-07-25

- Removed the Fan Out sheet’s nested scroll container.
- Fan Out content now follows the main document’s vertical and horizontal scrolling.
- Restores the standard sheet wrapper overflow when moving to another app tab.

## V19.10 - 2026-07-25

- Automatically hides Fan Out Unit groups that contain no fixture IDs anywhere in the selected distro.
- Applies the same reduced Unit layout to the Fan Out sheet, PDF preview and downloaded PDF.
- Keeps original Unit numbering when an empty group is hidden.

## V19.9 - 2026-07-25

- Replaced the split Socapex and blank Way headings with one true header spanning the first two Fan Out columns.
- Centred the Socapex heading across the combined Socapex and Way column width.
- Added an explicit outer-table border pass to the Fan Out PDF renderer so the 3-pixel perimeter exports consistently.

## V19.8 - 2026-07-25

- Increased the Fan Out table and Socapex column borders to 3 pixels.
- Removed the dividing border between the Socapex and blank Way header cells so the Socapex heading visually occupies the first two columns.
- Kept the Way column available for the numbered circuit rows below the combined header.

## V19.7 - 2026-07-25

- Rebuilt the vector PDF colour fill to use the same repeating diagonal sequence as the on-screen Socapex and position styling.
- Applied the project’s configured stripe width to PDF colour bands.
- Removed the oversized fallback colour blocks that appeared when direct preview capture was unavailable.

## V19.6 - 2026-07-25

- Added a reliable vector fallback when a browser cannot capture a Fan Out preview as an image.
- Prevented fixture names, positions and Fan Out headers from wrapping in the fallback PDF.
- Kept multi-line Socapex names supported while preserving the preview’s table borders and colours.

## V19.5 - 2026-07-25

- Changed Fan Out PDF downloads to capture the prepared preview page directly.
- Kept preview font sizing and line wrapping intact in the downloaded PDF.
- Preserved the preview’s solid and dashed table borders, column widths and page margins.
- Left the existing Power Calculations PDF renderer unchanged.

## V19.4 - 2026-07-24

- Moved Fixture Patch sheet formatting from a blocking modal into the right-side settings pane.
- Added a Fan Out Export button and PDF preview using the same paper size, orientation, zoom and download workflow as Power Calculations.
- Fan Out PDF pages retain Socapex and position colours and display up to four complete Socapexes per page.

## V19.3 - 2026-07-24

- Increased the Socapex and Unit header labels to 20 pixels.
- Simplified the repeated Fan Out sub-column names to `Fix ID`, `Fix Type` and `Position`.

## V19.2 - 2026-07-24

- Added a grouped header row to the Fan Out table.
- Added `Unit 1` through `Unit 4`, each spanning its Fix ID, Fixture Type and Position columns.
- Changed the blank Way header and Socapex header to span both Fan Out header rows.
- Removed the redundant `Fan Outs` title while preserving the toolbar layout and right-aligned formatting controls.

## V19.1 - 2026-07-24

- Updated the Fan Out table with a solid 2-pixel outer border and dashed internal cell borders.
- Reduced the Fan Out header font size and applied solid header borders.
- Tightened the Socapex and Way columns and added stronger dividers after Way and Position columns.

## V19 - 2026-07-24

- Added the new display-only `Fan Outs` sheet tab.
- Built Fan Out tables directly from Power Calculations assignments so Fix IDs, fixture types and positions remain synchronized.
- Added four fixture slots per Socapex way, each showing Fix ID, fixture type and position.
- Carried Socapex label colours and Fixture Patch position colours into the Fan Out sheet.
- Added Full Name and Short Name display selection for Fan Outs.
- Added dedicated Fan Out font, size, alignment, bold, italic and underline formatting controls.
- Added the project-wide `SPARE` rule: an item labelled exactly `SPARE` automatically receives an `rgb(255, 0, 238)` background with bold black text.

## V18.2 - 2026-07-24

- Reduced the Fixture Patch toolbar’s vertical padding to 8 pixels.
- Applied the requested compact Power Calculations toolbar padding while retaining the sub-tabs on its left side.

## V18.1 - 2026-07-24

- Fixed Phase Totals supply cards so clicking them reliably opens the connected supply settings pane.
- Changed new power supplies to start with no distros assigned.
- Changed the Distro Settings Input Supply field to select from supplies already in the project, displayed as `Supply Name - Input Supply`.
- Added an explicit `No Supply Assigned` option and stopped new distros from being assigned automatically.
- Moved the Power Calcs and Phase Totals sub-tabs to the left side of the Power Calculations toolbar.

## V18 - 2026-07-24

- Added `Power Calcs` and `Phase Totals` sub-tabs to Power Calculations.
- Changed the selected-distro Power Calcs summary to show only its connected supply and distro phase card on the same row.
- Hid supplies and distro phase cards unrelated to the currently selected distro.
- Added a dedicated Phase Totals overview grouped by supply, with supply information, supply phase totals and the connected distro phase cards.
- Added a clear Unassigned Distros section when a distro is not connected to any supply.
- Enforced one connected supply per distro when assigning or creating supplies.
- Kept Power Calculations PDF generation tied to the calculation view regardless of the currently open sub-tab.

## V17.17 - 2026-07-24

- Restyled Distro Phase Summary cards with the supplied compact 275 × 100 pixel layout.
- Removed the Phase 1, Phase 2 and Phase 3 captions from distro summary cards while retaining their phase colours and amp totals.
- Kept supply phase cards on their existing larger layout by adding a dedicated distro-card phase renderer.

## V17.16 - 2026-07-24

- Vertically centred the Fixture Patch Clear Filters controls.
- Removed the standalone `Distro Phase Totals;` heading from Power Calculations.
- Updated supply and distro phase-total card widths, spacing, borders and internal layout.
- Split each supply card's input supply and assigned distro summary onto separate metadata lines.
- Applied the same reusable summary-card layout to the Power Calculations PDF supply summary.

## V17.15 - 2026-07-24

- Removed the collapsible Filter & Sort summary and `<details>` wrapper from Fixture Patch.
- Made the Fixture Patch filter controls permanently visible.
- Applied the supplied Clear Filters positioning and removed the unused panel styles and toggle state.

## V17.14 - 2026-07-24

- Consolidated the updated Home and Fixture Patch styles into their original CSS definitions.
- Removed the obsolete overridden copies of the updated statistic, toolbar and Filter & Sort rules.

## V17.13 - 2026-07-24

- Reduced the vertical gap between Fixture Patch sections.
- Updated the Fixture Patch toolbar and Filter & Sort body with the supplied three-pixel grey borders.
- Changed the Filter & Sort body and control grid to the supplied flex layouts.

## V17.12 - 2026-07-24

- Reduced the Fixture Patch statistic cards to the supplied compact dimensions.
- Tightened the card spacing, padding, value sizing and label spacing for the Fixture Patch toolbar.

## V17.11 - 2026-07-24

- Reordered the Home statistics to Fixtures, Universes, Consoles, Parameters Required, Parameters Available, Distros and Socapexes.
- Restyled the Fixture Patch fixture quantity, fixture type count and required parameters as Home statistic cards.
- Removed the selected-fixture counter from the Fixture Patch statistics.

## V17.10 - 2026-07-23

- Restyled the Home statistic cards with the supplied red borders, grey backgrounds, fixed dimensions and centred content.
- Reduced the spacing between Home statistic cards and increased the statistic-label prominence.

## V17.9 - 2026-07-23

- Added an exact `Parameters Required` total beside the Fixture Patch statistics and to the Home page statistics.
- Added per-mode grandMA3 parameter counts to every matched fixture-library GDTF reference.
- Updated browser-side GDTF parsing to retain parameter counts for imported and manually uploaded GDTF files.
- Renamed the existing Home parameter capacity statistic to `Parameters Available` for clarity.

## V17.8 - 2026-07-23

- Moved the Distro Labels `+ Distro` button into the shared sheet-toolbar actions.
- Removed the former standalone `+ Distro` control and its unused preview-header action wrapper.

## V17.7 - 2026-07-23

- Updated the Distro Labels toolbar to use the shared sheet-toolbar action layout.
- Separated the Front RCBO Labels, Rear Labels and Table View navigation from the right-aligned action controls.
- Stacked the Distro Labels Fixture Names label above its Full Name / Short Name selector.

## V17.6 - 2026-07-23

- Rebuilt the Power Calculations toolbar with an empty left section and the supplied action order.
- Moved the Power Calculations Fixture Names control directly into the toolbar markup.
- Standardised Fixture Patch, Power Calculations and Control/Network toolbar actions with the same spacing, alignment and wrapping.
- Stacked toolbar Fixture Names labels above their Full Name / Short Name selectors.
- Preserved Power Calculations PDF page headings by generating them in the export clone.

## V17.5 - 2026-07-23

- Added the active sheet-tab name after the Lampy Paperwork version in the main header.
- Made the header update immediately when switching between Home, Fixture Patch, Power Calculations, Control/Network and Distro Labels.

## V17.4 - 2026-07-22

- Moved the Fixture Names label above the Full Name / Short Name selector in the Fixture Patch toolbar.
- Kept the shared fixture-name selector layout unchanged in Power Calculations and Distro Labels.

## V17.3 - 2026-07-22

- Updated the shared button background, border and horizontal padding.
- Changed Fixture Patch statistics into a compact vertical grid.
- Reordered the Fixture Patch toolbar to place fixture actions first, followed by name display, column/format tools, position summary, import and export.
- Removed the redundant Fixture Patch heading from the toolbar.

## V17.2 - 2026-07-22

- Moved the Fixture Patch lock beside each fixture-group options button.
- Scoped patch unlocking, row selection and editing to the selected fixture group instead of the entire patch.
- Moved `Show/Hide Columns` and `Format` from Filter & Sort into the Fixture Patch toolbar.
- Removed the changing sheet-description hint beneath the main navigation tabs.
- Updated the preview header spacing and main project/sheet tab container styling.

## V17.1 - 2026-07-22

- Completed a production cleanup and performance audit across the app, fixture library, GDTF collection and static assets.
- Removed unreachable JavaScript functions, disconnected legacy CSS, obsolete DMX Chart styling and accumulated Patch Options overrides.
- Consolidated the shared Universe Viewer styling without changing its 14-column layout or current appearance.
- Enabled normal browser caching for static JSON and GDTF information requests instead of forcing repeat downloads.
- Prevented fixture-library thumbnails and fixture-information views from retaining entire GDTF archives in memory unnecessarily.
- Removed exported PDF/project diagnostic payloads that retained large data objects after downloads.
- Coalesced asynchronous startup reference loads to avoid repeated full renders.
- Optimized large byte-array Base64 conversion used by project and GDTF processing.
- Removed the persistent Welcome-screen keyboard listener after the overlay closes.
- Restored backdrop closing for the single-distro settings pane by connecting its existing close-state handler.
- Removed macOS metadata files and confirmed every remaining GDTF is referenced, unique, structurally valid and below GitHub's individual-file limit.

## V17 - 2026-07-22

- Removed the legacy 20-column DMX Chart from the DMX Summary Universe pane.
- Replaced it with the 14-column Universe Viewer used by Patch Options.
- Added consistent alternating address cells, patched-range borders, FIX ID boundary labels and hover details.
- Preserved the universe utilisation summary, move-universe control and patched-fixture table.
- Increased Universe Viewer patched-range labels to 15px.
- Updated Location Quick Options to populate two 150px columns immediately, with capacity for 12 rows.

## V16.8 - 2026-07-22

- Updated alternating Universe Viewer cells to black.
- Updated the selected fixture range and legend key to the stronger blue styling.
- Updated patched fixture ranges to a translucent grey fill with red top and bottom borders.
- Simplified patched fixture labels in the grid to display only the FIX ID.
- Retained the fixture type in each patched address hover description.

## V16.7 - 2026-07-22

- Increased Quick Options to a 565px-high panel.
- Arranged Quick Options into 12 rows and two 150px columns.
- Updated the header return control to **⬅ Fixture Library**.

## V16.6 - 2026-07-22

- Enlarged the Universe Viewer legend text and colour keys.
- Renamed the proposed-range legend entry from **Selected range** to **Selected**.
- Updated the Patched legend key to the requested translucent grey fill with red border.
- Increased the fixture options card height to 622px.
- Removed the lower Back button from the rendered Patch Options actions.
- Anchored the Add Fixtures button to the bottom-left of the Patch Options window.
- Removed the modal column gap while retaining the 760px Universe Viewer column.

## V16.5 - 2026-07-22

- Kept the Universe Viewer template at 14 addresses per row and aligned fixture-range borders to the same row boundaries.
- Removed the fixture/address usage metadata line beneath the Universe Viewer heading.
- Increased spacing between the Universe Viewer heading and navigation controls.
- Added left padding to the Universe Viewer header.
- Reset the generic grid-wrapper border, radius, and background while retaining the Patch Options scrolling dimensions.

## V16.4 - 2026-07-22

- Simplified the viewer heading to **Universe Viewer**.
- Added previous and next arrow controls for moving between universes.
- Added an editable universe-number button that switches to a numeric input when pressed.
- Kept the Patch Options Universe field synchronized with the universe currently displayed in the viewer.

## V16.3 - 2026-07-22

- Rebuilt the Patch Options layout to the supplied 1500px-wide design.
- Moved **← Fixture Library** beside the Patch Options heading.
- Increased Patch Options inputs to 45px with bold text and retained blue borders.
- Updated Patch Options field labels to the larger 15px underlined style.
- Sized the settings card to 650px × 600px with a blue border and moved its actions lower.
- Updated the fields/Quick Options layout to 260px plus a flexible 220px minimum column.
- Reduced Quick Option auto-columns to a 130px minimum width.
- Expanded the Universe Viewer to 770px × 600px with a 750px scroll area.
- Allowed the Universe Viewer to fill the available Patch Options window height while retaining an independently scrollable address grid.
- Set the Universe Viewer to 14 addresses per row and aligned occupied-range borders to those row boundaries.
- Added automatic fixture-summary text fitting from 18px down when its full manufacturer, fixture, mode, and channel description exceeds the available width.

## V16.2 - 2026-07-22

- Reworked Patch Options into three columns: fields, Quick Options, and Universe Viewer.
- Reduced the Patch Options field grid to 300px × 350px.
- Changed the Universe Viewer to 10 addresses per row and a 620px grid width.
- Updated occupied-range edge calculations for the new 10-column layout.
- Updated the **← Fixture Library** button text and weight.

## V16.1 - 2026-07-22

- Sized the Patch Options input grid to 400px × 350px.
- Updated text, number, select, and textarea controls to a 40px height with blue borders.

## V16.0 - 2026-07-22

- Added an interactive 512-address universe viewer to Patch Options.
- Displayed universe addresses in a 20-column grid with selectable cells that update the Universe and Address fields.
- Marked existing fixture ranges with rounded red borders and fixture identity labels on their start and end addresses.
- Highlighted the currently proposed fixture range separately from existing patch data.
- Increased the Patch Options fixture summary to 20px black text.
- Kept Quick Options empty until a Patch Options field is selected.
- Allowed long Quick Options lists to continue into additional columns.

## V15.16 - 2026-07-22

- Added a **<-- Fixture Library** button directly beneath the Patch Options header.
- Returning to the fixture library now preserves the selected manufacturer and fixture.

## V15.15 - 2026-07-22

- Reduced the Add Fixtures library grid height to 560px.
- Added browser-verified keyboard navigation fixes for the Add Fixtures picker.
- Restored focus to the selected manufacturer or fixture after the picker rerenders and made the focused option clearly outlined.

## V15.14 - 2026-07-22

- Moved Add Fixtures keyboard handling to the document level while the modal is open, preventing arrow keys from scrolling the page behind it.
- Restored picker focus automatically when a fixture selection rerender leaves no focused control.
- Kept focused manufacturer, fixture, mode, patched-fixture, and tab options scrolling into view during keyboard navigation.

## V15.13 - 2026-07-22

- Rebuilt keyboard navigation throughout the Add Fixtures window.
- Added reliable Up/Down, Home/End, and Left/Right movement across tabs, search fields, patched fixtures, manufacturers, fixtures, and modes.
- Allowed Arrow Up from a search field and Left/Right from a single patched result to return focus to the picker tabs.
- Kept Enter and Space selection moving focus into the next available library column.
- Added Escape-key closing for the Add Fixtures window.

## V15.12 - 2026-07-22

- Reduced the Add Fixtures modal height from 1000px to 700px.
- Retained the 1900px maximum modal width and 600px internal fixture-picker area.

## V15.11 - 2026-07-22

- Reduced the Add Fixtures picker-list maximum height from 1000px to 480px.
- Kept overflowing manufacturer, fixture, and mode results independently scrollable.

## V15.10 - 2026-07-22

- Audited **No Colour** handling across Fixture Patch, Add Fixtures, positions, Socapex labels, per-way overrides, Aux outlets, and output labels.
- Prevented blank and **No Colour** values from being converted to white in every background/position colour field.
- Preserved intentional white as a real colour in Aux and Output table views.
- Made a per-way **No Colour** override remain blank instead of falling back to the Socapex master colour.
- Removed **No Colour** from menus for required text, outline, and border colours, which continue to use their safe defaults.
- Normalised legacy `No Colour`, `No Color`, `None`, `Blank`, and `Clear` saved values when project data is loaded.

## V15.9 - 2026-07-22

- Fixed **No Colour** being converted to white when adding fixtures.
- Preserved empty Colour 1 and Colour 2 values when no fixture colour is entered.
- Fixed blank and **No Colour** selections made directly in the Fixture Patch table.
- Cleared previously selected Add Fixtures colours when choosing a project position that has no stored colours.

## V15.8 - 2026-07-22

- Enlarged the Add Fixtures modal to a maximum width of 1900px and a height of 1000px.
- Set the fixture picker workspace to 600px and the four-column library grid to 570px.
- Increased the fixture picker column minimum height and list maximum height to 1000px.
- Kept the larger modal-card height scoped to Add Fixtures so other app dialogs retain their existing viewport limits.

## V15.7 - 2026-07-22

- Added keyboard arrow navigation throughout the Add Fixtures picker.
- Added Up/Down and Home/End movement within manufacturer, fixture, mode, and previously patched fixture lists.
- Added Left/Right movement between the Manufacture, Fixture, and Mode columns.
- Added Arrow Down/Up movement from each library search field into its first or last visible result.
- Added Enter/Space selection with automatic focus movement to the next picker column and a visible keyboard focus outline.

## V15.6 - 2026-07-21

- Added a fourth Fixture Info column to the Add Fixtures library picker.
- Displayed the selected fixture's GDTF thumbnail, with a clear fallback when the archive has no usable image.
- Displayed the fixture-library Short Name, weight in kilograms and pounds, and wattage for the selected fixture.
- Cached GDTF thumbnails for the duration of the Add Fixtures window to avoid repeated downloads and ZIP processing while searching.

## V15.5 - 2026-07-20

- Added a Product Page button beneath the GDTF fixture thumbnail at the same width as the image.
- Added an optional, validated `productPage` field to fixture-library JSON entries and opened verified manufacturer links in a separate tab.
- Added the official Chauvet Professional product page for Maverick Storm 1 Flex.
- Displayed a disabled Product Page button when a fixture does not yet have a verified manufacturer URL instead of generating or guessing a link.

## V15.4 - 2026-07-20

- Added fixture weight to the GDTF Fixture Information header in both kilograms and pounds.
- Added fixture wattage using the selected mode or fixture-library JSON value.
- Added the quantity of the selected fixture type, mode, and channel count currently patched in the project.

## V15.3 - 2026-07-20

- Made every GDTF DMX mode button expand into its parsed channel list.
- Added channel offsets, attributes, channel functions, geometry, and DMX-break information to the expandable mode details.
- Changed the Fixture Information Short Name to use the fixture-library JSON value instead of the GDTF archive value.
- Changed colour, gobo, prism, animation, and other wheel slots to wrap onto additional rows instead of producing sideways scrolling.

## V15.2 - 2026-07-20

- Fixed the GDTF fixture-information window so long wheel and slot content scrolls vertically within the available screen height.
- Kept the fixture-information header and close control visible while its content scrolls.
- Removed the GDTF fixture marketing-description paragraph from the information window.

## V15.1 - 2026-07-20

- Simplified the GDTF fixture-information header to display the fixture identity and Short Name without the technical file, identifier, and element-count chips.
- Kept DMX modes, thumbnails, colour wheels, gobos, prisms, animation wheels, and other wheel data dynamically generated from the selected GDTF.

## V15.0 - 2026-07-20

- Made each fixture type in the Home Fixture Info card open a dedicated fixture-information window.
- Added local, on-demand GDTF display of fixture metadata, DMX modes and channel counts.
- Added visual wheel data for colour wheels, gobos, prisms, animation wheels, and other GDTF wheels.
- Displayed embedded GDTF wheel media and fixture thumbnails directly from the matched archive without uploading data or adding server processing.
- Added clear loading, unavailable-file, missing-media, click-away, and Escape-key behaviour for the fixture-information window.

## V14.2 - 2026-07-20

- Preserved imported MVR fixture matrices and fixture-attached geometry as hidden background metadata.
- Carried retained fixture matrices and safe fixture geometry back into MVR exports without displaying them in Fixture Patch.
- Added an MVR discrepancy review for unmatched fixture types, non-exact manufacturer or fixture matches, missing GDTF fields, mode mismatches, and channel-count mismatches.
- Prevented ambiguous MVR modes from silently falling back to the first fixture-library mode.
- Required users to select the appropriate library fixture and mode before discrepant MVR rows can be imported.

## V14.1 - 2026-07-20

- Changed Position in Fixture Type Options from free-text entry to the project's Position Summary list.
- Kept the position list hidden until Position is selected for the fixture-type update.
- Included a No position choice so positions can still be cleared from selected fixtures.
- Added `+ Add New Position` to the Position list, with a name field that creates the project position and assigns it to the selected fixtures.

## V14.0 - 2026-07-20

- Corrected GDTF DMX footprint parsing for pixel fixtures that use geometry references and per-reference DMX offsets.
- Enforced exact GDTF matching by manufacturer, fixture type, GDTF mode, and channel count while preserving reviewed fixture-library filename mappings.
- Added GDTF metadata capture for DataVersion, FixtureTypeID, long name, short name, file size, and SHA-256 checksum.
- Added a local GDTF import report covering added files, new fixtures, revisions, duplicates, missing patch matches, file errors, and GitHub size warnings.
- Improved MVR 1.5 and 1.6 import handling, including embedded GDTF names with or without the `.gdtf` extension.
- Added MVR position, layer, class, and fixture UUID import metadata.
- Updated MVR export to version 1.6 metadata, standards-formatted UUIDs, absolute DMX addresses, exact GDTF mode references, and one layer per Lampy fixture position.
- Kept all GDTF and MVR work in the browser, retained manual GDTF upload, and did not add `.show` or grandMA3 cache/library modification.

## V12.39 - 2026-07-20

- Added a GDTF availability line to every fixture choice in the Add Fixture library picker.
- Displays `GDTF ✅` when the fixture has a repository GDTF file with at least one fully matched mode/channel entry; otherwise displays `GDTF ❌`.
- Kept final MVR eligibility tied to the selected fixture mode and exact channel count.

## V12.38 - 2026-07-20

- Grouped similar automatic revision notes into concise count-based summaries, such as fixtures added, fixtures updated, consoles changed, or project fields updated.
- Added a detailed per-version automatic change log that retains individual item descriptions and timestamps without cluttering the visible revision notes.
- Added a Download Change Log action to revisions containing automatic log entries.
- Migrated existing detailed automatic notes into grouped summaries and detailed logs when older project files are opened.
- Kept detailed log entries attached when grouped automatic notes are moved between versions.

## V12.37 - 2026-07-20

- Added a GDTF File status line to every fixture group in the Home Fixture Info card.
- Displays ✅ only when the repository fixture library contains a fully matched GDTF reference for the fixture's manufacturer, fixture type, mode, and channel count; otherwise displays ❌.
- Increased Fixture Info group headings to 17px and refreshed the Home view when the repository fixture library finishes loading.

## V12.36 - 2026-07-20

- Changed Fixture Patch group title lines to always use the fixture's full name.
- Kept the Full Name / Short Name selector available for Fixture Patch table cells without allowing it to shorten on-screen or PDF fixture titles.

## V12.35 - 2026-07-20

- Optimized Fix ID typing in Power Calculations to update only the edited row and rows affected by duplicate Fix IDs.
- Reused a single duplicate-ID scan and reduced table text fitting from once per row to one pass per input update.
- Deferred phase-summary rebuilding, revision capture, local saving, and the optional Fixtures pane refresh until typing pauses or the field is committed.

## V12.34 - 2026-07-20

- Set Power Calculations Amp columns to 16px text while retaining automatic width and the 90px maximum width.

## V12.33 - 2026-07-20

- Added PDF-only empty-column suppression to Power Calculations exports.
- Each exported Socapex or Aux page now hides table columns that contain no data on that page, allowing populated columns to use more of the selected paper width.
- Kept the live Power Calculations spreadsheet unchanged and updated the vector PDF renderer to ignore hidden table cells.

## V12.32 - 2026-07-20

- Linked each Power Calculations Position cell background to the matched fixture's colour data in Fixture Patch.
- Position cells now use a solid Colour 1 background or the existing diagonal pattern when Fixture Patch Colour 2 is also set.
- Added automatic contrasting text and outline colours, with the same appearance retained in Power Calculations PDF preview and export.

## V12.31 - 2026-07-20

- Added a Position column after every Fix Type column in Power Calculations.
- Linked each Position value directly to the corresponding fixture's Position in Fixture Patch, keeping the worksheet and PDF output synchronized without storing duplicate position data.
- Applied compact, content-aware sizing to the new Position columns so the expanded table continues to fit the selected PDF page.

## V12.30 - 2026-07-19

- Linked each Power Calculations Socapex name to its rear-label text format.
- Power Socapex names now inherit the rear label font, size, weight, italic, underline, outline, and text colour settings, then automatically fit within the spreadsheet cell.
- Kept Power Calculations, rear labels, PDF preview, and downloaded Power Calculations PDFs synchronized when the Socapex name or rear-label formatting changes.

## V12.29 - 2026-07-19

- Set Power Calculations Fix ID cells to 16px text with an 800 font weight.
- Retained the automatic width, zero minimum width, and 70px maximum width introduced in V12.28.

## V12.28 - 2026-07-19

- Reduced the Power Calculations Fix ID column maximum width from 100px to 70px.
- Removed the Fix ID column minimum width so compact IDs can shrink the column further.

## V12.27 - 2026-07-18

- Added content-aware Power Calculations header sizing.
- Headers now reduce their font size when the widest populated body value is narrower than the header label, preventing header text from holding compact columns open.
- Applied the same header fitting to the live worksheet, PDF preview, and downloaded Power Calculations PDF.

## V12.26 - 2026-07-18

- Reduced the Power Calculations spreadsheet type size to 14px.
- Changed the main Power Calculations table to automatic column layout.
- Converted the existing Socapex, Way, Fix ID, Fixture Type, Watts, and Amps widths into maximum widths so compact content produces narrower columns without allowing long content to expand beyond the established layout.

## V12.25 - 2026-07-18

- Added backward-compatible `shortName` support to fixture library entries and patched fixture records.
- Populated `shortName` in all 375 bundled fixture-library records, using compact, manufacturer-specific model names up to 24 characters.
- Added independent **Full Name / Short Name** selectors to Power Calculations, Front RCBO Labels, and Fixture Patch.
- Applied the selected name format to live worksheets, label exports, Fixture Patch PDF exports, and Fixture Patch Excel exports.
- Added Short Name editing to Fixture Type Options and Short Name fields when creating custom or imported fixtures.
- Existing projects and library fixtures without a defined short name continue to display the full fixture name.

## V12.24 - 2026-07-18

- Removed the Aux Outlet `Include in Power Calcs?` settings column from Power Calculations PDF previews and downloaded PDFs while retaining it in the live worksheet.
- Added each configured Socapex colour or multi-colour stripe to its Socapex name cell in Power Calculations and PDF exports.

## V12.23 - 2026-07-18

- Centred the Aux Outlet label column.
- Split Aux Outlets into separate Power Calculations tables, with each table retaining a three-output Phase 1, Phase 2, and Phase 3 group.
- Limited expanded Watts and Amps columns to the individual Aux table containing an included output.

## V12.22 - 2026-07-18

- Set the single-distro Input Supply selector to a 36px height and 14px font size.
- Set the single-distro RCBO selector to a 36px height.
- Added the requested top and bottom borders, bottom padding, and bottom margin to the single-distro P/Lock Adaptor row.

## V12.21 - 2026-07-18

- Set the single-distro Type and Output Voltage selectors to a 36px height.
- Set the single-distro P/Lock Adaptor button to a 184px width with the requested horizontal padding and top margin.

## V12.20 - 2026-07-18

- Updated shared form labels, including the Distro Name and Distro Type labels, to use a 5px bottom margin and a 1.5px `#969393` bottom border.

## V12.19 - 2026-07-18

- Updated the shared `.row` rule to the requested `grid-lanes` display declaration while retaining the two-column layout, gap, and margins.
- Limited the `Show Colour 3 In Table View` distro control to distro settings opened from **Distro Labels → Table View**; it no longer appears from **Power Calculations**.
- Updated shared label styling with a 3px bottom margin, heavier text, a grey bottom border, and 3px bottom padding.

## V12.18 - 2026-07-18

- Changed the shared `.row` layout to flex while retaining its existing two-column metadata, gap, and margins.
- Changed `.distroActions` to inline-grid while retaining right alignment, spacing, and top margin.

## V12.17 - 2026-07-18

- Increased RCBO warning-note text from 9px to 11px.
- Grouped Aux Outlet power rows into visually distinct sets of three, matching their Phase 1, Phase 2, and Phase 3 allocation.
- Updated the P/Lock Adaptor button labels to `P/Lock Adaptor: Yes!` and `P/Lock Adaptor: No!`.

## V12.16 - 2026-07-18

- Extended console and NPU position strips to display all three configured position colours when Colour 3 is present.
- Position strips now generate equal continuous diagonal bands for one, two, or three colours without transparent gaps.

## V12.15 - 2026-07-18

- Updated overloaded RCBO Amp cells to display `Warning! exceeds the [selected RCBO].`
- Added the requested large red warning symbol beside overloaded Amp cells.
- Kept the warning symbol inside valid table markup and positioned it outside the Amp cell without introducing an invalid element between table rows.
- Retained the detailed calculated-current and threshold warning in the Amp cell title.

## V12.14 - 2026-07-18

- Updated console and NPU cards to display position strips using the position's first two configured colours.
- Replaced the previous transparent gaps with a continuous alternating two-colour diagonal stripe pattern.
- Kept single-colour positions compatible by using the same colour for both halves of the strip.

## V12.13 - 2026-07-18

- Changed the P/Lock Adaptor control in the distro settings side pane from a checkbox to an Enabled/Disabled button.
- Split Aux Outlets into a dedicated spreadsheet beneath the selected distro's Socapex spreadsheet.
- Added Aux number, editable label, and per-Aux `Include in Power Calcs?` controls.
- Added expandable Watts 1, Watts 2, Watts 3, and calculated Amps columns when at least one Aux Outlet is included.
- Assigned Aux 1/2/3 in each group to phases 1/2/3 respectively and included enabled Aux loads in distro and supply phase totals.
- Preserved compatibility with Aux power data created in V12.12.

## V12.12 - 2026-07-18

- Added a per-distro RCBO selector to the distro settings side pane with `16 Amp RCBO` as the default and `10 Amp RCBO` as the alternative.
- Added overload detection at 15.01 A for 16 Amp RCBOs and 9.01 A for 10 Amp RCBOs.
- Highlighted overloaded Amp cells in red and added a detailed warning containing the calculated current, limit, and selected RCBO.
- Added configured Aux Outlets to each distro Power Calculations spreadsheet with four fixture slots, Watts, Amps, overload checking, and inclusion in phase and supply totals.
- Stored Aux Outlet power rows separately so adding or removing Socapexes cannot shift or overwrite Aux assignments.
- Added dedicated Aux Outlet pages to the Power Calculations PDF while retaining the four-Socapex-per-page layout.

## V12.11 - 2026-07-18

- Set Power Calculation Socapex name cells to a complete 1.5px solid black border.
- Added a 1.5px solid black top border to Power Calculation table headings.

## V12.10 - 2026-07-18

- Removed the remaining `Distro Phase Totals;` heading generated on the first PDF page of each distro.
- Corrected the measured PDF fallback so it draws summary divider lines only when the preview element actually has a visible bottom border.
- Prevented zero-width preview borders from becoming artificial lines in downloaded Power Calculations PDFs.
- Made the measured live-preview renderer the direct Power PDF export path, avoiding Chrome's tainted-canvas failure and ensuring the preview and download use the same measured geometry and border styles.

## V12.9 - 2026-07-18

- Removed the `Distro Phase Totals;` heading from the final Power Calculations PDF summary preview.
- Set the Power PDF sheet view and table width to 1400px while retaining a 100% maximum width.

## V12.8 - 2026-07-18

- Corrected Power Calculations PDF border widths so card and table borders retain their computed thickness in the downloaded vector fallback.
- Preserved the individual top, right, bottom, and left table-cell border styles, including the heavier Socapex group boundaries.
- Allowed the Power Calculations PDF preview to close by clicking its backdrop or pressing Escape.
- Kept fit-to-window Power PDF zoom synchronized after the browser window is resized.

## V12.7 - 2026-07-18

- Limited each distro phase-total card to the first PDF page for that distro.
- Added a final Power Calculations summary page containing every supply phase-total card.
- Grouped each supply with the phase-total cards for all distros assigned to it, making the supply total visibly traceable to its component distro totals.

## V12.6 - 2026-07-18

- Started every distro on a new Power Calculations PDF preview page.
- Limited each Power PDF page to four complete Socapex groups and kept all six ways together.
- Changed each page heading to `Power Calculations - Distro Name - Distro Type`.
- Limited the phase-total summary to the distro shown on that page.
- Sized the Power Calculations table to the usable width of the selected PDF paper size.

## V12.5 - 2026-07-18

- Refined the Power Calculations measured-preview fallback to match the in-app preview composition more closely.
- Exported toolbar metadata as one line instead of separately wrapping each value.
- Expanded measured heading boxes to prevent Supply and Distro Phase Total headings from wrapping incorrectly.
- Added rounded summary and phase-card borders plus the preview divider lines.
- Embedded the project/export logo in measured Power Calculations PDF pages.
- Restored preview transforms safely after each exported page, including when an individual page fails.

## V12.4 - 2026-07-18

- Added the same two-stage preview export strategy used by Fixture Patch to Power Calculations.
- Added an automatic measured-preview vector fallback when the browser cannot convert a rendered Power preview page into an image.
- Measured fallback pages now use the live preview positions, sizes, computed colours, borders, typography, phase cards, tables, and page numbers.
- Normalized unsupported PDF separator glyphs in the vector fallback so they no longer appear as question marks.

## V12.3 - 2026-07-18

- Fixed Power Calculations PDF downloads so they are generated directly from the rendered in-app preview pages.
- Preserved the preview typography, spacing, colours, tables, summary cards, and Unicode characters in the downloaded PDF.
- Removed the obsolete parallel Power Calculations vector renderer that produced a different layout from the preview.
- Waited for document fonts and final content-fit calculations before capturing each PDF page.

## V12.2 - 2026-07-18

- Removed 17 proven-unused JavaScript functions, including obsolete vector PDF helpers and unused XLSX, GDTF, power-preview, patch-merge, and colour-export helpers.
- Cached normalized Project Info data instead of rebuilding the full object during every render and lookup.
- Debounced project persistence to avoid repeatedly serializing the complete project and writing localStorage on every keystroke.
- Added a final page-hide persistence flush so pending project changes are safely stored before navigation.
- Throttled resize-driven export preview calculations to one animation frame and marked the listener passive.
- Rechecked repository-relative JSON, image, GDTF, GitHub issue, and email paths for static GitHub Pages deployment.

## V12.1 - 2026-07-18

- Moved Revisions out of Project Info into its own manager, directly accessible from the Actions sidebar and Home Revision Summary card.
- Grouped revision notes by Project Info, Fixture Patch, Power Calculations, Control/Network, and Manual Notes within each version.
- Displayed revision dates now use `DD/MM/YYYY`.
- Automatically generated revision notes now describe the affected project field, fixture, power supply, console, or network device.
- Console notes include the console type, assigned name, role, and location.
- Repeated edits to the same field or item update its current automatic note instead of adding a note for every keystroke.

## V12 - 2026-07-18

- Added automatic revision-note generation when Project Info, Fixture Patch, Power Calculations, or Control/Network data changes.
- Added a `Bump Version Number` action that increments the project version by one, records the current date, and starts a new active revision.
- Changed revisions from single text blocks into individually managed notes while automatically migrating older saved-project revision text.
- Added controls to select revision notes and edit, remove, or move them to another version.
- Added version-level editing for version numbers, dates, and optional manual notes.
- Updated the Home revision summary to display the new individual revision-note structure.

## V11.1 - 2026-07-18

- Fixed saved projects with blank GDTF fields by refreshing matched fixture rows from the current repository library before MVR export.
- Kept the current repository fixture library separate from the older fixture-library snapshot embedded in a saved project.
- Added an MVR processing pop-up with a countdown and automatic download when the completed file is ready.
- Removed the second-click step after repository GDTF files have loaded so MVR export completes from one button press.

## V11 - 2026-07-17

- Added repository-backed GDTF references to the fixture library, matched by manufacturer, fixture type, mode, and channel count.
- Added automatic loading of matched GDTF files from `gdtf/fixtures/` during MVR export.
- Embedded repository GDTFs directly into exported MVR files while keeping the full binary data out of localStorage.
- Retained manual GDTF upload and MVR export without GDTF data as fallback workflows.
- Added selective `description.xml` extraction so large GDTF model and texture assets are not inflated during metadata matching.
- Cleared repository GDTF memory when starting or opening another project to prevent stale cross-project file data.
- Removed the redundant `gdtf/json/` fixture-library mirror so `json/fixtures/` is the single authoritative source.
- Losslessly recompressed the Maverick Storm 1 Flex GDTF below GitHub's browser-upload limit without removing fixture assets or metadata.
- Published the verified Chauvet batch: Color Strike M, COLORado PXL Curve 12, COLORado PXL Curve 5, Maverick Storm 1 Beam, Maverick Storm 1 Flex, and Rogue Outcast 1 BeamWash.
- Verified the resulting MVR fixture patch and embedded GDTFs load successfully in grandMA3.

## V10.9 - 2026-07-17

- Fixed large manual GDTF uploads exceeding browser localStorage by keeping full GDTF data in memory and project downloads while saving only lightweight GDTF metadata locally.
- Updated MVR export warnings to distinguish unmatched GDTFs from matched GDTFs whose full file data needs re-uploading before export.

## V10.8 - 2026-07-17

- Strengthened GDTF matching after manual upload by scoring Fixture Type, Mode name, and channel-count matches so GDTF Share naming differences do not leave valid uploads marked as missing.

## V10.7 - 2026-07-17

- Improved manual GDTF upload matching so stored GDTF files link to patch rows by Fixture Type and Mode, including compatible mode names and matching channel counts.

## V10.6 - 2026-07-17

- Grouped MVR missing-GDTF export warnings by Fixture Type and Mode instead of listing every affected Fix ID.

## V10.5 - 2026-07-17

- Replaced the MVR export warning confirm dialog with an in-app warning modal that offers Add GDTF File, Open GDTF Share, and Export Without GDTF Data actions.
- Added an explicit MVR export path that omits embedded GDTF data when the user chooses to continue without GDTF files.

## V10.4 - 2026-07-17

- Kept imported GDTFSpec and GDTFMode data as background metadata by hiding those fields from the patch import preview and user mapping dropdowns while retaining them for MVR export.

## V10.3 - 2026-07-17

- Tightened patch import header auto-mapping so GDTF Mode maps to the GDTF metadata field instead of the normal fixture mode field.
- Changed MVR patch import so fixture type, mode, channel count, watts, and weight are matched back to the Lampy fixture library while preserving the original imported GDTFSpec and GDTFMode for MVR export.
- Improved imported mode matching to prefer exact mode names, compatible partial names, and matching channel counts before falling back to the first library mode.

## V10.2 - 2026-07-17

- Fixed MVR imports so original GDTFSpec and GDTFMode data are retained on fixture patch rows instead of being replaced by fixture-library default matches.
- Updated MVR export to prefer stored imported GDTF references and carry them through comparison merge, overwrite, and master-patch actions.
- Corrected embedded GDTF channel counting to use the highest DMX offset in each mode, preserving modes such as 33Ch correctly.

## V10.1 - 2026-07-17

- Fixed MVR imports that encode DMX as absolute address values so universe and address fields are restored correctly, and ignored placeholder fixtures with no real ID or address.

## V10 - 2026-07-17

- Updated console card image sizing so console images render at 200px wide, full image-container height, and object-fit contain.
- Added Fixture Patch MVR import support that reads GeneralSceneDescription.xml and imports fixture ID, fixture type, mode, universe/address, position, manufacturer, and channel count.
- Added embedded GDTF preservation from imported MVR files with project storage for GDTF files and GDTF match metadata.
- Added manual GDTF upload from the Fixture Patch export modal with automatic matching to current patch rows.
- Added Fixture Patch Export to MVR with GeneralSceneDescription.xml generation, matched embedded GDTF files, and pre-export validation warnings for missing addressing, invalid addresses, missing modes, missing GDTFs, duplicate Fix IDs, and duplicate DMX ranges.

## V9.14 - 2026-07-17

- Extended the Fixture Patch comparison floating action bar to selected row actions as well as selected column/cell actions.

## V9.13 - 2026-07-17

- Changed the Fixture Patch comparison selected-cell action bar from sticky to fixed positioning so Merge, Ignore, Overwrite Rows, and Clear Selection remain visible while scrolling the patch sheet.

## V9.12 - 2026-07-17

- Made the Fixture Patch comparison selected-cell action bar sticky while scrolling so Merge, Ignore, Overwrite Rows, and Clear Selection remain available.

## V9.11 - 2026-07-17

- Split Fixture Patch manual fixture matching into Manufacture and Fixture Type selectors.
- Added search fields for manual match manufacture and fixture type filtering.

## V9.10 - 2026-07-17

- Linked Fixture Patch comparison merges for Mode and Channel Count so merging either field updates both values from the imported patch.

## V9.9 - 2026-07-17

- Scoped Fixture Patch comparison column-header selection to the fixture type table that was clicked.

## V9.8 - 2026-07-17

- Added Fixture Patch comparison column selection by clicking changed column headers.
- Added selected-cell bulk actions for Merge, Ignore, and Overwrite Rows, with undo support.

## V9.7 - 2026-07-17

- Added an Undo control to Fixture Patch comparison mode that lists the last six review actions and restores the selected previous patch state.

## V9.6 - 2026-07-17

- Hid the Fixture Patch tab strip when the project only has the master patch sheet and no imported comparison patch tabs.

## V9.5 - 2026-07-17

- Updated README.md into a useful GitHub project landing page with live app link, workflow overview, source structure, reference data notes, deployment notes, and development rules.

## V9.4 - 2026-07-16

- Added a Fixture Patch comparison filter to show only imported patch lines with differences.
- Added multi-line selection and bulk review actions for imported patch changes.
- Added a side-by-side comparison view for difference-filtered imported patches.

## V9.3 - 2026-07-16

- Added a Delete Patch button to the Fixture Patch comparison banner for imported patch tabs.

## V9.2 - 2026-07-16

- Updated imported Fixture Patch comparisons so changed existing fixtures highlight only the cells that differ from the master patch.
- Added hover comparison text on highlighted cells showing the master patch value.
- Added click-to-review actions on highlighted cells for Merge, Ignore, or Overwrite.

## V9.1 - 2026-07-16

- Added .xlsm support to Fixture Patch imports.
- Added workbook sheet selection before mapping patch columns for multi-sheet Excel imports.

## V9 - 2026-07-16

- Added Fixture Patch import choices for CSV/Excel and .MVR files.
- Imported patches are now named and opened as comparison tabs when a master patch already exists.
- Added highlighted review states for new, changed, and removed patch rows with actions to add, merge, ignore, overwrite, or remove changes.
- Added a Make Master Patch action for imported patch tabs and persisted comparison tabs in project files.

## V8.28 - 2026-07-16

- Updated two-colour Control/Network position strips to render on a white base with both selected colours shown as diagonal stripe bands.
- Fixed malformed network expansion reference JSON so the Pathport VIA 12 entry can load correctly.

## V8.27 - 2026-07-16

- Updated Control/Network position strips so single-colour positions render as white cards with diagonal colour stripes instead of solid colour blocks.

## V8.26 - 2026-07-16

- Updated the Power Calculations PDF renderer to use the current supply and distro phase summary card proportions, preventing overlapping cards in downloaded PDFs.
- Made the stable direct Power Calculations PDF renderer primary after browser testing showed styled canvas capture is blocked by canvas security.

## V8.25 - 2026-07-16

- Updated Power Calculations PDF download to capture the styled export preview pages so downloaded PDFs match the preview formatting.
- Kept the direct vector Power PDF renderer as a fallback only if preview capture fails.

## V8.24 - 2026-07-16

- Updated Home stats cards to use the requested flex layout, wider spacing, and fixed 200px card width.

## V8.23 - 2026-07-16

- Rebuilt the Power Calculations PDF download to generate a direct vector PDF from power sheet data instead of screenshotting the preview.
- Kept supply and distro phase totals plus power table data in the exported PDF while avoiding the browser SVG capture failure.

## V8.22 - 2026-07-16

- Updated the Power Calculations summary layout with Supply Phase Totals and Distro Phase Totals headings.
- Added divider spacing around the power supply and distro phase total sections.

## V8.21 - 2026-07-16

- Fixed Power Calculations PDF export by making the shared preview capture XML-safe for HTML void tags used in phase total cards.

## V8.20 - 2026-07-16

- Updated all visible Export toolbar buttons to use the green primary button styling.
- Moved the Fixture Patch Export button before Position Summary in the Fixture Patch toolbar.

## V8.19 - 2026-07-16

- Updated the README to document the current GitHub Pages source structure.
- Added a keep file for the `images/NPU` asset folder.
- Clarified that rollback tracking lives in `CHANGELOG.md` rather than a published versions folder.

## V8.18 - 2026-07-16

- Updated the Fixture Patch Export button to use the green primary button styling.

## V8.17 - 2026-07-16

- Added an Export button after + Supply in Power Calculations.
- Added a Power Calculations export preview modal with paper size, orientation, zoom controls, and Export to PDF.
- Corrected the internal app version constant so project downloads match the displayed app version.

## V8.16 - 2026-07-16

- Updated the app footer to show the fixed Lampy Paperwork Webapp copyright line.
- Kept the footer text fixed across tab changes instead of replacing it with per-tab help text.

## V8.15 - 2026-07-16

- Added the Distro tab selector to the Rear Labels tab so it matches the other Distro Labels views.
- Added an Export button to the Distro Labels navigation after Label Format.
- Added an Export to PDF button to the Export Layout preview modal using the existing preview pages as the PDF source.

## V8.14 - 2026-07-16

- Updated the source `.distroPreviewSection` rule to the requested margin, white background, auto overflow, and scroll offset.
- Removed the duplicate later `.distroPreviewSection` override so the section styling is controlled from one rule.

## V8.13 - 2026-07-16

- Updated Distro Preview sections to use the requested margin, white background, auto overflow, and scroll offset.
- Updated Socapex blocks inside preview windows with the requested left border, left padding, and removed right divider width.
- Fixed the Distro Settings side pane so internal button clicks stay inside the pane instead of closing it.

## V8.12 - 2026-07-16

- Updated the Distro Labels sub-navigation border to the requested 2.2px red divider.
- Checked the pasted generated Distro Labels markup against the current renderer; no markup changes were required for the nav structure.

## V8.11 - 2026-07-16

- Fixed Position Summary colour clearing so blank and No Colour fields are no longer normalized back to White by the global colour handler.
- Marked Position editor colour fields as blank-allowed so cleared colours propagate through patch rows and linked labels correctly.
- Updated blank Position Summary colour cells to render as empty dashed cells instead of white swatches.

## V8.10 - 2026-07-16

- Added a `noColour` reference block to `json/colour_reference_template.json` for the No Colour option and aliases.
- Wired No Colour handling to the colour reference metadata so cleared position colours remain blank instead of rendering as White.
- Fixed the Home Position Summary and Position editor to treat cleared colours and No Colour selections as empty colour fields.

## V8.9 - 2026-07-16

- Fixed the Distro Settings Colour 3 toggle so it only shows or hides the Socapex way table Colour 3 column.
- Kept the main Socapex colour controls fixed to Colour 1, Colour 2, Colour 3, and Remove.
- Added explicit two-colour and three-colour Socapex way table layouts so columns resize cleanly when Colour 3 is hidden or shown.

## V8.8 - 2026-07-16

- Fixed the Distro Settings Colour 3 toggle so it only shows or hides the Socapex way table Colour 3 column.
- Added the first pass of separate Socapex way table column widths for two-colour and three-colour table layouts.

## V8.7 - 2026-07-16

- Cleaned up Distro Labels Table View by removing the distro meta panel, the Socapex Labels section title, and the Socapex Colour title line.
- Made the Table View Colour 3 column hidden by default and opt-in per distro from the Distro Settings side pane.
- Tightened Socapex Table View colour controls, override buttons, headers, and column sizing so two cards can fit on a row.
- Updated distro heading spacing and the black Edit button sizing.
- Removed the obsolete cleanup report source and updated the README deploy structure to match the current JSON and image folders.
- Removed the old `published_versions` path fallback from live reference loading.

## V8.6 - 2026-07-16

- Updated Power Supply cards to 449px wide with 427px inner headers.
- Updated Distro Phase Total cards to 449px wide and arranged them in a three-column 460px grid with 15px gaps.
- Reduced the Power Supply summary minimum width to 147px.

## V8.5 - 2026-07-14

- Added Previous and Next navigation to the Distro Settings side pane.
- Moved the Distro side-pane Remove Distro button below the editor options and applied the requested compact black-border styling.
- Constrained Distro Phase Total cards to two cards per row.
- Improved Console/NPU image loading by preloading reference images, prioritising add-menu previews, and lazy-loading card images.
- Changed the Socapex way editor colour controls to a single three-column row.
- Added Colour 3 to Distro Labels Table View for Socapex, Aux, and Output tables.
- Changed Table View colour override controls from checkboxes to buttons.

## V8.4 - 2026-07-14

- Added a `No Colour` option to the shared colour picker list so colour fields can be cleared from the menu.

## V8.3 - 2026-07-14

- Changed Power Calculations distro tabs to use an `Edit` button that opens distro settings in the right-side editor pane.
- Kept `+ Distro` focused on the add-distro modal instead of exposing existing distro editing controls.
- Added the Remove Distro action to the distro side-pane editor.
- Restyled supply and distro phase summary cards to the requested compact 510px layout.
- Moved Console and NPU add-menu image previews beside their device dropdowns.
- Added Col 3 colour fields to Socapex, way, Aux, and Output label editor panes.

## V8.2 - 2026-07-14

- Reduced Power Calculations Socapex name input text to 20px for the requested table display size.

## V8.1 - 2026-07-14

- Fixed Fixture Patch picker lists so selecting a manufacturer or fixture no longer jumps the list back to the top.
- Changed `+ Distro` to immediately create and show a new distro setup card with JSON options loaded.
- Updated additional distro creation so the add modal shows only the new distro instead of the current existing distro.
- Made the Power Calculations distro settings gear clearer with visible `Settings` text.
- Restyled distro phase total cards to match the compact supply phase total card layout and removed the recommended supply bubble.
- Changed `Show Watts` in Power Calculations from a checkbox to a button.
- Restored Console/NPU add flows to a floating modal while keeping card/image edits in the right-side editor pane.
- Added Console/NPU image previews inside the add/edit menu when a device is selected.
- Added third-colour support to linked distro label stripe rendering from Position Summary data.
- Updated Control/Network position strip styling to match the requested PDF position stripe spacing.

## V8.0 - 2026-07-14

- Promoted the validated V8 cleanup build to the working stable `index.html`.
- Removed verified unused JavaScript, including the old distro Excel-template helpers and unused legacy encrypted-project writer.
- Fixed NPU reference image paths to match the case-sensitive GitHub Pages filenames.
- Removed macOS `.DS_Store` files from the deploy tree.

## V7.45 - 2026-07-14

- Removed standalone Power Supply phase total cards now that supply totals are embedded in the supply cards.
- Added automatic Power Supply creation when the first distro is added.
- Automatically assigns additional new distros to the existing Power Supply.
- Added a warning when any Power Supply phase exceeds 360.01 A.

## V7.44 - 2026-07-14

- Updated Power Supply card width to 510px with a 485px inner header.
- Increased the Power Supply card name text to 20px.

## V7.43 - 2026-07-14

- Updated Power Supply cards to render at 600px wide with a 1.2px black border.
- Applied the same 1.2px black border treatment to Power Calculations phase total blocks.

## V7.42 - 2026-07-14

- Adjusted Power Supply card phase totals layout to the requested 50px header and 280px totals block.

## V7.41 - 2026-07-14

- Updated Power Supply card phase totals to use the established styled Phase 1, Phase 2, and Phase 3 blocks.

## V7.40 - 2026-07-14

- Added compact phase totals directly into each Power Supply card while preserving the existing card height.
- Kept the standalone supply phase total cards in place for visual comparison.

## V7.39 - 2026-07-14

- Added a phase total card for every Power Supply.
- Updated supply phase total card headers to use the supply name.
- Removed recommended supply output from supply phase total cards.

## V7.38 - 2026-07-14

- Simplified Power Supply cards to compact clickable summaries.
- Moved Power Supply editing controls into a right-side editor pane with Previous and Next navigation.
- Updated distro phase total cards to use the distro name instead of `Selected Distro Phase Totals`.

## V7.37 - 2026-07-14

- Tightened Power Calculations supply list spacing.
- Updated Power Phase Summary cards with compact vertical padding and smaller recommended supply blocks.

## V7.36 - 2026-07-14

- Updated Power Calculations phase summaries to show every distro phase totals card in distro order.
- Kept the Supply Phase Totals card last in the phase summary row.

## V7.35 - 2026-07-14

- Moved Power Supply cards above the Power Phase Summary cards.
- Updated Power Supply cards to display in one horizontal row together.

## V7.34 - 2026-07-14

- Updated all Power Phase Summary cards to the compact 338px layout with 300px phase totals and 98px centered phase blocks.
- Centered the recommended supply block inside Power Phase Summary cards.

## V7.33 - 2026-07-13

- Locked Power Calculations table layout so Fix Type cells stay constrained instead of widening the table.
- Set Power Calculations Fix Type text to shrink between 16px and 12px inside its fixed cell.
- Shortened the Amps column header to `Amps` and reduced the column width to 90px.
- Fixed Power Phase Summary card and phase total widths to the requested dimensions.

## V7.32 - 2026-07-13

- Set the `Fixtures Not Added` side-pane table headers to 16px and body cells to 14px.
- Added a `Keep Visible` toggle so the fixtures side pane can stay open while editing Power Calculations.
- Changed duplicate Fix ID highlighting in Power Calculations to yellow background with red text.
- Added auto-shrink handling for Power Calculations Fix Type cell text that would otherwise overflow.

## V7.31 - 2026-07-13

- Updated the Power Calculations fixtures side pane title, pane sizing, body sizing, and table column widths to match the latest layout.

## V7.30 - 2026-07-13

- Set the Power Calculations `Fixtures` side pane to a fixed 501px width with 14px body text.
- Added a Position column to the unassigned fixtures list.

## V7.29 - 2026-07-13

- Fixed the Power Calculations `Fixtures` side pane so it renders the unassigned fixture list when opened.
- Added a defensive fixture name fallback in the `Fixtures` side pane Type column.

## V7.28 - 2026-07-13

- Added duplicate Fix ID validation to Power Calculations, using the same error styling as missing Fix IDs.
- Moved the `+ Supply` action into the Power Calculations toolbar next to `+ Distro`.
- Added a `Fixtures` side pane in Power Calculations that lists patched Fix IDs and fixture types still missing from the power sheet.

## V7.27 - 2026-07-13

- Added a custom Name field to Console entries and displayed it above the console model on cards.
- Added the selected device model subtitle under the Console/NPU side-pane editor title.
- Updated Console/NPU editor Previous and Next navigation so it moves through consoles and NPUs as one continuous list.
- Updated DMX Port card table headers to match the editor field labels.
- Removed parameter chip rows from Console and NPU cards.
- Added current grandMA2 Mode 2 software versions to Full-Size, Light, and onPC Command Wing console references.

## V7.26 - 2026-07-13

- Changed the Console/NPU add-edit form from a floating modal to a right-side editor pane.
- Added Previous and Next navigation when editing Console and NPU cards.
- Made Console/NPU card images open the matching editor.
- Added six DMX Port fields to Console and NPU entries, with populated ports displayed as a 2-row, 6-column table on device cards.

## V7.25 - 2026-07-13

- Updated Control/Network position strips to use the PDF Position Summary stripe-fill and outlined serif text styling while preserving the existing 700px by 60px card strip size.

## V7.24 - 2026-07-13

- Restyled Control/Network position colour strips to match the Position Summary table styling.
- Updated NPU cards so custom names appear above the NPU reference title.
- Added outside-click and Escape-key closing for the Console/NPU modal.

## V7.23 - 2026-07-13

- Added Console role selection to the Add/Edit Console modal.
- Added Location fields to Console and NPU entries, with matching Position Summary colours shown as a 700px by 60px strip on cards.
- Added editable NPU card names.
- Updated Control/Network parameter totals to only show active modes with parameters and center-align the summary.
- Updated Console and NPU cards so the Master console software version displays across all control devices.

## V7.22 - 2026-07-13

- Added a selected Software Version field to Console entries.
- Made the Master console role unique and sync compatible Backup console software versions to match the Master.

## V7.21 - 2026-07-13

- Added Master and Backup role buttons to Console cards, with the selected role saved in project data.

## V7.20 - 2026-07-13

- Added grandMA3 software version data to console cards, showing each latest release as a Mode 3 version with the matching Mode 2 version in brackets.

## V7.19 - 2026-07-13

- Removed the Control/Network reference console count from the Consoles toolbar.
- Split the Control/Network available parameter summary into separate Mode 2 and Mode 3 totals.

## V7.18 - 2026-07-13

- Fixed NPU image URLs to match the lowercase filenames served by GitHub Pages.

## V7.17 - 2026-07-13

- Updated the Control/Network parameters available summary to use red, larger, underlined text.

## V7.16 - 2026-07-13

- Updated Console and NPU cards with larger bold titles and clearer mode metadata styling.
- Added quantity fields when adding new Console or NPU entries so multiple matching cards can be created at once.

## V7.15 - 2026-07-13

- Fixed Console/NPU card image resolution so current JSON reference images override stale saved image paths.
- Removed empty image frames from Console/NPU cards when no image source is available.

## V7.14 - 2026-07-13

- Added local NPU image assets under the GitHub Pages `images/NPU` path used by the NPU reference JSON.
- Corrected the duplicate NPU reference ID so `grandMA3 NPU XL` uses its own `ma-npu-xl` identifier.

## V7.13 - 2026-07-13

- Removed the generated placeholder graphic from Console and NPU card image frames.
- Moved Console and NPU card action buttons below the image in the right-side card column.

## V7.12 - 2026-07-13

- Updated Console and NPU card image frames to use the blue border styling and no dark background.
- Anchored Console and NPU card action buttons to the bottom-right of each card.

## V7.11 - 2026-07-13

- Moved Console and NPU card images to the right side of each Control/Network card.
- Set Control/Network card images to a fixed 200px presentation on desktop with a responsive fallback on smaller screens.

## V7.10 - 2026-07-13

- Updated console reference image paths to load from the app's GitHub Pages `images/consoles` folder instead of external MA image URLs.

## V7.9 - 2026-07-13

- Fixed Console and NPU card images so they load behind the placeholder and reveal once the image has finished loading.
- Added repository image folders for GitHub Pages-hosted console and NPU image assets.

## V7.8 - 2026-07-13

- Added image panels to Console and NPU cards in the Control/Network tab.
- Added support for optional `image` or `imageUrl` fields in console and NPU JSON references, with built-in placeholders when no image is provided.

## V7.7 - 2026-07-11

- Matched the Fixture Patch `Export to Excel` button styling to `Export to PDF`.
- Grouped the Fixture Patch PDF and Excel export buttons on the same row in the export preview.

## V7.6 - 2026-07-11

- Changed Fixture Patch Excel export colour columns to output colour names instead of stored hex values.

## V7.5 - 2026-07-11

- Renamed the Fixture Patch toolbar export button to `Export`.
- Changed the Fixture Patch export preview to offer separate `Export to PDF` and `Export to Excel` actions.
- Added a Fixture Patch Excel export using the currently visible patch columns and fixture type grouping.

## V7.4 - 2026-07-11

- Changed Fixture Patch PDF preview/export pagination so each fixture type starts on a new page.

## V7.3 - 2026-07-11

- Enlarged the DMX universe side-pane chart for better readability.
- Allowed occupied DMX chart cells to wrap repeated FIX ID and fixture name text across patched address ranges.

## V7.2 - 2026-07-11

- Changed the DMX universe side-pane chart to display 20 channels per row.
- Added patched FIX ID and fixture type detail to occupied DMX chart cells.

## V7.1 - 2026-07-11

- Changed the DMX universe detail pane to show available addresses as a numbered 1-512 grid with free and used address states.

## V7 - 2026-07-11

- Added DMX universe progress bars to the Home tab summary based on occupied addresses out of 512.
- Changed Home DMX universe rows into clickable summaries that open a right-side universe detail pane.
- Added universe detail pane tables for patched fixtures and available address visibility.
- Added a bulk universe renumber action to move all fixtures from one universe to another while preserving addresses.

## V6.20 - 2026-07-11

- Adjusted Power Calculations table Socapex name column sizing and typography.
- Increased the Power Calculations fixture type column width.

## V6.19 - 2026-07-11

- Changed the Fixture Patch `Show/Hide Columns` control to open a right-side pane instead of a floating modal.
- Kept the column toggles live-updating the Fixture Patch sheet and PDF preview.
- Made closing the Fixture Patch PDF preview also close the column side pane.

## V6.18 - 2026-07-11

- Renamed the Fixture Patch manufacturer manifest from `json/fixture_patch_reference.json` to `json/fixture_library_manifest.json`.
- Updated the app loader, in-app reference hint, and deployment docs to use the clearer manifest filename.

## V6.17 - 2026-07-11

- Split the Fixture Patch reference library into one JSON file per manufacturer under `json/fixtures/`.
- Changed `json/fixture_patch_reference.json` into a manifest that lists the manufacturer fixture files.
- Updated the Fixture Patch reference loader to fetch and merge manufacturer files while preserving mode, weight, and wattage data.
- Improved JSON reference URL fallback handling so nested JSON paths work on local servers and GitHub Pages.

## V6.16 - 2026-07-10

- Made Table View Socapex remove buttons use 900 font weight.
- Standardised Table View Aux and Output title rows and remove buttons to the requested fixed sizing.
- Treated legacy stored white values as blank in Table View Aux and Output colour fields so empty labels no longer display `White`.

## V6.15 - 2026-07-10

- Updated Fixture Patch group titles to display `Manufacturer ~ Fixture ~ Mode (Channel count)` on the sheet and PDF preview.
- Added a `Show/Hide Columns` control directly inside the Fixture Patch PDF preview.
- Made Fixture Patch column visibility changes refresh the PDF preview immediately.
- Fixed rear label side-pane B/I/U/Outline buttons so they update the selected rear label text formatting.

## V6.14 - 2026-07-10

- Matched Aux Outlet and Output colour behaviour to Socapex labels so blank Colour 1 and Colour 2 fields stay blank instead of displaying `White`.
- Updated Table View Aux and Output colour edits to refresh label previews immediately.
- Changed rear label B/I/U/Outline controls to use the same pressed-button styling as the Socapex editor.
- Added previous/next navigation to rear Socapex, rear Aux, and rear Output side-pane editors.

## V6.13 - 2026-07-10

- Fixed V6.12 startup so removed modal markup can no longer stop `attachEvents()` and block JSON reference loading.
- Confirmed local JSON startup loads distro, supply, fixture patch, lighting vendor, console, network, NPU, walkthrough, welcome, and colour reference files.
- Removed stale rear-label editor close wiring left over after rear labels moved into the side-pane editor.

## V6.12 - 2026-07-10

- Removed the password prompt from project download and open workflows.
- Changed new `.lampy` project downloads to a passwordless packaged project format with checksum validation.
- Kept legacy encrypted `.lampy` project import support for files created by V6.10.

## V6.11 - 2026-07-10

- Moved Aux Outlet and Output front-label editing into the right-side editor pane.
- Removed the front-view inline Aux and Output editor blocks so the label sheet stays label-focused.
- Routed rear Socapex, Aux, and Output label formatting through the right-side editor pane instead of the rear modal.
- Added previous/next navigation for individual Aux and Output label pane editing.

## V6.10 - 2026-07-10

- Changed project downloads from plain editable JSON to password-encrypted `.lampy` project files using browser Web Crypto.
- Added password-based encrypted project import while keeping legacy JSON project imports available.
- Updated project file input support to accept `.lampy` files.

## V6.9 - 2026-07-10

- Hid the header `+ Distro` quick action on the Power Calculations tab so only the Power Calculations toolbar button remains visible.

## V6.8 - 2026-07-10

- Added `< Previous` and `Next >` navigation to the Front RCBO Socapex side-pane editor.
- Removed obsolete Label Settings cards for fixture text defaults and new/fill colour defaults.
- Moved removed text-default dependencies onto safe Label Format fallbacks and made missing/new colour data stay blank by default.

## V6.7 - 2026-07-10

- Preserved blank Socapex Colour 1 and Colour 2 values through render, reload, and rear-label preview paths instead of falling back to `White`.
- Scoped the Front RCBO side-pane Socapex B/I/U and font controls to the selected Socapex only.
- Added Socapex-level front text format storage so unchanged ways inherit their own Socapex editor format before falling back to the global front label defaults.

## V6.6 - 2026-07-10

- Added a session-only `Don't Show Me Again` option to the power-calculation warning.
- Cleared linked Fixture Type and colour data when a Table View or side-pane Fix ID no longer exists in the Fixture Patch.
- Preserved empty Fixture Patch Colour 2 values during Fix ID autofill instead of copying Colour 1.
- Added a prompt to optionally update the Fixture Patch row when linked label colours are changed in Table View or the Front RCBO side pane.

## V6.5 - 2026-07-10

- Applied side-pane blank-colour behaviour to Table View colour cells so blanks stay blank instead of displaying `White`.
- Made blank Table View Colour 2 fields turn Colour 2 off.
- Made Socapex way colour overrides drop back to the Socapex master colours when both way colour fields are blank.
- Added a power-calculation warning when Fix ID or Fixture Type is edited from Table View or the Front RCBO side pane.

## V6.4 - 2026-07-10

- Added `Socapex Name` helper text above the Front RCBO side-pane Socapex name field.
- Reduced side-pane way title text to 18px.
- Matched Table View Fix ID behavior in the side-pane editor so known patch IDs auto-fill Fixture Type and label colours.

## V6.3 - 2026-07-10

- Fixed Front RCBO side-pane colour inputs so typed letters can be deleted and edited without immediately committing to a colour.
- Changed colour fields to commit colour values only when a valid colour is selected or entered.
- Removed the large duplicate `Socapex Editor` title cell from the side-pane Socapex editor body.
- Updated individual way editor headers to show `Socapex Name - Way x`.

## V6.2 - 2026-07-10

- Split Front RCBO side-pane way text formatting so Fix ID and Fixture Type columns can be formatted independently.
- Made colour fields open the full colour list on focus while preserving typed filtering.
- Allowed blank side-pane Colour 1 and Colour 2 fields to stay empty instead of displaying `White`.
- Made clearing Colour 2 turn Colour 2 off for the selected way or Socapex.
- Preserved explicit blank colour values when loading saved project data.

## V6.1 - 2026-07-10

- Removed inline Socapex editor blocks from the Front RCBO Labels sheet so the view displays labels only.
- Added a right-side Front RCBO editor pane that opens from Socapex headers for full Socapex editing.
- Added way-level side-pane editing when clicking an individual front label, with `< Previous` and `Next >` navigation between ways.
- Added side-pane close behaviour for Escape, pane close button, app-background clicks, and switching away from Front RCBO Labels.
- Reworked the side-pane editor layout to match the supplied table-style Socapex Editor and Way section structure.
- Added italic support for per-way front label formatting alongside bold and underline.
- Kept duplicated way controls in the side pane synchronised and made the title-section Col 2 selector enable Colour 2 automatically.
- Reduced the side-pane editor control sizing to fit the pane cleanly while preserving the supplied table layout.
- Replaced B/I/U checkbox controls in the side pane with compact word-processor-style toggle buttons.

## V5.12 - 2026-07-10

- Fixed Table View colour cells so every visible colour field can receive focus and open the shared colour list without refreshing the browser tab.
- Made Table View Colour 2 selections automatically enable the relevant Colour 2 state when chosen from the colour list.
- Set the Power Calculations table Amps column header text to black so it remains visible.

## V5.11 - 2026-07-10

- Updated Table View Socapex colour controls across all Socapex cards with wider swatches, wider colour fields, and a fixed-width remove button.
- Shortened the Socapex colour toggle label to `Col 2 On` to keep the master colour row compact.

## V5.10 - 2026-07-10

- Reordered JSON reference fallback URLs so local and project-relative `/json/` files are requested before obsolete root-level paths.
- Preserved the production GitHub Pages `/Lampy-Paperwork/` path fallback for backwards-compatible hosted loading.

## V5.9 - 2026-07-10

- Standardised the Table View grid so Socapex, Aux, and Output table cards use a consistent fixed card width and spacing.
- Added explicit table column groups for Table View cards to keep headers, inputs, colour fields, and override columns aligned.
- Constrained Table View colour inputs to their cells so colour fields no longer change the card width or grid layout.

## V5.8 - 2026-07-08

- Updated the Home tab stats to remove Front/Rear/Total label counts.
- Added Console and Parameters stats to the Home tab, with NPU stats shown only when NPUs exist in the project.
- Made Home panels collapsible and expandable.
- Added a Console / Network Summary Home panel listing added consoles and NPUs with modes, protocols, and IP addresses.
- Moved Revision Summary to the bottom of the Home panel grid.
- Normalised comma-formatted console parameter counts in `json/console_reference.json` to valid JSON numbers.

## V5.7 - 2026-07-08

- Removed duplicated `Parameters in Mode X` display labels from `json/npu_reference.json`.
- Kept NPU mode `parameterCount` values for parameter-total calculations.

## V5.6 - 2026-07-08

- Removed duplicated `Parameters in Mode X` display labels from `json/console_reference.json`.
- Kept console mode `parameterCount` values for calculations while hiding internal count keys from the parameter details panel.

## V5.5 - 2026-07-08

- Changed Control/Network parameter totals so consoles contribute only the single highest console parameter count for the selected console modes.
- Added `+ NPU` to the Consoles tab for adding parameter-expanding processing units.
- Added `json/npu_reference.json` as the dedicated NPU/processing-unit reference source.
- Migrated saved processing-unit data from the previous `expansionUnits` field into `npus` for backwards compatibility.
- Removed the `+ Expansion Unit` workflow from the Network Equipment tab.
- Restored Network Equipment as a reference-only tab for switches, DMX nodes, ETC, and other network hardware.

## V5.4 - 2026-07-08

- Fixed `json/console_reference.json` so it is valid JSON again.
- Removed duplicate console reference entries and kept one clean entry per console type.
- Normalised console IDs while preserving the Mode 2 and Mode 3 parameter counts from the broken reference file.

## V5.3 - 2026-07-08

- Promoted the safe cleanup draft into the main app.
- Removed the unused Control/Network modal-state variable and obsolete assignments.

## V5.2 - 2026-07-08

- Moved the Control/Network `Parameters Available -` total into the Consoles toolbar beside the console count and `+ Console` button.
- Removed the separate Control/Network parameter-total toolbar row.

## V5.1 - 2026-07-08

- Updated console reference JSON to include mode-specific parameter counts for Mode 2 and Mode 3.
- Added a Control/Network parameter total labelled `Parameters Available -`.
- Added project save/load support for Control/Network expansion units.
- Added a `+ Expansion Unit` workflow for adding MA Lighting processing units with software mode, IP address, and parameter-count preview.
- Updated network expansion reference JSON with editable MA Lighting processing unit entries.

## V5 - 2026-07-07

- Added a new top-level `Control/Network` tab after Power Calculations.
- Added `Consoles` and `Network Equipment` sub-tabs inside Control/Network.
- Added a `+ Console` workflow with console reference selection, software mode, two protocol selectors, and two IP address fields.
- Added project save/load support for Control/Network console data.
- Added `json/console_reference.json` for editable console, software mode, protocol, and parameter reference data.
- Added `json/network_expansion_reference.json` for editable network expansion equipment reference data.

## V4.27 - 2026-07-07

- Fixed colour-list selections in sheet-preview editors so selected colours reliably write back to the active editor field and trigger preview updates.

## V4.26 - 2026-07-07

- Changed Socapex, Aux, and Output editor Text Format font-size controls to use the same fixed dropdown options as the Front Label Format menu.

## V4.25 - 2026-07-07

- Resized per-way Socapex editor Override Colour 1 and Colour 2 fields so both stay contained within the fixed 223px Way card.

## V4.24 - 2026-07-07

- Fixed the Socapex Way editor cards at 223px wide so colour and text-format controls no longer change the editor layout.

## V4.23 - 2026-07-07

- Reduced the per-way Text Format colour fields in the Socapex editor to compact fixed widths so opening text formatting no longer stretches the way card layout.

## V4.22 - 2026-07-07

- Reduced RCBO per-way Override colour fields to fixed compact widths so Colour 1 and Colour 2 no longer stretch across the Socapex editor card.
- Moved the per-way Colour 2 toggle onto its own row inside the override controls to keep the colour fields aligned and small.

## V4.21 - 2026-07-07

- Fixed RCBO Socapex editor layout so enabling per-way Override colours no longer widens the editor cards or shifts the sheet preview.
- Constrained override Colour 1 and Colour 2 text fields to the compact editor sizing used before the typed colour-name controls.

## V4.20 - 2026-07-07

- Changed colour fields and colour summaries to display the first JSON colour name instead of stored hex values where a matching colour exists.
- Updated Position Summary, Fixture Patch colour cells, Fixture Patch quick options, and fixture-type colour edit fields to use shared colour-name display logic.
- Kept internal colour values normalised to hex for reliable rendering and exports while keeping user-facing fields readable.

## V4.19 - 2026-07-07

- Restored the Distro Label preview/editor layout by constraining typed colour controls to the compact footprint of the previous colour inputs.
- Replaced the native colour datalist with a custom colour menu so colour options can show their resolved background colour.
- Changed the colour menu to show only the first alias/name for each colour in `json/colour_reference_template.json` while keeping all aliases valid when typed manually.

## V4.18 - 2026-07-07

- Replaced all native browser colour pickers with typed colour fields backed by `json/colour_reference_template.json`.
- Added a shared colour reference datalist so colour fields can show approved colour names while still allowing typed input.
- Normalised typed colour aliases through the JSON colour resolver before applying label, position, and format colours.
- Kept colour fields styled as swatches so users can see the resolved colour without opening a colour picker.

## V4.17 - 2026-07-07

- Added rear-label-only font sizes from 34pt to 50pt in the rear label format controls.
- Made the rear label floating format dialog more transparent and removed its label text editor so it only controls formatting.
- Changed rear Socapex sheet previews and exports to show 4 Socapex labels per row.
- Loaded `/json/colour_reference_template.json` as the app colour alias source so named colours resolve to the exact hex values in the JSON file.

## V4.16 - 2026-07-07

- Added a Distro Labels `Label Format` menu with `Front Labels` and `Rear Labels` tabs.
- Added master text-format settings for front and rear labels: font, fixed font-size dropdown, bold, italic, underline, outline, and text colour.
- Defaulted master label text to Cochin, 16pt, black text, and outline on with automatic opposite-colour outline.
- Applied master front formatting to Socapex RCBO, Aux Outlet, and Output label text with shrink-to-fit retained.
- Applied master rear formatting to rear Socapex, Aux Outlet, and Output label text while preserving the click-to-edit rear label dialog.

## V4.15 - 2026-07-07

- Restored rear label colour backgrounds for Socapex, Aux, and Output rear label views while keeping rear label colour controls hidden.
- Replaced the large inline rear label formatting editors with a click-to-edit rear label formatting dialog.
- Wired rear label previews to refresh when related Socapex, Aux, or Output colour/text data changes.
- Removed the unused rear inline editor builder code.

## V4.14 - 2026-07-07

- Updated default label sizes: front Socapex/Aux labels stay 18mm x 34mm with 0.5mm spacing, front 3-phase output labels default to 72mm x 34mm, rear Socapex labels default to 70mm x 50mm, rear Aux output labels default to 85mm x 30mm with 5mm spacing, and rear 3-phase output labels default to 90mm x 60mm.
- Split front and rear output sizing so front output labels and rear output labels no longer share the same size variable.
- Added a settings migration so unchanged old label-size defaults update to the new V4.14 defaults while preserving obvious custom values.
- Added per-label rear text formatting for rear Socapex, rear Aux, and rear Output labels without exposing rear label colour controls.
- Syntax-checked `index.html` and validated all JSON files.

## V4.13 - 2026-07-01

- Fixed Fixture Patch format menu Bold, Italic, and Underline bubbles so they keep the same flex shape and sizing as the column header toggle bubbles.
- Syntax-checked `index.html`.

## V4.12 - 2026-07-01

- Updated the Fixture Patch format menu so Bold, Italic, and Underline bubbles match the compact column-toggle styling.
- Added Select All for Fixture Patch table-format column selection.
- Changed Fixture Patch format font-size controls to fixed dropdown sizes from 8 to 30.
- Expanded the Fixture Patch font-size summary to show B, I, and U style flags for each column.
- Syntax-checked `index.html`.

## V4.11 - 2026-07-01

- Fixed Fixture Patch PDF light-colour labels so black text is drawn cleanly without a white outline, improving Orange, Yellow, and Lavender readability.
- Browser/PDF-tested Fixture Patch colour labels and confirmed Orange renders as readable clean black text.

## V4.10 - 2026-07-01

- Reworked Fixture Patch PDF colour-label text rendering so labels stay centred while using normal filled text with a light offset outline for readability.
- Browser/PDF-tested colour-label readability and centring with Red, Orange, Yellow, Grey, Blue, Lavender, and Green.

## V4.9 - 2026-07-01

- Improved Fixture Patch PDF colour-label centring using measured browser canvas text widths.
- Browser/PDF-tested the colour-label layout.

## V4 - 2026-07-01

- Reworked the project into a lean GitHub Pages structure.
- Kept the app dependency-free with `index.html` and `/json/` reference files at the deploy root.
- Added `README.md`, `.nojekyll`, and `docs/cleanup-report.md`.
- Removed old local published-version archives from the live deploy tree.
