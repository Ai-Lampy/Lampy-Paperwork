# Lampy Paperwork V60

Lampy Paperwork prepares lighting, power, control, network, rack, label and truck-pack paperwork for live entertainment productions.

[Open Lampy Paperwork](https://ailampy.com/paperwork/).

V60 is the public release. The deployment publishes the complete app at `/paperwork/`. Repository changes do not go live until the manual GitHub Actions workflow succeeds.

## What's new in V60

- **Account** sits below **Menu** in the sidebar and opens a full page.
- Projects, Defaults & Templates and Account Details are available through the account portal.
- Verified-email sign-up collects name, company, phone, job role, county, country and referral source. Profile details remain separate from production contacts.
- Account saves detect competing edits and retain your entries if a save fails.

Online sign-in remains restricted to the approved owner. Public account registration and shared gig paperwork are not enabled. Other users can choose **Continue on this device** and use the app without signing in.

See [CHANGELOG.md](CHANGELOG.md) for the full release history.

## App features

- Import and edit fixture patches from CSV, Excel, XLSM and MVR files.
- Match fixtures to stored names, modes, channel counts, images, wattage and weight.
- Export patch, position, power, Fan Out, cable and label paperwork.
- Calculate distro and supply phase totals; manage Socapex assignments.
- Manage consoles, network devices, IP addresses, VLANs, ports and rack layouts.
- Plan truck loads using a case inventory, stacking, orientations, measurements and 2D/3D views.
- Manage production contacts, logos, revisions and PDF settings.
- Download portable `.lampy` project files and reopen them later.

## Projects, accounts and offline use

Device projects and account projects use browser storage. Account projects can sync to private Cloudflare R2 storage through the authenticated Worker API. The app distinguishes local saving from online sync and keeps recovery copies for conflicting edits.

Personal defaults and named templates are copied into new projects. Editing a template does not alter existing projects. Applying it to an existing project requires an explicit review, with Add/Replace choices and dependency checks.

After the app reports **App available offline**, its shell and fixture catalogues can reopen without a connection. Detailed fixture data and images are available offline after they have been opened. Sign-in and online sync require a connection. Download `.lampy` backups after meaningful changes; do not clear browser storage while unsynced work remains.

Signing out leaves saved copies on the device. Use account projects only on devices you trust.

## Fixture data and MVR

| Location | Contents |
| --- | --- |
| `json/fixture_library_manifest.json` | Manufacturer catalogue index |
| `json/fixtures/` | Fixture names, modes, loads, weights and asset links |
| `json/fixture-details/<manufacturer>/` | Stored detailed fixture definitions |
| `images/fixtures/<manufacturer>/` | Compressed fixture images |
| `json/fixture_image_manifest.json` | Image identities and checksums |

The app uses stored fixture data and images. Original library GDTF archives are not runtime dependencies and are not embedded in ordinary MVR exports. GDTFs attached to imported MVR files retain their bytes for export with the linked fixtures. Older project fixtures may need re-matching. The app displays fixture images, not gobo or colour-wheel galleries.

[Powered by GDTF](https://gdtf-share.com/) ![GDTF logo](https://gdtf-share.com/help/developers/gdtf_share_dev/gdtf_share_api_1/media/gdtf.svg)

## Repository contents

GitHub contains runtime source, assets, the account Worker, this README and the files required by the manual deployment checks. Build dependencies include tests, release metadata and validation tools; the website build excludes these from its runtime assets.

Supporting plans, deployment notes, maintenance-only tools, editable workbooks, backups and delivery ZIPs stay local. Their removal from GitHub does not remove your local copies.

## Deploy to GitHub Pages

1. Upload the release files to `main`.
2. In **Actions → Deploy Lampy Paperwork**, open **Run workflow**, leave `main` selected and click **Run workflow**.

The workflow reads the release version from the selected commit. It checks that the version in `index.html` matches `js/app-version.json` and records the verified version in the run summary. After the checks pass, it builds and publishes the site. Cloudflare Worker updates are a separate deployment.

The build must remain below **900 MB**. Never upload a generated `_site/` directory. Keep existing project storage and backups when changing releases.

## Validation

Install the pinned development dependencies, then run:

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run test:accounts
pnpm run test:accounts:runtime
node tests/display-regressions.cjs
node tests/release-regressions.cjs
node scripts/validate-release.cjs
python3 scripts/build_site.py /new/temporary/lampy-v60-site
```

Use a new build directory outside the project. The Worker/R2 runtime test uses temporary local storage and a synthetic verified identity; it does not prove live Cloudflare sign-in. Browser checks require explicit authorisation. Native Safari and live offline/reconnection acceptance remain separate checks.

## Feedback

Report bugs, missing fixtures and feature requests in the [issue tracker](https://github.com/Ai-Lampy/Lampy-Paperwork/issues).
