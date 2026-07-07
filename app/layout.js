export const metadata = {
  title: "Next Link Hash Repro",
  description: "Minimal reproduction for hash handling with next/link",
};

const bodyStyle = {
  margin: 0,
  fontFamily: "system-ui, sans-serif",
  background: "#fafaf9",
  color: "#1c1917",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={bodyStyle}>{children}</body>
    </html>
  );
}
