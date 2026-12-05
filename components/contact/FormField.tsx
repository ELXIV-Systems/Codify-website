type FormFieldProps = {
  name: string;
  label: string;
  type?: "text" | "email";
  multiline?: boolean;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

const styles = {
  wrapper: "flex flex-col gap-2",
  box: "relative",
  input:
    "peer w-full rounded-xl border border-white/10 bg-white/5 px-4 pt-6 pb-2 text-white outline-none transition-colors duration-300 focus:border-[#FFCC00]/60",
  textarea:
    "peer w-full rounded-xl border border-white/10 bg-white/5 px-4 pt-6 pb-2 text-white outline-none transition-colors duration-300 focus:border-[#FFCC00]/60 resize-none",
  label:
    "pointer-events-none absolute left-4 top-4 text-base text-white/60 transition-all duration-300 peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#FFCC00] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs",
  error: "text-sm text-red-400",
};

export default function FormField({
  name,
  label,
  type = "text",
  multiline = false,
  value,
  error,
  onChange,
}: FormFieldProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.box}>
        {multiline ? (
          <textarea
            id={name}
            name={name}
            rows={5}
            placeholder=" "
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={styles.textarea}
          />
        ) : (
          <input
            id={name}
            name={name}
            type={type}
            placeholder=" "
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={styles.input}
          />
        )}

        <label htmlFor={name} className={styles.label}>
          {label}
        </label>
      </div>

      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}
