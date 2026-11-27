export default function AttendanceControls({ onIncrement, onDecrement, onReset }) {
  return (
    <div style={{ display: "flex", gap: 8, margin: "16px 0" }}>
      <button onClick={onIncrement}>+ Present</button>
      <button onClick={onDecrement}>− Present</button>
      <button onClick={onReset}>Reset</button>
    </div>
  );
}