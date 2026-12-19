# Hosting decision — free-only until revenue

## Verified current state (2026-12-15)

- `bestapplicationes.atwebpages.com` returned Not Found over HTTP and did not load over HTTPS in the previous inspection.
- `arminehsanshoop.atwebpages.com` loads only after bypassing an SSL common-name mismatch. Its visible purpose is a Persian public-information request service, not this adult-video project. Do not overwrite its document root or repurpose it.
- `cp1.biz.nf` is the hosting control panel, not the public site URL.
- No dedicated adult-platform domain/document root has been verified.
- TinyFish's latest completed run reported wallet balance `-$0.30`; do not initiate further metered browser runs until the balance is restored. No top-up is authorized under the free-only-until-revenue rule.

## Hosting policy gate

The current AtWebPages terms must be reviewed directly and the provider must confirm in writing that the exact account/plan permits the intended lawful adult-oriented site before any adult-related files are uploaded. A generic statement that PHP/MySQL is supported is not permission for adult content. The provider's terms also state that users are responsible for hosted content and that accounts/pages may be removed for rule violations.

Do not assume generic free PHP hosts permit adult content. Several providers' published terms explicitly prohibit adult material, including x10Hosting free accounts and TinkerHost free accounts. Do not deploy there.

## Approved deployment gate

A deployment target is acceptable only after all of the following are evidenced:

1. The user controls the domain and a dedicated document root for this project.
2. The exact hosting plan's current acceptable-use policy permits the site's intended content in writing.
3. HTTPS is valid for the project hostname.
4. PHP version and database support are confirmed.
5. The host can meet privacy, takedown, backup, access-control and jurisdiction requirements.
6. Video media is delivered through a provider that explicitly permits the content category; do not put a video library on a low-bandwidth shared PHP host.
7. No existing unrelated website or data is overwritten.

## Current decision

**No deployment is authorized by technical evidence yet.** Keep the MVP in GitHub and continue free code/test work. Do not buy hosting, domains, storage, CDN, age-verification or payment services before revenue. Do not publish user-uploaded or third-party media until rights, adult status, consent and moderation records are verified.
