type Category = {
  name: string;
  value: number;
};

export type TransactionState = {
  isLoading: boolean;
  total: number;
  categories: Category[];
};
