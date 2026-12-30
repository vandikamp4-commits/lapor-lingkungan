import '@/styles/global.css';

export const metadata = {
  title: 'LaporLingkungan — Portal Warga',
  description: 'Portal warga untuk melaporkan dan melacak perbaikan fasilitas publik.',
  icons: { icon: '/logo-mark.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
