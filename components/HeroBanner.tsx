"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// ... (Giữ nguyên phần interface và BANNERS)
interface BannerSlide {
  id: number;
  title: string;
  subtitle: string;
  badge: string;
  bgImage: string;
  link: string;
}

const BANNERS: BannerSlide[] = [
  {
    id: 1,
    title: "Thanh Cua Surimi Thượng Hạng",
    subtitle:
      "Thơm ngon, dai mềm chuẩn vị Nhật Bản. Tuyệt hảo cho món sushi, kimbap hay thả lẩu.",
    badge: "BEST SELLER",
    bgImage:
      "https://res.cloudinary.com/lnlh7orn/image/upload/f_auto/q_auto/Gemini_Generated_Image_6xk3e16xk3e16xk3.png",
    link: "/catalog?group=surimi",
  },
  {
    id: 2,
    title: "Set Nấu Sẵn RTC Uma Tiện Lợi",
    subtitle:
      "Giải pháp hoàn hảo cho bữa ăn gia đình. Chuẩn vị nhà hàng chỉ trong 15 phút chế biến.",
    badge: "MỚI RA MẮT",
    bgImage:
      "https://theme.hstatic.net/200000926141/1001297327/14/share_fb_home.jpg?v=271",
    link: "/catalog?group=rtc-uma",
  },
  {
    id: 3,
    title: "Bia Tsingtao Giải Khát Cực Đã",
    subtitle:
      "Hương vị sảng khoái, êm đằm từ lúa mạch hảo hạng. Lựa chọn tuyệt vời cho mọi bữa tiệc.",
    badge: "PREMIUM",
    bgImage:
      "https://iprorwxhjjirlj5o.leadongcdn.com/cloud/mmBpjKppRliSrkrpojlqj/Home-Banner-1920-1920.jpg",
    link: "/catalog?group=bia-tsingtao",
  },
  {
    id: 4,
    title: "Thịt Bò Nhập Khẩu Premium",
    subtitle:
      "Tươi ngon trọn vị, vân mỡ đan xen hoàn hảo. Giao tươi siêu tốc trong 2 giờ nội thành.",
    badge: "HÀNG NHẬP KHẨU",
    bgImage:
      "https://res.cloudinary.com/lnlh7orn/image/upload/f_auto/q_auto/Gemini_Generated_Image_7ik4rq7ik4rq7ik4.png",
    link: "/catalog?group=thit-nhap-khau",
  },
  {
    id: 5,
    title: "Thịt Bò Nhập Khẩu Premium",
    subtitle:
      "Tươi ngon trọn vị, vân mỡ đan xen hoàn hảo. Giao tươi siêu tốc trong 2 giờ nội thành.",
    badge: "HÀNG NHẬP KHẨU",
    bgImage:
      "https://res.cloudinary.com/lnlh7orn/image/upload/v1797065701/Gemini_Generated_Image_74s2fy74s2fy74s2.png",
    link: "/catalog?group=thit-nhap-khau",
  },
  {
    id: 6,
    title: "Thịt Bò Nhập Khẩu Premium",
    subtitle:
      "Tươi ngon trọn vị, vân mỡ đan xen hoàn hảo. Giao tươi siêu tốc trong 2 giờ nội thành.",
    badge: "HÀNG NHẬP KHẨU",
    bgImage:
      "https://res.cloudinary.com/lnlh7orn/image/upload/v1797065656/image_2026-12-12_155411437.png",
    link: "/catalog?group=thit-nhap-khau",
  },
  {
    id: 7,
    title: "Thịt Bò Nhập Khẩu Premium",
    subtitle:
      "Tươi ngon trọn vị, vân mỡ đan xen hoàn hảo. Giao tươi siêu tốc trong 2 giờ nội thành.",
    badge: "HÀNG NHẬP KHẨU",
    bgImage:
      "https://res.cloudinary.com/lnlh7orn/image/upload/v1797065771/image_2026-12-12_155609816.png",
    link: "/catalog?group=thit-nhap-khau",
  },
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[50vh] sm:h-[65vh] lg:h-[calc(100dvh-80px)] min-h-[360px] max-h-[850px] overflow-hidden bg-gray-900">
      {BANNERS.map((banner, index) => {
        const isActive = index === currentSlide;
        return (
          <Link
            key={banner.id}
            href={banner.link}
            aria-label={banner.title}
            className={`absolute inset-0 w-full h-full block transition-opacity duration-1000 ease-in-out ${
              isActive
                ? "opacity-100 z-10 pointer-events-auto cursor-pointer"
                : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <img
              src={banner.bgImage}
              alt={banner.title}
              className="w-full h-full min-w-full min-h-full object-cover object-center opacity-90"
            />
          </Link>
        );
      })}

      {/* Dấu chấm chuyển slide */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {BANNERS.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentSlide(index)}
            aria-label={`Chuyển đến banner ${index + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              index === currentSlide
                ? "w-10 bg-[#ECA921]"
                : "w-3 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
