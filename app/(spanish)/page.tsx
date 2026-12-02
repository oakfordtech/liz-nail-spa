import { LandingPage } from "@/components/landing-page";
import { getSiteMetadata } from "@/lib/seo";

export const generateMetadata = () => getSiteMetadata("es");

export default function Page() {
  return <LandingPage locale="es" />;
}
