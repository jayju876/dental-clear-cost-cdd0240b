# Project architecture

- Register bundled blog articles in the article metadata, Markdown map and sitemap index together; optional metadata overrides keep search titles separate from visible article headings.

- Keep homepage-specific editorial styles scoped to `.editorial-home` and use semantic CSS tokens, so changes do not restyle the CMS or other public pages.
- Reuse the existing embedded implant calculator on the homepage without duplicating its pricing logic, so estimates remain consistent across entry points.
- Scope payment-calculator reference styling to `.payment-reference` and reuse `LoanCalculator`, so presentation changes cannot alter sibling tools or financing calculations.
- Scope breast implant reference styles to `.breast-reference` and preserve its estimate formulas, so this page's redesign cannot change other calculators.
- Regenerate `pnpm-lock.yaml` whenever `package.json` dependency versions change, even when installing with Bun, because Vercel installs with pnpm's frozen lockfile.