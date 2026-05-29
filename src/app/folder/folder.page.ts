import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { 
  IonHeader, 
  IonToolbar, 
  IonButtons, 
  IonMenuButton, 
  IonTitle, 
  IonContent, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonButton, 
  IonIcon,
  IonRefresher,
  IonRefresherContent,
  IonGrid,
  IonRow,
  IonCol,
  IonSkeletonText
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { logOutOutline, refreshOutline } from 'ionicons/icons';
import { AuthService } from '../services/auth.service';
import { DigimonService, Digimon } from '../services/digimon.service';

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
  imports: [
    CommonModule,
    IonHeader, 
    IonToolbar, 
    IonButtons, 
    IonMenuButton, 
    IonTitle, 
    IonContent, 
    IonCard, 
    IonCardHeader, 
    IonCardTitle, 
    IonButton, 
    IonIcon,
    IonRefresher,
    IonRefresherContent,
    IonGrid,
    IonRow,
    IonCol,
    IonSkeletonText
  ]
})
export class FolderPage implements OnInit {
  public folder!: string;
  public digimons: Digimon[] = [];
  public userName = '';
  public loading = false;
  public error = false;
  public usingMockData = false;
  public errorMessage = '';
  
  private activatedRoute = inject(ActivatedRoute);
  private digimonService = inject(DigimonService);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    addIcons({ logOutOutline, refreshOutline });
  }

  ngOnInit() {
    this.userName = this.authService.currentUser() || 'Invitado';
    
    this.activatedRoute.paramMap.subscribe(params => {
      this.folder = params.get('id') as string;
      const folderLower = this.folder?.toLowerCase();
      if (folderLower === 'digimon' || folderLower === 'digimons') {
        this.loadDigimons();
      }
    });
  }

  loadDigimons(event?: any) {
    if (!event) {
      this.loading = true;
    }
    this.error = false;
    this.usingMockData = false;
    this.errorMessage = '';

    this.digimonService.getDigimons(50).subscribe({
      next: (res) => {
        this.digimons = res.content;
        this.loading = false;
        if (event) {
          event.target.complete();
        }
      },
      error: (err) => {
        console.error('Error fetching digimons, loading mock fallback:', err);
        this.error = true;
        this.errorMessage = err.message || 'Error de conexión / CORS';
        
        // Cargar datos locales de respaldo para garantizar la presentación
        this.digimons = this.getMockDigimons();
        this.usingMockData = true;
        this.loading = false;
        
        if (event) {
          event.target.complete();
        }
      }
    });
  }

  getMockDigimons(): Digimon[] {
    return [
      { id: 1, name: 'Agumon', image: 'https://digi-api.com/images/digimon/w/Agumon.png', href: '' },
      { id: 2, name: 'Airdramon', image: 'https://digi-api.com/images/digimon/w/Airdramon.png', href: '' },
      { id: 3, name: 'Angemon', image: 'https://digi-api.com/images/digimon/w/Angemon.png', href: '' },
      { id: 4, name: 'Betamon', image: 'https://digi-api.com/images/digimon/w/Betamon.png', href: '' },
      { id: 5, name: 'Birdramon', image: 'https://digi-api.com/images/digimon/w/Birdramon.png', href: '' },
      { id: 6, name: 'Botamon', image: 'https://digi-api.com/images/digimon/w/Botamon.png', href: '' },
      { id: 7, name: 'Gabumon', image: 'https://digi-api.com/images/digimon/w/Gabumon.png', href: '' },
      { id: 8, name: 'Patamon', image: 'https://digi-api.com/images/digimon/w/Patamon.png', href: '' }
    ];
  }

  handleRefresh(event: any) {
    this.loadDigimons(event);
  }

  goToDetail(name: string) {
    // Si estamos usando mock data local, pasamos el ID local
    this.router.navigate(['/detail', name]);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login'], { replaceUrl: true });
  }
}

