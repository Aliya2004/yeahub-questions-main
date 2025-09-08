import { useState } from 'react';
import styles from './questionItem.module.css';
import { Link } from 'react-router-dom';
import arrowDown from '@/shared/assets/arrow-down.svg';
import arrowUp from '@/shared/assets/arrow-up.svg';
import arrowMore from '@/shared/assets/arrow-more.svg';
import type { IQuestion } from '../model/types';
import { QuestionMeta } from '@/shared/ui/QuestionMeta/QuestionMeta';

interface QuestionItemProps {
  question: IQuestion;
}

export const QuestionItem = ({ question }: QuestionItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li className={styles.item}>
      <div className={styles.header} onClick={() => setIsOpen(!isOpen)}>
        <p className={styles.title}>{question.title}</p>
        <img src={isOpen ? arrowUp : arrowDown} alt="toggle" />
      </div>

      {isOpen && (
        <div className={styles.content}>
          <QuestionMeta rate={question.rate} complexity={question.complexity} />

          <div
            className={styles.shortAnswer}
            dangerouslySetInnerHTML={{
              __html: question.shortAnswer || 'Нет краткого ответа',
            }}
          />

          <div className={styles.footer}>
            <Link to={`/questions/${question.id}`} className={styles.moreBtn}>
              Подробнее
              <img src={arrowMore} alt="Подробнее" />
            </Link>
          </div>
        </div>
      )}
    </li>
  );
};
