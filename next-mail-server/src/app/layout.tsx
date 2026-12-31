import type { ReactNode } from 'react';

export const metadata = {
  title: 'Manvith Portfolio Mail API',
  description: 'Next.js Nodemailer endpoint for manvithshetty.pages.dev',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ background: '#09090b', color: '#fafafa', fontFamily: 'system-ui, sans-serif', margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
