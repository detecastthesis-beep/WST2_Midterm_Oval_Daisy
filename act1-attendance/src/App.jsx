import { useState, useEffect } from "react";
import AttendanceControls from "./AttendanceControls";
import AttendanceSummary from "./AttendanceSummary";
import LiveClock from "./LiveClock";

const TOTAL = 40;

export default function App() {
  // Ang "whiteboard": nasa App ang state
  const [present, setPresent] = useState(0);

  // Hindi bababa sa 0 at hindi lalampas sa TOTAL
  const handleIncrement = () => setPresent((prev) => Math.min(prev + 1, TOTAL));
  const handleDecrement = () => setPresent((prev) => Math.max(prev - 1, 0));
  // Bonus: Reset gamit ang functional update form
  const handleReset = () => setPresent(() => 0);

  // Tab title: tatakbo tuwing nagbabago ang `present`
  useEffect(() => {
    document.title = `Present: ${present}/${TOTAL}`;
  }, [present]);

  return (
    <div style={{ maxWidth: 420, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Attendance Tracker</h1>
      <LiveClock />
      <AttendanceControls
        onIncrement={handleIncrement}
        onDecrement={handleDecrement}
        onReset={handleReset}
      />
      <AttendanceSummary present={present} total={TOTAL} />
    </div>
  );
}