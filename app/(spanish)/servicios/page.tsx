import { ServicesPage } from "@/components/services-page";
import { getSiteMetadata } from "@/lib/seo";

export const generateMetadata = () => getSiteMetadata("es", "services");

export default function Page() {
  return <ServicesPage locale="es" />;
}
