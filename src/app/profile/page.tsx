'use client';

import AuthCard from '../components/layout/AuthCard';
import Button    from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';
import styles from './page.module.css';

export default function ProfilePage() {
  const { user, loading, error, logout } = useAuth();

  /* Loading skeleton */
  if (loading) {
    return (
      <AuthCard>
        <div className={styles.skeleton}>
          <div className={styles.skeletonAvatar} />
          <div className={styles.skeletonLine} style={{ width: '60%' }} />
          <div className={styles.skeletonLine} style={{ width: '80%' }} />
          <div className={styles.skeletonLine} style={{ width: '40%' }} />
        </div>
      </AuthCard>
    );
  }

  /* Network or unexpected error */
  if (error) {
    return (
      <AuthCard>
        <div className={styles.errorState}>
          <p>{error}</p>
          <Button variant="ghost" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </div>
      </AuthCard>
    );
  }

  /* user is null while redirect fires — render nothing */
  if (!user) return null;

  /* Format join date */
  const joined = new Date(user.joinedAt).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <AuthCard>
      <div className={styles.profile}>
        {/* Avatar */}
        <div className={styles.avatar} aria-hidden="true">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <h1 className={styles.name}>{user.name}</h1>
        <span className={styles.role}>{user.role}</span>

        {/* Info grid */}
        <dl className={styles.infoGrid}>
          <div className={styles.infoRow}>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${user.email}`}>{user.email}</a>
            </dd>
          </div>
          <div className={styles.infoRow}>
            <dt>Member since</dt>
            <dd>{joined}</dd>
          </div>
        </dl>

        <div className={styles.divider} />

        <Button variant="ghost" onClick={logout}>
          Sign out
        </Button>
      </div>
    </AuthCard>
  );
}