import type { RootState } from '@/app/providers/store/AppStore';
import { setRate } from '@/widgets/questionFilters/model/filterSlice';
import { useDispatch, useSelector } from 'react-redux';
import { ratings } from '../../model/constants';
import FilterSection from '@/shared/ui/FilterSection/FilterSection';

export const RatingFilter = () => {
  const dispatch = useDispatch();
  const rate = useSelector((state: RootState) => state.filters.rate);

  const toggleRate = (id: number) => {
    const newRate = rate.includes(id)
      ? rate.filter((r) => r !== id)
      : [...rate, id];
    dispatch(setRate(newRate));
  };

  return (
    <FilterSection
      title="Рейтинг вопроса"
      items={ratings.map((r) => ({ id: r, title: r.toString() }))}
      activeItems={rate}
      onToggle={toggleRate}
      isMultiple
    />
  );
};
