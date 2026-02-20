import React, { useEffect, useMemo, useRef, useState } from "react";

const MAX_MB = 5;

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function validateImage(file) {
  if (!file) return "ملف غير صالح";
  if (!file.type.startsWith("image/")) return "يجب اختيار صورة";
  const maxBytes = MAX_MB * 1024 * 1024;
  if (file.size > maxBytes) return `حجم الصورة يجب ألا يتجاوز ${MAX_MB}MB`;
  return "";
}

export default function CarPhotosUploader({ value, onChange }) {
  const [photos, setPhotos] = useState(
    value ?? { main: null, s1: null, s2: null, s3: null, s4: null }
  );

  const [errors, setErrors] = useState({
    main: "",
    s1: "",
    s2: "",
    s3: "",
    s4: "",
  });

  const [dragOverSlot, setDragOverSlot] = useState(null);

  const inputsRef = useRef({
    main: null,
    s1: null,
    s2: null,
    s3: null,
    s4: null,
  });

  useEffect(() => {
    if (value) setPhotos(value);
  }, [value]);

  const count = useMemo(() => Object.values(photos).filter(Boolean).length, [photos]);
  const isComplete = count === 5;

  // previews
  const previews = useMemo(() => {
    const map = {};
    Object.keys(photos).forEach((k) => {
      map[k] = photos[k] ? URL.createObjectURL(photos[k]) : null;
    });
    return map;
  }, [photos]);

  useEffect(() => {
    return () => {
      Object.values(previews).forEach((url) => url && URL.revokeObjectURL(url));
    };
  }, [previews]);

  function update(nextPhotos, nextErrors) {
    setPhotos(nextPhotos);
    if (nextErrors) setErrors(nextErrors);
    onChange?.(nextPhotos);
  }

  function pick(slot) {
    inputsRef.current[slot]?.click();
  }

  function onSelect(slot, file) {
    const msg = validateImage(file);
    const nextErrors = { ...errors, [slot]: msg };
    const nextPhotos = { ...photos, [slot]: msg ? null : file };
    update(nextPhotos, nextErrors);
  }

  function remove(slot) {
    const nextPhotos = { ...photos, [slot]: null };
    const nextErrors = { ...errors, [slot]: "" };
    update(nextPhotos, nextErrors);
  }

  function handleDragOver(e) {
    e.preventDefault();
  }

  function handleDrop(slot, e) {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0] || null;
    onSelect(slot, file);
    setDragOverSlot(null);
  }

  return (
    <section className="space-y-3">
      <div className="flex items-end justify-between">
        <div className="text-right">
          <h3 className="text-sm font-semibold text-gray-900">صورة السيارة</h3>
          <p className="text-xs text-gray-500">مطلوب 5 صور واضحة للسيارة</p>
        </div>
        <span
          className={cn(
            "text-xs font-medium",
            isComplete ? "text-emerald-600" : "text-gray-600"
          )}
        >
          {count} / 5 صور مرفوعة
        </span>
      </div>

      <div className="space-y-1">
        <div
          role="button"
          tabIndex={0}
          onClick={() => pick("main")}
          onKeyDown={(e) => e.key === "Enter" && pick("main")}
          onDragOver={handleDragOver}
          onDragEnter={() => setDragOverSlot("main")}
          onDragLeave={() => setDragOverSlot(null)}
          onDrop={(e) => handleDrop("main", e)}
          className={cn(
            "relative h-44 w-full overflow-hidden rounded-2xl transition focus:outline-none focus:ring-2 focus:ring-blue-500",
            photos.main
              ? "border border-gray-200"
              : "border border-dashed border-gray-400 bg-gray-100",
            dragOverSlot === "main" && "ring-2 ring-blue-500 bg-blue-50",
            "cursor-pointer"
          )}
        >
          {photos.main ? (
            <>
              <img
                src={previews.main}
                alt="main preview"
                className="h-full w-full object-cover animate-fadeIn transition duration-300 hover:scale-105"
              />
              <span className="absolute right-3 top-3 rounded-lg bg-black/60 px-3 py-1 text-xs font-medium text-white">
                الصورة الرئيسية
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  remove("main");
                }}
                className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-lg text-gray-800 shadow-md hover:bg-red-50"
                aria-label="remove main"
              >
                ×
              </button>
            </>
          ) : (
            <div className="grid h-full place-items-center text-center px-4">
              <div className="space-y-2">
                <div className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-white text-gray-700 shadow-sm">
                  📷
                </div>
                <p className="text-sm font-medium text-gray-800">
                  اضغط لرفع الصورة الرئيسية
                </p>
                <p className="text-[11px] text-gray-500">
                  (JPG/PNG • ≤ {MAX_MB}MB) — أو اسحب الصورة هنا
                </p>
              </div>
            </div>
          )}

          <input
            ref={(el) => (inputsRef.current.main = el)}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => onSelect("main", e.target.files?.[0] || null)}
          />
        </div>

        {errors.main ? <p className="text-xs text-red-600 text-right">{errors.main}</p> : null}
      </div>

      <div className="grid grid-cols-4 gap-2">
        {["s1", "s2", "s3", "s4"].map((k) => (
          <div key={k} className="space-y-1">
            <div
              role="button"
              tabIndex={0}
              onClick={() => pick(k)}
              onKeyDown={(e) => e.key === "Enter" && pick(k)}
              onDragOver={handleDragOver}
              onDragEnter={() => setDragOverSlot(k)}
              onDragLeave={() => setDragOverSlot(null)}
              onDrop={(e) => handleDrop(k, e)}
              className={cn(
                "relative h-20 w-full overflow-hidden rounded-xl transition focus:outline-none focus:ring-2 focus:ring-blue-500",
                photos[k] ? "border border-gray-200" : "border border-dashed border-gray-400",
                dragOverSlot === k && "ring-2 ring-blue-500 bg-blue-50",
                "bg-white cursor-pointer"
              )}
            >
              {photos[k] ? (
                <>
                  <img
                    src={previews[k]}
                    alt={`preview ${k}`}
                    className="h-full w-full object-cover animate-fadeIn transition duration-300 hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      remove(k);
                    }}
                    className="absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full bg-white/90 text-sm text-gray-800 shadow-md hover:bg-red-50"
                    aria-label={`remove ${k}`}
                  >
                    ×
                  </button>
                </>
              ) : (
                <div className="grid h-full place-items-center text-2xl text-gray-400">+</div>
              )}

              <input
                ref={(el) => (inputsRef.current[k] = el)}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => onSelect(k, e.target.files?.[0] || null)}
              />
            </div>

            {errors[k] ? <p className="text-[11px] text-red-600 text-right">{errors[k]}</p> : null}
          </div>
        ))}
      </div>

      {!isComplete ? (
        <p className="text-xs text-red-600 text-right">يجب رفع 5 صور كاملة قبل الإرسال</p>
      ) : null}
    </section>
  );
}