import React from "react";
import BookButton from "../components/BookButton";
import { contact } from "../data/site";
export default function About() {
  return (
    <section className="wrap section split">
      <div className="portrait" role="img" aria-label={contact.name} />
      <div className="copy">
        <div className="kicker">About me</div>
        <h1>I’m {contact.name}.</h1>
        <p>
          I’m a Vedic astrologer. I use Jyotish, the Indian tradition of
          astrology, to help people think through the questions they find
          hardest to answer alone.
        </p>
        <h3>My approach</h3>
        <p>
          I like to start with a conversation. If you’re considering a change of
          career, for example, I’ll ask what you enjoy about your current work
          and what you wish were different.
        </p>
        <p>
          Then we’ll look at your chart together. I explain each symbol in
          everyday language, and you decide what rings true and what you want to
          explore next.
        </p>
        <BookButton />
      </div>
    </section>
  );
}
