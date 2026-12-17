# Highbee redesign: positioning brief

Status: v2. Decisions and facts confirmed with Ibrahim on 17 Dec 2026.

## The shift

| Before | After |
| --- | --- |
| Ibrahim Lawal, full-stack developer and AI integration specialist | Highbee, a product studio led by Ibrahim Lawal |
| Hire me to build features, prototypes and AI integrations | We build the software side of your business: website, mobile app and backend |
| Many projects, many colours, many effects | One flagship case study (RentRight), two open-source projects, one calm visual system |

AI stays a capability we use, not the headline. The "local business automation" positioning from the previous branch is retired. Its discovery tooling stays and becomes the new client intake.

## Decisions

1. **Client:** founders first, with a second path for businesses that already exist.
2. **Identity:** Highbee is the studio. Ibrahim is the founder people deal with directly. The site says "we" for the studio and "I" when Ibrahim speaks personally (About, case study notes).
3. **Look:** two themes, light ("Paper") and true black ("Black"). The site follows the visitor's device setting, and a toggle lets them switch. Highbee red is the only accent colour.
4. **Prices:** not shown on the site. Packages describe scope; pricing happens after the discovery call.
5. **Work:** RentRight is the flagship. LaunchKit and Upvotely appear as open-source projects. TaskRite is no longer featured.
6. **Blog:** stays, and is part of the SEO plan.
7. **Branch:** the previous redesign is saved as a checkpoint commit. New work happens on `redesign/business-studio`.

## Hero

**Headline:** From idea to App Store.

**Supporting copy (chosen):**
> You bring the business. We design and build what it runs on: the website, the mobile app and the system behind them, all the way to launch day. We built our own first.

The last line, "We built our own first.", links to the RentRight case study.

Alternatives considered:
- "Most studios build what you spec. We build like it's ours, because we've done it for ours: RentRight went from a name on paper to a registered company with an app on the App Store."
- "Websites, mobile apps and the systems behind them, for founders building something real. Built by a studio that has launched its own."

## Why Highbee (three proof points)

- **We've done it for ourselves.** RentRight was named, registered, designed, built, launched and marketed by Highbee. We think like owners, not contractors.
- **Web and mobile, one team.** The marketing site, the web app, the iOS app and the backend come from one place, so they share one design and one data model.
- **Launch is part of the job.** App Store submission, analytics, messaging assistants, onboarding and outreach are part of the build, not left for later.

## Offer (no prices on the site)

| Package | What it is | Typical client |
| --- | --- | --- |
| Launch | Name and brand basics, marketing website, waitlist or lead capture | Founder validating an idea |
| Product | Web app with sign-in, payments, admin and analytics | Founder ready to build |
| App | iOS and Android app (React Native / Expo) on a shared backend, through store review | Founder or business going mobile |
| Partner | Monthly retainer to ship features and run product operations | Anyone after launch |

## Flagship case study: RentRight (confirmed facts)

| Fact | Value | Source |
| --- | --- | --- |
| Company | RentRight Africa Technology Ltd, private company limited by shares | CAC status report |
| RC number | 9592671 (status: active) | CAC status report |
| Registered | 4 June 2026 | CAC status report |
| First commit | 5 January 2026 | RentRight repo |
| Website and web app | https://rentright.live: live, open to everyone, free to start | Live site |
| iOS app | https://apps.apple.com/app/id6803720232, "Rent, records and tenancy", v0.1.5, 5.0 rating | App Store |
| Android | In progress (Play Store) | Ibrahim |
| Web stack | Next.js 16, React 19, TypeScript, Tailwind CSS 4, Supabase, Paystack, Termii | RentRight repo |
| Mobile stack | Expo SDK 57, Expo Router, React Native 0.86 | RentRight repo |

Product scope to feature: one shared record per unit (rent, receipts, agreements, repairs and messages, with landlord and tenant views), shortlets, Find a Home listings, the Property Agent workspace, and the WhatsApp and Instagram assistant.

Retired claims: "500+ beta users", "beta", and the old `rentrightng.vercel.app` link. RentRight is live, not in beta. No user numbers go on the site until Ibrahim provides real ones.

The story, in order: the problem → the name and the company → the product → web and iOS → launch and growth → what's next (Android, payments).

## Open-source projects

| Project | What it is | Live | Code |
| --- | --- | --- | --- |
| LaunchKit | Free legal document generator: privacy policies, terms and 13 other document types | https://launchkit.highbee.dev | https://github.com/highbee808/launchkit |
| Upvotely | Feature voting platform: let your users decide what's next | https://upvotely.highbee.dev | https://github.com/highbee808/upvotely |

## Site map (v1)

- **Home:** hero, the three proof points, the RentRight feature, packages, process, open source, start a project
- **Work / RentRight:** the full case study
- **Work:** RentRight plus the two open-source projects
- **Services:** the four packages and what each includes
- **How we work:** discovery → design → build → launch → partner
- **About:** Ibrahim, the studio, Lagos, working worldwide
- **Blog:** kept and restyled for SEO
- **Start a project:** the existing discovery brief flow, with one path for founders and one for existing businesses

To retire or redirect: the AI-specialist wording, the local-automation service pages, the resume page, and the TaskRite feature.

## Design system

The style guide lives at `/style-guide` (not indexed). Every page is built only from its tokens and components.
