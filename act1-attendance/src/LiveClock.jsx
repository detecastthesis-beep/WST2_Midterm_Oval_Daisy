import { useState, useEffect } from "react";

export default function LiveClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000); // buksan ang gripo

    return () => clearInterval(id); // cleanup: isara ang gripo
  }, []);

  return <p>🕒 {now.toLocaleTimeString()}</p>;
}