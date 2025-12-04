import { Component, OnInit } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { Geolocation } from '@capacitor/geolocation';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet,],
})
export class AppComponent implements OnInit {
  constructor() { }

  ngOnInit() {
    this.getLocation();
  }

  async getLocation() {
    // Solicita permissão
    await Geolocation.requestPermissions();

    const position = await Geolocation.getCurrentPosition();

    console.log('Latitude:', position.coords.latitude);
    console.log('Longitude:', position.coords.longitude);

    return position.coords;
  }
}
