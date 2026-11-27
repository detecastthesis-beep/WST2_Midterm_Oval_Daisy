export default function AttendanceSummary({ present, total }) {
  const absent = total - present;
  const rate = ((present / total) * 100).toFixed(1);

  return (
    <div>
      <p>Present: <strong>{present}</strong></p>
      <p>Absent: <strong>{absent}</strong></p>
      <p>Attendance rate: <strong>{rate}%</strong></p>
    </div>
  );
}