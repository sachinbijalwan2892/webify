export default function Input({ label, type = "text", value, onChange, ...props }) {
  return (
    <div className="flex flex-col mb-4">
      <label className="text-gray-600 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        {...props}
      />
    </div>
  );
}
