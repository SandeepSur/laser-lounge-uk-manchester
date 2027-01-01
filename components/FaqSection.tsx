"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Plus, Minus } from "lucide-react";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function FaqSection() {
  const tabs = SITE.faqs.tabs;
  const [activeTabId, setActiveTabId] = useState<string>(tabs[0].id);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeTab = tabs.find((tab) => tab.id === activeTabId) ?? tabs[0];

  const handleSelectTab = (id: string) => {
    setActiveTabId(id);
    setOpenIndex(0);
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetTab = tabs[nextIndex];
      handleSelectTab(targetTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="faq" className="bg-white py-20 sm:py-28 text-olive">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-moss">
            FAQ
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[56px] text-olive">
            {SITE.faqs.heading}
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div
              role="tablist"
              aria-label="FAQ categories"
              className="lg:col-span-4 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {tabs.map((tab, index) => {
                const isSelected = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    role="tab"
                    type="button"
                    id={`faq-tab-${tab.id}`}
                    aria-selected={isSelected}
                    aria-controls={`faq-panel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => handleSelectTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`shrink-0 whitespace-nowrap rounded-full px-6 py-3 text-left text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive ${
                      isSelected
                        ? "bg-olive text-white"
                        : "border border-olive/20 bg-stone/60 text-olive hover:bg-stone"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`faq-panel-${activeTab.id}`}
              aria-labelledby={`faq-tab-${activeTab.id}`}
              className="lg:col-span-8 divide-y divide-olive/20 border-y border-olive/20"
            >
              {activeTab.items.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive"
                    >
                      <span className="font-display text-2xl sm:text-[28px] leading-snug text-olive">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-olive/25 text-olive"
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" strokeWidth={1.75} />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={1.75} />
                        )}
                      </span>
                    </button>
                    {isOpen ? (
                      <div className="pb-6 pr-10 text-base leading-relaxed text-olive/85">
                        {item.answer}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
