"use client";

import React from "react";
import { useLanguage } from "../context/LanguageContext";
import { Icon } from "./ui";

export default function ContactFAQ() {
  const { dict } = useLanguage();
  return (
    <section className="bg-white px-4 py-16 lg:py-24">
      <h2 className="text-center text-[26px] leading-9 font-bold text-gray-900 sm:text-3xl">{dict.contact.faqTitle}</h2>
      <div className="mx-auto mt-12 flex max-w-[720px] flex-col gap-6">
        {dict.contact.faqs.map((faq) => (
          <details key={faq.question} className="group rounded-2xl border border-gray-100 bg-gray-50">
            <summary className="flex list-none items-center justify-between gap-4 rounded-2xl p-6 text-base leading-7 font-bold text-gray-900 sm:text-lg [&::-webkit-details-marker]:hidden">
              {faq.question}
              <Icon name="chevron-down" className="w-5 h-5 text-gray-500 transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-6 pb-6 text-base leading-6 text-gray-500">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
