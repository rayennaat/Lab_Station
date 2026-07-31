"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { menuItems, type MenuCategory } from "@/data/menu";
import type { Language } from "@/lib/i18n";

const categories: Array<"All" | MenuCategory> = ["All", "Burgers", "Tacos", "New"];

function mixMenuItems() {
  const buckets = {
    Burgers: menuItems.filter((item) => item.category === "Burgers"),
    Tacos: menuItems.filter((item) => item.category === "Tacos"),
    New: menuItems.filter((item) => item.category === "New"),
  };

  const maxLength = Math.max(buckets.Burgers.length, buckets.Tacos.length, buckets.New.length);
  const mixed = [];

  for (let index = 0; index < maxLength; index += 1) {
    if (buckets.Burgers[index]) mixed.push(buckets.Burgers[index]);
    if (buckets.Tacos[index]) mixed.push(buckets.Tacos[index]);
    if (buckets.New[index]) mixed.push(buckets.New[index]);
  }

  return mixed;
}

export default function MenuExplorer({ lang }: { lang: Language }) {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const content =
    lang === "fr"
      ? {
          all: "Tout",
          level2xl: "Double / 2XL",
          categories: {
            Burgers: "Burgers",
            Tacos: "Tacos",
            New: "Nouveautes",
          },
        }
      : {
          all: "All",
          level2xl: "Double / 2XL",
          categories: {
            Burgers: "Burgers",
            Tacos: "Tacos",
            New: "New",
          },
        };
  const filtered = useMemo(() => {
    if (active === "All") {
      return mixMenuItems();
    }

    return menuItems.filter((item) => item.category === active);
  }, [active]);

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={`clip-tag px-6 py-3 condensed-font text-sm tracking-[0.14em] ${active === category ? "bg-lab-yellow text-lab-ink shadow-hazard" : "border border-white/20 bg-white/[0.03] text-white/60 hover:border-lab-yellow hover:text-lab-yellow"}`}
          >
            {category === "All" ? content.all : content.categories[category]}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item, index) => (
          <article key={`${item.category}-${item.name}-${index}`} className="group overflow-hidden border border-white/15 bg-lab-smoke shadow-[6px_6px_0_rgba(245,233,0,.14)]">
            <div className="relative aspect-[4/3] overflow-hidden bg-black">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className={`object-cover transition duration-700 group-hover:scale-105 ${item.category === "Tacos" ? "object-[center_95%]" : "object-center"}`}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute left-4 top-4 bg-lab-yellow px-3 py-2 text-xs font-black uppercase tracking-[0.15em] text-lab-ink">
                {content.categories[item.category]}
              </div>
              {item.badge && <div className="absolute right-4 top-4 border border-lab-orange bg-black/70 px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-lab-orange">{item.badge}</div>}
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-5">
                <h2 className="display-font text-3xl leading-none text-white">{item.name}</h2>
                <div className="shrink-0 rounded-full bg-lab-yellow px-3 py-2 text-center display-font text-lg text-lab-ink">{item.price}</div>
              </div>
              <p className="mt-4 text-sm leading-6 text-white/55">{item.description}</p>
              {item.doublePrice && <p className="mt-5 border-t border-white/10 pt-4 text-xs font-black uppercase tracking-[0.14em] text-lab-yellow">{content.level2xl} · {item.doublePrice}</p>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
