import { createFileRoute } from "@tanstack/react-router";
import { ButtonLink } from "@/components/common/Button";
import { LocationDetails, LocationMap } from "@/components/common/LocationSection";
import { SimplePage, meta } from "@/lib/simple-page";
import { schoolLocation } from "@/lib/site-config";

export const Route = createFileRoute("/contact/find-us")({
  head: () =>
    meta(
      "Find Us",
      `Find Honeytots School at ${schoolLocation.address} and open directions for your visit.`,
      "/contact/find-us",
    ),
  component: () => (
    <SimplePage
      title="Find Us"
      eyebrow="Contact"
      intro="Plan your visit using the school address and map below."
      family="coral"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-14">
        <div>
          <LocationDetails />
          <ButtonLink to="/book-a-visit" variant="honey" className="mt-7">
            Book a School Visit
          </ButtonLink>
        </div>
        <LocationMap />
      </div>
    </SimplePage>
  ),
});
