import React from "react";
import { Link } from "react-router-dom";
function Star() {
  return (
    <svg
      viewBox="0 0 64 64"
      width="46"
      height="46"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      {Array.from({ length: 16 }, (_, i) => (
        <path
          key={i}
          transform={"rotate(" + i * 22.5 + " 32 32)"}
          d={i % 2 ? "M32 8V16" : "M28 18L32 2L36 18"}
        />
      ))}
      <circle cx="32" cy="32" r="16" />
      <path
        fill="currentColor"
        d="M32 19Q33 31 44 32Q33 33 32 45Q31 33 20 32Q31 31 32 19"
      />
    </svg>
  );
}
export default function Brand() {
  return (
    <Link className="brand" to="/">
      <Star />
      Astravia
    </Link>
  );
}
