import "server-only";

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { parse } from "yaml";

const contractPath = () =>
  join(process.cwd(), "src/features/marketplace/api/openapi.yaml");

/** The machine-readable contract, read from its source file (the route is prerendered at build time). */
export async function openApiYamlResponse() {
  const yaml = await readFile(contractPath(), "utf8");
  return new Response(yaml, {
    headers: {
      "Content-Type": "application/yaml; charset=utf-8",
      "Content-Disposition": 'inline; filename="marketplace.openapi.yaml"',
    },
  });
}

/** The same contract as JSON, for tools that do not read YAML. */
export async function openApiJsonResponse() {
  const document = parse(await readFile(contractPath(), "utf8"));
  return Response.json(document, {
    headers: {
      "Content-Disposition": 'attachment; filename="marketplace.openapi.json"',
    },
  });
}
