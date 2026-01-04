import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "Can you show me examples of other businesses like mine that you've helped?",
      answer: 'Yes, feel free to take a look at our case studies.',
    },
    {
      question: 'What exactly are you going to do for my business?',
      answer:
        'We are going to build a website that converts, get visitors to see it and make sure that the people that actually reach out to you are being screened first before they reach your inbox.',
    },
    {
      question: 'How long does it take to start seeing results?',
      answer:
        'The paid trial is designed to give you enough results to make an informed decision whether you want to continue after the initial 30-day period.',
    },
    {
      question: "How do I know I'll get my money back if it doesn't work?",
      answer:
        "This is a registered company in the EU. You are working with professionals that are not really too interested in getting banned by payment processors. So when you need or want a refund, you just hit us up and we'll scoot the money back over to you.",
    },
    {
      question: 'How much of my time is this going to require?',
      answer: 'Barely anything. You just do what you do best: turn phone calls into customers.',
    },
    {
      question: 'Do I need to learn how to do any of this technical stuff?',
      answer:
        "No you absolutely don't have to do ANY of the technical. This is why we have a team of trained professionals so you don't need to lift a finger.",
    },
    {
      question: "What if this doesn't work for my type of business?",
      answer:
        "We make sure that we can deliver these results for your exact business because we have zero interest in refunding clients and making a bad name for ourselves. So you're in good hands as soon as we offer you the paid trial.",
    },
    {
      question: 'How long am I locked into this contract?',
      answer:
        "There is absolutely zero commitment with our offer. The paid trial doesn't renew, meaning you only pay one time upfront to get 30 days of service and results. Then, a week prior to the end of the trial, you'll be offered to renew and jump on the retainer. The retainer itself is also cancellable on a monthly basis. Just hit us up and we'll cancel the subscription.",
    },
    {
      question: 'What happens if I want to cancel?',
      answer: "Just contact us directly and we'll make sure to handle it the same day.",
    },
    {
      question: 'Can I think about it and get back to you?',
      answer:
        "Best to fill out the form so we even know that you are interested and in the best case we'll send you some of our best materials that will show you how it is like to work with us.",
    },
    {
      question: 'Should I talk to my spouse/business partner first?',
      answer: 'Come on now, just fill out the form.',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-amber-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-slate-900 mb-16">
          Frequently Asked <span className="text-amber-600">Questions</span>
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200 hover:shadow-lg transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
              >
                <span className="font-semibold text-slate-900 text-lg">
                  {faq.question}
                </span>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <Minus className="text-amber-600" size={24} />
                  ) : (
                    <Plus className="text-slate-400" size={24} />
                  )}
                </div>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-slate-600 text-lg leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
