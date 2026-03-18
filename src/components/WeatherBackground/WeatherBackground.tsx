import type { ReactNode } from 'react';
import styles from './WeatherBackground.module.scss';

interface WeatherBackgroundProps {
  isSunny: boolean;
  children?: ReactNode;
}

export function WeatherBackground({ isSunny, children }: WeatherBackgroundProps) {
  return (
    <div
      className={`${styles.background} ${isSunny ? styles.sunny : styles.rainy}`}
      data-weather={isSunny ? 'sunny' : 'rainy'}
    >
      {isSunny && (
        <>
          <div className={styles.sunWrap} aria-hidden>
            <div className={styles.corona} />
            <div className={styles.rays}>
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} className={styles.ray} style={{ '--i': i } as React.CSSProperties} />
              ))}
            </div>
            <div className={styles.sun} />
          </div>
          <div className={styles.cloud} aria-hidden />
          <div className={`${styles.cloud} ${styles.cloud2}`} aria-hidden />
          <div className={`${styles.cloud} ${styles.cloud3}`} aria-hidden />
        </>
      )}
      {!isSunny && (
        <>
          <div className={styles.rainBack} aria-hidden>
            {Array.from({ length: 35 }, (_, i) => (
              <span key={i} className={styles.dropBack} style={{ '--i': i } as React.CSSProperties} />
            ))}
          </div>
          <div className={styles.rainMid} aria-hidden>
            {Array.from({ length: 45 }, (_, i) => (
              <span key={i} className={styles.dropMid} style={{ '--i': i } as React.CSSProperties} />
            ))}
          </div>
          <div className={styles.rainFront} aria-hidden>
            {Array.from({ length: 55 }, (_, i) => (
              <span key={i} className={styles.dropFront} style={{ '--i': i } as React.CSSProperties} />
            ))}
          </div>
        </>
      )}
      <div className={styles.content}>{children}</div>
    </div>
  );
}
