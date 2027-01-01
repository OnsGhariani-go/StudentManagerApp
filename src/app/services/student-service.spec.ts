import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { environment } from '../../environments/environment';
import { StudentService } from './student-service';

describe('StudentService', () => {
  let service: StudentService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(StudentService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('posts new students to the configured API endpoint', () => {
    const newStudent = {
      nom: 'Ghariani',
      prenom: 'Ons',
      email: 'ons@example.tn',
      photo: '/assets/default-avatar.svg',
    };

    service.addStudent(newStudent).subscribe();

    const request = httpTestingController.expectOne(environment.dataurl);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(newStudent);
    request.flush({ ...newStudent, id: 5 });
  });

  it('loads the static student list when the local API is unavailable', () => {
    const errorLog = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const students = [
      {
        id: 1,
        nom: 'Ghariani',
        prenom: 'Ons',
        email: 'ons@example.tn',
        photo: '/assets/ons.jpeg',
      },
    ];
    let result: typeof students | undefined;

    service.getStudents().subscribe((loadedStudents) => {
      result = loadedStudents;
    });

    httpTestingController.expectOne(environment.dataurl).flush('Unavailable', {
      status: 503,
      statusText: 'Service Unavailable',
    });
    httpTestingController
      .expectOne('/assets/students.json')
      .flush(students);

    expect(result).toEqual(students);
    expect(errorLog).toHaveBeenCalled();
    errorLog.mockRestore();
  });
});
