export default function RedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ background: "#faf7f2" }}>{children}</body>
    </html>
  );
}
