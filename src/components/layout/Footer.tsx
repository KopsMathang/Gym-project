import { GYM_NAME } from '@/lib/config';

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} {GYM_NAME} — Built with passion.
      </div>
    </footer>
  );
}
