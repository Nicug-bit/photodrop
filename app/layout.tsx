import './globals.css';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import ServiceWorkerRegistrar from '@/components/ServiceWorkerRegistrar';


export const metadata = {
  title: 'PhotoDrop',
  description: 'OCR-ul care transformă facturile în date inteligente',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro">
      <head>
        <link rel="icon" href="/icon-192.png" />
        <ServiceWorkerRegistrar />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="bg-gradient-to-br from-[#1e1b4b] to-[#0f172a] text-white font-sans">
        <div className="flex min-h-screen">
          <Sidebar />
          <div className="flex-1">
            <Navbar />
            <main className="p-6">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
