"use client";

import { ChangeEvent, FormEvent, useState } from "react";

type FormState = {
  brand: string;
  contact: string;
  email: string;
  phone: string;
  details: string;
  consent: boolean;
};

export default function WorkWithUsForm() {
  const [submitted, setSubmitted] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  const [form, setForm] = useState<FormState>({
    brand: "",
    contact: "",
    email: "",
    phone: "",
    details: "",
    consent: false,
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleInput =
    (key: keyof FormState) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value =
        e.target instanceof HTMLInputElement && e.target.type === "checkbox"
          ? e.target.checked
          : e.target.value;

      setForm((prev) => ({
        ...prev,
        [key]: value,
      }));
    };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <input
          className="w-full rounded-md border border-line bg-sand px-4 py-3 text-sm text-ocean placeholder:text-ocean/40 focus:border-ocean focus:outline-none"
          placeholder="Брэнд / компани"
          required
          value={form.brand}
          onChange={handleInput("brand")}
        />
      </div>

      <div>
        <input
          className="w-full rounded-md border border-line bg-sand px-4 py-3 text-sm text-ocean placeholder:text-ocean/40 focus:border-ocean focus:outline-none"
          placeholder="Хариуцах хүн"
          required
          value={form.contact}
          onChange={handleInput("contact")}
        />
      </div>

      <div className="flex flex-col gap-3 md:flex-row">
        <input
          className="flex-1 rounded-md border border-line bg-sand px-4 py-3 text-sm text-ocean placeholder:text-ocean/40 focus:border-ocean focus:outline-none"
          placeholder="И-мэйл"
          type="email"
          required
          value={form.email}
          onChange={handleInput("email")}
        />
        <input
          className="flex-1 rounded-md border border-line bg-sand px-4 py-3 text-sm text-ocean placeholder:text-ocean/40 focus:border-ocean focus:outline-none"
          placeholder="Утас"
          type="tel"
          required
          value={form.phone}
          onChange={handleInput("phone")}
        />
      </div>

      <div>
        <textarea
          className="w-full rounded-md border border-line bg-sand px-4 py-3 text-sm text-ocean placeholder:text-ocean/40 focus:border-ocean focus:outline-none"
          placeholder={"Төслийн дэлгэрэнгүй (зорилго, төсөв, хугацаа)\n\nТөслийн зорилго, хүсэж буй визуал чиглэл, төсөв, ажил эхлэх хугацаагаа бичнэ үү."}
          rows={5}
          required
          value={form.details}
          onChange={handleInput("details")}
        />
      </div>

      <div className="rounded-md border border-line bg-sand/60 px-4 py-3 text-xs text-ocean/80">
        <div className="mb-1 font-semibold">3-р сарын захиалга дүүрсэн.</div>
        4-р сарын захиалгын хүсэлт одоо авч байна.
      </div>

      <div className="flex items-start gap-2 text-xs">
        <input
          id="consent"
          type="checkbox"
          required
          checked={form.consent}
          onChange={handleInput("consent")}
          className="mt-1 accent-ocean"
        />
        <label htmlFor="consent" className="select-none">
          [Шаардлагатай] Миний оруулсан мэдээллийг захиалгын хүсэлт боловсруулах болон хариу холбоо барих зорилгоор цуглуулж, ашиглахыг зөвшөөрч байна.
          <button
            type="button"
            className="ml-2 underline text-ocean hover:text-ocean/80"
            onClick={() => setShowPrivacy((v) => !v)}
          >
            Дэлгэрэнгүй
          </button>
        </label>
      </div>

      {showPrivacy && (
        <div className="mt-2 rounded-md border border-line bg-sand/80 px-4 py-3 text-xs text-ink/80">
          <div className="mb-1 font-semibold">
            Lucy Gray R нь хамтран ажиллах санал хүлээн авч, хариу илгээх зорилгоор дараах мэдээллийг цуглуулна.
          </div>
          <div>Цуглуулах мэдээлэл: нэр, и-мэйл, утас</div>
          <div>Ашиглах зорилго: хамтын ажиллагааны хүсэлт хүлээн авах, хариу өгөх</div>
          <div>Хадгалах хугацаа: хүсэлт шийдвэрлэгдсэнээс хойш 1 сарын дараа устгана</div>
          <div className="mt-1">
            Та зөвшөөрөхөөс татгалзаж болох боловч, татгалзсан тохиолдолд хүсэлт илгээх боломж хязгаарлагдана.
          </div>
        </div>
      )}

      <button
        type="submit"
        className="mt-2 w-full rounded-full border border-ocean bg-ocean px-6 py-3 text-[11px] uppercase tracking-[0.18em] text-sand transition hover:opacity-90"
        disabled={submitted}
      >
        {submitted ? "Илгээсэн!" : "Хүсэлт илгээх"}
      </button>
    </form>
  );
}