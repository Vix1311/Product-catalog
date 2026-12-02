import { Sparkles, ChevronRight, UtensilsCrossed } from "lucide-react";
import { OEM_CATEGORIES } from "../types/oem.data";

interface PriorityRule {
  key: string;
  shortLabel: string;
  badge?: string;
  tier: "core" | "focus";
  match: (normalizedText: string) => boolean;
}

const normalizeText = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");

// Thứ tự ưu tiên: 1. Surimi -> 2. Thịt -> 3. RTC/RTE -> 4. Sốt -> 5. Chà bông gà/heo
const PRIORITY_RULES: PriorityRule[] = [
  {
    key: "surimi",
    shortLabel: "Surimi",
    badge: "Mũi nhọn",
    tier: "core",
    match: (t) => t.includes("surimi") || t.includes("cha ca"),
  },
  {
    key: "thit",
    shortLabel: "Thịt",
    badge: "Trọng điểm",
    tier: "core",
    match: (t) =>
      (t.includes("thit") || t.includes("meat")) &&
      !t.includes("rtc") &&
      !t.includes("rte") &&
      !t.includes("cha bong") &&
      !t.includes("ruoc"),
  },
  {
    key: "rtc-rte",
    shortLabel: "RTC / RTE",
    tier: "focus",
    match: (t) =>
      t.includes("rtc") ||
      t.includes("rte") ||
      t.includes("an lien") ||
      t.includes("nau san"),
  },
  {
    key: "sot",
    shortLabel: "Sốt",
    tier: "focus",
    match: (t) =>
      (t.includes("sot") || t.includes("sauce")) && !t.includes("mayo"),
  },
  {
    key: "cha-bong",
    shortLabel: "Chà bông gà / heo",
    tier: "focus",
    match: (t) => t.includes("cha bong") || t.includes("ruoc"),
  },
];

export function ProductCategoriesSection() {
  const sortedCategories = [...OEM_CATEGORIES]
    .map((item, originalIndex) => {
      const searchable = normalizeText(
        `${item.id} ${item.title} ${item.subtitle}`,
      );
      const priorityIndex = PRIORITY_RULES.findIndex((rule) =>
        rule.match(searchable),
      );

      return {
        item,
        originalIndex,
        priorityIndex,
        rule: priorityIndex !== -1 ? PRIORITY_RULES[priorityIndex] : null,
      };
    })
    .sort((a, b) => {
      const rankA = a.priorityIndex === -1 ? 999 : a.priorityIndex;
      const rankB = b.priorityIndex === -1 ? 999 : b.priorityIndex;
      if (rankA !== rankB) return rankA - rankB;
      return a.originalIndex - b.originalIndex;
    });

  const remainingCategories = sortedCategories.filter(
    (entry) => entry.priorityIndex === -1,
  );

  return (
    <section className="bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tiêu đề section */}
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end md:gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 sm:text-sm">
              Danh mục gia công thế mạnh
            </span>
            <h2 className="mt-1.5 text-2xl font-bold text-slate-900 sm:mt-2 sm:text-4xl">
              Các dòng sản phẩm Khánh An Foods nhận sản xuất
            </h2>
          </div>
          <a
            href="#oem-inquiry-form"
            className="inline-block text-sm font-semibold text-amber-600 underline-offset-4 hover:underline"
          >
            Bạn cần dòng sản phẩm khác? Trao đổi với R&amp;D →
          </a>
        </div>

        {/* Thanh điều hướng ưu tiên + các danh mục còn lại */}
        <div className="mt-6 rounded-2xl border border-amber-200/80 bg-amber-50/50 p-3 sm:mt-8 sm:px-4 sm:py-3.5">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
            <span className="mr-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800">
              <Sparkles className="h-3.5 w-3.5 text-amber-600" />
              Thế mạnh gia công:
            </span>

            {PRIORITY_RULES.map((rule, idx) => {
              const matched = sortedCategories.find(
                (entry) => entry.priorityIndex === idx,
              );
              const href = matched
                ? `#oem-cat-${matched.item.id}`
                : "#oem-inquiry-form";
              const isCore = rule.tier === "core";

              return (
                <div
                  key={rule.key}
                  className="inline-flex items-center gap-1.5"
                >
                  <a
                    href={href}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition sm:text-sm ${
                      isCore
                        ? "bg-amber-500 text-slate-950 shadow-xs hover:bg-amber-400"
                        : "border border-amber-300/80 bg-white text-slate-800 hover:border-amber-500 hover:text-amber-700"
                    }`}
                  >
                    <span
                      className={`font-black ${
                        isCore ? "text-slate-950" : "text-amber-600"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span>{rule.shortLabel}</span>
                  </a>

                  {idx < PRIORITY_RULES.length - 1 && (
                    <ChevronRight className="h-3.5 w-3.5 text-amber-400" />
                  )}
                </div>
              );
            })}

            {remainingCategories.length > 0 && (
              <>
                <span className="mx-1.5 hidden h-4 w-px bg-amber-300/80 sm:inline-block" />
                {remainingCategories.map(({ item }) => (
                  <a
                    key={item.id}
                    href={`#oem-cat-${item.id}`}
                    className="inline-flex items-center rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-amber-300 hover:text-amber-700 sm:text-sm"
                  >
                    {item.title}
                  </a>
                ))}
              </>
            )}
          </div>
        </div>

        {/* Lưới 3 cột */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {sortedCategories.map(({ item, rule }, displayIndex) => {
            const isCore = rule?.tier === "core";
            const isFocus = rule?.tier === "focus";
            const hasPriority = rule !== null;
            const orderNumber = displayIndex + 1;
            const rankLabel =
              orderNumber < 10 ? `0${orderNumber}` : `${orderNumber}`;
            const badgeLabel = rule ? rule.badge : "Theo yêu cầu";

            return (
              <article
                key={item.id}
                id={`oem-cat-${item.id}`}
                className={`group flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border bg-white transition hover:-translate-y-1 ${
                  isCore
                    ? "border-amber-400 shadow-md ring-1 ring-amber-200/80 hover:shadow-lg"
                    : isFocus
                      ? "border-amber-200 shadow-sm hover:border-amber-300 hover:shadow-md"
                      : "border-slate-200 shadow-sm hover:border-amber-300 hover:shadow-md"
                }`}
              >
                {/* Thanh nhấn đỉnh thẻ */}
                <div
                  className={`h-1.5 w-full ${
                    isCore
                      ? "bg-amber-500"
                      : isFocus
                        ? "bg-amber-300"
                        : "bg-slate-200"
                  }`}
                />

                {/* Khung ảnh + Nhãn thứ tự */}
                {(() => {
                  const hasImage = Boolean(item.imageUrl?.trim());

                  return (
                    <div
                      className={`relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden bg-gradient-to-br text-center sm:aspect-[16/10] ${
                        hasPriority
                          ? "from-amber-50 to-amber-100/70"
                          : "from-slate-50 to-slate-100/80"
                      }`}
                    >
                      {hasImage ? (
                        <>
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {/* Lớp phủ nhẹ phía trên giúp badge & số thứ tự luôn rõ chữ */}
                          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-slate-950/55 via-slate-950/20 to-transparent" />
                        </>
                      ) : (
                        <span className="p-4 text-xs font-medium text-amber-800/70">
                          Ảnh sản phẩm: {item.title}
                        </span>
                      )}

                      {badgeLabel && (
                        <span
                          className={`absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-xs ${
                            isCore
                              ? "bg-amber-500 text-slate-950"
                              : "border border-slate-200/80 bg-white/95 text-slate-700 backdrop-blur-xs"
                          }`}
                        >
                          {isCore && <Sparkles className="h-3 w-3" />}
                          <span>{badgeLabel}</span>
                        </span>
                      )}

                      <span
                        className={`absolute right-3.5 top-2.5 z-10 select-none text-2xl font-black tracking-tight ${
                          hasImage
                            ? "text-white/90 drop-shadow-sm"
                            : isCore
                              ? "text-amber-600/35"
                              : isFocus
                                ? "text-slate-900/15"
                                : "text-slate-400/30"
                        }`}
                      >
                        {rankLabel}
                      </span>
                    </div>
                  );
                })()}

                {/* Nội dung thẻ */}
                <div className="flex flex-1 flex-col p-4 sm:p-6">
                  <div className="flex items-start gap-2.5">
                    <span
                      className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-black ${
                        isCore
                          ? "bg-amber-500 text-slate-950"
                          : isFocus
                            ? "bg-amber-100 text-amber-800"
                            : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {orderNumber}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-amber-600 sm:text-lg">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-1.5 text-sm text-slate-600 sm:mt-2">
                    {item.subtitle}
                  </p>

                  {/* Danh sách sản phẩm gia công mẫu */}
                  {item.sampleProducts.length > 0 && (
                    <div className="mt-auto pt-4 sm:pt-5">
                      <div className="border-t border-slate-100 pt-4">
                        <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
                          <UtensilsCrossed className="h-3.5 w-3.5 text-amber-600" />
                          <span>Sản phẩm tiêu biểu</span>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {item.sampleProducts.map((product) => (
                            <span
                              key={product}
                              className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                                isCore
                                  ? "border-amber-200/90 bg-amber-50/70 text-amber-950"
                                  : "border-slate-200 bg-slate-50 text-slate-700"
                              }`}
                            >
                              {product}
                            </span>
                          ))}

                          <a
                            href="#oem-inquiry-form"
                            className="inline-flex items-center rounded-lg border border-dashed border-amber-300 bg-white px-2.5 py-1 text-xs font-semibold text-amber-700 transition hover:bg-amber-50"
                          >
                            + Gia công theo yêu cầu
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
