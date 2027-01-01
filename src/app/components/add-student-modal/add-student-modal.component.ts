import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Camera } from '@capacitor/camera';
import {
  ActionSheetController,
  IonAvatar,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonNote,
  IonTitle,
  IonToolbar,
  ModalController,
} from '@ionic/angular';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student-service';

@Component({
  selector: 'app-add-student-modal',
  templateUrl: './add-student-modal.component.html',
  styleUrls: ['./add-student-modal.component.scss'],
  standalone: true,
  imports: [
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon,
    IonTitle,
    IonContent,
    IonItem,
    IonInput,
    IonNote,
    IonAvatar,
    IonLabel,
  ],
})
export class AddStudentModalComponent {
  private formBuilder = inject(FormBuilder);
  private modalCtrl = inject(ModalController);
  private actionSheetCtrl = inject(ActionSheetController);
  private studentService = inject(StudentService);

  student: Student = {
    id: 0,
    nom: '',
    prenom: '',
    email: '',
    photo: '/assets/default-avatar.svg',
  };

  studentForm = this.formBuilder.nonNullable.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
  });

  isSaving = false;
  saveError = '';
  photoError = '';

  closeModal(): void {
    this.modalCtrl.dismiss(null, 'cancel');
  }

  saveStudent(): void {
    this.studentForm.markAllAsTouched();
    const values = this.studentForm.getRawValue();
    this.studentForm.setValue({
      nom: values.nom.trim(),
      prenom: values.prenom.trim(),
      email: values.email.trim().toLowerCase(),
    });

    if (this.studentForm.invalid || this.isSaving) {
      return;
    }

    this.saveError = '';
    this.isSaving = true;
    this.studentService
      .addStudent({ ...this.studentForm.getRawValue(), photo: this.student.photo })
      .subscribe({
        next: (student) => {
          this.isSaving = false;
          this.modalCtrl.dismiss(student, 'confirm');
        },
        error: (error: unknown) => {
          this.isSaving = false;
          this.saveError = "L'ajout de l'étudiant a échoué. Veuillez réessayer.";
          console.error("Erreur lors de l'ajout de l'étudiant :", error);
        },
      });
  }

  async selectImage(): Promise<void> {
    const sheet = await this.actionSheetCtrl.create({
      header: "Photo de l'étudiant",
      buttons: [
        { text: 'Prendre une photo', data: { source: 'camera' } },
        { text: 'Choisir dans la galerie', data: { source: 'gallery' } },
        { text: 'Annuler', role: 'cancel' },
      ],
    });
    await sheet.present();
    const { data } = await sheet.onDidDismiss<{
      source: 'camera' | 'gallery';
    }>();

    if (!data) {
      return;
    }

    try {
      const photo =
        data.source === 'camera'
          ? await Camera.takePhoto({ quality: 80 })
          : (await Camera.chooseFromGallery({ quality: 80 })).results[0];

      if (photo?.webPath) {
        this.student.photo = photo.webPath;
        this.photoError = '';
      }
    } catch (error: unknown) {
      this.photoError = "Impossible d'accéder à la photo. Vérifiez les autorisations.";
      console.error('Erreur lors de la sélection de la photo :', error);
    }
  }
}
