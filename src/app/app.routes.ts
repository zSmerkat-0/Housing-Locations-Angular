import { Routes } from '@angular/router';
import { DetailsComponent } from './details/details.component';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Home - Housing Locations'
  },
  {
    path: 'details/:id',
    component: DetailsComponent,
    title: 'Housing Details'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
