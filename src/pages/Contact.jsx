import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { contact, readings } from "../data/site";
export default function Contact() {
  const [params] = useSearchParams();
  const [channel, setChannel] = useState("WhatsApp");
  function compose(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = encodeURIComponent(
      "Hello " +
        contact.name +
        ", I’m " +
        form.get("name").trim() +
        ". I’m interested in " +
        form.get("reading") +
        ". Could you share your fees and availability?\n" +
        form.get("message").trim(),
    );
    window.location.href =
      channel === "WhatsApp"
        ? "https://wa.me/91" + contact.phone + "?text=" + text
        : "mailto:" +
          contact.email +
          "?subject=Consultation%20enquiry&body=" +
          text;
  }
  return (
    <section className="wrap section split">
      <div className="copy">
        <div className="kicker">Contact</div>
        <h1>Let’s talk</h1>
        <p>
          Tell me what you’d like to explore. We’ll confirm your reading, fee
          and a time that works for you.
        </p>
        <a href={"tel:+91" + contact.phone}>
          <Phone />
          +91 {contact.phone}
        </a>
        <a href={"mailto:" + contact.email}>
          <Mail />
          {contact.email}
        </a>
        <a href={"https://wa.me/91" + contact.phone}>
          <MessageCircle />
          Chat on WhatsApp
        </a>
      </div>
      <form onSubmit={compose}>
        <h3>Request a consultation</h3>
        <label>
          Your name
          <input
            name="name"
            required
            pattern=".*\S.*"
            autoComplete="name"
            maxLength={80}
          />
        </label>
        <label>
          Reading
          <select
            name="reading"
            defaultValue={
              readings.find((r) => r.id === params.get("reading"))?.title ||
              "a general consultation"
            }
          >
            <option value="a general consultation">Help me choose</option>
            {readings.map((r) => (
              <option key={r.id}>{r.title}</option>
            ))}
          </select>
        </label>
        <label>
          Message (optional)
          <textarea
            name="message"
            rows={3}
            maxLength={600}
            placeholder="Your questions or preferred times"
          />
        </label>
        <label>
          Send via
          <select value={channel} onChange={(e) => setChannel(e.target.value)}>
            <option>WhatsApp</option>
            <option>Email</option>
          </select>
        </label>
        <button className="btn">Continue to {channel}</button>
        <small>
          Review and send the draft in your app. Your appointment is confirmed
          after a reply.
        </small>
      </form>
    </section>
  );
}
