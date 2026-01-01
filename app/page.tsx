import { redirect } from 'next/navigation';

export const metadata = {
  robots: {
    index: false,
    follow: true,
  },
};

export default function Home() {
  redirect('https://www.mytripmates.co/');
}
