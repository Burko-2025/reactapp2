"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import styles from "./contact.module.css";

type FormData = {
  name: string;
  email: string;
  message: string;
};

export default function Contact() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Message sent (demo only)");

    // reset form
    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Contact Me</h1>

      <div className={styles.card}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            className={styles.input}
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            className={styles.input}
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <textarea
            className={styles.textarea}
            name="message"
            placeholder="Message"
            rows={5}
            value={form.message}
            onChange={handleChange}
          />

          <button type="submit" className={styles.button}>
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}