"use client";

import { FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/animations/Reveal";
import styles from "./experience.module.css";

export function ReservationSection() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSubmitted(true); };

  return (
    <section className={styles.reservation} id="reserve" aria-labelledby="reservation-heading">
      <div className={styles.experienceShell}>
        <Reveal className={styles.reservationGrid}>
          <div><p className={styles.eyebrow}>Make time</p><h2 id="reservation-heading">Your table<br /><em>is waiting.</em></h2><p className={styles.reservationCopy}>Leave the day at the door. We will have a quiet corner, something warm, and enough time for a proper cup.</p></div>
          <form className={styles.reservationForm} onSubmit={handleSubmit} aria-describedby="reservation-status">
            <div className={styles.formRow}><label>Date<input type="date" name="date" required /></label><label>Time<select name="time" defaultValue="" required><option value="" disabled>Select</option><option>09:00</option><option>11:30</option><option>14:00</option><option>16:30</option><option>18:00</option></select></label></div>
            <label>Guests<select name="guests" defaultValue="2"><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5">5+ guests</option></select></label>
            <button className={styles.formSubmit} type="submit">Find a table <ArrowRight aria-hidden="true" size={16} /></button>
            <p className={styles.formStatus} id="reservation-status" role="status">{submitted ? "Thank you. We will be in touch to confirm your table." : "Reservations are held for 15 minutes."}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
