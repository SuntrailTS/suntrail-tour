import Image from "next/image";
import { Check, ChevronDown, Minus } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

// No Shoebill photo in the project yet; Murchison Falls stands in.
const featureImage = "/assets/images/destination/ouganda/murchison-falls.webp";

export const ugandaFlagshipAnchor = "safari-21-jours";

type Day = { day: string; title: string; text: string; stay: string };
type Detail = { label: string; value: string };

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-4 text-md ${light ? "text-[#F0C46C]" : "text-[#BA6827]"}`}
    >
      <Image width={30} height={30} src="/assets/images/banner/icon/06.svg" alt="" />
      {children}
    </span>
  );
}

export default async function UgandaFlagship() {
  const t = await getTranslations("Destination.uganda.flagship");
  const meta = t.raw("meta") as string[];
  const intro = t.raw("intro") as string[];
  const highlights = t.raw("highlights") as string[];
  const species = t.raw("species") as string[];
  const wildlife = t.raw("wildlife") as string[];
  const days = t.raw("days") as Day[];
  const details = t.raw("details") as Detail[];
  const included = t.raw("included") as string[];
  const excluded = t.raw("excluded") as string[];

  return (
    <div id={ugandaFlagshipAnchor} className="scroll-mt-32">
      {/* Banner */}
      <section className="relative overflow-hidden bg-[#1B2420] py-24 text-white lg:py-36">
        <Image
          src={featureImage}
          alt={t("imageAlt")}
          fill
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2420]/95 via-[#1B2420]/75 to-[#1B2420]/30" />
        <div className="container-x relative z-10">
          <div className="max-w-5xl">
            <Eyebrow light>{t("eyebrow")}</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl">
              {t("title")}
            </h2>
            <p className="mt-6 max-w-4xl text-base leading-8 text-white/85 md:text-lg">
              {t("lead")}
            </p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {meta.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-[#D49A3A]/40 bg-[#D49A3A]/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#F0C46C]"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/demande-devis" className="rts-btn btn-primary">
                {t("enquireCta")}
              </Link>
              <a
                href="#safari-21-jours-programme"
                className="rts-btn btn-border border border-white/60 text-white"
              >
                {t("itineraryTitle")}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Overview, highlights and practical details */}
      <section className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div>
            <div className="space-y-5 text-base leading-relaxed text-gray-700 md:text-lg">
              {intro.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
            <h3 className="mt-12 font-display text-3xl font-bold text-gray-950 md:text-4xl">
              {t("highlightsTitle")}
            </h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-gray-700">
                  <Check className="mt-1 size-5 shrink-0 text-[#2E6F3E]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-2xl border border-stone-200 bg-white p-7 shadow-md lg:sticky lg:top-40 md:p-9">
            <h3 className="font-display text-2xl font-bold text-gray-950 md:text-3xl">
              {t("detailsTitle")}
            </h3>
            <dl className="mt-6 divide-y divide-stone-200">
              {details.map((item) => (
                <div key={item.label} className="grid grid-cols-[auto_1fr] gap-4 py-3">
                  <dt className="text-sm font-semibold uppercase tracking-wide text-[#BA6827]">
                    {item.label}
                  </dt>
                  <dd className="text-right text-base text-gray-800">{item.value}</dd>
                </div>
              ))}
            </dl>
            <Link
              href="/demande-devis"
              className="rts-btn btn-primary mt-8 w-full justify-center text-center"
            >
              {t("enquireCta")}
            </Link>
          </aside>
        </div>
      </section>

      {/* Birds and wildlife */}
      <section className="bg-[#2E6F3E] py-20 text-white lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-3xl font-bold text-white md:text-4xl">
              {t("speciesTitle")}
            </h3>
            <ul className="mt-6 flex flex-wrap gap-3">
              {species.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm text-white"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-white/75">{t("speciesNote")}</p>
          </div>
          <div>
            <h3 className="font-display text-3xl font-bold text-white md:text-4xl">
              {t("wildlifeTitle")}
            </h3>
            <ul className="mt-6 flex flex-wrap gap-3">
              {wildlife.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm text-white"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Day by day */}
      <section id="safari-21-jours-programme" className="scroll-mt-32 bg-[#EFEAE0] py-20 lg:py-28">
        <div className="container-x">
          <div className="mx-auto mb-12 max-w-4xl text-center">
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <h2>{t("itineraryTitle")}</h2>
            <p>{t("itineraryLead")}</p>
          </div>
          <ol className="mx-auto grid max-w-6xl gap-4">
            {days.map((day, index) => (
              <li key={day.day}>
                <details
                  open={index === 0}
                  className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  <summary className="flex cursor-pointer list-none items-center gap-5 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                    <span className="shrink-0 rounded-full bg-[#BA6827] px-4 py-2 text-xs font-bold uppercase tracking-wide text-white">
                      {day.day}
                    </span>
                    <span className="flex-1 font-display text-xl font-bold text-gray-950 md:text-2xl">
                      {day.title}
                    </span>
                    <ChevronDown
                      className="size-5 shrink-0 text-[#BA6827] transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="border-t border-stone-200 px-5 pb-6 pt-4 text-base leading-relaxed text-gray-700 md:px-6">
                    <p>{day.text}</p>
                    {day.stay && (
                      <p className="mt-3 text-[#2E6F3E]">
                        <strong>{t("stayLabel")}</strong> {day.stay}
                      </p>
                    )}
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Included / excluded */}
      <section className="bg-[#FBF9F4] py-20 lg:py-28">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl bg-white p-7 shadow-md md:p-9">
            <h3 className="font-display text-2xl font-bold text-gray-950 md:text-3xl">
              {t("includedTitle")}
            </h3>
            <ul className="mt-6 grid gap-3">
              {included.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-gray-700">
                  <Check className="mt-1 size-5 shrink-0 text-[#2E6F3E]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-white p-7 shadow-md md:p-9">
            <h3 className="font-display text-2xl font-bold text-gray-950 md:text-3xl">
              {t("excludedTitle")}
            </h3>
            <ul className="mt-6 grid gap-3">
              {excluded.map((item) => (
                <li key={item} className="flex gap-3 text-base leading-relaxed text-gray-700">
                  <Minus className="mt-1 size-5 shrink-0 text-[#BA6827]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section className="relative overflow-hidden bg-[#1B2420] py-20 text-white lg:py-28">
        <div className="container-x relative z-10">
          <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-7 shadow-2xl shadow-black/20 md:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="max-w-3xl font-display text-4xl font-bold leading-tight text-white md:text-5xl">
                  {t("enquireTitle")}
                </h2>
                <p className="mt-5 max-w-3xl text-base leading-8 text-white/78 md:text-lg">
                  {t("enquireText")}
                </p>
              </div>
              <div className="flex flex-wrap justify-start gap-4 lg:justify-end">
                <Link href="/demande-devis" className="rts-btn btn-primary">
                  {t("enquireCta")}
                </Link>
                <Link href="/contact" className="rts-btn btn-border border border-white/60 text-white">
                  {t("contactCta")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
