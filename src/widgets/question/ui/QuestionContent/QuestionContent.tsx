import Card from '@/shared/ui/Card/Card';
import styles from './questionContent.module.css';
import type { ISingleQuestion } from '../../model/types';

interface QuestionContentProps {
  question: ISingleQuestion;
}

export const QuestionContent = ({ question }: QuestionContentProps) => (
  <div className={styles.left}>
    <Card title="Вопрос">
      <p className={styles.mainTitle}>{question.title}</p>
      <p className={styles.description}>{question.description}</p>
    </Card>

    <Card title="Краткий ответ">
      <p className={styles.description}>{question.shortAnswer}</p>
    </Card>

    <Card title="Полный ответ">
      <p className={styles.description}>{question.longAnswer}</p>
    </Card>
  </div>
);
