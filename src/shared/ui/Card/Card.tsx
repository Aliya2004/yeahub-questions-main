import styles from './card.module.css';

interface QuestionCardProps {
  title: string;
  children: React.ReactNode;
}

const QuestionCard = ({ title, children }: QuestionCardProps) => (
  <div className={styles.card}>
    <p className={styles.title}>{title}</p>
    {children}
  </div>
);

export default QuestionCard;
