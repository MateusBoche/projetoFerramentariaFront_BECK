import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Login } from './pages/login/login';
import { Op } from './pages/op/op';
import { Produtos } from './pages/produtos/produtos';
import { Maquinas } from './pages/maquinas/maquinas';
import { Operadores } from './pages/operadores/operadores';
import { ChaoFabrica } from './pages/chao-fabrica/chao-fabrica';
import { FormsModule } from '@angular/forms';
import { DashboardAdmin } from './pages/dashboard-admin/dashboard-admin';

@NgModule({
  declarations: [
    App,
    Op,
    Operadores,
    ChaoFabrica,
    Login,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
     
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [App]
})
export class AppModule { }
