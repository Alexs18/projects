import { Routes } from '@angular/router';
import {AnalazyVulnerabilities } from '../projects/analazy-vulnerabilities/analazy-vulnerabilities';
import {ExtraTimes } from '../projects/extra-times/extra-times';
import {MainComponent } from '../main/main-component/main-component';

export const routes: Routes = [
    {
        path:'',
        component:MainComponent
    },
    {
        path:'analysis',
        loadChildren: () => import('../modules/analazy-vulnerabilities/analazy-vulnerabilities-module')
        .then(m => m.AnalazyVulnerabilitiesModule)
    },
    {
        path:'hours',
        loadChildren: () => import('../modules/extra-times/extra-times-module')
        .then(m => m.ExtraTimesModule)
    }
];
