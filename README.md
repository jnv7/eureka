# Eureka

> **Em português:** o Eureka é uma coleção crescente de fichas de ciências para pré-adolescentes e adolescentes, para experimentar primeiro e perceber depois. As fichas serão escritas em português europeu; esta apresentação do repositório está em inglês.

A growing collection of science activities for pre-teens and teenagers. Each activity sheet starts with something to do and observe; the scientific explanation helps make sense of what happened.

## About the project

Eureka aims to make science something young people can explore through practical, accessible and safe activities. The initial activity sheets will be written in European Portuguese (pt-PT), using a shared structure that can support translations later.

The website will be built with Astro and published on GitHub Pages. Activity sheets will be Markdown files with validated metadata. Interactive challenges will be reusable technical components, each with its own code, translations and tests. The presentation will be shared across activities and languages.

## Current status

The Astro project is set up, but no activity sheets or interactive components have been published yet. The first planned activity is a heredity lottery. It will be presented as a probability simulation, not as a literal account of human heredity.

## Running the project

Requires Node.js 22.23.4 or later (`.nvmrc` selects version 24).

```sh
npm install
npm run dev     # local server at http://localhost:4321/eureka/
npm run check   # type and content checks
npm test        # unit tests
npm run build   # static site in dist/
```

Pull requests are checked by the [site workflow](.github/workflows/site.yml), which also deploys `main` to GitHub Pages. Pages must be configured to use GitHub Actions as its source (repository Settings → Pages).

## Editorial principles

- Put the activity before the theory, with clear steps and observable outcomes.
- Support explanations with scientific evidence, keep them proportionate to the activity, and be explicit about the limits of models and simulations.
- Use scientific references to support key claims. External images and other resources must have a verifiable licence that permits reuse and redistribution, with attribution recorded.
- Treat safety as part of the activity. Identify risks and adult supervision where relevant.
- The proposed levels are **Explore**, **Investigate** and **Go further**. They describe the effort involved, not a person's age or ability.
- Make the interface work well on mobile devices; do not rely on colour alone or interactions that require a mouse.

## Development

Start each piece of work on its own branch and integrate it through a pull request. Update affected technical documentation before merging, and run and report the relevant tests.

For changes to scientific content, run the editorial and scientific review before creating the commit. This review checks sources and the limits of claims. Automated tests can validate structure and behaviour, but cannot replace human scientific judgement.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow and the [pull request template](.github/PULL_REQUEST_TEMPLATE.md) for its checklist.

## Licence

- **Code** is released under the [MIT License](LICENSE).
- **Content** (activity sheets, documentation and original images) is released under [Creative Commons Attribution 4.0 International](LICENSE-CONTENT) (CC BY 4.0). Please credit "Eureka, by jnv7", link to this repository and indicate any changes.

External resources keep their own licences, recorded with their attribution.

## Project documentation

- [CLAUDE.md](CLAUDE.md): editorial principles, technical conventions and instructions for AI-assisted development.
- [ROADMAP.md](ROADMAP.md): future ideas, not commitments to implement them.
- [Create an activity sheet](.claude/skills/criar-ficha-ciencia/SKILL.md): workflow for creating, reviewing or translating an activity sheet.
- [Scientific content review](.claude/skills/validar-conteudo-cientifico/SKILL.md): review of scientific support, safety and clarity.
