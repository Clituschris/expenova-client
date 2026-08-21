import styles from './Dashboard.module.css';
import { TransactionBanner, CategoriesBanner } from '../transactions';

const Dashboard = () => {
  return (
    <div className={styles.container}>
      <div className={styles.bannerCard}>
        <TransactionBanner />
        <CategoriesBanner />
      </div>
    </div>
  );
};

export default Dashboard;
