import './globals.css';

export const metadata = {
  title: 'LUMIÈRE AI — Professional AI Photo Studio',
  description:
    'Generate ultra-realistic AI portraits, couples, and luxury photography across 50 curated scenarios.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
