# Profile maintenance

GitHub displays [README.md](README.md) from the main branch. Its [animations](assets/motion) are self-contained SVGs. Projects, skills and contact links work without JavaScript. The diagrams illustrate a prototype and a sample emergency route. Neither shows live dispatch information.

## Edit the animations

The intro, ResQMine simulation, RoadSOS route and skills strip have compact variants for screens up to 620 px. Update both files in each pair. The CSS in each SVG respects the reader’s reduced motion preference. The main skills list is available even when the scrolling strip is paused.

- The intro uses vector lettering. The accent colour and orbit speed live in the SVG's gradients and style block.
- The [ResQMine mine view](assets/motion/mine-monitor.svg) and its [phone layout](assets/motion/mine-monitor-mobile.svg) run the same 12-second example. Zone 2 turns critical at 3 seconds, the mock SMS appears at 3.84 seconds and the baseline returns at 9.6 seconds. The static view shows the critical state. The four zones are schematic. The [sample alert](assets/zone-2.svg) explains the prototype’s [scoring rules](https://github.com/chandrashekharahirwar/ResQMine/blob/main/backend/src/services/riskEngine.js). No sensor connection or messaging service is used by the README.
- The RoadSOS map uses a nine-second loop. Keep the ambulance positions and the road path in sync.
- The skills strip repeats a group twice for a continuous loop. Update the CSS travel distance when changing the group's width.

[learning.svg](assets/motion/learning.svg) cycles through four topics. When updating a topic, match its character count to the steps in its animation, allow 9 units per character for the clip width and cursor travel, and update the accessible text in the README.

## Refresh activity

[Refresh contribution skyline and snake](https://github.com/chandrashekharahirwar/chandrashekharahirwar/actions/workflows/snake.yml) runs daily at 02:27 UTC (07:57 IST). It also runs after changes to the workflow or its renderer on `main`. To refresh manually, open that workflow, select **Run workflow**, then choose `main`.

The workflow uses the built-in GitHub token with `contents: write` to publish four generated SVGs to [output](https://github.com/chandrashekharahirwar/chandrashekharahirwar/tree/output). That branch is reserved for generated files. If a build fails before publication, the previous images remain available. GitHub may cache the rendered profile.

- [activity.mjs](.github/scripts/activity.mjs) draws animated desktop and mobile skylines from GitHub's contribution calendar. Each block represents one day. A taller building means more contributions on a logarithmic scale. The current streak can end yesterday until the first contribution today. Best streak and totals cover the period shown.
- Top languages are ranked by bytes across up to 100 recently updated public, non-fork repositories owned by the profile, using up to 10 languages per repository. This measures repository contents, not skill level.
- [Platane/snk](https://github.com/Platane/snk) creates the two contribution snakes before the renderer adds reduced motion support. [GitHub Pages Action](https://github.com/crazy-max/ghaction-github-pages) publishes the files. No separate Pages site or personal token is required.

Update the project descriptions, experience, event list and RoadSOS pull request count in README.md when they change.
