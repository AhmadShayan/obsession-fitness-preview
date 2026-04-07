"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    "initial": "R",
    "text": "The best gym in PECHS. Trainers are dedicated and the equipment is always maintained.",
    "name": "A member",
    "note": "Strength training"
  },
  {
    "initial": "H",
    "text": "Lost 12kg in 3 months here. The diet plans and coaching made all the difference.",
    "name": "A client",
    "note": "Body transformation"
  },
  {
    "initial": "A",
    "text": "Perfect atmosphere for serious training. No distractions, just results.",
    "name": "A regular",
    "note": "General fitness"
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-28 bg-charcoal overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-accent-400 text-xs uppercase tracking-[0.3em] font-bold">— Members Speak</div>
          <h2 className="mt-4 display text-5xl lg:text-7xl text-chalk">
            41 members.<br /><span className="accent-gradient-text">5 stars.</span>
          </h2>
          <div className="mt-5 flex justify-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={24} className={`${i < Math.floor(5) ? "fill-accent-400 text-accent-400" : "text-accent-400/30"}`} />
            ))}
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, delay: i * 0.1 }} className="relative p-8 bg-smoke border-t-2 border-accent-500">
              <Quote className="absolute top-6 right-6 text-accent-500/30" size={40} />
              <p className="text-chalk/85 leading-relaxed italic">&ldquo;{r.text}&rdquo;</p>
              <div className="mt-6 pt-6 border-t border-dark flex items-center gap-4">
                <div className="w-11 h-11 bg-accent-500 text-dark font-bold text-xl flex items-center justify-center skew-x-[-3deg]">
                  <span className="skew-x-[3deg]">{r.initial}</span>
                </div>
                <div>
                  <div className="display text-chalk text-lg">{r.name}</div>
                  <div className="text-xs text-accent-400 uppercase tracking-wider font-semibold">{r.note}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-chalk/40 uppercase tracking-wider">
          Based on 41 Google reviews at 5 out of 5 stars.
        </p>
      </div>
    </section>
  );
}
