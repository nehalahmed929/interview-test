import { ReactNode } from 'react';
import styles from './AuthCard.module.css';

interface AuthCardProps {
  children: ReactNode;
}

/* Centered card shell shared across auth pages */
export default function AuthCard({ children }: AuthCardProps) {
  return (
    <main className={styles.page}>
      {/* Decorative ambient blobs — pure CSS, no JS */}
      <span className={styles.blob1} aria-hidden="true" />
      <span className={styles.blob2} aria-hidden="true" />
      <div className={styles.card}>{children}</div>
    </main>
  );
}