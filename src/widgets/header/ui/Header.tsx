import { Link } from 'react-router-dom';
import styles from './header.module.css';
import logo from '@/shared/assets/logo.svg';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.left}>
          <img src={logo} alt="Логотип" />
          <nav className={styles.nav}>
            <Link to="/questions">База вопросов</Link>
            <Link to="/trainer">Тренажёр</Link>
          </nav>
        </div>
        <div className={styles.right}>
          <button className={`${styles.btn} ${styles.login}`}>Вход</button>
          <button className={`${styles.btn} ${styles.register}`}>
            Регистрация
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
