import { CalendarDays, FileText, Info } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { CircularFeature } from "./CircularFeature";
import { FAQAccordion } from "./FAQAccordion";
import { JourneyLine } from "./JourneyLine";
import type { JourneyLineTone } from "./JourneyLine";
import { JourneySteps } from "./JourneySteps";
import type { JourneyStepsTone } from "./JourneySteps";
import { PageHero } from "./PageHero";
import { QuickLinkGrid } from "./QuickLinkGrid";
import { RelatedPages } from "./RelatedPages";
import { CallToAction } from "./CallToAction";
import { ButtonLink } from "./Button";
import { BRAND_VALUES, LEARNING_STAGES } from "@/content/brand";
import type { FAQItem, JourneyStep } from "@/content/brand";
import {
  pageContent,
  pageRouteViews,
  pageAwaitingConfirmation,
  type PageContent,
  type PageSection,
} from "@/content/pages";
import { usePageContent } from "@/lib/cms";
import { findNavSection, siteUrl, type NavLink } from "@/lib/site-config";
import type { ColourFamily } from "@/lib/family";
import type { Crumb } from "./Breadcrumbs";
import { cn } from "@/lib/utils";

export function pageMeta(path: string) {
  const view = pageRouteViews[path];
  const contentPath = view?.contentPath ?? path;
  const source = pageContent[contentPath];
  if (!source) {
    const title = "Honeytots School";
    const description = "Information for Honeytots School families.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: siteUrl(path) },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: siteUrl(path) }],
    };
  }
  const content = resolveStaticView(path, source);
  const title = `${content.title} | Honeytots School`;
  const description = content.intro.replace(/\s+/g, " ").trim().slice(0, 180);
  const imageUrl = content.image?.src.startsWith("https://") ? content.image.src : undefined;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl(path) },
      { name: "twitter:card", content: "summary_large_image" },
      ...(imageUrl
        ? [
            { property: "og:image", content: imageUrl },
            { name: "twitter:image", content: imageUrl },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: siteUrl(path) }],
  };
}

function sectionId(section: PageSection): string {
  return (
    section.id ??
    section.heading
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
}

function sectionsForView(path: string, content: PageContent): PageSection[] {
  const view = pageRouteViews[path];
  if (!view?.sectionIds || content.cmsSectionsDirect) return content.sections;
  const sourceSections = pageContent[view.contentPath]?.sections ?? [];
  const expectedHeadings = new Set(
    sourceSections
      .filter((section) => view.sectionIds?.includes(sectionId(section)))
      .map((section) => section.heading),
  );
  return content.sections.filter(
    (section) => view.sectionIds?.includes(sectionId(section)) || expectedHeadings.has(section.heading),
  );
}

function resolveStaticView(path: string, content: PageContent): PageContent {
  const view = pageRouteViews[path];
  if (!view) return content;
  const sections = sectionsForView(path, content);
  const firstParagraph = sections.flatMap((section) => section.body).find((text) => text.trim());
  const result: PageContent = {
    ...content,
    title: view.title,
    intro: firstParagraph ?? content.intro,
    sections,
  };
  if (view.sectionIds) delete result.sectionAnchors;
  return result;
}

const admissionsPages: NavLink[] = [
  { label: "Admissions overview", to: "/admissions" },
  { label: "Classes", to: "/admissions/entry-guide" },
  { label: "How to Apply", to: "/admissions/how-to-apply" },
  { label: "Requirements", to: "/admissions/requirements" },
  { label: "Fees", to: "/admissions/fees" },
  { label: "FAQs", to: "/admissions/faqs" },
];

function ContextualNavigation({ path }: { path: string }) {
  return (
    <nav aria-label="Admissions pages" className="border-b border-border bg-cream">
      <div className="container-page overflow-x-auto">
        <ul className="flex min-w-max items-center gap-1 py-2">
          {admissionsPages.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                aria-current={path === item.to ? "page" : undefined}
                className={cn(
                  "inline-flex min-h-11 items-center border-b-2 px-4 text-sm font-semibold transition-colors hover:text-navy",
                  path === item.to
                    ? "border-honey-deep text-navy"
                    : "border-transparent text-muted-foreground",
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function LearningStageCards() {
  return (
    <section aria-label="Learning stages">
      <div className="grid gap-8 md:grid-cols-2 md:gap-10">
        {LEARNING_STAGES.map((stage) => (
          <CircularFeature
            key={stage.title}
            image={stage.image}
            alt={stage.alt}
            title={stage.title}
            text={stage.text}
            to={stage.to}
            shape={stage.shape}
            mediaHeight="aspect-[3/4]"
          />
        ))}
      </div>
    </section>
  );
}

function BrandValuesCards({ awaitingConfirmation }: { awaitingConfirmation: boolean }) {
  return (
    <section aria-label="Honeytots values">
      {awaitingConfirmation ? (
        <div
          role="note"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-honey/40 bg-honey-soft px-4 py-3 text-sm text-navy-deep sm:text-base"
        >
          <span aria-hidden="true" className="mt-0.5 font-display font-extrabold tracking-wide">
            DRAFT
          </span>
          <p>
            These six values are taken from the Honeytots brand board. The school will review and
            confirm the final wording before the website is published publicly.
          </p>
        </div>
      ) : null}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {BRAND_VALUES.map((value) => {
          const Icon = value.icon;
          return (
            <article
              key={value.label}
              className="group relative flex min-h-32 items-start gap-4 rounded-[1.75rem] border border-border bg-card p-4 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-navy/25 hover:shadow-[var(--shadow-lift)]"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-navy-soft text-navy transition-transform duration-200 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              >
                <Icon className="size-5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-navy">{value.label}</h3>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">{value.tagline}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function AdmissionsClassCards({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
      {items.map((item) => {
        const divider = item.indexOf(" — ");
        const heading = divider >= 0 ? item.slice(0, divider) : item;
        const detail = divider >= 0 ? item.slice(divider + 3) : "";
        return (
          <li key={item} className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-honey-soft text-honey-deep">
              <CalendarDays aria-hidden="true" className="size-5" />
            </span>
            <h3 className="mt-3 text-xl font-bold text-navy">{heading}</h3>
            {detail ? <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p> : null}
          </li>
        );
      })}
    </ul>
  );
}

function AdmissionsDocumentCards({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-card">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-honey-soft text-honey-deep">
            <FileText aria-hidden="true" className="size-5" />
          </span>
          <p className="pt-1.5 font-semibold leading-relaxed text-navy">{item}</p>
        </li>
      ))}
    </ul>
  );
}

/**
 * Renders any page described in `src/content/pages.ts`. Every content page in
 * Phase One uses this, so restyling happens here rather than page by page.
 *
 * `appendBody` is rendered at the end of the main content column, after the
 * sections defined in pages.ts. It is used by pages that want to keep the
 * standard hero/awaiting-banner/CTA chrome but inject shared data-driven
 * components (e.g. the policy list on /policies).
 */
export function ContentPage({
  path,
  appendBody,
}: {
  path: string;
  appendBody?: ReactNode | undefined;
}) {
  const content = usePageContent(path);
  if (!content) return null;

  const sourcePath = pageRouteViews[path]?.contentPath ?? path;
  const section = findNavSection(path);
  const family = (section?.family ?? "honey") as ColourFamily;
  const isLanding = section?.to === path;
  const isAdmissions = path === "/admissions" || path.startsWith("/admissions/");
  const sections = sectionsForView(path, content);
  const showLearningStages =
    content.learningStageCards &&
    (!pageRouteViews[path]?.sectionIds ||
      pageRouteViews[path]?.sectionIds?.includes("learning") ||
      pageRouteViews[path]?.sectionIds?.includes("classes"));
  const showBrandValues =
    content.brandValuesTiles &&
    (!pageRouteViews[path]?.sectionIds ||
      pageRouteViews[path]?.sectionIds?.includes("vision-values") ||
      pageRouteViews[path]?.sectionIds?.includes("activities"));

  const crumbs: Crumb[] = [];
  if (section && section.to !== path) crumbs.push({ label: section.label, to: section.to });
  crumbs.push({ label: content.title });

  const childLinks: NavLink[] = section?.children?.filter((child) => child.to !== path) ?? [];

  return (
    <div className="inner-page">
      <PageHero
        {...(content.eyebrow ? { eyebrow: content.eyebrow } : {})}
        title={content.title}
        intro={content.intro}
        family={family}
        crumbs={crumbs}
        {...(content.image ? { image: content.image } : {})}
        {...(isAdmissions
          ? {
              actions: (
                <>
                  <ButtonLink to="/contact/enquiry" variant="primary">
                    Enquire Now
                  </ButtonLink>
                  <ButtonLink to="/book-a-visit" variant="secondary">
                    Book a School Visit
                  </ButtonLink>
                </>
              ),
            }
          : {})}
      />

      {isAdmissions ? <ContextualNavigation path={path} /> : null}

      {content.sectionAnchors?.length && !isAdmissions ? (
        <div className="container-page">
          <nav aria-label="On this page" className="border-b border-border">
            <ul className="flex gap-2 overflow-x-auto py-3">
              {content.sectionAnchors.map((anchor) => (
                <li key={anchor.id}>
                  <a
                    href={`#${anchor.id}`}
                    className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full border border-border bg-card px-4 text-sm font-semibold text-navy transition-colors hover:bg-cream-deep"
                  >
                    {anchor.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}

      {content.heroJourneyLine ? (
        <div className="container-page py-3">
          <JourneyLine tone={family as JourneyLineTone} density={16} depth={0.28} />
        </div>
      ) : null}

      <div className="container-page py-10 md:py-14">
        {pageAwaitingConfirmation(content) ? (
          <p className="mb-8 flex items-start gap-3 rounded-2xl bg-honey-soft px-5 py-4 text-sm text-navy-deep">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>
              This page contains draft placeholder text. Final wording will be provided by Honeytots
              School.
            </span>
          </p>
        ) : null}

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14">
          <div className="max-w-4xl space-y-12">
            {sections.map((block) => {
              const blockId = sectionId(block);
              const renderStagesAfter = showLearningStages && content.stageCardsAfter === block.heading;
              const renderValuesAfter = showBrandValues && content.valuesAfterSection === block.heading;
              const renderJourney = content.journeySteps && blockId === "how-to-apply";
              const isAdmissionsSource = sourcePath === "/admissions";
              return (
              <section id={blockId} key={block.heading} className="scroll-mt-24">
                <h2 className="text-2xl md:text-3xl">{block.heading}</h2>
                {block.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
                {block.list && isAdmissionsSource && blockId === "classes" ? (
                  <AdmissionsClassCards items={block.list} />
                ) : block.list && isAdmissionsSource && blockId === "requirements" ? (
                  <AdmissionsDocumentCards items={block.list} />
                ) : block.list ? (
                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {block.list.map((item) => (
                      <li
                        key={item}
                        className="rounded-full bg-cream-deep px-4 py-2 text-sm font-semibold text-navy"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {renderJourney ? (
                  <div className="mt-8">
                    <JourneySteps
                      steps={content.journeySteps ?? []}
                      tone={(family as JourneyStepsTone) ?? "navy"}
                    />
                  </div>
                ) : null}
                {renderStagesAfter ? <LearningStageCards /> : null}
                {renderValuesAfter ? (
                  <BrandValuesCards awaitingConfirmation={pageAwaitingConfirmation(content)} />
                ) : null}
              </section>
              );
            })}

            {showLearningStages && content.stageCardsAfter && !sections.some((block) => block.heading === content.stageCardsAfter) ? (
              <LearningStageCards />
            ) : null}

            {showBrandValues && content.valuesAfterSection && !sections.some((block) => block.heading === content.valuesAfterSection) ? (
              <BrandValuesCards awaitingConfirmation={pageAwaitingConfirmation(content)} />
            ) : null}

            {content.journeySteps && content.journeySteps.length > 0 && !sections.some((block) => sectionId(block) === "how-to-apply") ? (
              <section aria-label={`${content.title} journey`}>
                <JourneySteps
                  steps={content.journeySteps}
                  tone={(family as JourneyStepsTone) ?? "navy"}
                />
              </section>
            ) : null}

            {content.faqItems && content.faqItems.length > 0 ? (
              <section id="faqs" aria-label="Frequently asked questions" className="scroll-mt-24">
                <h2 className="text-2xl md:text-3xl">Questions & answers</h2>
                <p className="mt-3 max-w-2xl text-muted-foreground">
                  Tap or click any question to open the answer.
                </p>
                <div className="mt-8">
                  <FAQAccordion
                    items={content.faqItems}
                    draftAwaitingSchool={pageAwaitingConfirmation(content)}
                  />
                </div>
              </section>
            ) : null}

            {appendBody}
          </div>

          {childLinks.length > 0 ? (
            <aside className="h-fit border-l-2 border-honey pl-5 lg:sticky lg:top-28">
              <h2 className="text-lg">In this section</h2>
              <ul className="mt-4 space-y-1">
                {childLinks.map((child) => (
                  <li key={child.to + child.label}>
                    <Link
                      to={child.to}
                      className="flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold text-navy transition-colors hover:bg-card"
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </div>

        {isLanding && childLinks.length > 0 ? (
          <div className="mt-16">
            <h2 className="text-2xl md:text-3xl">Explore {content.title}</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Jump straight to the information parents ask for most.
            </p>
            <div className="mt-7">
              <QuickLinkGrid items={childLinks.map((c) => ({ ...c, family }))} columns={3} />
            </div>
          </div>
        ) : null}
      </div>

      <CallToAction
        title="Come and see Honeytots for yourself"
        intro="The best way to understand our school is to visit. We would be glad to welcome you."
        primary={{ label: "Book a Visit", to: "/book-a-visit" }}
        secondary={{ label: "Contact Us", to: "/contact" }}
      />

      {content.related && content.related.length > 0 ? (
        <RelatedPages title="Related pages" items={content.related.slice(0, 8)} />
      ) : !isLanding && childLinks.length > 0 ? (
        <RelatedPages
          title={`More in ${section?.label ?? "this section"}`}
          items={childLinks.slice(0, 8)}
        />
      ) : null}
    </div>
  );
}
