import { useGetQuestionsQuery } from '../../../../entities/question/api/questionsApi';
import { useState } from 'react';
import styles from './questionList.module.css';
import { useSelector } from 'react-redux';
import type { RootState } from '@/app/providers/store/AppStore';
import { QuestionItem } from '@/entities/question/index';
import Pagination from '@/shared/ui/Pagination/Pagination';
import type { IQuestion } from '@/entities/question/model/types';

export const QuestionsList = () => {
  const [page, setPage] = useState(1);
  const limit = 10;

  const { specialization, skills, complexity, rate, search } = useSelector(
    (state: RootState) => state.filters
  );

  const {
    data: questionsData,
    isLoading,
    error,
  } = useGetQuestionsQuery({
    page,
    limit,
    specialization: specialization,
    skills,
    complexity,
    rate,
    search,
  });

  if (isLoading) return <p>Загрузка вопросов...</p>;
  if (!questionsData || error) return <p>Ошибка при загрузке вопросов</p>;

  const totalPages = Math.ceil(questionsData.total / questionsData.limit);

  return (
    <div className={styles.list}>
      <p className={styles.heading}>Список вопросов</p>
      <ul>
        {questionsData.data.map((q: IQuestion) => (
          <QuestionItem key={q.id} question={q} />
        ))}
      </ul>

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  );
};
