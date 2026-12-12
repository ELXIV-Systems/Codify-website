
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

type Status = "idle" | "sending" | "success" | "error";

const INITIAL_VALUES: Values = {
  name: "",
  email: "",
  message: "",
};

const styles = {
  form: "flex flex-col gap-6",
  button:
    "rounded-xl bg-[#FFCC00] px-6 py-3 font-semibold text-black disabled:cursor-not-allowed disabled:opacity-60",
};

export default function ContactForm() {
  const [values, setValues] = useState<Values>(INITIAL_VALUES);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  function setValue(field: keyof Values) {
    return (value: string) => {
      setValues((prev) => ({ ...prev, [field]: value }));
    };
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (status === "sending") return;

    setStatus("sending");
    setErrorMessage("");

    try {
      // Send form data to Next.js API
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      // Check whether the message was saved successfully
      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to send your message."
        );
      }

      // Show success only after successful database insertion
      setStatus("success");
    } catch (error) {
      console.error("Form submission error:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );

      setStatus("error");
    }
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setStatus("idle");
    setErrorMessage("");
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

      {status === "error" && (
        <p className="text-sm text-red-400" role="alert">
          {errorMessage}
        </p>
      )}

      <MagneticButton
        type="submit"
        disabled={status === "sending"}
        className={styles.button}
      >
        {status === "sending"
          ? CONTACT.button.sending
          : CONTACT.button.send}
      </MagneticButton>
    </form>
  );
}
