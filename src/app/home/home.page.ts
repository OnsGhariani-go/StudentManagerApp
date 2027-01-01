import { Component , inject} from '@angular/core'; 
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonButton } from '@ionic/angular'; 
import { RouterLink } from '@angular/router'; 
import{registerAppIcons} from '../../icons';
import {ModalController} from '@ionic/angular';
import { AddStudentModalComponent } from '../components/add-student-modal/add-student-modal.component';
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
  private modalCtrl = inject(ModalController); 
   
   async openAddStudentModal() { 
    const modal = await this.modalCtrl.create({ 
      component: AddStudentModalComponent, 
      cssClass: 'add-student-modal', 
      backdropDismiss: false 
    }); 
    await modal.present(); 
    await modal.onDidDismiss();
  }
}