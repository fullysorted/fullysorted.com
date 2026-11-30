import type { Metadata } from "next";

// The post-checkout thank-you page. It carries checkout query strings and the
// same content for every seller, so it should never be indexed. The page is a
// client component and can't export metadata itself.
export const metadata: Metadata = {
  title: "Listing received",
  robots: { index: false, follow: true },
};

export default function SellSuccessLayout({ children }: { children: React.ReactNode }) {
  return children;
}
