# Customer Account — Interactive Prototype

## 1. Objective

Build a fully interactive, standalone customer account prototype for the existing e-commerce project.

The prototype will be used for client demonstrations, functional validation, and approval before production development.

It must look and behave like a real application while operating entirely on mock data, without a backend, database, or external API integrations.

After client approval, the customer account will be integrated into the existing Nuxt application under the `/lk/` route.

## 2. Working Rules and Autonomy

- [ ] Read all existing project instructions, including `AGENTS.md`, if available.
- [ ] Inspect the existing repository before making architectural decisions.
- [ ] Analyze all provided design screenshots.
- [ ] Review the separately provided list of excluded blocks and features.
- [ ] Identify missing information that genuinely prevents implementation.
- [ ] Ask all necessary clarification questions in a single initial message.
- [ ] Do not ask questions that can be answered by inspecting the existing codebase or design references.
- [ ] Make reasonable assumptions for non-critical decisions.
- [ ] After the initial clarification stage, proceed autonomously until the prototype is implemented, tested, and deployed.
- [ ] Do not request approval for routine implementation decisions.
- [ ] Do not stop after planning, scaffolding, or implementing individual pages.
- [ ] Resolve implementation issues independently whenever possible.
- [ ] Prioritize simplicity, consistency, and a working result over architectural complexity.

The expected outcome is a completed and deployed prototype, not a development plan or a collection of unfinished components.

## 3. Existing Project Analysis

Before implementation, inspect and identify:

- [ ] Existing frontend framework and its version.
- [ ] Project structure and conventions.
- [ ] Existing UI components.
- [ ] Layouts, headers, footers, and navigation.
- [ ] Typography and font families.
- [ ] Color palette and design tokens.
- [ ] Buttons, inputs, selects, and form controls.
- [ ] Icons and illustrations.
- [ ] Spacing, borders, shadows, and border radii.
- [ ] Responsive breakpoints.
- [ ] Existing product cards.
- [ ] Existing loading, empty, error, and success states.
- [ ] Existing code quality and linting conventions.
- [ ] Package manager and build configuration.

Reuse existing components, assets, styles, and conventions wherever practical.

Do not modify or break the existing production application.

## 4. Design Requirements

- [ ] Use the provided design screenshots as the primary reference for customer account layouts and functionality.
- [ ] Use the existing e-commerce application as the primary reference for visual styling and component behavior.
- [ ] Implement all relevant blocks shown in the provided screenshots, except explicitly excluded blocks.
- [ ] Preserve the intended information hierarchy and layout.
- [ ] Adapt the reference designs to the existing project's visual identity.
- [ ] Reuse existing typography, colors, icons, controls, and spacing.
- [ ] Ensure that the prototype looks like a native extension of the existing website.
- [ ] Maintain visual consistency across all pages.
- [ ] Implement responsive layouts for desktop, tablet, and mobile.
- [ ] Avoid introducing an unrelated design system or UI component library.
- [ ] Do not add decorative elements or features that are not required.

The prototype should not look like a generic dashboard template or an AI-generated standalone application.

### Design References

Use the attached screenshots and any additional references provided by the project owner.

### Excluded Blocks and Features

The following blocks and features must not be implemented:

- [ ] Personal discount block should be excluded. 

The exclusion list takes precedence over the design screenshots.

Do not implement excluded functionality even if it appears in the references.

## 5. Technology Stack

- [ ] Prefer the framework already used by the existing project.
- [ ] If the existing framework is unsuitable for a standalone static prototype, use Vue.js 3 with Vite.
- [ ] Prefer Vue-compatible components and composables to simplify future Nuxt integration.
- [ ] Use the existing project's package manager where practical.
- [ ] Follow the existing project's JavaScript or TypeScript conventions.
- [ ] Use ESLint.
- [ ] Keep dependencies minimal.
- [ ] Ensure compatibility with GitHub Pages static hosting.
- [ ] Ensure that the production build requires no running application server.

Do not introduce:

- Backend services.
- Databases.
- Docker containers.
- External authentication providers.
- External API integrations.
- Server-side rendering requirements.
- Complex state management unless already justified by the existing project.
- Unnecessary abstraction layers.

## 6. Project Isolation

- [ ] Keep the prototype isolated from the production application.
- [ ] Do not overwrite existing production functionality.
- [ ] Do not connect the prototype to production services.
- [ ] Do not use real customer information.
- [ ] Reuse only the required components, styles, and public assets.
- [ ] Keep the prototype independently buildable and deployable.
- [ ] Preserve a clean migration path into the existing Nuxt application.

If a separate repository is required, use a descriptive name based on the existing project name.

## 7. Demo Authentication

Implement simple client-side authentication using the following predefined accounts:

| Username | Password |
|---|---|
| demo | demo |
| demo1 | demo1 |
| demo2 | demo2 |

- [ ] Implement a login page matching the existing website design.
- [ ] Validate credentials against predefined demo accounts.
- [ ] Display an appropriate error for invalid credentials.
- [ ] Redirect authenticated users to the customer account.
- [ ] Prevent unauthenticated access to customer account routes through client-side route guards.
- [ ] Persist the demo session across page reloads using localStorage.
- [ ] Implement logout.
- [ ] Allow users to switch accounts by logging out and logging in again.
- [ ] Maintain independent demo data for each account.

Authentication is for demonstration purposes only.

Do not implement registration, password recovery, email verification, JWT, OAuth, CAPTCHA, password hashing, or other production authentication mechanisms unless explicitly requested.

Never treat this client-side authentication as a production security mechanism.

## 8. Mock Data

Create realistic, deterministic mock datasets for each demo account.

- [ ] Customer profiles.
- [ ] Contact information.
- [ ] Order history.
- [ ] Order details.
- [ ] Order statuses.
- [ ] Products.
- [ ] Product images.
- [ ] Prices and quantities.
- [ ] Delivery information.
- [ ] Saved addresses.
- [ ] Favorites, if included in the approved design scope.
- [ ] Other entities required by the implemented screens.

If something is extra or unnecessary u should simply skip it.

Use the existing store's product assets, currency, language, formatting, and terminology where appropriate.

All customer-specific information must be fictional.

Each demo account should represent a different customer scenario:

- `demo`: regular customer with a populated account and multiple orders.
- `demo1`: returning customer with different orders and account information.
- `demo2`: new customer with minimal data and relevant empty states.

Only create datasets required by the implemented functionality.

## 9. Data Persistence

- [ ] Store initial demo datasets in dedicated mock data files.
- [ ] Initialize account data from the default datasets when necessary.
- [ ] Use localStorage for mutable demo data.
- [ ] Persist user actions across page reloads.
- [ ] Isolate data by demo account.
- [ ] Namespace all localStorage keys to prevent conflicts with other applications.
- [ ] Handle missing or invalid stored data gracefully.
- [ ] Restore default data if stored data becomes unusable.
- [ ] Keep mock data access separate from UI components.

Do not introduce IndexedDB or other storage mechanisms unless strictly necessary.

## 10. Demo Data Reset

Implement a clearly accessible demo reset action.

- [ ] Add a discreet "Reset demo data" action.
- [ ] Use the existing application's language for its visible label.
- [ ] Display a confirmation dialog before resetting data.
- [ ] Restore the current account's original mock dataset.
- [ ] Remove all changes made during the demonstration for the current account.
- [ ] Preserve the current authentication session.
- [ ] Refresh the interface immediately after resetting.
- [ ] Display a success notification.
- [ ] Do not affect other demo accounts.
- [ ] Do not require manual browser storage cleanup.

Keep the reset control separate from actual customer account functionality so that it can be removed easily during production integration.

## 11. Functional Implementation

Derive the final feature list from the provided design screenshots, existing application conventions, and explicit exclusions.

For every included screen and feature:

- [ ] Implement the corresponding page or component.
- [ ] Implement navigation.
- [ ] Implement relevant interactive controls.
- [ ] Implement forms and basic validation.
- [ ] Implement dialogs and confirmations.
- [ ] Implement relevant data mutations.
- [ ] Implement success and error feedback.
- [ ] Implement empty states where applicable.
- [ ] Implement responsive behavior.
- [ ] Ensure changes are reflected throughout related screens.
- [ ] Ensure data persists after page reloads where appropriate.

All visible controls must have meaningful behavior.

Do not leave non-functional buttons, placeholder links, unfinished screens, or TODO-only implementations.

If an action normally requires a backend, simulate its expected behavior locally.

Do not implement real payments, send real messages, create real orders, or trigger external services.

Do not invent additional business functionality beyond the provided references and requirements.

## 12. User Experience

- [ ] Ensure smooth navigation between screens.
- [ ] Preserve the existing website's interaction patterns.
- [ ] Use realistic content instead of Lorem Ipsum.
- [ ] Provide clear feedback after user actions.
- [ ] Support browser back and forward navigation.
- [ ] Support keyboard navigation for standard controls.
- [ ] Prevent unintended horizontal scrolling.
- [ ] Avoid unnecessary animations.
- [ ] Ensure there are no broken images or missing assets.
- [ ] Ensure there are no visible development artifacts.
- [ ] Keep the prototype suitable for direct client demonstration.

Do not add unnecessary artificial loading delays.

## 13. Future Nuxt Integration

The approved customer account will eventually be integrated into the existing Nuxt application under `/lk/`.

Prepare the prototype accordingly:

- [ ] Keep UI components reusable.
- [ ] Separate page components from application initialization.
- [ ] Separate business logic from presentation.
- [ ] Separate mock data access from UI components.
- [ ] Keep demo authentication isolated.
- [ ] Keep demo reset functionality isolated.
- [ ] Avoid hardcoded deployment URLs.
- [ ] Avoid unnecessary framework-specific dependencies that complicate migration.
- [ ] Keep route definitions centralized where practical.
- [ ] Ensure customer account routes can be mapped to `/lk/` during integration.
- [ ] Document which demo-specific modules must be removed or replaced in production.
- [ ] Make browser storage access safe for future Nuxt SSR integration.

Do not implement production integration at this stage.

Do not modify the existing Nuxt routing or production authentication.

## 14. GitHub Pages Deployment

Prepare the standalone customer account prototype for future deployment to GitHub Pages. All work must remain local.
- [ ] Configure a static production build exclusively for the customer account prototype.
- [ ] Configure the correct base path for GitHub Pages hosting.
- [ ] Ensure all prototype assets resolve correctly under the repository subpath.
- [ ] Use a GitHub Pages-compatible routing strategy.
- [ ] Prefer hash-based routing to avoid static hosting routing issues.
- [ ] Keep the routing strategy replaceable during future Nuxt integration under /lk/.
- [ ] Ensure page reloads do not produce 404 errors.
- [ ] Create a dedicated .github/workflows/deploy-demo.yml workflow.
- [ ] Configure dependency installation using the appropriate lockfile.
- [ ] Configure linting and building exclusively for the prototype.
- [ ] Configure artifact uploading exclusively for the prototype's static build output.
- [ ] Use the official GitHub Pages Actions workflow.
- [ ] Configure deployment triggers for relevant changes on the default branch.
- [ ] Support manual deployment through workflow_dispatch.
- [ ] Use minimal required GitHub Actions permissions.
- [ ] Verify the production build locally.
- [ ] Verify the generated static application locally.
- [ ] Validate the GitHub Actions workflow configuration.
- [ ] Update .gitignore where necessary.
- [ ] Ensure all required source files, assets, configuration files, and workflows are ready to be committed and pushed.
- [ ] Document the remaining manual deployment steps in README.md.
Strict restrictions:
- Do not create remote repositories.
- Do not modify Git remotes.
- Do not commit or push any changes.
- Do not enable or configure GitHub Pages remotely.
- Do not trigger GitHub Actions.
- Do not perform any remote deployment.
- Do not modify existing production CI/CD workflows.
- Do not deploy the existing storefront, admin panel, or backend.
- Do not request GitHub credentials or additional permissions.
The project owner will handle all Git operations, GitHub configuration, and deployment manually.

These restrictions override any conflicting deployment, testing, documentation, Definition of Done, or final reporting requirements elsewhere in this prompt.

The expected deliverable is a fully functional, locally tested, deployment-ready customer account prototype with all necessary files and workflows prepared. Remote deployment is explicitly outside the scope of this task.

## 15. Testing and Quality Assurance

Before considering the task complete:

- [ ] Install dependencies successfully.
- [ ] Run ESLint.
- [ ] Resolve linting errors.
- [ ] Run the production build.
- [ ] Resolve build errors.
- [ ] Test all three demo accounts.
- [ ] Test invalid login credentials.
- [ ] Test logout.
- [ ] Test authentication persistence.
- [ ] Test unauthorized route access.
- [ ] Test all implemented navigation links.
- [ ] Test all visible interactive controls.
- [ ] Test forms and validation.
- [ ] Test data persistence after page reload.
- [ ] Test isolation between demo accounts.
- [ ] Test demo data reset.
- [ ] Test populated and empty states.
- [ ] Test browser back and forward navigation.
- [ ] Test desktop layouts.
- [ ] Test tablet layouts.
- [ ] Test mobile layouts.
- [ ] Compare implemented screens against the design references.
- [ ] Check consistency with the existing website.
- [ ] Check for browser console errors.
- [ ] Check for failed asset requests.
- [ ] Verify the deployed GitHub Pages version.

Use browser automation or Playwright for critical user flows if available.

Do not introduce a large testing infrastructure solely for this prototype.

Fix discovered issues before reporting completion.

## 16. Documentation

Create a concise `README.md` containing:

- [ ] Project purpose.
- [ ] Technology stack.
- [ ] Local development instructions.
- [ ] Production build instructions.
- [ ] GitHub Pages deployment instructions.
- [ ] Deployed prototype URL.
- [ ] Demo account credentials.
- [ ] Demo data reset instructions.
- [ ] Implemented functionality.
- [ ] Explicitly excluded functionality.
- [ ] Known prototype limitations.
- [ ] Future Nuxt `/lk/` integration notes.

Create a concise `FEATURES.md` containing:

- [ ] A numbered list of implemented features.
- [ ] Available user actions for each feature.
- [ ] Expected behavior.
- [ ] Relevant validation rules.
- [ ] Explicitly excluded functionality.
- [ ] Prototype-specific limitations.

`FEATURES.md` will serve as the functional scope reference during client approval and subsequent production development.

Keep documentation synchronized with the actual implementation.

## 17. Definition of Done

The task is complete only when:

- [ ] All required screens are implemented.
- [ ] All required user scenarios are functional.
- [ ] Explicitly excluded blocks are absent.
- [ ] The visual design matches the existing e-commerce application.
- [ ] The application works on desktop and mobile.
- [ ] All three demo accounts work.
- [ ] Demo data persists correctly.
- [ ] Demo data can be reset.
- [ ] The prototype does not depend on a backend.
- [ ] The production build succeeds.
- [ ] Linting succeeds.
- [ ] Critical user flows have been verified.
- [ ] GitHub Pages deployment is configured.
- [ ] The deployed application has been verified, provided the required access is available.
- [ ] Documentation is complete.
- [ ] The code is prepared for future Nuxt integration.

## 18. Final Report

After completing the implementation, provide a concise report containing:

1. Deployed GitHub Pages URL.
2. Repository URL.
3. Demo credentials.
4. Implemented pages and functionality.
5. Excluded functionality.
6. Build, linting, and testing results.
7. Important assumptions made during implementation.
8. Known limitations.
9. Any external blockers requiring the project owner's action.
10. Brief notes on future Nuxt integration under `/lk/`.

Do not report unverified deployment or testing as successful.

If an external permission or infrastructure issue prevents deployment, complete all remaining work and provide the exact minimal action required from the project owner.

## Execution Instruction

Start by inspecting the existing repository, project instructions, provided design screenshots, and exclusion list.

Ask a single consolidated set of questions only if essential information is missing.

Once the initial requirements are clear, proceed autonomously through implementation, testing, documentation, and deployment.

Do not merely describe what should be done. Execute the entire task and deliver a working, client-ready prototype.
