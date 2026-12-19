import Loader from '../Loader';
import ErrorMessage from '../ErrorMessage';

// Показывает загрузку, ошибку или готовое содержимое в зависимости от статуса запроса
export default function DataBoundary({ status, error, onRetry, children }) {
  if (status === 'failed') {
    return <ErrorMessage message={error} onRetry={onRetry} />;
  }
  if (status !== 'succeeded') {
    return <Loader />;
  }
  return children;
}
