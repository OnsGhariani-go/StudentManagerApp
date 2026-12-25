import { Component, OnInit,Input } from '@angular/core';
import {Student} from '../../models/student.model';
@Component({
  selector: 'app-student-card',
  templateUrl: './student-card.component.html',
  styleUrls: ['./student-card.component.scss'],
  imports: [],
  
})
export class StudentCardComponent implements OnInit {
  constructor() {}
  @Input() Student!:Student;
  //propriété d'entrée pour recevoir 
  //les données de l'étudiant depuis le composant parent


  ngOnInit() {}
}
