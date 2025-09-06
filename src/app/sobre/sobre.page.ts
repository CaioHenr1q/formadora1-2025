import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonContent,IonHeader,IonTitle,IonToolbar,IonButton
} from '@ionic/angular/standalone';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,   // 👈 necessário para usar <ion-button>
    RouterLink,  // 👈 necessário para usar routerLink
    CommonModule,
    FormsModule
  ]
})
export class SobrePage implements OnInit {

  constructor() { }

  ngOnInit() {}
}
