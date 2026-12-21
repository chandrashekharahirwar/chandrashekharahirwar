# Profile maintenance

GitHub displays [README.md](README.md) from the main branch. The profile uses Markdown and three small [animated SVGs](assets/motion). The waveform and project icons stay still when the reader prefers reduced motion. They illustrate the projects and do not display live data. Visitors can expand the event history and GitHub activity separately. The earlier illustrations in [assets](assets) are kept for reference and are not loaded by the profile.

## Refresh activity

[Refresh contribution skyline and snake](https://github.com/chandrashekharahirwar/chandrashekharahirwar/actions/workflows/snake.yml) runs daily at 02:27 UTC (07:57 IST). It also runs after changes to the workflow or its renderer on `main`. To refresh manually, open that workflow, select **Run workflow**, then choose `main`.

The workflow uses the built-in GitHub token with `contents: write` to publish four generated SVGs to [output](https://github.com/chandrashekharahirwar/chandrashekharahirwar/tree/output). That branch is reserved for generated files. If a build fails before publication, the previous images remain available. GitHub may cache the rendered profile.

- [activity.mjs](.github/scripts/activity.mjs) draws desktop and mobile skylines from GitHub's contribution calendar. Each block represents one day. A taller building means more contributions on a logarithmic scale. The current streak can end yesterday until the first contribution today. Best streak and totals cover the period shown.
- Top languages are ranked by bytes across up to 100 recently updated public, non-fork repositories owned by the profile, using up to 10 languages per repository. This measures repository contents, not skill level.
- [Platane/snk](https://github.com/Platane/snk) creates the two contribution snakes. [GitHub Pages Action](https://github.com/crazy-max/ghaction-github-pages) publishes the files. No separate Pages site or personal token is required.

Update the project descriptions, experience, event list and RoadSOS pull request count in README.md when they change.
