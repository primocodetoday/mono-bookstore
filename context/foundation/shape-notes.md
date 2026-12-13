---
project: Bookstore
context_type: brownfield
created: 2026-12-13
updated: 2026-12-13
checkpoint:
  current_phase: 8
  phases_completed: [1, 2, 3, 4, 5, 6, 7]
  gray_areas_resolved:
    - topic: product surface
      decision: Keep the shop, the basket, the order, and Polish/English copy. No new features.
    - topic: sign-in
      decision: The shop stays open. Do not add sign-in.
    - topic: catalog pages
      decision: Ten books per page. The number of page buttons follows how many books exist. Today only pages 1 and 2 are drawn.
    - topic: money
      decision: Amounts show a comma and two decimal places, then zł.
    - topic: empty catalog
      decision: An empty catalog is an empty shelf, not an endless loading state.
    - topic: order rule
      decision: An order needs at least one book, a first name of 4–50 characters, a last name of 5–50 characters, a city, and a code matching dd-ddd.
    - topic: form errors
      decision: Field errors stay the existing translation keys (yup.enter_name and the rest). The shop translates them. A refused order returns that key.
    - topic: look
      decision: Keep the current look. Navy bar, cards, the same words. Not a new visual design.
    - topic: basket lifetime
      decision: The basket still disappears when the page is refreshed.
    - topic: fresh full environment
      decision: Starting the full packaged environment fills an empty catalog with sample books. Ordinary local development does not.
    - topic: scale and calendar
      decision: Not stated. Left open.
  frs_drafted: 8
  quality_check_status: warned
---

# Bookstore — shape notes

Seed, in the user's words: przygotuj szeroką aktualizację tej aplikacji. The grill that followed locked the product behavior below. Stack choices the user also locked are parked under Forward blocks so they do not enter the PRD.

## Current System

A small bookstore web application. One process serves the pages and another serves the catalog and orders. Books and orders live in a document database. Anyone can open the shop. There is no sign-in on the pages people use.

Today the shop lists books, a basket counts copies, and an order form collects a name, a surname, a city, and a postal code. Copy exists in Polish and English. Amounts were sliced as text, so 20.99 was shown as 20.,90. An empty catalog was drawn as loading. Page buttons are fixed at 1 and 2.

The account and role records in the codebase are not wired to any page.

## Problem Statement & Motivation

The person keeping this bookstore wants the same shop on a current stack, because the pages no longer match the libraries they are installed with and the amount on the basket is wrong. The workaround is to keep patching the old pages. The cost is a shop that does not open, and a total nobody can trust.

## User & Persona

Primary persona: the reader who opens the bookstore, pages through books, puts copies in a basket, and sends an order. They switch between Polish and English. They are not asked to sign in.

## Access Control

The shop stays open to anyone. No sign-in. No roles on the pages.

## Success Criteria

### Primary

- A reader can open the shop, see ten books on a page, move to another page when more books exist, add a copy, and read an amount with a comma and two decimal places.
- A reader can send an order with a valid name, surname, city, and code, and see that it was sent.

### Secondary

- Switching language still changes the words that already have Polish and English copy.
- Starting the full packaged environment on an empty catalog shows sample books.

### Guardrails

- The shop, the basket, and the order stay available at the same addresses.
- A list still reports the same page counts the shop already reads.
- An accepted order still confirms the way it does today.
- Refreshing the page still clears the basket.
- The look stays the current one: navy bar `#14213d`, cards, the same words.
- Sign-in does not appear.

## User Stories

### US-01: Reader pages the catalog

- **Given** books exist
- **When** the reader opens the shop
- **Then** they see ten books and can open the next page when more than ten exist

Before, only buttons 1 and 2 were drawn, even when the count said otherwise.

#### Acceptance Criteria

- Ten books on a page
- The number of buttons follows the total count
- An empty catalog is an empty shelf, not endless loading

### US-02: Reader checks the basket total

- **Given** three books priced 20.99, 24.99, and 23.99
- **When** the reader opens the basket
- **Then** the lines read 20,99 zł, 24,99 zł, and 23,99 zł, and the total reads 69,97 zł

Before, the same numbers were shown as 20.,90 and a total of 69.,90.

#### Acceptance Criteria

- A comma separates the grosze
- Two digits follow the comma
- The total equals the sum of the lines

### US-03: Reader sends an order

- **Given** at least one book in the basket
- **When** the reader enters a first name of 4–50 characters, a last name of 5–50 characters, a city, and a code matching dd-ddd, and confirms
- **Then** the order is accepted and the reader sees that it was sent

#### Acceptance Criteria

- An empty name asks for the name (yup.enter_name)
- A short name says the name is too short (yup.name_to_short)
- A bad code says the code is invalid (yup.invalid_zip_code)
- A refused order tells the reader to correct it

## Scope of Change

- FR-001: [Reader] can page a catalog of ten books, with as many page buttons as the total requires. Priority: must-have
- FR-002: [Reader] can add and remove copies in a basket and read each amount and the total with a comma and two decimal places. Priority: must-have
- FR-003: [Reader] can send an order that passes the name, city, and code rules, and see confirmation. Priority: must-have
- FR-004: [Reader] can switch between the existing Polish and English copy. Priority: must-have
- FR-005: [Reader] sees the current look (navy bar, cards, same words). Priority: must-have
- FR-006: [Reader] sees sample books when the full packaged environment starts on an empty catalog. Priority: must-have
- FR-007: [Reader] still loses the basket on refresh. Priority: must-have
- FR-008: [Reader] is not asked to sign in. Priority: must-have

> Socratic: The fixed page buttons looked like the product. The user kept paging, and said the buttons must follow the total. Resolved: page buttons follow the count.

Mapped for the PRD:

- [preserved] Shop, basket, and order stay, including Polish and English copy and the open shop
- [preserved] Ten books on a page, and the fields an order already collects
- [preserved] Basket clears on refresh
- [preserved] The current look
- [modified] Page buttons follow the total. Was: only 1 and 2. Now: as many as the count needs
- [modified] Amounts show a comma and two decimal places. Was: 20.,90. Now: 20,99
- [modified] An empty catalog is an empty shelf. Was: endless loading
- [new] The full packaged environment fills an empty catalog with sample books
- [removed] Nothing the reader can do today is removed

## Business Logic

An order is accepted only when the basket holds at least one book, the first name has 4–50 characters, the last name has 5–50 characters, the city is present, and the code matches dd-ddd.

The reader meets the rule on the order page. A broken field shows the existing translation key. A refused order returns that same key. The basket total is the sum of each book's price times how many copies were taken.

## Constraints & Preserved Behavior

- The shop, basket, order, and single-book addresses stay.
- A catalog page still returns the items plus the page, the page size, and the total count the shop already reads.
- An accepted order still returns the saved order and the same success text.
- A missing book still says it cannot be found.
- Sample books appear only when the full packaged environment starts and the catalog is empty. Ordinary local development does not fill the catalog by itself.
- No calendar and no audience size were given.

## Non-Goals

- Sign-in, accounts, and roles. The unused account records are not part of the shop.
- New pages or a new kind of catalog.
- A new visual design.
- Keeping the basket after a refresh.

## Quality cross-check

- Timeline budget: missing. The user did not give weeks, a deadline, or whether the work is after hours. Consequence: the PRD cannot say when this ships.
- Target scale: missing. Consequence: the PRD cannot say how many readers or how much data.

## Open Questions

1. **How many weeks, is there a deadline, and is this after-hours work?** — Owner: user. Not stated in the grill.
2. **How many readers and how much data?** — Owner: user. Not stated in the grill.

## Forward: tech-stack

The user locked the build, not the product:

- TypeScript everywhere, strict checks on
- Catalog and orders stay in the same document database
- Shared order and book rules in one package, expressed once
- Pages stay a Vite application with the library router, not a new site framework
- Current React, current Nest for the catalog service, Turborepo, npm workspaces, Lerna goes away
- Formik becomes TanStack Form. Joi becomes Zod. Axios becomes fetch. Server lists and the order submission go through TanStack Query. The basket stays in page memory
- ESLint and Prettier become Oxlint and Oxfmt
- Bootstrap becomes Tailwind and Base UI. No shadcn. Icons become Lucide. The Font Awesome kit goes away
- i18next stays
- Tests: Vitest for both sides. Catalog tests use an in-memory database. Page tests use Testing Library. No browser-driver suite in this change
- Node 22 or newer
- Two ways to run: day to day the apps run on the host and only the database runs in a container; a full compose file also builds a Node 22 catalog image and an nginx image of the built pages. Images are built locally and are not pushed. The browser still calls the published ports. Compose fills an empty catalog; host dev does not
- CI on a pull request runs lint, format check, tests, and the build. It does not build images

## Forward: technical-roadmap

One pull request into develop from `feature/stack-upgrade`, commits split by package. Update the agent docs in that same pull request so they describe the new layout.
