import { Component,inject} from '@angular/core';
import { NgForm } from '@angular/forms'; 
import { ModalController ,ActionSheetController} from '@ionic/angular'; 
import { Student } from '../../models/student.model';
import{Camera} from '@capacitor/camera';
import{IonLabel} from '@ionic/angular';

@Component({
  selector: 'app-add-student-modal',
  templateUrl: './add-student-modal.component.html',
  styleUrls: ['./add-student-modal.component.scss'],
  imports: [IonLabel],
})
export class AddStudentModalComponent{
  constructor(){}
    private modalCtrl = inject(ModalController); 
  student: Student = { 
    id: 0, 
    nom: '', 
    prenom: '', 
    email: '', 
    photo: '/assets/images/default-image.png' 
  }; 
 
  closeModal() { 
    this.modalCtrl.dismiss(null, 'cancel'); 
  } 
 
  saveStudent(form: NgForm) { 
    if (form.invalid) { 
      form.control.markAllAsTouched();    
      return; 
    } 
    this.student.nom = this.student.nom.trim(); 
    this.student.prenom = this.student.prenom.trim(); 
    this.student.email = this.student.email.trim().toLowerCase(); 
    this.modalCtrl.dismiss(this.student, 'confirm'); 
  } 
    private actionSheetCtrl = inject(ActionSheetController);   
  // Modifier la Photo  
  async selectImage() { 
    const sheet = await this.actionSheetCtrl.create({ 
      header: 'Photo de l\'étudiant', 
      buttons: [ 
{text: 'Prendre une photo', icon: 'camera-outline', data: {source: 'camera'}}, 
{text: 'Choisir dans la galerie', icon: 'images-outline', data: {source: 
'gallery'}}, 
      { text: 'Annuler', role: 'cancel' }, 
      ], 
    }); 
    await sheet.present(); 
    const { data } = await sheet.onDidDismiss<{ source: 'camera' | 'gallery' }>(); 
    if (!data) return;       
          
    try { 
      const webPath = await this.getWebPath(data.source); 
      if (webPath) { 
        this.student.photo = webPath; 
      } 
    } catch (error) { 
      console.error('Erreur lors de la sélection de la photo', error); 
    }  
  } 
  // Ouvre la caméra ou la galerie et renvoie le chemin de l'image 
  private async getWebPath(source: 'camera' | 'gallery') {  
    if (source === 'camera') { 
      const photo = await Camera.takePhoto({ quality: 80 }); 
      return photo.webPath; 
    } 
    const { results } = await Camera.chooseFromGallery({ quality: 80 }); 
    return results[0]?.webPath; 
  } 
  }


