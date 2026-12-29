import { Service, inject } from '@angular/core'; 
import { HttpClient } from '@angular/common/http'; 
import { Observable } from 'rxjs'; 
import { Student } from '../models/student.model'; 
 
@Service() 
export class StudentService { 
   private http = inject(HttpClient); 
   private dataUrl = '/assets/students.json'; 
   getStudents(): Observable<Student[]> { 
    return this.http.get<Student[]>(this.dataUrl); 
   } 
    addStudent(student: Omit<Student, 'id'>): Observable<Student> { 
        return this.http.post<Student>(this.dataUrl, student); 
    }
} 
