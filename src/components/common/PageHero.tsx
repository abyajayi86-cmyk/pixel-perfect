import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { familyStyles, type ColourFamily } from "@/lib/family";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  family?: ColourFamily;
  crumbs: Crumb[];
  image?: { src: string; alt: string };
  actions?: ReactNode;
};

/** Image-led inner-page introduction; the homepage uses its own separate hero. */
export function PageHero({ eyebrow, title, intro, family = "honey", crumbs, image, actions }: PageHeroProps) {
  const styles = familyStyles[family];

  return (
    <header className="border-b border-border/70 bg-cream-deep">
      <div className="container-page py-8 md:py-12">
        <Breadcrumbs items={crumbs} />
        <div
          className={cn(
            "mt-7",
            image && "grid items-center gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-14",
            !image && "max-w-3xl",
          )}
        >
          <div className={cn(image && "max-w-xl")}>
            {eyebrow ? <p className={cn("eyebrow", styles.text)}>{eyebrow}</p> : null}
            <h1 className="mt-3 text-4xl leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
            {intro ? (
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground md:text-xl">{intro}</p>
            ) : null}
            <div className={cn("mt-6 h-1 w-16 rounded-full", styles.bar)} />
            {actions ? <div className="mt-7 flex flex-wrap gap-3">{actions}</div> : null}
          </div>
          {image ? (
            <figure className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card shadow-card">
              <img
                src={image.src}
                alt={image.alt}
                width={1200}
                height={900}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="aspect-[5/4] w-full object-cover object-center"
              />
            </figure>
          ) : null}
        </div>
      </div>
    </header>
  );
}
