import './globals.css';

export const metadata = {
  title: 'ICCYC | Islamic Center of Claremont Youth Community',
  description: 'Faith, strength, brotherhood, mentorship, and community for Muslim youth.',
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
