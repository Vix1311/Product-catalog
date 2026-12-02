"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  IconNetwork,
  IconArrowUpRight,
  IconSparkles,
} from "@tabler/icons-react";

interface CategoryNode {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  badge?: string;
  imageUrl: string;
  link: string;
  posX: number;
  posY: number;
  bend: number;
  size: "lg" | "md";
}

const CENTER_X = 50;
const CENTER_Y = 53;
const SVG_W = 1000;
const SVG_H = 620;

function buildCurvePath(posX: number, posY: number, bend: number) {
  const x1 = (CENTER_X / 100) * SVG_W;
  const y1 = (CENTER_Y / 100) * SVG_H;
  const x2 = (posX / 100) * SVG_W;
  const y2 = (posY / 100) * SVG_H;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  const cx = (x1 + x2) / 2 + nx * bend;
  const cy = (y1 + y2) / 2 + ny * bend;

  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(
    1,
  )}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

const NODE_SIZE_CLASSES: Record<CategoryNode["size"], string> = {
  lg: "w-32 h-32 xl:w-40 xl:h-40",
  md: "w-28 h-28 xl:w-36 xl:h-36",
};

const CATEGORIES: CategoryNode[] = [
  {
    id: "thit-nhap-khau",
    title: "Thịt Nhập Khẩu",
    subtitle: "Bò, Heo, Cừu",
    description:
      "Nguồn thịt nhập khẩu chính ngạch, chuẩn chuỗi lạnh cho HORECA & đại lý.",
    imageUrl:
      "https://duylinhfood.com/wp-content/uploads/2019/09/banner_dmsp_3-800x308.jpg",
    link: "/catalog?group=thit-nhap-khau",
    posX: 21,
    posY: 46,
    bend: 35,
    size: "lg",
  },
  {
    id: "surimi",
    title: "Surimi & Chả Cá",
    subtitle: "Thanh cua, Viên lẩu",
    description:
      "Thanh cua, viên thả lẩu chế biến theo công nghệ Nhật Bản, dai giòn tự nhiên.",
    badge: "Mũi nhọn",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToXIjLt9-wKB_Ix_EJKd_felX6Ywk9JwTFfrIhxfpfOWw5k2y0hlDolQPi&s=10",
    link: "/catalog?group=surimi",
    posX: 37,
    posY: 20,
    bend: 35,
    size: "lg",
  },
  {
    id: "sauce",
    title: "Sauce / Nước Sốt",
    subtitle: "Sốt lẩu, Sốt BBQ",
    description:
      "Cốt lẩu và sốt ướp đồng nhất hương vị, tối ưu tốc độ ra món cho bếp F&B.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv04751u0sQ1mmIroedSmpQLQkwC5nAjxMIjvgUnEBBVefryWWVN21RN4W&s=10",
    link: "/catalog?group=sauce",
    posX: 64,
    posY: 19,
    bend: -35,
    size: "md",
  },
  {
    id: "mayonnaise",
    title: "Mayonnaise",
    subtitle: "Sốt béo, Sốt salad",
    description:
      "Sốt béo mịn chịu nhiệt tốt cho bánh mì, sushi, takoyaki và salad.",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlnIVTjJhWXpu-ZwOv4vS74wdtE5tB5nhFf_logfeDEjE_3wm5KP2gw7U&s=10",
    link: "/catalog?group=mayonnaise",
    posX: 87,
    posY: 36,
    bend: -35,
    size: "md",
  },
  {
    id: "bia",
    title: "Bia & Đồ Uống",
    subtitle: "Bia nhập khẩu",
    description:
      "Phân phối bia nhập khẩu chính hãng với chính sách chiết khấu linh hoạt.",
    imageUrl:
      "https://images.unsplash.com/photo-1608270586620-248524c67de9?q=80&w=400",
    link: "/catalog?group=bia",
    posX: 84,
    posY: 75,
    bend: 40,
    size: "lg",
  },
  {
    id: "cha-bong",
    title: "Chà Bông Heo / Gà",
    subtitle: "Ruốc xù, Ruốc cay",
    description:
      "Sợi tơi xốp đậm vị, phù hợp xưởng bánh, cơm cháy và đóng gói bán lẻ.",
    imageUrl:
      "https://conetfood.com/datafiles/02-10-2018/16993267249929_cha-bong-gia-heo.jpg",
    link: "/catalog?group=cha-bong",
    posX: 62,
    posY: 83,
    bend: -30,
    size: "md",
  },
  {
    id: "rte",
    title: "RTE / RTC",
    subtitle: "Thịt / Cá ăn liền",
    description:
      "Set nấu sẵn & món ăn liền tiện lợi, chế biến nhanh chỉ từ 5–15 phút.",
    imageUrl:
      "https://media.licdn.com/dms/image/v2/C4D12AQHJWPlVbPy3Gg/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1520082814579?e=2147483647&v=beta&t=1pIswftPYiWEzOjIK3IV8zM_SSrpg1y2ArW9ddHTzfM",
    link: "/catalog?group=rte",
    posX: 36,
    posY: 82,
    bend: 35,
    size: "md",
  },
  {
    id: "oem-odm",
    title: "Gia Công OEM / ODM",
    subtitle: "Sản xuất theo yêu cầu",
    description:
      "R&D công thức, gia công & đóng gói thương hiệu riêng chuẩn ISO 22000.",
    badge: "B2B",
    imageUrl:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=400",
    link: "/catalog?group=oem-odm",
    posX: 12,
    posY: 77,
    bend: 45,
    size: "lg",
  },
];

export default function MindmapSection() {
  const [activeNode, setActiveNode] = useState<string | null>(null);
  const hoveredCategory = CATEGORIES.find((c) => c.id === activeNode) || null;

  return (
    <section
      className="w-full py-6 lg:py-4 lg:h-[580px] xl:h-[640px] flex flex-col justify-between overflow-hidden relative border-y border-amber-200/70 bg-gradient-to-br from-amber-50/70 via-white to-amber-50/60"
      style={{
        backgroundImage:
          "radial-gradient(rgba(236, 169, 33, 0.28) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      {/* Quầng sáng nền trung tâm giúp giảm cảm giác nền trắng trống */}
      <div
        className="hidden lg:block pointer-events-none absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-3xl opacity-50"
        style={{
          background:
            "radial-gradient(circle, rgba(236,169,33,0.22) 0%, rgba(254,243,199,0.12) 55%, transparent 75%)",
        }}
      />

      <div className="max-w-7xl w-full h-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col justify-between">
        {/* GÓC TRÊN TRÁI: TIÊU ĐỀ + CHỈ SỐ + CTA */}
        <div className="text-left max-w-[290px] mb-5 lg:mb-0 lg:absolute lg:top-2 lg:left-6 lg:z-30">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-[#A86411] text-[10px] font-extrabold tracking-wide mb-2">
            <IconNetwork className="w-3.5 h-3.5" />
            <span>HỆ SINH THÁI PHÂN PHỐI</span>
          </div>
          <h2 className="text-xl sm:text-2xl xl:text-[26px] font-black text-gray-900 uppercase tracking-tight leading-tight">
            Hệ Cung Ứng Ngành Hàng
          </h2>
          <p className="text-xs text-gray-600 mt-1 leading-relaxed">
            8 nhóm ngành hàng chủ lực đáp ứng kênh HORECA, đại lý và gia công
            thương hiệu riêng.
          </p>
        </div>

        {/* DESKTOP MINDMAP */}
        <div className="hidden lg:block relative w-full flex-1 min-h-0">
          {/* 3 vòng quỹ đạo nét đứt đồng tâm tạo kết cấu phủ nền */}
          <div
            style={{ left: `${CENTER_X}%`, top: `${CENTER_Y}%` }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-[270px] h-[270px] xl:w-[320px] xl:h-[320px] rounded-full border border-dashed border-amber-300/60 z-0"
          />
          <div
            style={{ left: `${CENTER_X}%`, top: `${CENTER_Y}%` }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-[500px] h-[440px] xl:w-[600px] xl:h-[500px] rounded-full border border-dashed border-amber-300/45 z-0"
          />
          <div
            style={{ left: `${CENTER_X}%`, top: `${CENTER_Y}%` }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-[820px] h-[540px] xl:w-[980px] xl:h-[590px] rounded-full border border-amber-200/45 z-0"
          />

          {/* Đường nối cong SVG */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-10"
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            preserveAspectRatio="none"
            fill="none"
          >
            {CATEGORIES.map((cat) => {
              const active = activeNode === cat.id;
              const isDimmed = activeNode !== null && !active;
              return (
                <path
                  key={cat.id}
                  d={buildCurvePath(cat.posX, cat.posY, cat.bend)}
                  stroke={active ? "#ECA921" : "#D9A84E"}
                  strokeWidth={active ? "3.5" : "2"}
                  strokeOpacity={isDimmed ? 0.25 : 0.85}
                  strokeDasharray={active ? "none" : "6 5"}
                  strokeLinecap="round"
                  className="transition-all duration-300"
                />
              );
            })}
          </svg>

          {/* LOGO TRUNG TÂM */}
          <div
            style={{ left: `${CENTER_X}%`, top: `${CENTER_Y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-30"
          >
            <Link href="/catalog" className="block group">
              <div className="w-32 h-32 xl:w-40 xl:h-40 rounded-full bg-gradient-to-br from-[#ECA921] via-[#E19D18] to-[#C8820B] text-white p-3 shadow-2xl flex flex-col items-center justify-center border-[5px] border-white ring-4 ring-amber-200/60 transition-transform duration-300 group-hover:scale-105 cursor-pointer">
                <img
                  src="/logo.png"
                  alt="Khánh An Logo"
                  className="h-8 xl:h-10 w-auto object-contain brightness-0 invert mb-1"
                />
                <span className="font-black text-xs xl:text-sm tracking-wider">
                  KHÁNH AN
                </span>
                <span className="text-[8px] xl:text-[9px] text-amber-100 uppercase font-bold tracking-widest">
                  FOODS ECOSYSTEM
                </span>
              </div>
            </Link>
            <div className="absolute inset-0 rounded-full bg-[#ECA921]/20 animate-ping duration-2500 -z-10" />
          </div>

          {/* 8 Ô TRÒN NGÀNH HÀNG KÍCH THƯỚC LỚN */}
          {CATEGORIES.map((cat) => {
            const isHovered = activeNode === cat.id;
            const isDimmed = activeNode !== null && !isHovered;

            return (
              <div
                key={cat.id}
                style={{ left: `${cat.posX}%`, top: `${cat.posY}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                  isHovered ? "z-40" : "z-20"
                } ${isDimmed ? "opacity-60 scale-95" : "opacity-100"}`}
              >
                <Link
                  href={cat.link}
                  onMouseEnter={() => setActiveNode(cat.id)}
                  onMouseLeave={() => setActiveNode(null)}
                  className="group relative block cursor-pointer"
                >
                  {/* Tag nổi bật trên đầu ô tròn (nếu có) */}
                  {cat.badge && (
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 z-30 px-2.5 py-0.5 rounded-full bg-[#ECA921] text-gray-950 text-[9px] font-black uppercase tracking-wider shadow-md whitespace-nowrap border border-white">
                      {cat.badge}
                    </span>
                  )}

                  <div
                    className={`${
                      NODE_SIZE_CLASSES[cat.size]
                    } rounded-full border-[4px] bg-gray-900 shadow-lg overflow-hidden relative transition-all duration-300 transform group-hover:-translate-y-1.5 group-hover:scale-105 group-hover:shadow-2xl ${
                      isHovered
                        ? "border-[#ECA921] ring-4 ring-[#ECA921]/35"
                        : "border-white ring-2 ring-[#ECA921]/80"
                    }`}
                  >
                    <img
                      src={cat.imageUrl}
                      alt={cat.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />

                    <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-3 text-white z-15">
                      <span className="font-extrabold text-xs xl:text-sm leading-tight drop-shadow-md text-white group-hover:text-[#ECA921] transition-colors">
                        {cat.title}
                      </span>
                      <span className="text-[10px] xl:text-[11px] text-amber-100/95 mt-1 line-clamp-2 leading-tight">
                        {cat.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Nhãn phụ dạng viên thuốc dưới chân ô tròn */}
                  <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 z-30 px-2.5 py-0.5 rounded-full bg-white border border-amber-300 shadow-sm flex items-center gap-0.5 text-[9px] font-bold text-gray-800 group-hover:bg-[#ECA921] group-hover:text-gray-950 group-hover:border-[#ECA921] transition-colors whitespace-nowrap">
                    <span>Khám phá</span>
                    <IconArrowUpRight className="w-2.5 h-2.5" />
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* MOBILE: LƯỚI 2 CỘT ĐẦY ĐẶN (KHÔNG CÒN KHOẢNG TRỐNG) */}
        <div className="lg:hidden grid grid-cols-2 sm:grid-cols-4 gap-3 w-full">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.link}
              className="group relative aspect-square rounded-2xl overflow-hidden border-2 border-[#ECA921]/80 shadow-sm active:scale-[0.98] transition-transform"
            >
              <img
                src={cat.imageUrl}
                alt={cat.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

              {cat.badge && (
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#ECA921] text-gray-950 text-[9px] font-black uppercase">
                  {cat.badge}
                </span>
              )}

              <div className="absolute bottom-0 inset-x-0 p-2.5 text-left text-white">
                <h3 className="font-extrabold text-xs sm:text-sm leading-tight text-amber-100">
                  {cat.title}
                </h3>
                <p className="text-[10px] text-gray-200 mt-0.5 line-clamp-1">
                  {cat.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
