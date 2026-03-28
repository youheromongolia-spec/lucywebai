
import Link from "next/link";

export default function WorkshopPage() {
  return (
    <main className="relative min-h-screen bg-[var(--sand)] text-[var(--ink)] overflow-hidden">
      {/* Background pattern */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
        <img
          src="/images/gallery/mongolian-hee-soft.png"
          alt="Mongolian pattern background"
          className="w-full max-w-5xl opacity-15 blur-sm select-none object-contain"
          aria-hidden="true"
        />
      </div>
      <header className="relative z-10">
        <nav aria-label="Main navigation" className="flex items-center justify-between max-w-6xl mx-auto px-4 py-6 bg-[var(--sand)]/80 backdrop-blur border-b border-[var(--line)]">
          <Link href="/" className="font-serif text-2xl text-[var(--ocean)] focus-visible:outline focus-visible:outline-2">Lucy Gray R</Link>
          <ul className="flex gap-6 text-sm font-medium">
            <li><Link href="/shop" className="hover:text-[var(--ocean)] focus-visible:underline">Shop</Link></li>
            <li><Link href="/workshop" className="text-[var(--moss)] underline underline-offset-4">AI Workshop</Link></li>
            <li><Link href="/work-with-us" className="hover:text-[var(--ocean)] focus-visible:underline">Work With Us</Link></li>
            <li><Link href="/qa" className="hover:text-[var(--ocean)] focus-visible:underline">Q&amp;A</Link></li>
          </ul>
          <a href="#register" className="px-5 py-2 rounded-full bg-[var(--ocean)] text-[var(--sand)] font-medium shadow hover:bg-[var(--moss)] transition-colors focus-visible:outline focus-visible:outline-2">Бүртгүүлэх</a>
        </nav>
      </header>

      {/* SESSION STRUCTURE */}
      <section id="sessions" aria-labelledby="sessions-label" className="relative z-10 py-12">
        <div className="mx-auto max-w-4xl px-4">
          <p className="uppercase tracking-widest text-xs text-[var(--muted)] mb-4" id="sessions-label">Session structure</p>
          <h2 className="font-serif text-2xl md:text-3xl text-[var(--ocean)] mb-8">3 үе шат · 9 цаг</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-6">
              <div className="text-xs text-[var(--muted)] mb-2">01</div>
              <h3 className="font-serif text-lg text-[var(--ocean)] mb-2">Persona үүсгэх</h3>
              <ul className="list-disc pl-5 text-sm text-[var(--ink)] space-y-1">
                <li>Prompt-ийн бүтэц ойлгох</li>
                <li>Platform comparison</li>
                <li>AI хүний дүрсний хязгаарлалтыг таних</li>
                <li>Суурь persona image бүтээх</li>
              </ul>
            </div>
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-6">
              <div className="text-xs text-[var(--muted)] mb-2">02</div>
              <h3 className="font-serif text-lg text-[var(--ocean)] mb-2">Ижил төрх хадгалах ба хувиргалт</h3>
              <ul className="list-disc pl-5 text-sm text-[var(--ink)] space-y-1">
                <li>Model sheet</li>
                <li>Angle / full-body</li>
                <li>Expression / hair / makeup / lighting / pose variation</li>
                <li>Realism strengthen</li>
              </ul>
            </div>
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-6">
              <div className="text-xs text-[var(--muted)] mb-2">03</div>
              <h3 className="font-serif text-lg text-[var(--ocean)] mb-2">Brand concept image &amp; product composite</h3>
              <ul className="list-disc pl-5 text-sm text-[var(--ink)] space-y-1">
                <li>Campaign / lookbook / lifestyle concept</li>
                <li>Хүн ба бүтээгдэхүүний байгалийн нийлүүлэлт</li>
                <li>Чанар яагаад унаж байгааг таних</li>
                <li>Дэталь сайжруулалт / өндөр нягтралтай эцсийн боловсруулалт</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
              <p className="overview-item-value">9 цаг</p>
            </div>
            <div className="overview-item">
              <p className="overview-item-label">Түвшин</p>
              <p className="overview-item-value">Beginner to Intermediate</p>
      <section aria-labelledby="channel-label" className="relative z-10 py-12">
        <div className="mx-auto max-w-4xl px-4">
          <p className="uppercase tracking-widest text-xs text-[var(--muted)] mb-4" id="channel-label">Participant channel</p>
          <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-8 flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1 min-w-0">
              <h2 className="font-serif text-xl text-[var(--ocean)] mb-2">Зөвхөн оролцогчдод зориулсан суваг</h2>
              <p className="text-sm text-[var(--muted)]">Хичээлийн хугацаанд оролцогчдод зориулсан хаалттай суваг ажиллана. Энэ нь байнгын support биш.</p>
            </div>
            <ul className="flex-1 min-w-0 list-disc pl-5 text-sm text-[var(--moss)] space-y-1">
              <li>Announcement материал түгээх</li>
              <li>Асуулт, хариулт явагдана</li>
              <li>Хичээлийн хугацаанд идэвхтэй</li>
            </ul>
          </div>
        </div>
      </section>
              <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-6 flex flex-col items-center text-center">
                <div className="mb-3 text-[var(--moss)]"><svg viewBox="0 0 24 24" width="32" height="32"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg></div>
                <h3 className="font-serif text-lg text-[var(--ocean)] mb-2">Ижил төрх хадгалах</h3>
                <p className="text-sm text-[var(--muted)]">Гарах бүх зураг нэг aesthetic, нэг төрхтэй байх систем байгуулна.</p>
              </div>
              <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-6 flex flex-col items-center text-center">
                <div className="mb-3 text-[var(--moss)]"><svg viewBox="0 0 24 24" width="32" height="32"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></div>
                <h3 className="font-serif text-lg text-[var(--ocean)] mb-2">Брэнд зураг авалт</h3>
                <p className="text-sm text-[var(--muted)]">Campaign, product, social media-д ашиглах visual planning хийнэ.</p>
              </div>
              <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-6 flex flex-col items-center text-center">
                <div className="mb-3 text-[var(--moss)]"><svg viewBox="0 0 24 24" width="32" height="32"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg></div>
                <h3 className="font-serif text-lg text-[var(--ocean)] mb-2">Commercial workflow</h3>
                <p className="text-sm text-[var(--muted)]">Ашиглах prompt, visual selection, post-production, delivery flow-г практик байдлаар үзнэ.</p>
              </div>
          </div>
        </div>
      </section>

      {/* SESSION STRUCTURE */}
      <section id="sessions">
        <div className="section-inner">
          <p className="section-label">Session structure</p>
          <h2 className="section-title">3 үе шат · 9 цаг</h2>
          <div className="sessions">
            <div className="session-item">
              <div className="session-num">01</div>
              <div className="session-content">
                <h3 className="session-title">Persona үүсгэх</h3>
                <ul className="session-list">
                  <li>Prompt-ийн бүтэц ойлгох</li>
                  <li>Platform comparison</li>
                  <li>AI хүний дүрсний хязгаарлалтыг таних</li>
                  <li>Суурь persona image бүтээх</li>
                </ul>
              </div>
            </div>
            <div className="session-item">
              <div className="session-num">02</div>
              <div className="session-content">
                <h3 className="session-title">Ижил төрх хадгалах ба хувиргалт</h3>
                <ul className="session-list">
                  <li>Model sheet</li>
                  <li>Angle / full-body</li>
                  <li>Expression / hair / makeup / lighting / pose variation</li>
                  <li>Realism strengthen</li>
                </ul>
              </div>
            </div>
            <div className="session-item">
              <div className="session-num">03</div>
              <div className="session-content">
                <h3 className="session-title">Brand concept image &amp; product composite</h3>
                <ul className="session-list">
                  <li>Campaign / lookbook / lifestyle concept</li>
                  <li>Хүн ба бүтээгдэхүүний байгалийн нийлүүлэлт</li>
                  <li>Чанар яагаад унаж байгааг таних</li>
                  <li>Дэталь сайжруулалт / өндөр нягтралтай эцсийн боловсруулалт</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU GAIN */}
      <section aria-labelledby="faq-label" className="relative z-10 py-12">
        <div className="mx-auto max-w-4xl px-4">
          <p className="uppercase tracking-widest text-xs text-[var(--muted)] mb-4" id="faq-label">FAQ</p>
          <h2 className="font-serif text-2xl md:text-3xl text-[var(--ocean)] mb-8">Түгээмэл асуултууд</h2>
          <div className="space-y-4">
            <details className="rounded-lg border border-[var(--line)] bg-[var(--sand-warm)]/80 p-4">
              <summary className="font-medium text-[var(--moss)] cursor-pointer focus-visible:outline focus-visible:outline-2">Workshop онлайн явагдах уу?</summary>
              <p className="text-sm text-[var(--ink)] mt-2">Тийм, workshop бүрэн онлайн форматаар явагдана. Та гэрээсээ оролцох боломжтой.</p>
            </details>
            <details className="rounded-lg border border-[var(--line)] bg-[var(--sand-warm)]/80 p-4">
              <summary className="font-medium text-[var(--moss)] cursor-pointer focus-visible:outline focus-visible:outline-2">Midjourney subscription-гүй оролцож болох уу?</summary>
              <p className="text-sm text-[var(--ink)] mt-2">Үгүй. Midjourney-н төлбөртэй subscription шаардлагатай. Бид практик дасгал хийх тул энэ хэрэгсэл зайлшгүй хэрэгтэй.</p>
            </details>
            <details className="rounded-lg border border-[var(--line)] bg-[var(--sand-warm)]/80 p-4">
              <summary className="font-medium text-[var(--moss)] cursor-pointer focus-visible:outline focus-visible:outline-2">Яг ямар түвшний хүн оролцох вэ?</summary>
              <p className="text-sm text-[var(--ink)] mt-2">Beginner to Intermediate. AI зураг хийж байсан боловч consistency, persona, commercial workflow-д бэрхшээлтэй байгаа бүх хүнд тохиромжтой.</p>
            </details>
            <details className="rounded-lg border border-[var(--line)] bg-[var(--sand-warm)]/80 p-4">
              <summary className="font-medium text-[var(--moss)] cursor-pointer focus-visible:outline focus-visible:outline-2">Бүртгэлийн дараа яаж холбогдох вэ?</summary>
              <p className="text-sm text-[var(--ink)] mt-2">Бүртгүүлсний дараа имэйлээр дэлгэрэнгүй мэдээлэл, participant channel-ийн урилга ирнэ.</p>
            </details>
          </div>
        </div>
      </section>
          <h2 className="font-serif text-2xl md:text-3xl text-[var(--ocean)] mb-8">Хэнд зориулагдсан бэ</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-5 text-center text-[var(--moss)] font-medium">AI анхлан суралцагч</div>
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-5 text-center text-[var(--moss)] font-medium">Consistency асуудалтай creator</div>
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-5 text-center text-[var(--moss)] font-medium">Designer / creative</div>
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-5 text-center text-[var(--moss)] font-medium">Model-гүйгээр зураг хийх small brand</div>
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-5 text-center text-[var(--moss)] font-medium">Prompt-оо таамгаар бичдэг хүмүүс</div>
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-5 text-center text-[var(--moss)] font-medium">Series result гаргах хүсэлтэй хүмүүс</div>
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-5 text-center text-[var(--moss)] font-medium">Node-based workflow-гүйгээр quality өсгөх хүсэлтэй хүмүүс</div>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section aria-labelledby="overview-label" className="relative z-10 py-12">
        <div className="mx-auto max-w-4xl px-4">
          <p className="uppercase tracking-widest text-xs text-[var(--muted)] mb-4" id="overview-label">Workshop overview</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-4">
              <p className="text-xs text-[var(--muted)] mb-1">Формат</p>
              <p className="font-serif text-lg text-[var(--ocean)]">Онлайн</p>
            </div>
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-4">
              <p className="text-xs text-[var(--muted)] mb-1">Хичээлийн тоо</p>
              <p className="font-serif text-lg text-[var(--ocean)]">3 удаа</p>
            </div>
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-4">
              <p className="text-xs text-[var(--muted)] mb-1">Нийт хугацаа</p>
              <p className="font-serif text-lg text-[var(--ocean)]">9 цаг</p>
            </div>
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-4">
              <p className="text-xs text-[var(--muted)] mb-1">Түвшин</p>
              <p className="font-serif text-lg text-[var(--ocean)]">Beginner to Intermediate</p>
            </div>
          </div>
        </div>
      </section>
                <p className="prep-note">Prompt бүтээлд ашиглана</p>
              </div>
            </div>
            <div className="prep-item">
              <span className="prep-required must">Шаардлагатай</span>
              <div>
                <p className="prep-name">Freepik / Higgsfield / NanoBanana Pro</p>
                <p className="prep-note">Нэмэлт visual tool</p>
              </div>
            </div>
            <div className="prep-item border-b-[0.5px] border-[var(--border)]">
              <span className="prep-required">Зөвлөмж</span>
              <div>
                <p className="prep-name">Photoshop</p>
                <p className="prep-note">Post-production боловсруулалтад</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PREPARATION */}
      <section aria-labelledby="prep-label" className="relative z-10 py-12">
        <div className="mx-auto max-w-4xl px-4">
          <p className="uppercase tracking-widest text-xs text-[var(--muted)] mb-4" id="prep-label">Preparation</p>
          <h2 className="font-serif text-2xl md:text-3xl text-[var(--ocean)] mb-8">Шаардлагатай хэрэгслүүд</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-5 flex flex-col gap-1">
              <span className="text-xs text-[var(--sand)] bg-[var(--moss)] rounded-full px-3 py-1 w-fit mb-1">Шаардлагатай</span>
              <p className="font-serif text-lg text-[var(--ocean)]">Laptop</p>
              <p className="text-sm text-[var(--muted)]">Суралцах үндсэн хэрэгсэл</p>
            </div>
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-5 flex flex-col gap-1">
              <span className="text-xs text-[var(--sand)] bg-[var(--moss)] rounded-full px-3 py-1 w-fit mb-1">Шаардлагатай</span>
              <p className="font-serif text-lg text-[var(--ocean)]">Midjourney (paid)</p>
              <p className="text-sm text-[var(--muted)]">Үндсэн image generation tool</p>
            </div>
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-5 flex flex-col gap-1">
              <span className="text-xs text-[var(--sand)] bg-[var(--moss)] rounded-full px-3 py-1 w-fit mb-1">Шаардлагатай</span>
              <p className="font-serif text-lg text-[var(--ocean)]">ChatGPT</p>
              <p className="text-sm text-[var(--muted)]">Prompt бүтээлд ашиглана</p>
            </div>
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-5 flex flex-col gap-1">
              <span className="text-xs text-[var(--sand)] bg-[var(--moss)] rounded-full px-3 py-1 w-fit mb-1">Шаардлагатай</span>
              <p className="font-serif text-lg text-[var(--ocean)]">Freepik / Higgsfield / NanoBanana Pro</p>
              <p className="text-sm text-[var(--muted)]">Нэмэлт visual tool</p>
            </div>
            <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-5 flex flex-col gap-1">
              <span className="text-xs text-[var(--moss)] bg-[var(--sand)] border border-[var(--moss)] rounded-full px-3 py-1 w-fit mb-1">Зөвлөмж</span>
              <p className="font-serif text-lg text-[var(--ocean)]">Photoshop</p>
              <p className="text-sm text-[var(--muted)]">Post-production боловсруулалтад</p>
            </div>
          </div>
        </div>
      </section>
            </details>
            <details className="faq-item">
              <summary className="faq-q">
                Бүртгэлийн дараа яаж холбогдох вэ?
                <span className="icon">+</span>
              </summary>
              <p className="faq-a">Бүртгүүлсний дараа имэйлээр дэлгэрэнгүй мэдээлэл, participant channel-ийн урилга ирнэ.</p>
            </details>
          </div>
        </div>
      </section>

      {/* REFUND POLICY */}
      <section aria-labelledby="refund-label" className="relative z-10 py-12">
        <div className="mx-auto max-w-4xl px-4">
          <p className="uppercase tracking-widest text-xs text-[var(--muted)] mb-4" id="refund-label">Refund policy</p>
          <div className="rounded-lg bg-[var(--sand-warm)]/80 border border-[var(--line)] p-8">
            <p className="font-serif text-lg text-[var(--ocean)] mb-2">Буцаах нөхцөл</p>
            <p className="text-sm text-[var(--ink)]">
              <strong className="text-[var(--moss)]">Workshop эхлэхээс 7 хоногийн өмнө</strong> цуцалсан тохиолдолд бүрэн буцаана.<br /><br />
              <strong className="text-[var(--moss)]">7 хоногоос бага хугацааны</strong> цуцалгааны хувьд 50% буцаана.<br /><br />
              Workshop эхэлсний дараа буцаалт хийгдэхгүй. Асуудал гарвал бидэнтэй шууд холбогдоно уу.
            </p>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section aria-labelledby="cta-label" className="relative z-10 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="uppercase tracking-widest text-xs text-[var(--muted)] mb-4" id="cta-label">2026 оны 4-р сар</p>
          <h2 className="font-serif text-3xl md:text-4xl text-[var(--ocean)] mb-4">Таны брэндийн визуал<br /><em className="not-italic font-normal text-lg text-[var(--moss)]">дараагийн шатанд гарах цаг</em></h2>
          <p className="text-base text-[var(--muted)] mb-6">Суудлын тоо хязгаарлагдмал.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#register" className="px-6 py-3 rounded-full bg-[var(--ocean)] text-[var(--sand)] font-medium text-lg shadow hover:bg-[var(--moss)] transition-colors w-full sm:w-fit text-center focus-visible:outline focus-visible:outline-2">Бүртгүүлэх →</a>
            <Link href="/work-with-us" className="px-6 py-3 rounded-full border border-[var(--moss)] text-[var(--moss)] bg-[var(--sand)] font-medium text-lg w-full sm:w-fit text-center hover:bg-[var(--moss)] hover:text-[var(--sand)] transition-colors focus-visible:outline focus-visible:outline-2">Хамтран ажиллах</Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 py-8 bg-[var(--sand)] border-t border-[var(--line)] text-center">
        <p className="text-xs text-[var(--muted)] mb-1">© Lucy Gray R Creative AI Studio · Ulaanbaatar, Mongolia</p>
        <p className="text-xs text-[var(--muted)]">All visuals are human-directed using AI as a creative partner</p>
      </footer>
    </>
  );
}