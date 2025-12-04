import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonImg, IonFooter, IonHeader, IonToolbar, IonItem, IonLabel, IonThumbnail, IonIcon } from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { heartOutline, chatbubblesOutline, paperPlaneOutline, checkmarkDoneOutline } from 'ionicons/icons';


@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.scss'],
  imports: [CommonModule, IonImg, IonFooter, IonHeader, IonToolbar, IonItem, IonLabel, IonThumbnail, IonIcon],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class PostComponent implements OnInit {

  images = [
    'https://picsum.photos/500/600?1',
    'https://picsum.photos/500/600?2',
    'https://picsum.photos/500/600?3'
  ];

  constructor() {
    addIcons({ heartOutline, chatbubblesOutline, paperPlaneOutline, checkmarkDoneOutline });
  }

  ngOnInit() { }




}
