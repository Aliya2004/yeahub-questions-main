import type { RootState } from '@/app/providers/store/AppStore';
import { setComplexity } from '@/widgets/questionFilters/model/filterSlice';
import { useDispatch, useSelector } from 'react-redux';
import styles from './complexityFilter.module.css';
import { complexityConstants } from '../../model/constants';

export const ComplexityFilter = () => {
  const dispatch = useDispatch();
  const complexity = useSelector(
    (state: RootState) => state.filters.complexity
  );

  const toggleComplexityRange = (range: number[]) => {
    const newValues = [...complexity];
    if (range.every((v) => newValues.includes(v))) {
      dispatch(setComplexity(newValues.filter((v) => !range.includes(v))));
    } else {
      dispatch(setComplexity([...newValues, ...range]));
    }
  };

  return (
    <div className={styles.specializations}>
      <p className={styles.allSpec}>Сложность вопросов</p>
      <div className={styles.tags}>
        {complexityConstants.map((range) => (
          <button
            key={range.id}
            className={`${styles.tag} ${
              range.value.every((v) => complexity.includes(v))
                ? styles.active
                : ''
            }`}
            onClick={() => toggleComplexityRange(range.value)}
          >
            {range.title}
          </button>
        ))}
      </div>
    </div>
  );
};
