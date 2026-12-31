import { Component , inject} from '@angular/core'; 
import { IonHeader, IonToolbar, IonTitle, IonContent, IonIcon, IonButton } from '@ionic/angular'; 
import { RouterLink } from '@angular/router'; 
import{registerAppIcons} from '../../icons';
import {ModalController} from '@ionic/angular';
import { AddStudentModalComponent } from '../components/add-student-modal/add-student-modal.component';
import { StudentService } from '../services/student-service';
import { Student } from '../models/student.model';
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
  private studentService =inject(StudentService); 
  private modalCtrl = inject(ModalController); 
   
   async openAddStudentModal() { 
    const modal = await this.modalCtrl.create({ 
      component: AddStudentModalComponent, 
      cssClass: 'add-student-modal', 
      backdropDismiss: false 
    }); 
    await modal.present(); 
    const { data, role } = await modal.onDidDismiss<Student>(); 
 
  if (role === 'confirm' && data) { 
    const { id, ...newStudent } = data;   
    this.studentService.addStudent(newStudent).subscribe({ 
      next: (student) => { 
        console.log('Étudiant ajouté avec succès :', student); 
      }, 
      error: (error) => { 
        console.error('Erreur lors de l’ajout :', error); 
      } 
    }); }}}