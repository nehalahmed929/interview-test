import { AuthCardProps } from '../../auth/types';
import styles from './AuthCard.module.css';

export default function AuthCard({ children }: AuthCardProps) {
  return (
    <main className={styles.page}>
      <span className={styles.blob1} aria-hidden="true" />
      <span className={styles.blob2} aria-hidden="true" />
      <div className={styles.card}>{children}</div>
    </main>
  );
}