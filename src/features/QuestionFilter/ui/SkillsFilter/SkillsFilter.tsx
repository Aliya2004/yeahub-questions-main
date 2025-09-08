import { useDispatch, useSelector } from 'react-redux';
import { useGetSkillsQuery } from '@/entities/skill/index';
import { setSkills } from '@/widgets/questionFilters/model/filterSlice';
import FilterSection from '@/shared/ui/FilterSection/FilterSection';
import type { RootState } from '@/app/providers/store/AppStore';

export const SkillsFilter = () => {
  const dispatch = useDispatch();
  const { skills } = useSelector((state: RootState) => state.filters);
  const { data, isLoading, isError } = useGetSkillsQuery();

  const items = data?.data ?? [];

  if (isLoading) return <p>Загрузка навыков...</p>;
  if (isError) return <p>Ошибка при загрузке навыков</p>;

  const toggleSkill = (id: number) => {
    const newSkills = skills.includes(id)
      ? skills.filter((s) => s !== id)
      : [...skills, id];
    dispatch(setSkills(newSkills));
  };

  return (
    <FilterSection
      title="Навыки"
      items={items}
      activeItems={skills}
      onToggle={toggleSkill}
      isMultiple
    />
  );
};
