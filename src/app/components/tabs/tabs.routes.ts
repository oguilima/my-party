import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'live',
        loadComponent: () =>
          import('../../pages/feed/feed.page').then((m) => m.FeedPage),
      },
      {
        path: '',
        redirectTo: '/live',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/live',
    pathMatch: 'full',
  },
];
