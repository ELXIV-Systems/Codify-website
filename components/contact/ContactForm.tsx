"use client";

import { useState } from "react";
import FormField from "./FormField";
import SuccessMessage from "./SuccessMessage";
import MagneticButton from "@/components/ui/MagneticButton";
import { CONTACT } from "./contact.config";

type Values = {
  name: string;
  email: string;
  message: string;
};

type Status = "idle" | "sending" | "success";

const INITIAL_VALUES: Values = { name: "", email: "", message: "" };
const SEND_DELAY = 1500;

const sendMessage = () =>
  new Promise<void>((resolve) => setTimeout(resolve, SEND_DELAY));

export default function ContactForm() {
  const [values, setValues] = useState<Values>(INITIAL_VALUES);
  const [status, setStatus] = useState<Status>("idle");

  const setValue = (field: keyof Values) => (value: string) =>
    setValues((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    await sendMessage();
    setStatus("success");
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setStatus("idle");
  };

  if (status === "success") {
    return <SuccessMessage onReset={handleReset} />;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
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
        className="rounded-xl bg-[#FFCC00] px-6 py-3 font-semibold text-black disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? CONTACT.button.sending : CONTACT.button.send}
      </MagneticButton>
    </form>
  );
}