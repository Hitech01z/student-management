export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 shadow-sm cursor-pointer";

  const styles = {
    primary: "bg-blue-700 text-white hover:bg-blue-800 active:scale-95",
    secondary: "bg-slate-200 text-slate-800 hover:bg-slate-300 active:scale-95",
    danger: "bg-red-600 text-white hover:bg-red-700 active:scale-95",
    outline:
      "border border-blue-700 text-blue-700 hover:bg-blue-50 active:scale-95",
  };

  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
