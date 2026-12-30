import React from "react";
import Readings from "../components/Readings";
import { Link, useSearchParams } from "react-router-dom";
import { readings } from "../data/site";
export default function Consultations() {
  const [params] = useSearchParams();
  const selected = readings.find((r) => r.id === params.get("focus"));
  return (
    <section className="wrap section">
      <div className="heading">
        <div className="kicker">One-to-one readings</div>
        <h1>Consultations</h1>
        <p>
          Choose a reading and ask about available times and fees before you
          book.
        </p>
      </div>
      <div className={"details " + (selected?.id || "")}>
        <Readings full />
      </div>
      <p className="mt-10 text-center">
        Unsure where to start?{" "}
        <Link className="underline" to="/contact">
          Ask me a question
        </Link>
      </p>
    </section>
  );
}
