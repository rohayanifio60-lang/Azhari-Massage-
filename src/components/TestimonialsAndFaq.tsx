import { useState } from 'react';
import { ChevronDown, Quote } from 'lucide-react';
import { FAQ_ITEMS, TESTIMONIALS } from '../data/services';

export function TestimonialsAndFaq() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  return (
    <>
      {/* Testimonials Section */}
      <section id="testimoni" className="border-b border-[#E2E7E4] bg-[#F7F8F7] py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#14533C]">Pengalaman Pelanggan</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111C17] sm:text-4xl [text-wrap:balance]">
              Dipercaya Pelanggan di Berbagai Kota
            </h2>
            <p className="mt-3 text-base text-[#4B5B52]">
              Cerita nyata pelanggan yang memesan terapis Azhari Home Service Massage ke rumah,
              apartemen, dan hotel.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DCE3DF] bg-white p-6"
              >
                <div>
                  <Quote className="h-5 w-5 text-[#14533C]" aria-hidden="true" />
                  <blockquote className="mt-4 text-sm leading-relaxed text-[#223029]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-[#EAEFEA] pt-4">
                  <p className="text-sm font-semibold text-[#111C17]">{item.name}</p>
                  <p className="mt-0.5 text-xs text-[#526259]">
                    {item.role} · {item.city}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#14533C]">{item.treatment}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="border-b border-[#E2E7E4] bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#14533C]">Pertanyaan Umum</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111C17] [text-wrap:balance]">
                Informasi Sebelum Memesan
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5B52]">
                Penjelasan lengkap mengenai tarif, perlengkapan terapis, keamanan privasi, serta
                mekanisme konfirmasi instan WhatsApp.
              </p>
            </div>

            <div className="divide-y divide-[#E2E7E4] rounded-2xl border border-[#DCE3DF] bg-[#FBFBFB] lg:col-span-8">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`panel-${faq.id}`}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F3F6F4] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#14533C]"
                    >
                      <span className="text-base font-semibold text-[#111C17]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#4B5B52] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#14533C]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`panel-${faq.id}`}
                        className="px-6 pb-5 text-sm leading-relaxed text-[#4B5B52]"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
