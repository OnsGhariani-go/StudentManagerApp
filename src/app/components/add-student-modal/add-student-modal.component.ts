import { Component,inject } from '@angular/core';
import { NgForm } from '@angular/forms'; 
import { ModalController } from '@ionic/angular'; 
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-add-student-modal',
  templateUrl: './add-student-modal.component.html',
  styleUrls: ['./add-student-modal.component.scss'],
  imports: [],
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
  }


