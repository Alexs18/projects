import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AnalazyVulnerabilities } from '../../projects/analazy-vulnerabilities/analazy-vulnerabilities';

const routes: Routes = [
  {
    path:'web-site',
    component:AnalazyVulnerabilities
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AnalazyVulnerabilitiesRoutingModule {
  
}
