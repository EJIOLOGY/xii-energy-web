import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { solutions } from "@/config/navigation";

export function Solutions() {
  return (
    <section id="solutions" className="section dark">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="eyebrow">What We Do • 07 Core Verticals</p>
            <h2>Integrated engineering and infrastructure solutions.</h2>
            <p className="copy text-[#B8BEC2]!">
              Multidisciplinary EPC execution, offshore &amp; marine operations,
              power infrastructure, petroleum supply, and statutory asset
              integrity across Nigeria and West Africa.
            </p>
          </div>

          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#B9D56A] hover:text-white transition-colors shrink-0"
          >
            <span>View All Solutions</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="cards">
          {solutions.map((item) => (
            <Link key={item.href} href={item.href} className="card group">
              <div className="flex items-center justify-between">
                <small>{item.code}</small>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#B8BEC2]/75">
                  {item.domain}
                </span>
              </div>

              <h3 className="group-hover:text-[#B9D56A] transition-colors">
                {item.title}
              </h3>

              <p>{item.summary}</p>

              <span className="card-arrow" aria-hidden="true">
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
