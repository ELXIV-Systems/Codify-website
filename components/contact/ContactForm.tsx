"use client";

import { useState } from "react";

import MagneticButton from "@/components/ui/MagneticButton";
import { CONTACT } from "./contact.config";
import FormField from "./FormField";
import SuccessMessage from "./SuccessMessage";

type Values = {
  name: string;
  email: string;
  message: string;
};

type Status = "idle" | "sending" | "success";

const INITIAL_VALUES: Values = { name: "", email: "", message: "" };
const SEND_DELAY = 1500;

const styles = {
  form: "flex flex-col gap-6",
  button:
    "rounded-xl bg-[#FFCC00] px-6 py-3 font-semibold text-black disabled:cursor-not-allowed disabled:opacity-60",
};

function sendMessage() {
  return new Promise<void>((resolve) => setTimeout(resolve, SEND_DELAY));
}

export default function ContactForm() {
  const [values, setValues] = useState<Values>(INITIAL_VALUES);
  const [status, setStatus] = useState<Status>("idle");

  function setValue(field: keyof Values) {
    return (value: string) =>
      setValues((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    await sendMessage();
    setStatus("success");
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setStatus("idle");
  }

  if (status === "success") {
    return <SuccessMessage onReset={handleReset} />;
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <FormField
        name="name"
        label={CONTACT.fields.name}
        value={values.name}
        onChange={setValue("name")}
      />
      <FormField
        name="email"
        type="email"
        label={CONTACT.fields.email}
        value={values.email}
        onChange={setValue("email")}
      />
      <FormField
        name="message"
        multiline
        label={CONTACT.fields.message}
        value={values.message}
        onChange={setValue("message")}
      />

      <MagneticButton
        type="submit"
        disabled={status === "sending"}
        className={styles.button}
      >
        {status === "sending" ? CONTACT.button.sending : CONTACT.button.send}
      </MagneticButton>
    </form>
  );
}