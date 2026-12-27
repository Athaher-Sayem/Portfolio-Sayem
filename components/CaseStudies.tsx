import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { withBase } from "@/lib/base";
import { SectionHeading } from "@/components/SectionHeading";

export function CaseStudies() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 pt-24 sm:px-8 sm:pt-32">
      <SectionHeading index="03" eyebrow="Selected work" title="Five projects," accent="explained." />
      <ul className="divide-y divide-line border-b border-line">
        {caseStudies.map((study) => (
          <li key={study.slug}>
            <Link
              href={`/work/${study.slug}/`}
              className="group grid gap-6 py-8 md:grid-cols-[1fr_300px] md:items-center md:gap-12"
            >
              <div>
                <h3 className="font-display text-3xl tracking-tight text-fg transition-colors group-hover:text-accent">
                  {study.title}
                </h3>
                <p className="mt-2 max-w-xl leading-relaxed text-muted">{study.summary}</p>
                <p className="mt-3 text-sm text-faint">{study.stack.join(", ")}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  Read how it works
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </div>
              {study.image && (
                <Image
                  src={withBase(study.image.src)}
                  alt=""
                  width={study.image.width}
                  height={study.image.height}
                  className="aspect-[8/5] w-full rounded-xl border border-line object-cover object-top"
                />
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
