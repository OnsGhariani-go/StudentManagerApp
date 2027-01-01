import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActionSheetController, ModalController } from '@ionic/angular';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { of } from 'rxjs';
import { StudentService } from '../../services/student-service';
import { AddStudentModalComponent } from './add-student-modal.component';

describe('AddStudentModalComponent', () => {
  let component: AddStudentModalComponent;
  let fixture: ComponentFixture<AddStudentModalComponent>;
  const modalController = { dismiss: vi.fn() };
  const studentService = { addStudent: vi.fn() };

  beforeEach(() => {
    modalController.dismiss.mockReset();
    studentService.addStudent.mockReset();
    TestBed.configureTestingModule({
      imports: [AddStudentModalComponent],
      providers: [
        { provide: ModalController, useValue: modalController },
        { provide: ActionSheetController, useValue: { create: vi.fn() } },
        { provide: StudentService, useValue: studentService },
      ],
    });
    fixture = TestBed.createComponent(AddStudentModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('does not submit invalid student details', () => {
    component.studentForm.setValue({ nom: '   ', prenom: '', email: 'bad-email' });

    component.saveStudent();

    expect(studentService.addStudent).not.toHaveBeenCalled();
    expect(modalController.dismiss).not.toHaveBeenCalled();
  });

  it('saves normalized student details and dismisses with the saved student', () => {
    const savedStudent = {
      id: 8,
      nom: 'Ghariani',
      prenom: 'Ons',
      email: 'ons@example.tn',
      photo: '/assets/default-avatar.svg',
    };
    studentService.addStudent.mockReturnValue(of(savedStudent));
    component.studentForm.setValue({
      nom: ' Ghariani ',
      prenom: ' Ons ',
      email: ' ONS@EXAMPLE.TN ',
    });

    component.saveStudent();

    expect(studentService.addStudent).toHaveBeenCalledWith({
      nom: 'Ghariani',
      prenom: 'Ons',
      email: 'ons@example.tn',
      photo: '/assets/default-avatar.svg',
    });
    expect(modalController.dismiss).toHaveBeenCalledWith(savedStudent, 'confirm');
  });
});
