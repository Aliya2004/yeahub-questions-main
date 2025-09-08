import { QuestionMeta } from '@/shared/ui/QuestionMeta/QuestionMeta';
import type { ISingleQuestion } from '../../model/types';
import styles from './questionSidebar.module.css';

interface QuestionSidebarProps {
  question: ISingleQuestion;
}

export const QuestionSidebar = ({ question }: QuestionSidebarProps) => (
  <div className={styles.right}>
    <div className={styles.card}>
      <p className={styles.label}>Уровень:</p>

      <QuestionMeta rate={question.rate} complexity={question.complexity} />

      <p className={styles.label}>Навыки:</p>
      <div className={styles.skills}>
        {question.questionSkills?.map((skill) => (
          <span key={skill.id} className={styles.skillBadge}>
            {skill.title}
          </span>
        ))}
      </div>

      <p className={styles.label}>Ключевые слова:</p>
      <div className={styles.keywords}>
        {question.keywords?.map((kw, idx) => (
          <span key={idx} className={styles.keyword}>
            #{kw}
          </span>
        ))}
      </div>
    </div>
  </div>
);
