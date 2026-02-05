export default function Card({ children }) { //children prop
  return (
    <div style={{ border: "1px solid gray", padding: "10px" }}>
      {children}
    </div>
  );
}
