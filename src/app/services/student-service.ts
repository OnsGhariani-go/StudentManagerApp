import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { catchError, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Student } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);
  private readonly apiUrl = environment.dataurl;
  private readonly studentsAssetUrl = '/assets/students.json';

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl).pipe(
      catchError((error: unknown) => {
        console.error('Erreur API étudiants, chargement des données locales :', error);
        return this.http.get<Student[]>(this.studentsAssetUrl);
      })
    );
  }

  addStudent(student: Omit<Student, 'id'>): Observable<Student> {
    return this.http.post<Student>(this.apiUrl, student);
  }
}
