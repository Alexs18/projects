import { Routes } from '@angular/router';
import {AnalazyVulnerabilities } from '../projects/analazy-vulnerabilities/analazy-vulnerabilities';
import {ExtraTimes } from '../projects/extra-times/extra-times';

export const routes: Routes = [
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
