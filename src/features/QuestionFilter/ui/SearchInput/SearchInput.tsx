import { useDebounce } from '@/shared/hooks/useDebounce';
import { setSearch } from '@/widgets/questionFilters/model/filterSlice';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

export const SearchInput = () => {
  const [value, setValue] = useState('');
  const debouncedValue = useDebounce(value, 500);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(setSearch(debouncedValue.trim()));
  }, [debouncedValue, dispatch]);

  return (
    <input
      type="text"
      placeholder="Введите запрос..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
};
