export const metadata = {
  title: "Ory aan Zee - Studio",
  description: "Content management voor Ory aan Zee",
};

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
