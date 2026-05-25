export default function DataTable({ columns, rows, empty = 'No records' }) {
  return (
    <div className="overflow-x-auto bg-white rounded shadow">
      <table className="min-w-full text-sm">
        <thead className="bg-slate-100 text-slate-700">
          <tr>{columns.map((c) => <th key={c.key} className="text-left px-3 py-2 font-medium">{c.label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={columns.length} className="text-center text-slate-500 py-6">{empty}</td></tr>}
          {rows.map((r, i) => (
            <tr key={r._id || i} className="border-t hover:bg-slate-50">
              {columns.map((c) => <td key={c.key} className="px-3 py-2">{c.render ? c.render(r) : r[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
