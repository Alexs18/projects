import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ExtraTimes } from '../../projects/extra-times/extra-times';

const routes: Routes = [
  {
    path:'extras',
    component:ExtraTimes
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExtraTimesRoutingModule {}
