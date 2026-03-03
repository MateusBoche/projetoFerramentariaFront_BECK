import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ChaoFabrica } from './pages/chao-fabrica/chao-fabrica';
import { Login } from './pages/login/login';
import { Op } from './pages/op/op';
import { Produtos } from './pages/produtos/produtos';
import { Maquinas } from './pages/maquinas/maquinas';
import { Operadores } from './pages/operadores/operadores';
import { DashboardAdmin } from './pages/dashboard-admin/dashboard-admin';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  // ✅ rota padrão SEM login (chão de fábrica)
  { path: '', component: ChaoFabrica },

  // login admin
  { path: 'login', component: Login },

  // 🔒 rotas administrativas protegidas
  {
    path: 'dashboard',
    component: DashboardAdmin,
    canActivate: [AuthGuard]
  },
  {
    path: 'op',
    component: Op,
    canActivate: [AuthGuard]
  },
  {
    path: 'produtos',
    component: Produtos,
    canActivate: [AuthGuard]
  },
  {
    path: 'maquinas',
    component: Maquinas,
    canActivate: [AuthGuard]
  },
  {
    path: 'operadores',
    component: Operadores,
    canActivate: [AuthGuard]
  },

  // fallback
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}