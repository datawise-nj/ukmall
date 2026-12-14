import Reveal from "./Reveal";
import type { LegalBlock } from "@/lib/legal";

export default function LegalPage({ blocks, meta }: { blocks: LegalBlock[]; meta?: string }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <Reveal className="prose-legal mx-auto max-w-3xl">
          {meta && <p className="!mb-10 inline-block rounded-full bg-sand px-4 py-1.5 text-sm font-semibold !text-ink-900">{meta}</p>}
          {blocks.map((b, i) => (
            <div key={i}>
              {b.heading && <h2>{b.heading}</h2>}
              {b.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {b.list && (
                <ul>
                  {b.list.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
