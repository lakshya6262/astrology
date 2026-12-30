import React, { useState } from "react";
import { Search } from "lucide-react";
import { rashis } from "../data/rashis";

export default function RashiGuide() {
  const [query, setQuery] = useState("");
  const term = query
    .trim()
    .normalize()
    .toLowerCase()
    .replace(/\s+(rashi|rasi|राशि)$/, "");
  const signs = rashis.filter(({ name, hindi, english }) =>
    hindi === term || [name, english].some((label) =>
      label.toLowerCase().startsWith(term),
    ),
  );
  const matches = (sound) =>
    sound.split("/").some((s) => term.startsWith(s) || s.startsWith(term));
  const results = signs.length
    ? signs
    : rashis.filter((r) => r.sounds.some(matches));

  return (
    <section id="rashis" className="border-t border-[#e6dbc9] bg-[#f6f0e9]">
      <div className="wrap section">
        <div className="heading">
          <div className="kicker" lang="hi">
            राशि और नामाक्षर
          </div>
          <h2>Find your rashi by name</h2>
          <p>
            Look up a Hindi name or its first sound. For example,{" "}
            <span lang="hi">काजल</span> starts with <span lang="hi">का</span>, a
            Mithun sound.
          </p>
          <div className="relative mx-auto mt-6 max-w-md">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#856344]"
              size={19}
            />
            <input
              type="search"
              aria-label="Hindi name, starting sound or rashi"
              placeholder="काजल, का, Mithun or Gemini"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="rounded-full! bg-white pl-12!"
            />
          </div>
        </div>
        <div aria-live="polite">
          {!results.length && (
            <p className="text-center">
              No match. Try a Hindi starting sound or a rashi name.{" "}
              <button className="underline" onClick={() => setQuery("")}>
                Show all 12
              </button>
            </p>
          )}
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.map(({ symbol, name, hindi, english, sounds }) => (
              <li
                key={name}
                className="rounded-2xl border border-[#e7d9c7] bg-[#fffcf7] p-5"
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center rounded-full bg-[#f6ead9] text-3xl text-[#875421]"
                  >
                    {symbol}&#xfe0e;
                  </span>
                  <div>
                    <h3 className="text-2xl!">
                      {name}{" "}
                      <span
                        className="font-sans text-base tracking-normal"
                        lang="hi"
                      >
                        · {hindi}
                      </span>
                    </h3>
                    <span className="text-sm text-[#715e70]">{english}</span>
                  </div>
                </div>
                <div
                  lang="hi"
                  className="mt-4 flex flex-wrap gap-x-2 border-t border-[#eee1d1] pt-3 text-lg"
                >
                  {sounds.map((sound) => (
                    <span
                      key={sound}
                      className={
                        term && !signs.length && matches(sound)
                          ? "rounded bg-[#f6d394] font-bold"
                          : ""
                      }
                    >
                      {sound}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <p className="mx-auto mt-7 max-w-2xl text-center text-sm text-[#665d67]">
          These traditional starting sounds indicate a Naam Rashi. Your birth
          Moon sign (Janma Rashi) may differ because it depends on your birth
          date, time and place.
        </p>
      </div>
    </section>
  );
}

