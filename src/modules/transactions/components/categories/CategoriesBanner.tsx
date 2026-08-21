/** library **/
import { useSelector } from 'react-redux';

/** css **/
import styles from './CategoriesBanner.module.css';

/** types **/
import type { RootState } from '@app/redux/store';

/** icons **/
import {
  Food,
  Snack,
  Travel,
  Fuel,
  Shopping,
  Entertainment,
  Electricity,
  Bills,
  Questionmark,
  Rupee
} from '@app/icons';

/** utils **/
import { formatAmount } from '@app/utility/helpers';

const CategoriesBanner = () => {
  const categories = useSelector(
    (state: RootState) => state.transactionReducer.categories
  );

  const renderCategoryIcon = (key: string) => {
    switch (key.toLowerCase()) {
      case 'food':
        return <Food color="#fff" />;
      case 'snack':
        return <Snack color="#fff" />;
      case 'travel':
        return <Travel color="#fff" />;
      case 'fuel':
        return <Fuel color="#fff" />;
      case 'shopping':
        return <Shopping color="#fff" />;
      case 'entertainment':
        return <Entertainment color="#fff" />;
      case 'electricity':
        return <Electricity color="#fff" />;
      case 'bills':
        return <Bills color="#fff" />;
      default:
        return <Questionmark color="#fff" />;
    }
  };
  return (
    <div className={styles.container}>
      {categories.map(({ name, value }) => (
        <div key={name} className={styles.categoryCard}>
          <div className={styles.contentWrapper}>
            <div className={styles.amount}>
              <Rupee />
              <span>{formatAmount(value)}</span>
            </div>
            <div className={styles.name}>{name}</div>
          </div>
          <div className={styles.iconWrapper}>{renderCategoryIcon(name)}</div>
        </div>
      ))}
    </div>
  );
};

export default CategoriesBanner;
