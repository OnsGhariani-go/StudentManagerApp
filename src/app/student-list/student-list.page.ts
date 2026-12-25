import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { catchError, of } from 'rxjs';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonGrid,
  IonRow,
  IonCol,
} from '@ionic/angular';
import { StudentService } from '../services/student-service';
import { StudentCardComponent } from '../components/student-card/student-card.component';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.page.html',
  styleUrls: ['./student-list.page.scss'],
  imports: [
    AsyncPipe,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonGrid,
    IonRow,
    IonCol,
    StudentCardComponent,
  ],
})
export class StudentListPage {
  private studentService = inject(StudentService);

  students$ = this.studentService.getStudents().pipe(
    catchError((err) => {
      console.error('Erreur chargement étudiants :', err);
      return of([]);
    })
  );
}