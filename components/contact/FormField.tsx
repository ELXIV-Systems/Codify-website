type FormFieldProps = {
  name: string;
  label: string;
  type?: "text" | "email";
  multiline?: boolean;
  value: string;
  error?: string;
  onChange: (value: string) => void;
};

const FIELD_STYLE =
  "peer w-full rounded-xl border border-white/10 bg-white/5 px-4 pt-6 pb-2 text-white outline-none transition-colors duration-300 focus:border-[#FFCC00]/60";

const LABEL_STYLE =
  "pointer-events-none absolute left-4 top-4 text-base text-white/60 transition-all duration-300 peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#FFCC00] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs";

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
    <div className="flex flex-col gap-2">
      <div className="relative">
        {multiline ? (
          <textarea
            id={name}
            name={name}
            rows={5}
            placeholder=" "
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={`${FIELD_STYLE} resize-none`}
          />
        ) : (
          <input
            id={name}
            name={name}
            type={type}
            placeholder=" "
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={FIELD_STYLE}
          />
        )}

        <label htmlFor={name} className={LABEL_STYLE}>
          {label}
        </label>
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}