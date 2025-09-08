import styles from './showMoreButton.module.css';

interface ShowMoreButtonProps {
  showAll: boolean;
  onClick: () => void;
}

export const ShowMoreButton = ({ showAll, onClick }: ShowMoreButtonProps) => {
  return (
    <button className={styles.showMore} onClick={onClick}>
      {showAll ? 'Скрыть' : 'Посмотреть все'}
    </button>
  );
};
