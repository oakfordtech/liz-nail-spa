import { LandingPage } from "@/components/landing-page";
import { getSiteMetadata } from "@/lib/seo";

export const generateMetadata = () => getSiteMetadata("en");

export default function Page() {
  return <LandingPage locale="en" />;
}
