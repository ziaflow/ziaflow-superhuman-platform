---
version: alpha
name: ZiaFlow Legal
description: A warm, editorial practice dashboard for tracking fictional matters, deadlines, filings, and evidence.
colors:
  primary: "#142836"
  secondary: "#86552F"
  on-primary: "#FFFFFF"
  canvas: "#F4F2EE"
  surface: "#FCFBFA"
  on-surface: "#141B22"
  muted: "#515962"
  border: "#D4D0CA"
  sidebar-muted: "#D5DDE3"
  bronze-light: "#C59464"
  active-bg: "#DDEEDC"
  active-text: "#255332"
  review-bg: "#DCECF7"
  review-text: "#204E71"
  pending-bg: "#FAEDCD"
  pending-text: "#664511"
  filing-bg: "#F5E3DE"
  filing-text: "#743E32"
typography:
  headline-lg:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 1.1
  headline-md:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.15
  metric:
    fontFamily: "Source Serif 4, Georgia, serif"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1
  body-md:
    fontFamily: "Source Sans 3, Arial, sans-serif"
    fontSize: 16px
    lineHeight: 1.4
  body-sm:
    fontFamily: "Source Sans 3, Arial, sans-serif"
    fontSize: 14px
    lineHeight: 1.35
  label-sm:
    fontFamily: "Source Sans 3, Arial, sans-serif"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: 0.08em
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  sidebar: 244px
  topbar: 56px
motion:
  state-change:
    duration: 120ms
    timingFunction: ease-out
  drawer-enter:
    duration: 200ms
    timingFunction: ease-out
components:
  sidebar:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    width: "{spacing.sidebar}"
  button-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    height: 48px
    padding: "{spacing.md}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "{spacing.md}"
  hero:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.lg}"
    padding: "{spacing.xl}"
  badge-active:
    backgroundColor: "{colors.active-bg}"
    textColor: "{colors.active-text}"
    rounded: "{rounded.sm}"
  badge-review:
    backgroundColor: "{colors.review-bg}"
    textColor: "{colors.review-text}"
    rounded: "{rounded.sm}"
  badge-pending:
    backgroundColor: "{colors.pending-bg}"
    textColor: "{colors.pending-text}"
    rounded: "{rounded.sm}"
  badge-filing:
    backgroundColor: "{colors.filing-bg}"
    textColor: "{colors.filing-text}"
    rounded: "{rounded.sm}"
---

# ZiaFlow Legal

## Overview

Generate **Workspace / Overview** first, using the supplied 1487 × 1058 screenshot as the desktop composition reference. ZiaFlow Legal is a practice workspace for attorneys and legal staff. The first screen answers three questions at a glance: what is active, what is due soon, and what needs review. Use the same navigation and component patterns on subsequent screens. Colors, fonts, and measurements below are suggested matches inferred from the screenshot.

## Colors

Anchor the page with a midnight navy sidebar and hero. Use warm ivory for the workspace, warm white for panels, and ink for text. Bronze marks the selected navigation item, primary action, key links, and outline icons. Use darker bronze for text on light surfaces and a lighter bronze for decorative marks on navy. Keep tints local to badges: green for Active, blue for In review and Hearing, amber for Pending, and dusty red for Filing. Every status has a text label.

## Typography

Use Source Serif 4 for the wordmark, page title, hero headline, panel titles, and metric figures. Set the hero headline around 42 px and panel titles around 28 px. Use Source Sans 3 for navigation, data, forms, and supporting copy. Keep matter and event names semibold and case numbers quieter on the line below. Use compact, tracked uppercase for navigation groups and table column headings. Reserve the largest numerals for the overview metrics.

## Layout

- **Desktop, 1200 px and wider:** Keep a full-height 244 px sidebar. In the remaining width, place a 56 px top bar above the content. Use a 24 px outer gutter and 16 px between cards. The top bar has the breadcrumb on the left and search plus account avatar on the right.
- **Overview order:** Put “Practice overview” and a one-line subtitle above a full-width, roughly 212 px hero. Align the “New matter” button to the right of the title block. Follow with four equal-width metric cards in one row. Below, align the top edges of the “Active matters” and “Upcoming deadlines” panels in a roughly 60/40 split.
- **Tablet, 768–1199 px:** Collapse navigation into a drawer, use a 2 × 2 metric grid, and stack the data panels with deadlines first when they cannot both fit comfortably.
- **Mobile, under 768 px:** Use a compact top bar with a menu button and an explicit search control. Use 16 px page gutters. Keep the hero text legible as the image crops or fades away. Use two metric columns where labels fit and one at the narrowest widths. Render matter rows as labeled summaries and the deadline list above them. Keep actions usable without horizontal page scrolling.

## Elevation & Depth

Use thin warm-gray borders, subtle surface changes, and row dividers to separate information. Keep overview cards flat. Use a light shadow only for floating surfaces such as menus and the navigation drawer. In the hero, place a desaturated photograph of a classical courthouse pediment and columns on the right. Blend it into navy toward the left and keep the headline and CTA on an even, dark background.

## Shapes

Use 8 px corners for cards and controls, 12 px for the hero, and 4 px for small date tiles and badges. Use a circular account avatar. Choose a consistent set of simple 20–24 px outline icons. The brand mark is a bronze set of scales beside the wordmark.

## Motion & Micro-interaction

Use a quick color change for hover and selected states, and a short transition for the mobile menu. Keep a visible focus ring on links, inputs, tabs, and buttons. Keep focus in the drawer while it is open and restore it to the menu button on close. Honor reduced-motion preferences. Give standalone icon controls descriptive accessible names and at least 44 px touch targets on mobile.

## Voice & Content Strategy

Write in plain, calm legal operations language. Use sentence case for headings, fields, and actions. Use the labels “matter,” “filing,” “evidence,” and “deadline” consistently. Use fictional case names and label the prototype as a demo. In tables, show dates like “Jan 30, 2026.” On event detail views, show the time zone when one is specified and label unverified dates. Empty states should explain the condition and offer a relevant action, such as clearing filters.

## Components

- **Workspace navigation:** Start with Overview highlighted in bronze. Under **Matters**, show Cases, Files, and Evidence. Under **Practice**, show Research, Library, Calendar, Submissions, and Templates. Under **Relationships**, show Communications, Court, and Directory. Separate groups with fine translucent rules.
- **Top bar and title block:** Use “Workspace / Overview” in the breadcrumb. The search placeholder is “Search matters, files, people, courts…” Use a magnifier and an initials avatar with a chevron. Below, use “Practice overview” with “Your matters, deadlines, and filing activity in one place.” Add a plus icon to “New matter.”
- **Deadline hero:** Use “Stay ahead of every deadline.” and “Track hearings, filings, and key dates across all your matters.” Add a calendar icon to the outlined “View calendar” button. The content sits on the left and the courthouse image sits on the right.
- **Metric cards:** Use a bronze outline icon, a dark label, and a large serif value. Preserve the screenshot order: Active matters, Due this week, Filings in review, Evidence to review. The screenshot’s 42, 7, 13, and 28 are visual placeholders. For an interactive prototype with a data set, derive values from those demo records.
- **Active matters:** Use a panel title and a right-aligned “View all matters” link. Add All, Litigation, Transactional, and Regulatory tabs with a bronze underline on the selected tab. Use columns Matter / case, Client, Practice area, Next deadline, and Status, plus an overflow menu. Place case numbers and deadline descriptions on a second line in their respective cells. Matter links open a detail view.
- **Upcoming deadlines:** Use a panel title and a right-aligned “View calendar” link. Each row has a bordered month-and-day tile, bold event title, matter and case number, and an event-type badge. Order by date and use thin rules between rows.
- **Supporting screens:** Reuse the sidebar, breadcrumb, and title block. Use searchable registers for Cases, Files, Evidence, Research, Library, and Submissions. Use an agenda and calendar for deadlines, preview cards for Templates, and lists with detail views for Communications, Court, and Directory. Keep filing and correspondence views read-only in the demo.

## Do's and Don'ts

- Use the photo in the overview hero and keep registers focused on data.
- Keep the next action and deadline easy to locate at a glance.
- Pair icons and status colors with text, use readable contrast, and provide a non-color indicator for selected tabs.
- Avoid oversized pills, heavy shadows, glass surfaces, decorative charts, and extra dashboard badges.
- Keep mobile labels and important dates visible when translating desktop tables into summaries.
