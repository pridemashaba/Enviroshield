# Google Search Console setup for nmenviroshield.co.za

This guide takes you through getting the website into Google Search Console, proving you own the domain, telling Google about every page, and checking how the site does in Google Search. You need:

- a Google account (use the business one, so access is not tied to one person);
- a login to Cloudflare for `nmenviroshield.co.za`. Cloudflare runs the domain's DNS: its name servers are `arch.ns.cloudflare.com` and `hope.ns.cloudflare.com`.

Nothing here changes the website itself or its name servers. The only change you make is adding one TXT record in Cloudflare, and only if Google asks for one.

## Before you start: the site's main address

The website's main address is **https://www.nmenviroshield.co.za**. These other addresses send visitors and Google there automatically, with a permanent redirect:

| Address | Goes to |
| --- | --- |
| https://nmenviroshield.co.za | https://www.nmenviroshield.co.za |
| http://nmenviroshield.co.za and http://www.nmenviroshield.co.za | https://www.nmenviroshield.co.za |
| https://enviroshield-tau.vercel.app (the Vercel address) | the same page on https://www.nmenviroshield.co.za |

Each page also tells Google its own main address (a "canonical URL"), so Google indexes one copy of each page, not several.

## 1. Add the Domain property

A **Domain** property covers every version of the address at once: with and without `www`, and `http` and `https`.

1. Go to <https://search.google.com/search-console> and sign in.
2. Open the property menu at the top left and choose **Add property**.
3. Under **Domain** (the left-hand box, not "URL prefix"), type:

   ```
   nmenviroshield.co.za
   ```

   Type it exactly like this: no `https://`, no `www.` and no `/` at the end.
4. Click **Continue**.

## 2. Get Google's TXT verification record

Google now shows a box headed **Verify domain ownership via DNS record**.

1. Leave the record type as **TXT**.
2. Click **Copy** next to the value. It looks like this, with your own code in place of the Xs:

   ```
   google-site-verification=XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```

3. Keep this Google tab open. You will come back to click **Verify**.

> **A Google record already exists on the domain.** On 22 December 2026 the domain already had a TXT record starting `google-site-verification=9jAIscAZ…`. Someone has already started, or finished, verifying the domain in Search Console.
>
> - If Search Console verifies the domain straight away in step 1, or the value Google shows you is the same as that record, you do not need to add anything. Go to step 4.
> - If Google shows a different value, add it as a new record in step 3. Do not delete or edit the existing record: it may be what keeps someone else's access working. A domain can have several Google verification records at once.

## 3. Add the TXT record in Cloudflare

1. Go to <https://dash.cloudflare.com> and sign in.
2. Click the domain **nmenviroshield.co.za**.
3. In the left menu, click **DNS**, then **Records**.
4. Click **Add record** and fill it in exactly like this:

   | Field | What to enter |
   | --- | --- |
   | **Type** | `TXT` |
   | **Name** | `@` (Cloudflare shows it as `nmenviroshield.co.za` once saved) |
   | **Content** | The whole value you copied from Google, starting `google-site-verification=` |
   | **TTL** | `Auto` |

5. Click **Save**.

Leave every other DNS record as it is. In particular, keep the existing records that point the website to Vercel and the `v=spf1 …` TXT record, which protects the business email address. TXT records have no orange-cloud proxy setting, so there is nothing to change there.

## 4. Verify ownership

1. Go back to the Google tab and click **Verify**.
2. If Google says **Ownership verified**, you are done with this step.
3. If it says it could not find the record, wait 10 to 15 minutes and click **Verify** again. Cloudflare usually publishes changes within a few minutes, but Google can take longer to see them, occasionally up to a day.

**Leave the TXT record in place permanently.** Google checks it again from time to time. If it is removed, the domain becomes unverified and you lose access to the reports.

## 5. Submit the sitemap

The sitemap lists every public page of the site so Google can find them all. It is at:

```
https://www.nmenviroshield.co.za/sitemap.xml
```

1. In Search Console, make sure **nmenviroshield.co.za** is selected at the top left.
2. In the left menu, click **Indexing**, then **Sitemaps**.
3. Under **Add a new sitemap**, enter the full address above and click **Submit**.
4. After a short while the status should change to **Success**, with **12** discovered pages.

The sitemap updates itself every time the website is deployed. You do not need to submit it again after changes. Google re-reads it on its own.

## 6. Inspect a page

Use this to check whether Google knows about a specific page and has indexed it.

1. Click the search bar at the very top of Search Console (**Inspect any URL in "nmenviroshield.co.za"**).
2. Paste the page's full address, for example `https://www.nmenviroshield.co.za/services`, and press Enter.
3. Read the result:
   - **URL is on Google** means the page is indexed and can appear in search results.
   - **URL is not on Google** means it is not indexed yet. This is normal for a new site in the first days or weeks.
4. To check the page as it is right now rather than Google's last visit, click **Test live URL**. A successful test confirms Google can reach and read the page.

## 7. Request indexing

You can ask Google to visit a page sooner. This speeds things up but does not guarantee indexing.

1. Inspect the page as in step 6.
2. Click **Request indexing** and wait about a minute while Google runs its checks.
3. When it says **Indexing requested**, you are done. Google usually visits within a few days.

Google allows only a small number of requests per day, roughly 10. Request indexing once for the most important pages and do not repeat it for the same page:

1. `https://www.nmenviroshield.co.za/`
2. `https://www.nmenviroshield.co.za/services`
3. `https://www.nmenviroshield.co.za/services/occupational-health-safety`
4. `https://www.nmenviroshield.co.za/services/environmental-health`
5. `https://www.nmenviroshield.co.za/services/training-capacity-building`
6. `https://www.nmenviroshield.co.za/about`
7. `https://www.nmenviroshield.co.za/contact`

The sitemap takes care of the rest.

## 8. Monitor indexing errors

1. In the left menu, click **Indexing**, then **Pages**.
2. The chart shows how many pages are **Indexed** and **Not indexed**. Below it, **Why pages aren't indexed** lists the reasons.

Some reasons are expected for this site and need no action:

| Reason | Why it appears |
| --- | --- |
| **Page with redirect** | Addresses such as `https://nmenviroshield.co.za/` or the Vercel address redirect to the main address. Google lists the redirecting address here and indexes the main one. |
| **Alternate page with proper canonical tag** | Google found a copy of a page at another address and correctly chose the main one. |
| **Not found (404)** | Someone linked to, or Google tried, an address that does not exist. One or two are normal. |
| **Excluded by 'noindex' tag** | Only expected for the "Page not found" page. |

These need attention:

| Reason | What to do |
| --- | --- |
| **Server error (5xx)** | The website failed when Google visited. Check the site loads, then click the issue and **Validate fix**. |
| **Blocked by robots.txt** | Should not happen: the site blocks nothing. Ask your developer to check `https://www.nmenviroshield.co.za/robots.txt`. |
| A main page listed under **Crawled – currently not indexed** or **Discovered – currently not indexed** for several weeks | Google has not judged the page worth indexing yet. Make sure it has useful, specific content, and request indexing once (step 7). |

Search Console also emails the account owner when it finds a new problem.

## 9. Monitor search performance

1. In the left menu, click **Performance**, then **Search results**.
2. The four boxes at the top show:
   - **Total clicks:** how many times people clicked through to the site from Google.
   - **Total impressions:** how many times the site appeared in someone's results.
   - **Average CTR:** the share of impressions that became clicks.
   - **Average position:** the site's average ranking. Lower is better; 1 is the top.
3. Below the chart, the tabs show which **Queries** (search terms) found the site and which **Pages** were shown.
4. Use **Date** at the top to compare periods, for example the last 3 months against the 3 months before.

Data starts appearing a few days after verification and is about two days behind.

## 10. Troubleshooting verification

| Problem | What to check |
| --- | --- |
| Google cannot find the TXT record | Wait 15 minutes and try again. Make sure **Name** is `@`, not `www` and not the full domain typed twice. Make sure **Content** is the whole value including `google-site-verification=`, with no spaces or quote marks at either end. |
| You want to check the record yourself | Open <https://dns.google/query?name=nmenviroshield.co.za&rr_type=TXT>. Your `google-site-verification=…` value should appear in the answer. |
| The record is there but verification still fails | Make sure the property type is **Domain** and the name is exactly `nmenviroshield.co.za`. A "URL prefix" property for `https://www.nmenviroshield.co.za` uses different checks. |
| You were verified but lost access | The TXT record has probably been removed or changed. Add it back exactly as Google shows it under **Settings → Ownership verification**. |
| Someone else already owns the property | An owner can add you under **Settings → Users and permissions**. |
| Sitemap status is **Couldn't fetch** | Open the sitemap address in a browser. If it loads, wait a day and submit it again. Google sometimes reports this briefly for new sitemaps. |

## Checking the structured data

The pages contain structured data that tells Google who the business is, what each service is, and where each page sits in the site. You can check it at any time:

1. Go to <https://search.google.com/test/rich-results>.
2. Paste a page address, for example `https://www.nmenviroshield.co.za/services/environmental-health`, and click **Test URL**.
3. It should show **Breadcrumbs** as a valid item and no errors.

The structured data only contains details published on the website: the company name, logo, email address, phone numbers and founder. It has no street address, so there is no local business listing. To appear in Google Maps and local results, create a free Google Business Profile at <https://business.google.com> and verify it there.

## For the developer: keeping the SEO setup correct

- The main address is set once, as `SITE_URL` in `lib/seo.ts`, and once in the Vercel-address redirect in `next.config.ts`. To make `https://nmenviroshield.co.za` (without `www`) the main address instead, change both. Then, in Vercel under **Project → Settings → Domains**, make `nmenviroshield.co.za` the primary domain and set `www.nmenviroshield.co.za` to redirect to it. Change the code and Vercel together, or Google receives conflicting signals.
- When you add a public page, add it to `PUBLIC_PAGES` in `lib/seo.ts`, so it appears in the sitemap. Give it a title, description and canonical address with `pageMetadata()` from `lib/metadata.ts`.
- When you change a page's content, update its `lastModified` date in `PUBLIC_PAGES`.
- The site icon and the social sharing image are `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico`, `app/opengraph-image.png` and `app/twitter-image.png`.
