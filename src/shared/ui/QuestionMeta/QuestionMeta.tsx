import styles from './questionMeta.module.css';

interface QuestionMetaProps {
  rate: number;
  complexity: number;
}

export const QuestionMeta = ({ rate, complexity }: QuestionMetaProps) => (
  <div className={styles.badgesRow}>
    <span className={styles.badge}>
      Рейтинг: <span className={styles.value}>{rate}</span>
    </span>
    <span className={styles.badge}>
      Сложность: <span className={styles.value}>{complexity}</span>
    </span>
  </div>
);
