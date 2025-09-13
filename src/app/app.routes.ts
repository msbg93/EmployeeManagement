import { Routes } from '@angular/router';
import { Master } from './components/master/master';
import { Employee } from './components/employee/employee';
import { Client } from './components/client/client';
import { ClientProject } from './components/client-project/client-project';
import { Login } from './components/login/login';
import { Layout } from './components/layout/layout';
import { authGuard } from './guard/auth-guard';
import { authGuardChildGuard } from './guard/auth-guard-child-guard';

export const routes: Routes = [

    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: '',
        component: Layout,
        canActivate: [authGuard],
        canActivateChild: [authGuardChildGuard],
        children: [
            {
                path: 'master',
                component: Master
            },
            {
                path: 'employee',
                component: Employee
            },
            {
                path: 'client',
                component: Client
            },
            {
                path: 'clientProject',
                component: ClientProject
            }
        ]
    }

];
