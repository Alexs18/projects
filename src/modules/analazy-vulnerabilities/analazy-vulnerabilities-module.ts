import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AnalazyVulnerabilitiesRoutingModule } from './analazy-vulnerabilities-routing-module';

@NgModule({
  declarations: [],
  imports: [CommonModule, AnalazyVulnerabilitiesRoutingModule],
  exports:[AnalazyVulnerabilitiesRoutingModule]
})
export class AnalazyVulnerabilitiesModule {}
