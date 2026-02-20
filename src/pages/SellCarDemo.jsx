import React, { useMemo, useState } from "react";
import CarPhotosUploader from "../components/CarPhotosUploader";
import { Label, SelectInput, TextArea, TextInput } from "../components/Field";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function SellCarDemo() {
  const [photos, setPhotos] = useState({ main: null, s1: null, s2: null, s3: null, s4: null });

  const [form, setForm] = useState({
    carType: "",
    model: "",
    condition: "",
    year: "",
    price: "",
    km: "",
    city: "",
    description: "",
  });

  const [agree, setAgree] = useState(false);
  const [tried, setTried] = useState(false);
  const [loading, setLoading] = useState(false);

  const photosCount = useMemo(() => Object.values(photos).filter(Boolean).length, [photos]);
  const photosOk = photosCount === 5;

  const requiredOk =
    form.carType && form.model && form.condition && form.year && form.price && form.city;

  const canSubmit = photosOk && agree && requiredOk && !loading;

  function setField(key, value) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setTried(true);
    if (!photosOk || !agree || !requiredOk) return;

    setLoading(true);

    const fd = new FormData();
    fd.append("main", photos.main);
    fd.append("photo1", photos.s1);
    fd.append("photo2", photos.s2);
    fd.append("photo3", photos.s3);
    fd.append("photo4", photos.s4);

    Object.entries(form).forEach(([k, v]) => fd.append(k, v));

    // simulate API
    await new Promise((res) => setTimeout(res, 1200));

    setLoading(false);
    alert("تم الإرسال بنجاح ✅");
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-in-out; }
      `}</style>

      <header className="sticky top-0 z-10 bg-white shadow-sm">
        <div className="mx-auto flex h-[90px] max-w-md items-end justify-between px-4 pb-4">
          <button className="text-xl" aria-label="back">←</button>
          <h1 className="text-2xl font-bold">بيع سيارة</h1>
          <div className="w-6" />
        </div>
      </header>

      <main className="mx-auto max-w-md space-y-6 px-4 py-4">
        {/* صور */}
        <CarPhotosUploader value={photos} onChange={setPhotos} />

        {/* بيانات السيارة */}
        <section className="space-y-3">
          <div className="flex items-end justify-between">
            <h3 className="text-sm font-semibold text-gray-900">بيانات السيارة</h3>
            <span className="text-xs text-gray-500">حقول مطلوبة *</span>
          </div>

          <div className="space-y-2">
            <Label>نوع السيارة *</Label>
            <SelectInput
              value={form.carType}
              onChange={(e) => setField("carType", e.target.value)}
              placeholder="اختر نوع السيارة"
              options={[
                { value: "sedan", label: "سيدان" },
                { value: "suv", label: "SUV" },
                { value: "hatch", label: "هاتشباك" },
              ]}
              error={tried && !form.carType}
            />
          </div>

          <div className="space-y-2">
            <Label>الموديل *</Label>
            <TextInput
              value={form.model}
              onChange={(e) => setField("model", e.target.value)}
              placeholder="مثال: C Class"
              error={tried && !form.model}
            />
          </div>

          <div className="space-y-2">
            <Label>الحالة *</Label>
            <SelectInput
              value={form.condition}
              onChange={(e) => setField("condition", e.target.value)}
              placeholder="اختر الحالة"
              options={[
                { value: "new", label: "جديدة" },
                { value: "used", label: "مستعملة" },
              ]}
              error={tried && !form.condition}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>سنة الصنع *</Label>
              <SelectInput
                value={form.year}
                onChange={(e) => setField("year", e.target.value)}
                placeholder="اختر السنة"
                options={Array.from({ length: 30 }, (_, i) => {
                  const y = String(2025 - i);
                  return { value: y, label: y };
                })}
                error={tried && !form.year}
              />
            </div>

            <div className="space-y-2">
              <Label>السعر *</Label>
              <div className="relative">
                <TextInput
                  type="number"
                  value={form.price}
                  onChange={(e) => setField("price", e.target.value)}
                  placeholder="مثال: 350000"
                  error={tried && !form.price}
                />
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                  جنيه
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label>المدينة *</Label>
            <SelectInput
              value={form.city}
              onChange={(e) => setField("city", e.target.value)}
              placeholder="اختر المدينة"
              options={[
                { value: "cairo", label: "القاهرة" },
                { value: "giza", label: "الجيزة" },
                { value: "alex", label: "الإسكندرية" },
              ]}
              error={tried && !form.city}
            />
          </div>

          <div className="space-y-2">
            <Label>عداد الكيلومترات (اختياري)</Label>
            <TextInput
              type="number"
              value={form.km}
              onChange={(e) => setField("km", e.target.value)}
              placeholder="مثال: 120000"
            />
          </div>

          <div className="space-y-2">
            <Label>الوصف</Label>
            <TextArea
              value={form.description}
              onChange={(e) => setField("description", e.target.value)}
              placeholder="اكتب وصف مختصر للسيارة..."
            />
          </div>
        </section>

        {/* شروط */}
        <div className="flex items-center justify-start gap-2">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="h-5 w-5 accent-blue-600"
          />
          <label className="text-sm font-semibold text-gray-900">الموافقة على الشروط</label>
        </div>

        {tried && !agree ? (
          <p className="text-xs text-red-600 text-right">يجب الموافقة على الشروط للمتابعة</p>
        ) : null}

        {tried && !photosOk ? (
          <p className="text-xs text-red-600 text-right">يجب رفع 5 صور كاملة قبل الإرسال</p>
        ) : null}

        <button
          onClick={handleSubmit}
          disabled={!photosOk || !agree || !requiredOk || loading}
          className={cn(
            "h-[52px] w-full rounded-2xl font-bold transition flex items-center justify-center",
            photosOk && agree && requiredOk && !loading
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "cursor-not-allowed bg-gray-300 text-gray-600 opacity-60"
          )}
        >
          {loading ? (
            <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
          ) : (
            "إرسال"
          )}
        </button>

        <p className="text-xs text-gray-500 text-right">
          الزر يتفعل بعد رفع 5 صور + استكمال الحقول المطلوبة + الموافقة على الشروط.
        </p>
      </main>
    </div>
  );
}