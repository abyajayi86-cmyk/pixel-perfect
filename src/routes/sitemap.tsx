import { createFileRoute, Link } from "@tanstack/react-router";
import { mainNav } from "@/lib/site-config";
import { SimplePage, meta } from "@/lib/simple-page";

type SupportLink = readonly [label: string, to: string];

const supportGroups: Array<{ title: string; links: SupportLink[] }> = [
  {
    title: "Our School & Learning",
    links: [
      ["Welcome to Honeytots", "/our-school/welcome"],
      ["About Honeytots", "/our-school/about"],
      ["Vision, Mission & Values", "/our-school/vision-values"],
      ["Learning at Honeytots", "/learning"],
      ["Early Years & Nursery", "/learning/early-years"],
      ["Primary School", "/learning/primary"],
      ["Curriculum", "/learning/curriculum"],
      ["Subjects", "/learning/subjects"],
      ["Assessment & Progress", "/learning/assessment"],
      ["Learning Experiences", "/learning/enrichment"],
      ["Digital Learning", "/learning/digital-learning"],
      ["Culture & Values", "/learning/culture-values"],
      ["Facilities", "/our-school/facilities"],
      ["Our Staff", "/our-school/staff"],
      ["Safeguarding", "/our-school/safeguarding"],
      ["School Policies", "/our-school/policies"],
    ],
  },
  {
    title: "Admissions",
    links: [
      ["Classes Available", "/admissions/entry-guide"],
      ["How to Apply", "/admissions/how-to-apply"],
      ["Admission Requirements", "/admissions/requirements"],
      ["School Fees & Enquiries", "/admissions/fees"],
      ["Admissions FAQs", "/admissions/faqs"],
      ["Book a School Visit", "/book-a-visit"],
    ],
  },
  {
    title: "Parents & School Life",
    links: [
      ["School Day", "/parents/school-day"],
      ["Uniform", "/parents/uniform"],
      ["Attendance", "/parents/attendance"],
      ["Health & Wellbeing", "/parents/health-wellbeing"],
      ["Homework & Reading", "/parents/homework-reading"],
      ["Food & Drink", "/parents/meals"],
      ["Term Dates", "/parents/term-dates"],
      ["Calendar & Events", "/calendar"],
      ["News & Events", "/news"],
      ["Photo Gallery", "/gallery"],
      ["Policies & Downloads", "/policies"],
      ["Parent Portal", "/parent-portal"],
    ],
  },
  {
    title: "Contact & Help",
    links: [
      ["Send an Enquiry", "/contact/enquiry"],
      ["Find Us", "/contact/find-us"],
      ["Ask Honeytots", "/ask"],
      ["Privacy Policy", "/privacy-policy"],
      ["Cookie Policy", "/cookie-policy"],
      ["Accessibility", "/accessibility"],
    ],
  },
];

export const Route = createFileRoute("/sitemap")({
  head: () => meta("Sitemap", "Every page on the Honeytots School website.", "/sitemap"),
  component: () => (
    <SimplePage title="Sitemap" intro="Every page on our website in one place.">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {mainNav.map((s) => (
          <section key={s.label}>
            <h2 className="text-xl">
              <Link to={s.to} className="hover:underline">
                {s.label}
              </Link>
            </h2>
            <ul className="mt-3 space-y-2">
              {s.children?.map((c) => (
                <li key={c.to + c.label}>
                  <Link to={c.to} className="text-muted-foreground hover:underline">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {supportGroups.map((group) => (
          <section key={group.title}>
            <h2 className="text-xl">{group.title}</h2>
            <ul className="mt-4 space-y-2">
              {group.links.map(([label, to]) => (
                <li key={to}>
                  <Link to={to} className="text-muted-foreground underline-offset-2 hover:text-navy hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </SimplePage>
  ),
});
