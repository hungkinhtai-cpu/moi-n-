import type { RouteObject } from 'react-router-dom';
import NotFound from '@/pages/NotFound';
import Home from '@/pages/home/page';
import SanPham from '@/pages/san-pham/page';
import DichVu from '@/pages/dich-vu/page';
import PhanHoi from '@/pages/phan-hoi/page';
import DownloadCode from '@/pages/download/page';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/san-pham',
    element: <SanPham />,
  },
  {
    path: '/dich-vu',
    element: <DichVu />,
  },
  {
    path: '/phan-hoi',
    element: <PhanHoi />,
  },
  {
    path: '/tai-code',
    element: <DownloadCode />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
];

export default routes;
