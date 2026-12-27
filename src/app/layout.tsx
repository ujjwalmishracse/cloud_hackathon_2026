import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import "./globals.css";
export const metadata: Metadata = { title: "CloudWise | Cloud Cost Advisor", description: "Cloud workload planning and simulated cost analysis." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="antialiased"><body><Shell>{children}</Shell></body></html>;
}
