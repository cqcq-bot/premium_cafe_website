"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";

import { brand, getWhatsAppUrl } from "@/config/brand";

import { Reveal } from "@/components/animations/Reveal";
import styles from "./experience.module.css";

export function ReservationSection() {
  const [submitted, setSubmitted] = useState(false);
  const dateInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
    if (dateInputRef.current) dateInputRef.current.min = localToday;
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const date = String(data.get("date") ?? "");
    const time = String(data.get("time") ?? "");
    const guests = String(data.get("guests") ?? "2");
    const message = `Hi ${brand.identity.name}, I'd like to reserve a table for ${guests} ${guests === "1" ? "guest" : "guests"} on ${date} at ${time}.`;
    setSubmitted(true);
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section className={styles.reservation} id="reserve" aria-labelledby="reservation-heading">
      <div className={styles.experienceShell}>
        <Reveal className={styles.reservationGrid}>
          <div><p className={styles.eyebrow}>{brand.reservation.eyebrow}</p><h2 id="reservation-heading">{brand.reservation.title}<br /><em>{brand.reservation.emphasis}</em></h2><p className={styles.reservationCopy}>{brand.reservation.copy}</p></div>
          <form className={styles.reservationForm} onSubmit={handleSubmit} aria-describedby="reservation-status">
            <div className={styles.formRow}><label>{brand.reservation.formLabels.date}<input ref={dateInputRef} type="date" name="date" required /></label><label>{brand.reservation.formLabels.time}<select name="time" defaultValue="" required><option value="" disabled>{brand.reservation.formLabels.timePlaceholder}</option>{brand.reservation.timeOptions.map((time) => <option key={time}>{time}</option>)}</select></label></div>
            <label>{brand.reservation.formLabels.guests}<select name="guests" defaultValue="2">{brand.reservation.guestOptions.map((guest) => <option value={guest.split(" ")[0]} key={guest}>{guest}</option>)}</select></label>
            <button className={styles.formSubmit} type="submit"><span><MessageCircle aria-hidden="true" size={16} /> {brand.reservation.submitLabel}</span><ArrowRight aria-hidden="true" size={16} /></button>
            <p className={styles.formStatus} id="reservation-status" role="status">{submitted ? brand.reservation.submittedStatus : brand.reservation.status}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
