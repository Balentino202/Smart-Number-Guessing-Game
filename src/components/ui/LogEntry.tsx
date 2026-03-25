interface LogEntryProps {
  msg: string;
  age: number;
}

export default function LogEntry({ msg, age }: LogEntryProps) {
  const col = msg.includes("YOU WIN")
    ? "#ff3399"
    : msg.includes("AI WIN")
    ? "#00e5ff"
    : msg.includes("DRAW")
    ? "#39ff14"
    : msg.includes("SYSTEM") || msg.includes("RESET") || msg.includes("ROUND")
    ? "#4a6f9a"
    : "#6a9fc0";

  return (
    <div
      style={{
        fontSize: "0.52rem",
        fontFamily: "'Share Tech Mono', monospace",
        color: col,
        lineHeight: 1.6,
        letterSpacing: "0.04em",
        opacity: Math.max(0.25, 1 - age * 0.15),
        animation: age === 0 ? "logIn 0.22s ease-out" : "",
      }}
    >
      {msg}
    </div>
  );
}