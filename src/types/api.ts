export type ApiErrorBody = {
  message?: string;
  error?: string;
};

export type Paginated<T> = {
  items: T[];
  total?: number;
};
