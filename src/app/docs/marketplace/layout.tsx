import { DocsLayout } from "@/features/marketplace/server";
export const metadata = {
  title: {
    default: "Marketplace Docs",
    template: "%s | Marketplace Docs",
  },
  description:
    "Developer reference for Marketplace's seller listings and public offer catalog.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <DocsLayout>{children}</DocsLayout>;
}
