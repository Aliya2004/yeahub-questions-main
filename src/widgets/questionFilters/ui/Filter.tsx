import {
  SearchInput,
  SpecializationsFilter,
  SkillsFilter,
  ComplexityFilter,
  RatingFilter,
} from '@/features/QuestionFilter/index';
import styles from './filter.module.css';

export const Filters = () => {
  return (
    <aside className={styles.filters}>
      <SearchInput />
      <SpecializationsFilter />
      <SkillsFilter />
      <ComplexityFilter />
      <RatingFilter />
    </aside>
  );
};
