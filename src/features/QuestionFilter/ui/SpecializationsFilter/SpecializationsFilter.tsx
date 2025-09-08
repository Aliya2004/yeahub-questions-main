import { useDispatch, useSelector } from 'react-redux';
import { useGetSpecializationsQuery } from '@/entities/specialization/index';
import { setSpecialization } from '@/widgets/questionFilters/model/filterSlice';
import FilterSection from '@/shared/ui/FilterSection/FilterSection';
import type { RootState } from '@/app/providers/store/AppStore';

export const SpecializationsFilter = () => {
  const dispatch = useDispatch();
  const { specialization } = useSelector((state: RootState) => state.filters);
  const { data, isLoading, isError } = useGetSpecializationsQuery();

  const items = data?.data ?? [];

  if (isLoading) return <p>Загрузка специализаций...</p>;
  if (isError) return <p>Ошибка при загрузке специализаций</p>;

  return (
    <FilterSection
      title="Специализации"
      items={items}
      activeItems={specialization}
      onToggle={(id) => dispatch(setSpecialization(id))}
      isMultiple={false}
    />
  );
};
