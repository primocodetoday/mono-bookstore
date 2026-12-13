---
project: Bookstore
version: 1
status: draft
created: 2026-12-13
context_type: brownfield
product_type: web-app
target_scale: "# TODO: target_scale — see Open Questions"
timeline_budget: "# TODO: timeline_budget — see Open Questions"
---

## Current System Overview

Bookstore is a small web shop for browsing books, collecting copies, and sending an order. One part draws the pages. Another serves the catalog and the orders. Books and orders are stored as documents. The pages are React, the catalog service is Express, and the documents sit in MongoDB.

Anyone can open the shop. Polish and English copy already exists. The basket is forgotten when the page is refreshed. Page buttons are fixed at 1 and 2. Amounts are formatted by cutting the number as text, so a price of 20.99 is shown as 20.,90. An empty catalog is drawn as if it were still loading. Account and role records exist in the codebase and are not connected to any page.

The reader is a single person at a desk. No audience size was stated.

## Problem Statement & Motivation

The reader, and the person maintaining the shop, hit a storefront that does not open on the libraries it already depends on, and a basket total that is not the sum of the lines. The change is needed now because that is the shop as it runs today. The workaround is to keep patching those pages. The cost is a blank shop and a total nobody can trust.

## User & Persona

The reader who already uses the shop: they page through books, put copies in a basket, switch between Polish and English, and send an order with their name, surname, city, and postal code. They do not sign in. This change does not add another kind of reader.

## Success Criteria

### Primary

- The reader opens the shop, sees ten books, and can move to the next page when more than ten books exist.
- The reader reads each line and the total with a comma and two decimal places, and the total is the sum of the lines.
- The reader sends an order that passes the name, city, and code rules and sees that it was sent.

### Secondary

- Switching language still changes the words that already have Polish and English copy.
- Starting the full packaged environment on an empty catalog shows sample books.

### Guardrails

- The shop, the basket, and the order stay at the same addresses.
- A catalog page still returns the items and the page counts the shop already reads.
- An accepted order still confirms the way it does today.
- Refreshing the page still clears the basket.
- The look stays the current one: navy bar `#14213d`, cards, and the same words.
- The reader is not asked to sign in.

## User Stories

### US-01: Reader pages the catalog

- **Given** books exist
- **When** the reader opens the shop
- **Then** they see ten books and can open the next page when more than ten exist

Before, only buttons 1 and 2 were drawn.

#### Acceptance Criteria

- Ten books on a page
- The number of buttons follows the total count
- An empty catalog is an empty shelf, not endless loading

### US-02: Reader checks the basket total

- **Given** three books priced 20.99, 24.99, and 23.99
- **When** the reader opens the basket
- **Then** the lines read 20,99 zł, 24,99 zł, and 23,99 zł, and the total reads 69,97 zł

Before, those amounts were shown as 20.,90 and a total of 69.,90.

#### Acceptance Criteria

- A comma separates the grosze
- Two digits follow the comma
- The total equals the sum of the lines

### US-03: Reader sends an order

- **Given** at least one book in the basket
- **When** the reader enters a first name of 4–50 characters, a last name of 5–50 characters, a city, and a code matching dd-ddd, and confirms
- **Then** the order is accepted and the reader sees that it was sent

#### Acceptance Criteria

- An empty name asks for the name
- A short name says the name is too short
- A bad code says the code is invalid
- A refused order tells the reader to correct it

## Scope of Change

- [preserved] Shop, basket, and order stay, including Polish and English copy and the open shop
- [preserved] Ten books on a page, and the fields an order already collects
- [preserved] The basket clears on refresh
- [preserved] The current look
- [modified] Page buttons follow the total. Was: only 1 and 2. Now: as many as the count needs
- [modified] Amounts show a comma and two decimal places. Was: 20.,90. Now: 20,99
- [modified] An empty catalog is an empty shelf. Was: endless loading
- [new] The full packaged environment fills an empty catalog with sample books
- [removed] Nothing the reader can do today is removed

## Constraints & Compatibility

- The shop, basket, order, and single-book addresses stay.
- A catalog page still returns the items plus the page, the page size, and the total count the shop already reads.
- An accepted order still returns the saved order and the same success text.
- A missing book still says it cannot be found.
- Sample books appear only when the full packaged environment starts and the catalog is empty. Ordinary local development does not fill the catalog by itself.

## Business Logic Changes

An order is accepted only when the basket holds at least one book, the first name has 4–50 characters, the last name has 5–50 characters, the city is present, and the code matches dd-ddd.

That rule already sat on the order. What changes for the reader is how a broken field is named: the same translation keys as today, and a refused order hands back that same key. The basket total is the sum of each book's price times how many copies were taken, shown with a comma and two decimal places.

## Access Control Changes

No access control changes. The shop stays open. Sign-in is not part of this change.

## Non-Goals

- Sign-in, accounts, and roles. Nobody uses them on the shop today.
- New pages or a new kind of catalog.
- A new visual design.
- Keeping the basket after a refresh.

## Open Questions

1. **How many weeks, is there a deadline, and is this after-hours work?** — Owner: user. Not stated. Block: no. The change can ship without a date.
2. **How many readers and how much data?** — Owner: user. Not stated. Block: no.
