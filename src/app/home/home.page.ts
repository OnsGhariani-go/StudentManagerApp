import { Component } from '@angular/core'; 
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonButton } from '@ionic/angular'; 
import { RouterLink } from '@angular/router'; 
import{registerAppIcons} from '../../icons';
@Component({ 
  selector: 'app-home', 
  templateUrl: 'home.page.html', 
  styleUrls: ['home.page.scss'], 
  imports: [RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonButton], 
}) 
export class HomePage { 
  constructor() {
    registerAppIcons();
  }   
}