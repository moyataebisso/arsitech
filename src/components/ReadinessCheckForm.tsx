"use client";

import { useRef, useState, FormEvent } from "react";
import { readinessQuestions } from "@/content/security";

type Answers = Record<string, string>;

const MAX_MESSAGE_LEN = 2000;

export default function ReadinessCheckForm() {
  const [answers, setAnswers] = useState<Answers>({});
  const [cyberRenewalMonth, setCyberRenewalMonth] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const honeypotRef = useRef<HTMLInputElement>(null);
  const mountedAtRef = useRef<number>(Date.now());

  const buildMessage = (): string => {
    const lines: string[] = ["Security Readiness Check — self-reported answers"];
    for (const q of readinessQuestions) {
      const a = answers[q.id] || "No answer";
      lines.push(`Q: ${q.question}`);
      lines.push(`A: ${a}`);
      if (q.id === "cyberInsurance" && cyberRenewalMonth.trim()) {
        lines.push(`  Renewal month: ${cyberRenewalMonth.trim().slice(0, 60)}`);
      }
    }
    const joined = lines.join("\n");
    return joined.length > MAX_MESSAGE_LEN
      ? joined.slice(0, MAX_MESSAGE_LEN)
      : joined;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          businessName,
          businessType: "",
          serviceInterest: "Security Readiness Check",
          message: buildMessage(),
          contactPreference: "either",
          website: honeypotRef.current?.value ?? "",
          _mt: mountedAtRef.current,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Failed to send. Please try again.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  };

  const allRequiredAnswered = readinessQuestions.every((q) => !!answers[q.id]);
  const canSubmit =
    allRequiredAnswered &&
    firstName.trim() &&
    lastName.trim() &&
    businessName.trim() &&
    email.trim();

  if (status === "success") {
    return (
      <div className="bg-success/20 border border-success rounded-2xl p-8 text-center">
        <svg
          className="h-16 w-16 text-success mx-auto mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="text-2xl font-bold text-white mb-2">Thanks — got it.</h3>
        <p className="text-gray-300">
          We&apos;ll reply within one business day with your results and next
          steps.
        </p>
      </div>
    );
  }

  const inputClasses =
    "w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-colors";
  const labelClasses = "block text-sm font-medium text-gray-200 mb-2";

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      {/* Honeypot */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          top: "auto",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
      >
        <label htmlFor="website">Website (leave blank)</label>
        <input
          ref={honeypotRef}
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      {/* Questions */}
      <fieldset className="space-y-6">
        <legend className="text-xl md:text-2xl font-bold text-white mb-2">
          Your setup
        </legend>
        {readinessQuestions.map((q, idx) => (
          <div
            key={q.id}
            className="bg-white/5 border border-white/10 rounded-2xl p-5 md:p-6"
          >
            <p className="font-semibold text-white mb-3">
              <span className="text-accent mr-2">{idx + 1}.</span>
              {q.question}
            </p>
            <div className="flex flex-wrap gap-2">
              {q.options.map((opt) => {
                const selected = answers[q.id] === opt;
                return (
                  <label
                    key={opt}
                    className={`cursor-pointer inline-flex items-center px-4 py-2 rounded-lg border text-sm transition-colors ${
                      selected
                        ? "bg-accent border-accent text-white"
                        : "bg-white/5 border-white/20 text-gray-200 hover:bg-white/10"
                    }`}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      value={opt}
                      checked={selected}
                      onChange={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: opt }))
                      }
                      className="sr-only"
                      required
                    />
                    {opt}
                  </label>
                );
              })}
            </div>
            {q.followUp && answers[q.id] === "Yes" && (
              <div className="mt-4">
                <label
                  htmlFor={`${q.id}-followup`}
                  className="block text-sm text-gray-300 mb-2"
                >
                  {q.followUp.label}
                </label>
                <input
                  id={`${q.id}-followup`}
                  type="text"
                  value={cyberRenewalMonth}
                  onChange={(e) => setCyberRenewalMonth(e.target.value)}
                  placeholder={q.followUp.placeholder}
                  maxLength={60}
                  className={inputClasses}
                />
              </div>
            )}
          </div>
        ))}
      </fieldset>

      {/* Contact fields */}
      <fieldset className="space-y-6">
        <legend className="text-xl md:text-2xl font-bold text-white mb-2">
          Where should we send your results?
        </legend>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="rc-firstName" className={labelClasses}>
              First name <span className="text-error">*</span>
            </label>
            <input
              id="rc-firstName"
              type="text"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              maxLength={80}
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="rc-lastName" className={labelClasses}>
              Last name <span className="text-error">*</span>
            </label>
            <input
              id="rc-lastName"
              type="text"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              maxLength={80}
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label htmlFor="rc-businessName" className={labelClasses}>
            Business name <span className="text-error">*</span>
          </label>
          <input
            id="rc-businessName"
            type="text"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            maxLength={120}
            className={inputClasses}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="rc-email" className={labelClasses}>
              Email <span className="text-error">*</span>
            </label>
            <input
              id="rc-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              maxLength={254}
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="rc-phone" className={labelClasses}>
              Phone (optional)
            </label>
            <input
              id="rc-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              maxLength={40}
              className={inputClasses}
            />
          </div>
        </div>
      </fieldset>

      {status === "error" && (
        <div className="bg-error/20 border border-error rounded-lg p-4 text-error">
          {errorMessage || "Something went wrong. Try again."}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading" || !canSubmit}
        className="w-full bg-accent hover:bg-accent-dark text-white py-4 rounded-lg font-semibold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-accent/30"
      >
        {status === "loading" ? "Sending…" : "Get my results"}
      </button>
    </form>
  );
}
