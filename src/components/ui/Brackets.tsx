interface BracketsProps {
  color?: string;
  size?: number;
}

export default function Brackets({ color = "#2a4a7a", size = 14 }: BracketsProps) {
  const base: React.CSSProperties = { position: "absolute", width: size, height: size };
  return (
    <>
      <div style={{ ...base, top: 0, left: 0, borderTop: `1.5px solid ${color}`, borderLeft: `1.5px solid ${color}` }} />
      <div style={{ ...base, top: 0, right: 0, borderTop: `1.5px solid ${color}`, borderRight: `1.5px solid ${color}` }} />
      <div style={{ ...base, bottom: 0, left: 0, borderBottom: `1.5px solid ${color}`, borderLeft: `1.5px solid ${color}` }} />
      <div style={{ ...base, bottom: 0, right: 0, borderBottom: `1.5px solid ${color}`, borderRight: `1.5px solid ${color}` }} />
    </>
  );
}