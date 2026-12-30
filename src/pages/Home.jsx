import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import BookButton from "../components/BookButton";
import Readings from "../components/Readings";
import RashiGuide from "../components/RashiGuide";
import { contact } from "../data/site";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="kicker">
            {contact.name} &nbsp; · &nbsp; Vedic Astrologer
          </div>
          <h1>
            Your stars,
            <br />
            <em>your story.</em>
          </h1>
          <p>
            Personal Vedic astrology readings to help you find clarity in
            relationships, career and life’s turning points.
          </p>
          <div className="actions">
            <BookButton />
            <Link to="/about">
              About Me <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <div className="heading">
          <div className="kicker">Consultations</div>
          <h2>How I can help you</h2>
        </div>
        <Readings />
      </section>
      <RashiGuide />
      <section className="band">
        <h2>Is this your first reading?</h2>
        <p>Learn what to bring and what we’ll cover together.</p>
        <Link className="btn" to="/faq">
          Read the FAQs <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}
