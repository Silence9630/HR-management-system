import { useState } from 'react';

const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function downloadReport(path) {
  const token = localStorage.getItem('hrms_token');
  fetch(`${apiBase}${path}`, { headers: { Authorization: `Bearer ${token}` } })
    .then(r => { if (!r.ok) throw new Error(r.statusText); return r.blob(); })
    .then(b => {
      const url = URL.createObjectURL(b);
      const a = document.createElement('a'); a.href = url; a.download = path.split('/').pop() + '.pdf'; a.click();
      URL.revokeObjectURL(url);
    })
    .catch(e => alert('Download failed: ' + e.message));
}

export default function Reports() {
  const [date, setDate] = useState('');
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Reports</h1>

      <div className="bg-white p-4 rounded shadow space-y-2">
        <h2 className="font-semibold">Employees report</h2>
        <button onClick={() => downloadReport('/reports/employees')} className="bg-brand text-white px-4 py-2 rounded">Download PDF</button>
      </div>

      <div className="bg-white p-4 rounded shadow space-y-2">
        <h2 className="font-semibold">Attendance report</h2>
        <div className="flex gap-2">
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="border rounded px-3 py-2" />
          <button onClick={() => downloadReport(`/reports/attendance${date ? `?date=${date}` : ''}`)} className="bg-brand text-white px-4 py-2 rounded">Download PDF</button>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow space-y-2">
        <h2 className="font-semibold">Payroll report</h2>
        <div className="flex gap-2">
          <input type="number" min="1" max="12" value={month} onChange={(e) => setMonth(Number(e.target.value))} className="border rounded px-3 py-2 w-24" />
          <input type="number" value={year} onChange={(e) => setYear(Number(e.target.value))} className="border rounded px-3 py-2 w-32" />
          <button onClick={() => downloadReport(`/reports/payroll?month=${month}&year=${year}`)} className="bg-brand text-white px-4 py-2 rounded">Download PDF</button>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow space-y-2">
        <h2 className="font-semibold">Leave report</h2>
        <button onClick={() => downloadReport('/reports/leaves')} className="bg-brand text-white px-4 py-2 rounded">Download PDF</button>
      </div>
    </div>
  );
}
