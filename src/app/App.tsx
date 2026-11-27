import { BrowserRouter } from 'react-router-dom';
import { ToastViewport } from '../components/overlays/ToastViewport';
import { DemoProvider } from '../contexts/DemoContext';
import { AppRoutes } from './router';

export default function App() {
  return (
    <DemoProvider>
      <BrowserRouter>
        <AppRoutes />
        <ToastViewport />
      </BrowserRouter>
    </DemoProvider>
  );
}
