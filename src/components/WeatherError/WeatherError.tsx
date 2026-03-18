import styles from './WeatherError.module.scss';

interface WeatherErrorProps {
  message: string;
  onRetry: () => void;
}

export function WeatherError({ message, onRetry }: WeatherErrorProps) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.message}>{message}</p>
      <button type="button" className={styles.retry} onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}
