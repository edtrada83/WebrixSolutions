const faqs = [
  { question: 'How do I book a consultation?', answer: 'Choose a service on the booking page, select your preferred time and date, and complete the secure deposit checkout.' },
  { question: 'Do you offer remote troubleshooting?', answer: 'Yes — remote troubleshooting is available for websites, devices, networks, and business applications.' },
  { question: 'Can I get a custom website quote?', answer: 'Absolutely. Use the contact form or booking page to share your needs and receive a personalized proposal.' },
  { question: 'Is support available on weekends?', answer: 'Weekend support is available for urgent issues — please book a consultation and indicate the date range you need.' },
];

const FAQSection = () => (
  <section className="glass rounded-[2rem] border border-slate-800 p-8 shadow-glow">
    <h2 className="text-3xl font-semibold text-white">Frequently asked questions</h2>
    <div className="mt-8 grid gap-4">
      {faqs.map((item) => (
        <div key={item.question} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
          <h3 className="text-lg font-semibold text-white">{item.question}</h3>
          <p className="mt-3 text-slate-300">{item.answer}</p>
        </div>
      ))}
    </div>
  </section>
);

export default FAQSection;
