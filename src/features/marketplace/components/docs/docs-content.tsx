import Link from "next/link";
import { docsBase } from "../../docs/navigation";
import { CodeBlock } from "./code-examples";

// Marketplace's developer docs. Everything here follows src/features/marketplace/api/openapi.yaml
// and the feature README. When the contract changes, update both.

const api = "/api/v1/marketplace";
const linkClass = "underline underline-offset-4 hover:text-muted-foreground";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function Table({
  headers,
  rows,
}: {
  headers: string[];
  rows: React.ReactNode[][];
}) {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-left text-sm">
        <thead className="bg-muted/50">
          <tr>
            {headers.map((h) => (
              <th scope="col" key={h} className="px-4 py-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 align-top leading-6">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Endpoint({ method, path }: { method: string; path: string }) {
  return (
    <p className="flex flex-wrap items-center gap-3">
      <span className="rounded border px-2 py-1 text-xs font-semibold">
        {method}
      </span>
      <code className="text-sm break-all">{path}</code>
    </p>
  );
}

const P = ({ children }: { children: React.ReactNode }) => (
  <p className="max-w-3xl leading-7">{children}</p>
);
const C = ({ children }: { children: React.ReactNode }) => (
  <code className="rounded bg-muted px-1 py-0.5 text-sm">{children}</code>
);

const offerExample = `{
  "data": {
    "items": [
      {
        "offerId": "clx…",
        "productId": "clx…",
        "sellerId": "clx…",
        "name": "Wireless mouse pad",
        "categorySlug": "electronics",
        "hasVariations": false,
        "priceMinor": 1999,
        "maximumPriceMinor": 1999,
        "currency": "EUR",
        "stock": 20,
        "availability": "in_stock",
        "status": "active",
        "updatedAt": "2026-11-28T10:15:00.000Z"
      }
    ],
    "nextCursor": null
  }
}`;

export function DocsContent({ slug }: { slug: string }) {
  switch (slug) {
    case "":
      return (
        <div className="space-y-10">
          <P>
            Marketplace is where outside sellers register a shop and list
            products. Other modules use it to read the public offer catalog and
            to show a shop its sales. This guide is for the teams that call
            Marketplace: Storefront, Search &amp; Recommendations, Analytics,
            Marketing and Logistics.
          </P>
          <Section title="What Marketplace owns">
            <Table
              headers={["Data", "Meaning"]}
              rows={[
                [
                  "Shops (sellers)",
                  "A shop, its status (pending, active, suspended, terminated) and its members.",
                ],
                [
                  "Listings (offers)",
                  "What a shop sells: product facts, variations, prices, stock set by the seller, images and moderation status.",
                ],
                [
                  "Public catalog",
                  "Only offers whose offer, shop and product are active and that have an active item.",
                ],
              ]}
            />
            <P>
              Marketplace reads sales from the shared order tables but does not
              write orders, payments or stock reservations. Commission and
              payouts are not built yet.
            </P>
          </Section>
          <Section title="Where to start">
            <ul className="list-disc space-y-2 pl-6">
              <li>
                Want the catalog? See{" "}
                <Link href={`${docsBase}/catalog`} className={linkClass}>
                  Catalog feed
                </Link>
                .
              </li>
              <li>
                Need one product or offer?{" "}
                <Link href={`${docsBase}/offer`} className={linkClass}>
                  Get an offer
                </Link>{" "}
                or{" "}
                <Link href={`${docsBase}/product`} className={linkClass}>
                  Get a product
                </Link>
                .
              </li>
              <li>
                Working in the same app? Import from{" "}
                <C>@/features/marketplace/server</C> instead of fetching the
                routes.
              </li>
            </ul>
          </Section>
        </div>
      );

    case "quick-start":
      return (
        <div className="space-y-10">
          <Section title="Read the catalog">
            <P>
              Public reads need no sign-in. Start the app (see the repository
              README), then:
            </P>
            <CodeBlock
              code={`curl "http://localhost:3000${api}/catalog/offers?limit=2"`}
            />
            <P>
              Follow <C>nextCursor</C> until it is <C>null</C>, then poll with{" "}
              <C>updatedSince</C>.
            </P>
          </Section>
          <Section title="Create test data locally">
            <ol className="list-decimal space-y-2 pl-6">
              <li>
                Add your e-mail to <C>MARKETPLACE_MODERATOR_EMAILS</C> in{" "}
                <C>.env</C>.
              </li>
              <li>
                Insert one row into <C>Category</C> (listing needs at least one
                category).
              </li>
              <li>
                Open <C>/seller</C>, create an account, set up a shop and list a
                product.
              </li>
              <li>
                As a moderator call{" "}
                <C>
                  POST {api}/sellers/{"{sellerId}"}/approve
                </C>{" "}
                and{" "}
                <C>
                  POST {api}/offers/{"{offerId}"}/approve
                </C>
                . The offer now appears in the catalog.
              </li>
            </ol>
          </Section>
        </div>
      );

    case "catalog":
      return (
        <div className="space-y-10">
          <Endpoint method="GET" path={`${api}/catalog/offers`} />
          <P>
            Every public offer, oldest change first. Public, no session needed.
            This is the feed Search &amp; Recommendations and Storefront read.
          </P>
          <Table
            headers={["Query", "Meaning"]}
            rows={[
              ["updatedSince", "ISO 8601 time. Only offers changed after it."],
              ["limit", "1 to 200, default 100."],
              [
                "cursor",
                "Opaque. Send back unchanged with the same updatedSince.",
              ],
            ]}
          />
          <Section title="How to use it">
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Full load:</strong> call without <C>updatedSince</C> and
                follow <C>nextCursor</C> until it is null.
              </li>
              <li>
                <strong>Changes only:</strong> pass the largest <C>updatedAt</C>{" "}
                you have seen as <C>updatedSince</C>.
              </li>
              <li>
                Listing edits (product facts, price, stock set by the seller,
                images) bump <C>updatedAt</C>. Stock changes made by checkout do
                not, so read <C>available</C> when you need current
                availability.
              </li>
              <li>
                Offers that stop being public drop out of the feed and are not
                reported. Repeat a full load from time to time.
              </li>
            </ul>
          </Section>
          <Section title="Example (shortened)">
            <CodeBlock code={offerExample} />
          </Section>
        </div>
      );

    case "offer":
      return (
        <div className="space-y-10">
          <Endpoint method="GET" path={`${api}/offers/{offerId}`} />
          <P>
            One public offer. An unknown offer, or one that is not public,
            answers <C>404 OFFER_NOT_FOUND</C>. That also makes this the way to
            check whether an offer you indexed earlier is still public.
          </P>
          <Section title="Offer shape">
            <P>
              An offer carries its product&apos;s name, description, category (
              <C>categorySlug</C>) and attributes. <C>items</C> lists the active
              offer items, one per variation. Each item has <C>offerItemId</C>,{" "}
              <C>priceMinor</C>, <C>stock</C> and <C>available</C> (on hand
              minus held), plus <C>options</C> such as Size and Color. A product
              without variations has one item with <C>variantCode</C>{" "}
              <C>default</C> and <C>hasVariations: false</C>.
            </P>
            <P>
              Carts and order lines reference <C>offerItemId</C>.{" "}
              <C>variationOptions</C> lists the option names in display order,
              ready for option pickers. Measurements (<C>lengthCm</C>,{" "}
              <C>widthCm</C>, <C>heightCm</C>, <C>weightGrams</C>) are those of
              the first item.
            </P>
          </Section>
        </div>
      );

    case "product":
      return (
        <div className="space-y-10">
          <Endpoint method="GET" path={`${api}/products/{productId}`} />
          <P>
            Look up a product by the <C>productId</C> from a catalog or offer
            response. A product that is unknown, or whose offer or shop is not
            public, answers <C>404 PRODUCT_NOT_FOUND</C>. Storefront uses this
            for product pages.
          </P>
        </div>
      );

    case "seller-offers":
      return (
        <div className="space-y-10">
          <Endpoint method="GET" path={`${api}/sellers/{sellerId}/offers`} />
          <P>
            The public offers of one shop. Public reads never return a
            shop&apos;s legal name, e-mail or address. A shop&apos;s own members
            see all their listings, including pending and rejected ones, with{" "}
            <C>GET {api}/offers?sellerId=&amp;status=</C>.
          </P>
        </div>
      );

    case "sales":
      return (
        <div className="space-y-10">
          <Endpoint method="GET" path={`${api}/sellers/{sellerId}/sales`} />
          <P>
            The purchased order lines of one shop, newest first. Shop members
            only. Marketplace records no sales: it reads the shared{" "}
            <C>OrderLine</C> rows of the shop&apos;s offer items, so the
            checkout owner&apos;s orders show up here.
          </P>
          <Table
            headers={["Field", "Meaning"]}
            rows={[
              ["orderLineId, orderId", "Canonical order identifiers."],
              ["offerId, offerItemId", "What was bought."],
              ["productName, variantLabel", "Names at display time."],
              ["quantity, unitPriceMinor, totalMinor", "Integer minor units."],
              [
                "orderStatus, paid",
                "Order status; true when a payment is confirmed.",
              ],
            ]}
          />
        </div>
      );

    case "rules":
      return (
        <div className="space-y-10">
          <Section title="Shops">
            <P>
              A shop starts <C>pending</C>, then becomes <C>active</C>{" "}
              (approved) or <C>terminated</C> (rejected, with a reason).
              Suspended and terminated shops cannot change details or list
              products. A user has at most one shop that is not terminated.
            </P>
          </Section>
          <Section title="Listings and review">
            <ul className="list-disc space-y-2 pl-6">
              <li>
                A new offer is <C>pending</C>. A moderator moves it to{" "}
                <C>active</C> or <C>rejected</C>.
              </li>
              <li>
                Changing text, category, attributes, images, which variations
                exist, their labels or images, or measurements sends an active
                offer back to pending. Price and stock changes do not.
              </li>
              <li>
                Product facts can only change while no other shop offers the
                same product (<C>PRODUCT_SHARED</C>).
              </li>
              <li>
                Up to 100 variations. Removed variations are deactivated, never
                deleted, so carts and order history keep their references.
              </li>
            </ul>
          </Section>
          <Section title="Stock">
            <P>
              The seller sets <C>onHand</C>. It cannot go below <C>held</C>.
              Reservations and decrements belong to the checkout owner.
            </P>
          </Section>
          <Section title="Images">
            <P>
              JPG, PNG or WEBP, at most 5 MiB. An image is public once a public
              offer uses it. Before that only shop members (and moderators once
              attached) can see it.
            </P>
          </Section>
        </div>
      );

    case "money":
      return (
        <div className="space-y-10">
          <Table
            headers={["Topic", "Rule"]}
            rows={[
              [
                "Money",
                "Integer minor units, VAT included, EUR only (1999 = EUR 19.99). Prices are before discounts.",
              ],
              ["IDs", "Canonical cuid IDs, without prefixes."],
              ["Time", "ISO 8601, UTC."],
              ["Success", "{ data }"],
              ["Failure", "{ error: { code, message, fieldErrors? } }"],
              ["Statuses", "Lowercase on the wire."],
            ]}
          />
        </div>
      );

    case "teams":
      return (
        <div className="space-y-10">
          <Table
            headers={["Team", "What it uses", "Notes"]}
            rows={[
              [
                "Storefront",
                "Catalog feed, offer and product lookups.",
                "Carts and order lines reference offerItemId. Checkout owns reservations and order writes.",
              ],
              [
                "Search & Recommendations",
                "Catalog feed.",
                "Full load plus updatedSince. Repeat a full load now and then.",
              ],
              [
                "Marketing",
                "productId from the catalog.",
                "Prices are before discounts. Marketplace has no promotion fields.",
              ],
              [
                "Logistics",
                "Optional measurements on the offer.",
                "Unset measurements are omitted. Stock authority is still an open decision.",
              ],
              [
                "Analytics & Reporting",
                "Catalog and sales reads.",
                "Sales come from the shared order tables.",
              ],
              [
                "Admin & Identity",
                "Session, permissions and moderation pages.",
                "Moderator e-mails are an interim setting until permissions are published.",
              ],
              [
                "Accounting",
                "Not connected yet.",
                "The schema has no commission or payout record. Agree a relation on OrderLine first.",
              ],
            ]}
          />
          <P>
            Open decisions are listed in the{" "}
            <a
              href="https://github.com/rohit4242/shop-solution/blob/main/src/features/marketplace/README.md#open-decisions"
              className={linkClass}
            >
              feature README
            </a>
            .
          </P>
        </div>
      );

    case "errors":
      return (
        <div className="space-y-10">
          <Table
            headers={["HTTP", "Codes"]}
            rows={[
              ["400", "VALIDATION_ERROR (with fieldErrors)"],
              ["401", "UNAUTHENTICATED"],
              ["403", "FORBIDDEN"],
              [
                "404",
                "SELLER_NOT_FOUND, OFFER_NOT_FOUND, PRODUCT_NOT_FOUND, IMAGE_NOT_FOUND",
              ],
              [
                "409",
                "SELLER_EXISTS, SELLER_NOT_ALLOWED, OFFER_LOCKED, INVALID_STATUS_CHANGE, PRODUCT_SHARED, STOCK_BELOW_HELD, IMAGE_IN_USE, CONCURRENT_UPDATE",
              ],
              ["413 / 415", "IMAGE_TOO_LARGE / INVALID_IMAGE"],
            ]}
          />
        </div>
      );

    case "openapi":
      return (
        <div className="space-y-10">
          <P>
            The machine-readable contract (version 3.0.0), generated from the
            schemas the routes use.
          </P>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <a href={`${docsBase}/openapi.yaml`} className={linkClass}>
                openapi.yaml
              </a>
            </li>
            <li>
              <a href={`${docsBase}/openapi.json`} className={linkClass}>
                openapi.json
              </a>
            </li>
          </ul>
        </div>
      );

    default:
      return null;
  }
}
