# Profile maintenance

The public profile reads [README.md](README.md) from `main`. The illustrations in [assets](assets) are original SVGs. Their motion is CSS only, with a static view for readers who prefer reduced motion. The banner and activity card each have a compact version for small screens.

## Refresh activity

[Refresh contribution skyline and snake](https://github.com/chandrashekharahirwar/chandrashekharahirwar/actions/workflows/snake.yml) runs daily at 02:27 UTC (07:57 IST). It also runs after changes to the workflow or its renderer on `main`. To refresh manually, open that workflow, select **Run workflow**, then choose `main`.

The workflow uses the built-in GitHub token with `contents: write` to publish four generated SVGs to [output](https://github.com/chandrashekharahirwar/chandrashekharahirwar/tree/output). That branch is reserved for generated files. If a build fails before publication, the previous images remain available. GitHub may cache the rendered profile.

- [activity.mjs](.github/scripts/activity.mjs) draws desktop and mobile skylines from GitHub's contribution calendar. Each block represents one day. A taller building means more contributions on a logarithmic scale. The current streak can end yesterday until the first contribution today. Best streak and totals cover the period shown.
- Top languages are ranked by bytes across up to 100 recently updated public, non-fork repositories owned by the profile, using up to 10 languages per repository. This measures repository contents, not skill level.
- [Platane/snk](https://github.com/Platane/snk) creates the two contribution snakes. [GitHub Pages Action](https://github.com/crazy-max/ghaction-github-pages) publishes the files. No separate Pages site or personal token is required.

The Zone 2 graphic illustrates the [ResQMine simulator](https://github.com/chandrashekharahirwar/ResQMine/blob/main/simulation/simulator.js) and [scoring rules](https://github.com/chandrashekharahirwar/ResQMine/blob/main/backend/src/services/riskEngine.js). It displays a sample, with no connection to sensor hardware or messaging services.

Project links, roles, GitHub achievements and the RoadSOS pull request count in the prose are maintained manually. The profile view counter is an estimate from Komarev.
