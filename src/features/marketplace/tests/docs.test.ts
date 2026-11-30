import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { DocsContent } from "../components/docs/docs-content";
import { docPages } from "../docs/navigation";
import { openApiJsonResponse, openApiYamlResponse } from "../server/docs";

// The /docs/marketplace site: every page in the menu has content, and the served contract is the source file.

const contractFile = "src/features/marketplace/api/openapi.yaml";

describe("Marketplace docs", () => {
  it.each(docPages.map((p) => [p.slug || "(overview)", p.slug]))(
    "page %s has content",
    (_label, slug) => {
      expect(DocsContent({ slug })).not.toBeNull();
    },
  );

  it("an unknown page has no content (the route answers 404)", () => {
    expect(DocsContent({ slug: "nope" })).toBeNull();
  });

  it("every API page in the menu is an operation in the contract", () => {
    const contract = parse(readFileSync(contractFile, "utf8"));
    for (const page of docPages.filter((p) => p.path)) {
      const path = page.path!.replace("/api/v1/marketplace", "");
      expect(contract.paths).toHaveProperty([path]);
    }
  });

  it("serves openapi.yaml exactly as the source file", async () => {
    const response = await openApiYamlResponse();
    expect(response.headers.get("content-type")).toContain("application/yaml");
    expect(await response.text()).toBe(readFileSync(contractFile, "utf8"));
  });

  it("serves the same contract as JSON", async () => {
    const response = await openApiJsonResponse();
    expect(await response.json()).toEqual(
      parse(readFileSync(contractFile, "utf8")),
    );
  });
});
