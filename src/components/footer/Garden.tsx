import { Plant, type PlantKind } from "./Plant";

const SEEDS: { kind: PlantKind; title: string; text: string }[] = [
  { kind: "daisy", title: "Dig deep", text: "Complex products, understood from the roots: tech limits, business rules and, above all, users." },
  { kind: "lavender", title: "Together", text: "Side by side with devs and open to the whole team: four eyes see more than two." },
  { kind: "poppy", title: "Lighten", text: "Flows with less cognitive load that users can follow and business can say yes to." },
  { kind: "sunflower", title: "Take root", text: "Audited patterns and new docs, until one flow became a pattern other projects reuse." },
];

export const SEED_COUNT = SEEDS.length;

/** "How I work": four seeds that sprout while the footer scrolls in. */
export function Garden({ growth, scrollable }: { growth: number[]; scrollable: boolean }) {
  return (
    <>
      <h2 className="sr-only" id="how-i-work">
        How I work
      </h2>
      {/* on phones the garden scrolls sideways: make it reachable by keyboard there */}
      <div className="garden" id="garden" role="region" aria-labelledby="how-i-work" tabIndex={scrollable ? 0 : undefined}>
        {SEEDS.map((seed, i) => (
          <article className="seed" key={seed.kind}>
            <Plant kind={seed.kind} growth={growth[i] ?? 0} />
            <h3>{seed.title}</h3>
            <p>{seed.text}</p>
          </article>
        ))}
      </div>
    </>
  );
}
