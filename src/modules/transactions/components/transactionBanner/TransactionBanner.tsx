/** library **/
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

/** css **/
import styles from './TransactionBanner.module.css';

/** icons **/
import { Rupee } from '@app/icons';

/** utils **/
import { formatAmount } from '@app/utility/helpers';

/** types **/
import type { RootState } from '@app/redux/store';

const TransactionBanner = () => {
  const { t } = useTranslation();
  const total = useSelector(
    (state: RootState) => state.transactionReducer.total
  );

  return (
    <div className={styles.container}>
      <div className={styles.expenseContainer}>
        <div className={styles.expenseTitle}>{t('app.totalexpense')}</div>
        <div className={styles.expenseValueContainer}>
          <Rupee color="var(--primary-text)" size={1.25} />
          <div className={styles.expenseValue}>{formatAmount(total)}</div>
        </div>
      </div>
    </div>
  );
};

export default TransactionBanner;
