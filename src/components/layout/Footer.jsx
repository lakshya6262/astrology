import React from "react";
import Brand from "./Brand";
import Navigation from "./Navigation";
import { contact } from "../../data/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap flex flex-wrap items-center justify-between gap-7">
        <Brand />
        <div
          role="navigation"
          aria-label="Footer"
          className="flex flex-wrap gap-5"
        >
          <Navigation />
        </div>
        <a href={"mailto:" + contact.email}>{contact.email}</a>
      </div>
    </footer>
  );
}
