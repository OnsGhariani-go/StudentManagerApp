import { Component, OnInit,Input } from '@angular/core';
import {Student} from '../../models/student.model';
import {
  IonCard,
  IonCardContent,
  IonAvatar,
  IonButton,
  IonIcon,
} from '@ionic/angular';
@Component({
  selector: 'app-student-card',
  templateUrl: './student-card.component.html',
  styleUrls: ['./student-card.component.scss'],
  imports: [ IonCard,
  IonCardContent,
  IonAvatar,
  IonButton,
  IonIcon],
  
})
export class StudentCardComponent {
  @Input({ required: true }) student!: Student;
}