import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';
import { SliderComponent } from './slider/slider.component';
import { AnimateOnScrollDirective } from './animate-onscroll-directive';


@NgModule({
  declarations: [
    HomeComponent,
    SliderComponent,
    AnimateOnScrollDirective
  ],
  imports: [
    CommonModule,
    HomeRoutingModule
  ]
})
export class HomeModule { }
