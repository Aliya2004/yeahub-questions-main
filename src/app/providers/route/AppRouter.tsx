import App from '@/app/layouts/AppLayout';
import { QuestionsPage, QuestionDetailsPage } from '@/pages/index';
import { createBrowserRouter } from 'react-router-dom';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '/', element: <QuestionsPage /> },
      { path: '/questions', element: <QuestionsPage /> },
      { path: '/questions/:id', element: <QuestionDetailsPage /> },
    ],
  },
]);
