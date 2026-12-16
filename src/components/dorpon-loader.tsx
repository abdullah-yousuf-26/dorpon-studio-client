import styles from "./dorpon-loader.module.css";

type DorponLoaderProps = {
  message?: string;
  compact?: boolean;
};

export function DorponLoader({
  message = "A moment of care.",
  compact = false,
}: DorponLoaderProps) {
  return (
    <div
      className={`${styles.loader} ${
        compact ? styles.compact : ""
      }`}
      role="status"
      aria-live="polite"
    >
      <div className={styles.animation}>

        {/* Four-color circular animation */}

        <svg
          className={styles.ring}
          viewBox="0 0 120 120"
          aria-hidden="true"
        >
          {/* Previous completed color */}

          <circle
            className={styles.ringBase}
            cx="60"
            cy="60"
            r="51"
            fill="none"
            strokeWidth="3.5"
          />

          {/* New color completing a revolution */}

          <circle
            className={styles.ringProgress}
            cx="60"
            cy="60"
            r="51"
            pathLength="100"
            fill="none"
            strokeWidth="3.5"
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
          />
        </svg>

        {/* Animated Scissors */}

        <svg
          className={styles.scissors}
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Upper blade and lower handle */}

          <g className={styles.upperBlade}>
            <circle
              cx="14"
              cy="47"
              r="7"
            />

            <path d="M19.5 42.5L32 32L56 24" />
          </g>

          {/* Lower blade and upper handle */}

          <g className={styles.lowerBlade}>
            <circle
              cx="14"
              cy="17"
              r="7"
            />

            <path d="M19.5 21.5L32 32L56 40" />
          </g>

          {/* Fixed center pivot */}

          <circle
            cx="32"
            cy="32"
            r="2.4"
            fill="#FCF9F2"
          />
        </svg>
      </div>

      {/* Loading tagline */}

      <p className={styles.tagline}>
        {message}
      </p>

      <span className={styles.loadingText}>
        Loading
        <span aria-hidden="true">
          ...
        </span>
      </span>
    </div>
  );
}