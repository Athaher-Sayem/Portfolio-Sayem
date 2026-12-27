import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/caseStudies";
import { siteConfig } from "@/data/siteConfig";
import { withBase } from "@/lib/base";
import { ThemeToggle } from "@/components/ThemeToggle";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return {};
  const title = `${study.title} by ${siteConfig.name}`;
  return {
    title,
    description: study.summary,
    openGraph: {
      title,
      description: study.summary,
      images: [{ url: withBase(study.image?.src ?? "/og.png") }],
    },
  };
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-accent">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  const study = caseStudies[index];
  if (!study) notFound();
  const next = caseStudies[(index + 1) % caseStudies.length]!;
  const heading = "font-display text-2xl tracking-tight text-fg sm:text-3xl";

  return (
    <>
      <header className="mx-auto flex h-20 max-w-3xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/#projects"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft size={15} aria-hidden="true" /> All work
        </Link>
        <ThemeToggle />
      </header>

      <main className="mx-auto max-w-3xl px-5 pb-24 pt-8 sm:px-8 sm:pt-14">
        <h1 className="font-display text-[clamp(2.4rem,7vw,4rem)] leading-tight tracking-tight">
          {study.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{study.summary}</p>
        <p className="mt-4 text-sm text-faint">{study.stack.join(", ")}</p>
        <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-sm font-semibold">
          <a
            href={`${siteConfig.links.github}/${study.repo}`}
            className="inline-flex min-h-11 items-center gap-1.5 text-accent hover:underline"
          >
            Code on GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          {study.demo && (
            <a
              href={study.demo}
              className="inline-flex min-h-11 items-center gap-1.5 text-accent hover:underline"
            >
              Try it live <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </div>

        {study.image && (
          <Image
            src={withBase(study.image.src)}
            alt={study.image.alt}
            width={study.image.width}
            height={study.image.height}
            priority
            className="mt-10 w-full rounded-xl border border-line"
          />
        )}

        <div className="mt-14 space-y-12 leading-relaxed text-muted">
          <section className="space-y-4">
            <h2 className={heading}>The problem</h2>
            <p>{study.problem}</p>
          </section>
          <section className="space-y-4">
            <h2 className={heading}>What I built</h2>
            <Bullets items={study.built} />
          </section>
          <section className="space-y-4">
            <h2 className={heading}>{study.hard.title}</h2>
            <p>{study.hard.text}</p>
          </section>
          <section className="space-y-4">
            <h2 className={heading}>How it is tested</h2>
            <Bullets items={study.checked} />
          </section>
          <section className="space-y-4">
            <h2 className={heading}>What is still open</h2>
            <Bullets items={study.limits} />
          </section>
        </div>

        <nav aria-label="Next project" className="mt-16 border-t border-line pt-8">
          <Link href={`/work/${next.slug}/`} className="group inline-flex items-center gap-3">
            <span className="font-display text-2xl tracking-tight transition-colors group-hover:text-accent">
              Next: {next.title}
            </span>
            <ArrowRight size={18} aria-hidden="true" className="text-accent" />
          </Link>
        </nav>
      </main>
    </>
  );
}
