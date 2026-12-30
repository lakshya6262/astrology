import React from "react";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { questions } from "../data/questions";
export default function FAQ() {
  return (
    <section className="wrap section faq">
      <div className="heading">
        <div className="kicker">Before your reading</div>
        <h1>Frequently asked questions</h1>
      </div>
      {questions.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <Plus size={21} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
      <Link className="btn mt-9" to="/contact">
        Ask another question
      </Link>
    </section>
  );
}
