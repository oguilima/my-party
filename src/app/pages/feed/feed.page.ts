import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';

import { PostComponent } from 'src/app/components/post/post.component';

@Component({
  selector: 'app-feed',
  templateUrl: 'feed.page.html',
  styleUrls: ['feed.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, PostComponent],
})
export class FeedPage {
  constructor() {}
}
