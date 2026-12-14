// Satu baris isian form admin: input, textarea, atau pilihan.
function Field({ id, label, type = 'text', options, value, onChange }) {
  const props = { id, name: id, value, onChange, required: true };
  let input = <input type={type} {...props} />;
  if (type === 'textarea') input = <textarea rows="4" {...props} />;
  if (type === 'select') {
    input = <select {...props}>{options.map((o) => <option key={o}>{o}</option>)}</select>;
  }
  return (
    <>
      <label htmlFor={id}>{label}</label>
      {input}
    </>
  );
}

export default Field;
