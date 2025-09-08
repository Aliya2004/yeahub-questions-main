import { Filters } from '@/widgets/questionFilters/index';
import { QuestionsList } from '@/widgets/question/index';
import styles from './questionPage.module.css';

export const QuestionsPage = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        <div className={styles.left}>
          <QuestionsList />
        </div>
        <div className={styles.right}>
          <Filters />
        </div>
      </div>
    </div>
  );
};
