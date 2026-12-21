# Install the profile README

1. Open https://github.com/chandrashekharahirwar/chandrashekharahirwar (your profile repository).
2. Keep a copy of your existing README and any existing workflows before replacing anything.
3. Upload the supplied README.md, assets/banner.svg and .github/workflows/snake.yml to the root of that repository. Keep the exact folder structure. Do not upload the ZIP itself.
4. Commit changes to the default branch. The profile repository must be public for the profile README to display.
5. Open the repository's **Actions** tab, enable workflows if prompted, select **Generate contribution snake**, then **Run workflow**.
6. When it succeeds, an `output` branch should contain the light and dark SVGs. Refresh your GitHub profile.

If publishing the snake fails, check that Actions are allowed in repository Settings → Actions → General and that the workflow token can write repository contents. The workflow explicitly requests only contents: write. It does not require you to create a personal access token or make a GitHub Pages website. If a policy prevents publishing to the output branch, follow the repository's policy rather than disabling protections.

The contribution snake runs once daily (02:27 UTC) and manually on demand. Never overwrite an existing output branch containing unrelated files; change the workflow's target_branch and both README snake URLs together if needed.

The custom banner is self-hosted in the repository and animated using SVG. The typing effect, badges, visitor counter and analytics cards use external image providers and may be cached, rate-limited or temporarily unavailable. The visitor counter begins tracking from its own service and is not GitHub's official visitor total. Language cards measure public repository languages, not proficiency.

Public identity, education, interests, skills, achievements, LinkedIn and project information were checked against the GitHub profile and ResQMine repository on 21 December 2026. Web/project technologies are described as project technologies, not claimed expert-level skills. ResQMine is presented as a hackathon prototype, not a certified safety product. No hackathon win or employment claim has been added.

Workflow documentation: https://github.com/Platane/snk and https://github.com/crazy-max/ghaction-github-pages
