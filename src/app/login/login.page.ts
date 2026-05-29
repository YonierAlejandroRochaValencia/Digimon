import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonIcon } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { personOutline, lockClosedOutline } from 'ionicons/icons';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonItem, IonLabel, IonInput, IonButton, IonIcon, FormsModule]
})
export class LoginPage {
  username = '';
  password = '';
  errorMessage = '';

  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    addIcons({ personOutline, lockClosedOutline });
  }

  login() {
    if (this.username.trim().length > 0 && this.password.trim().length > 0) {
      this.authService.login(this.username);
      this.errorMessage = '';
      this.router.navigate(['/folder/digimons'], { replaceUrl: true });
    } else {
      this.errorMessage = 'Por favor, ingrese usuario y contraseña.';
    }
  }
}
