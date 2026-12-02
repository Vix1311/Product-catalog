"use client";

import { FormEvent, MouseEvent, useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { OemInquiryPayload, ServiceType } from "../types/oem.types";
import toast from "react-hot-toast";

const ZALO_PHONE = "0399829074";
const ZALO_APP_URL = `zalo://conversation?phone=${ZALO_PHONE}`;
const ZALO_WEB_URL = `https://zalo.me/${ZALO_PHONE}`;

function openZaloApp() {
  // 1. Gọi thẳng App Zalo trên PC & Mobile
  window.location.href = ZALO_APP_URL;

  // 2. Dự phòng: Nếu sau 1.5s trình duyệt vẫn focus (chưa cài App) thì mở bản Web
  setTimeout(() => {
    if (document.hasFocus()) {
      window.open(ZALO_WEB_URL, "_blank", "noopener,noreferrer");
    }
  }, 1500);
}

const SERVICE_LABELS: Record<ServiceType, string> = {
  OEM: "OEM (Đã có công thức)",
  ODM: "ODM (R&D trọn gói)",
  BOTH: "Cần tư vấn cả OEM & ODM",
};

const INITIAL_STATE: OemInquiryPayload = {
  companyName: "",
  contactName: "",
  phone: "",
  email: "",
  serviceType: "ODM",
  productCategory: "Surimi & Chả Cá",
  estimatedQuantity: "",
  packagingNeeds: "",
  note: "",
};

const INPUT_CLASS =
  "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base sm:px-4 sm:text-sm focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20";

function formatZaloMessage(data: OemInquiryPayload): string {
  const lines = [
    "[YÊU CẦU TƯ VẤN GIA CÔNG OEM/ODM - KHÁNH AN FOODS]",
    "------------------------------",
    `- Công ty / Thương hiệu: ${data.companyName}`,
    `- Người liên hệ: ${data.contactName}`,
    `- SĐT / Zalo: ${data.phone}`,
    `- Email: ${data.email}`,
    `- Hình thức hợp tác: ${SERVICE_LABELS[data.serviceType] ?? data.serviceType}`,
    `- Nhóm sản phẩm: ${data.productCategory}`,
  ];

  if (data.estimatedQuantity.trim()) {
    lines.push(`- Sản lượng dự kiến: ${data.estimatedQuantity.trim()}`);
  }
  if (data.packagingNeeds.trim()) {
    lines.push(`- Quy cách đóng gói: ${data.packagingNeeds.trim()}`);
  }
  if (data.note.trim()) {
    lines.push(`- Mô tả chi tiết: ${data.note.trim()}`);
  }

  return lines.join("\n");
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback cho trình duyệt cũ hoặc môi trường không hỗ trợ navigator.clipboard
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      return true;
    } catch {
      return false;
    }
  }
}

export function OemInquiryForm() {
  const [formData, setFormData] = useState<OemInquiryPayload>(INITIAL_STATE);
  const [formattedMessage, setFormattedMessage] = useState<string>("");
  const [isCopied, setIsCopied] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const redirectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastIdRef = useRef<string | null>(null);

  const clearRedirectTimer = () => {
    if (redirectTimerRef.current) {
      clearTimeout(redirectTimerRef.current);
      redirectTimerRef.current = null;
    }
    if (toastIdRef.current) {
      toast.dismiss(toastIdRef.current);
      toastIdRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearRedirectTimer();
  }, []);

  const handleZaloLinkClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    clearRedirectTimer();
    openZaloApp();
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    clearRedirectTimer();

    const message = formatZaloMessage(formData);
    setFormattedMessage(message);

    const copied = await copyToClipboard(message);
    setIsCopied(copied);
    setIsSuccess(true);

    toastIdRef.current = copied
      ? toast.success(
          "Đã sao chép nội dung! Đang chuyển sang Zalo sau 3 giây...",
          { duration: 3000 },
        )
      : toast("Đang chuyển sang Zalo sau 3 giây...", { duration: 3000 });

    redirectTimerRef.current = setTimeout(() => {
      openZaloApp();
      redirectTimerRef.current = null;
      toastIdRef.current = null;
    }, 3000);
  };

  const handleRecopy = async () => {
    const copied = await copyToClipboard(formattedMessage);
    if (copied) {
      setIsCopied(true);
      toast.success("Đã sao chép lại nội dung!", { duration: 2000 });
      setTimeout(() => setIsCopied(false), 2500);
    }
  };

  const handleReset = () => {
    clearRedirectTimer();
    setFormData(INITIAL_STATE);
    setFormattedMessage("");
    setIsCopied(false);
    setIsSuccess(false);
  };
  return (
    <section
      id="oem-inquiry-form"
      className="scroll-mt-16 border-t border-amber-100 bg-amber-50/60 py-12 sm:scroll-mt-20 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 sm:text-sm">
              Liên hệ bộ phận B2B &amp; R&amp;D
            </span>
            <h2 className="mt-1.5 text-2xl font-bold text-slate-900 sm:mt-2 sm:text-4xl">
              Gửi yêu cầu tư vấn &amp; nhận báo giá
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
              Điền thông tin sản phẩm dự kiến để tạo mẫu brief nhanh và gửi trực
              tiếp qua Zalo cho chuyên viên dự án OEM/ODM của Khánh An Foods.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 lg:grid-cols-1 lg:gap-4">
              <a
                href={ZALO_APP_URL}
                onClick={handleZaloLinkClick}
                className="flex items-center gap-3 rounded-xl border border-amber-200 bg-white p-3.5 transition hover:border-amber-400 sm:p-4 cursor-pointer"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">
                    Hotline / Zalo dự án B2B
                  </p>
                  <p className="truncate text-sm font-semibold text-slate-900 sm:text-base">
                    {ZALO_PHONE}
                  </p>
                </div>
              </a>

              <a
                href="mailto:khanh.nd@khanhanfoods.com"
                className="flex items-center gap-3 rounded-xl border border-amber-200 bg-white p-3.5 transition hover:border-amber-400 sm:p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500">Email nhận Brief</p>
                  <p className="truncate text-sm font-semibold text-slate-900 sm:text-base">
                    khanh.nd@khanhanfoods.com
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-8">
              {isSuccess ? (
                <div className="py-4 sm:py-6">
                  <div className="text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 sm:text-xl">
                      Đã tạo &amp; sao chép nội dung yêu cầu!
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">
                      Vào khung chat Zalo của Khánh An Foods, bấm{" "}
                      <strong className="text-slate-900">Dán (Paste)</strong> và{" "}
                      <strong className="text-slate-900">Gửi</strong> để nhận tư
                      vấn ngay.
                    </p>
                  </div>

                  {/* Khung xem trước nội dung đã format */}
                  <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Nội dung đã sao chép
                      </span>
                      <button
                        type="button"
                        onClick={handleRecopy}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-amber-400 hover:text-amber-700"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            <span>Đã copy</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy lại</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-700 sm:text-sm">
                      {formattedMessage}
                    </pre>
                  </div>

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <a
                      href={ZALO_APP_URL}
                      onClick={handleZaloLinkClick}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 cursor-pointer"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Mở Zalo ({ZALO_PHONE})</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      Tạo yêu cầu mới
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 sm:space-y-5"
                >
                  <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Tên công ty / Thương hiệu *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            companyName: e.target.value,
                          })
                        }
                        placeholder="VD: Công ty TNHH Thực Phẩm ABC"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Người liên hệ *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.contactName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            contactName: e.target.value,
                          })
                        }
                        placeholder="Họ và tên"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Số điện thoại / Zalo *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="0901 234 567"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Email doanh nghiệp *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="name@company.com"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Hình thức hợp tác *
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            serviceType: e.target.value as ServiceType,
                          })
                        }
                        className={INPUT_CLASS}
                      >
                        <option value="OEM">OEM (Đã có công thức)</option>
                        <option value="ODM">ODM (R&amp;D trọn gói)</option>
                        <option value="BOTH">
                          Cần tư vấn cả OEM &amp; ODM
                        </option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Nhóm sản phẩm quan tâm *
                      </label>
                      <select
                        value={formData.productCategory}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            productCategory: e.target.value,
                          })
                        }
                        className={INPUT_CLASS}
                      >
                        <option value="Surimi & Chả Cá">
                          Surimi &amp; Chả Cá
                        </option>
                        <option value="Thịt Chế Biến & Cắt Lát">
                          Thịt Chế Biến &amp; Cắt Lát
                        </option>
                        <option value="Thực Phẩm RTC / RTE">
                          Thực Phẩm RTC / RTE
                        </option>
                        <option value="Sốt & Gia Vị Chuyên Dụng">
                          Sốt &amp; Gia Vị Chuyên Dụng
                        </option>
                        <option value="Chà Bông Gà / Heo">
                          Chà Bông Gà / Heo
                        </option>
                        <option value="Dòng sản phẩm khác">
                          Dòng sản phẩm khác
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Sản lượng dự kiến / tháng
                      </label>
                      <input
                        type="text"
                        value={formData.estimatedQuantity}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            estimatedQuantity: e.target.value,
                          })
                        }
                        placeholder="VD: 500kg - 2 tấn / tháng"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-slate-700">
                        Quy cách đóng gói mong muốn
                      </label>
                      <input
                        type="text"
                        value={formData.packagingNeeds}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            packagingNeeds: e.target.value,
                          })
                        }
                        placeholder="VD: Túi hút chân không 500g"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">
                      Mô tả chi tiết yêu cầu (hương vị, thời gian dự kiến...)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.note}
                      onChange={(e) =>
                        setFormData({ ...formData, note: e.target.value })
                      }
                      placeholder="Chia sẻ thêm thông tin để đội ngũ R&D chuẩn bị phương án phù hợp nhất..."
                      className={INPUT_CLASS}
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-amber-400 sm:text-base"
                  >
                    <Send className="h-4 w-4" />
                    <span>Sao chép &amp; Gửi qua Zalo ngay</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
