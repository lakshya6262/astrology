import React from "react";
import { Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";
export default function BookButton({ id }) {
  return (
    <Link className="btn" to={"/contact" + (id ? "?reading=" + id : "")}>
      <CalendarDays size={18} />
      Book a Consultation
    </Link>
  );
}
