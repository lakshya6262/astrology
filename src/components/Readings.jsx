import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Orbit, Heart, Compass } from "lucide-react";
import { readings } from "../data/site";
import BookButton from "./BookButton";

const icons = [Orbit, Heart, Compass];
export default function Readings({ full = false }) {
  return (
    <div className="cards grid md:grid-cols-3 gap-5">
      {readings.map(({ id, title, short, detail, question }, i) => {
        const Icon = icons[i];
        const content = (
          <>
            <div className="flex justify-between items-start">
              <span className="symbol">
                <Icon size={33} strokeWidth={1.25} />
              </span>
              {!full && <ArrowUpRight size={22} />}
            </div>
            <h3>{title}</h3>
            <p>{full ? detail : short}</p>
            {full && (
              <>
                <blockquote>“{question}”</blockquote>
                <BookButton id={id} />
              </>
            )}
          </>
        );
        return full ? (
          <article key={id}>{content}</article>
        ) : (
          <Link key={id} to={"/consultations?focus=" + id}>
            {content}
          </Link>
        );
      })}
    </div>
  );
}
