import { WithProviders } from './providers/withProviders';
import { AppRouter } from './router';

/**
 * Главный компонент приложения
 * Здесь настраиваются все провайдеры: Redux, MUI Theme, Router
 */
function App() {
  return (
    <WithProviders>
      <AppRouter />
    </WithProviders>
  );
}

export default App;
