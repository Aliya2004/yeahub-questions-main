import { Link, useParams } from 'react-router-dom';
import styles from './questionDetailsPage.module.css';
import arrowBack from '@/shared/assets/arrow-back.png';
import { useGetQuestionByIdQuery } from '@/entities/question/api/questionsApi';
import { QuestionContent, QuestionSidebar } from '@/widgets/question/index';

export const QuestionDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: question, isLoading, isError } = useGetQuestionByIdQuery(id!);

  if (isLoading) {
    return <p>Загрузка вопроса...</p>;
  }

  if (isError || !question) {
    return <p>Ошибка загрузки вопроса</p>;
  }

  return (
    <div className={styles.wrapper}>
      <Link to="/questions" className={styles.back}>
        <img src={arrowBack} alt="Назад" /> Назад
      </Link>

      <div className={styles.container}>
        <QuestionContent question={question} />
        <QuestionSidebar question={question} />
      </div>
    </div>
  );
};
