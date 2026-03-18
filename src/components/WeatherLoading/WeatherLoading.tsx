import styles from './WeatherLoading.module.scss';

export function WeatherLoading() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.spinner} aria-hidden />
      <p className={styles.text}>Loading weather…</p>
    </div>
  );
}
