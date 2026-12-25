import { Link } from "react-router-dom"
import { CopyText } from "../components/LangText"
import { Disclaimer } from "../components/Disclaimer"
import { ProductIcon } from "../components/ProductIcon"
import { RulesBox } from "../components/RulesBox"
import { copy } from "../lib/copy"
import { PRODUCTS, TERM_OPTIONS, sampleRate } from "../lib/interest/products"
import { useLocale } from "../lib/locale"
import { pairText } from "../components/LangText"

export function HomePage() {
  const { mode } = useLocale()
  return (
    <div className="page">
      <p className="kicker">
        <CopyText pair={copy.brand} />
      </p>
      <h1>
        <CopyText pair={copy.bank} stack />
      </h1>
      <p>
        <CopyText pair={copy.intro} stack />
      </p>
      <Disclaimer />
      <p>
        <Link className="button" to="/gia-lap">
          <CopyText pair={copy.openSim} />
        </Link>
      </p>
      <section>
        <h2>
          <CopyText pair={copy.products} stack />
        </h2>
        <div className="cards">
          {PRODUCTS.map((item) => (
            <article key={item.id} className="card">
              <div className="card-head">
                <ProductIcon product={item.id} />
                <h3>
                  <CopyText pair={item.name} stack />
                </h3>
              </div>
              <p>
                <CopyText pair={item.summary} stack />
              </p>
              <p className="rate-line">
                {sampleRate(item.id, item.defaultTerm)}%
                {item.defaultTerm ? ` / ${item.defaultTerm} ${pairText(copy.months, mode)}` : ""}
              </p>
              <Link to={`/gia-lap?sp=${item.id}`}>
                <CopyText pair={copy.simulate} />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section>
        <h2>
          <CopyText pair={copy.terms} stack />
        </h2>
        <p>
          {TERM_OPTIONS.map((term) => (term === 0 ? pairText(copy.demandTerm, mode) : `${term} ${pairText(copy.months, mode)}`)).join(" · ")}
        </p>
      </section>
      <RulesBox />
    </div>
  )
}
