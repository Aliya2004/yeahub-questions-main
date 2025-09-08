import { useState } from 'react';
import styles from './filterSection.module.css';
import { ShowMoreButton } from '../ShowMoreButton/ShowMoreButton';

interface FilterSectionProps {
  title: string;
  items: { id: number; title: string }[];
  activeItems: number[] | number | null;
  onToggle: (id: number) => void;
  isMultiple: boolean;
}

const FilterSection = ({
  title,
  items,
  activeItems,
  onToggle,
  isMultiple,
}: FilterSectionProps) => {
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? items : items.slice(0, 5);

  return (
    <div className={styles.specializations}>
      <p className={styles.allSpec}>{title}</p>
      <div className={styles.tags}>
        {visibleItems.map((item) => (
          <button
            key={item.id}
            className={`${styles.tag} ${
              isMultiple
                ? (activeItems as number[]).includes(item.id) && styles.active
                : activeItems === item.id && styles.active
            }`}
            onClick={() => onToggle(item.id)}
          >
            {item.title}
          </button>
        ))}
      </div>
      {items.length > 5 && (
        <ShowMoreButton
          showAll={showAll}
          onClick={() => setShowAll(!showAll)}
        />
      )}
    </div>
  );
};

export default FilterSection;
