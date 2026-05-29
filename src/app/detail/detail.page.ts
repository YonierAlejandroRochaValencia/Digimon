import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { 
  IonHeader, 
  IonToolbar, 
  IonButtons, 
  IonBackButton, 
  IonTitle, 
  IonContent, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardContent, 
  IonSpinner, 
  IonBadge, 
  IonIcon 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { arrowBackOutline, chevronBackOutline, sparklesOutline, shieldHalfOutline, flameOutline } from 'ionicons/icons';
import { DigimonService, DigimonDetail } from '../services/digimon.service';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.page.html',
  styleUrls: ['./detail.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    IonHeader, 
    IonToolbar, 
    IonButtons, 
    IonBackButton, 
    IonTitle, 
    IonContent, 
    IonCard, 
    IonCardHeader, 
    IonCardTitle, 
    IonCardContent, 
    IonSpinner, 
    IonBadge, 
    IonIcon
  ]
})
export class DetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private digimonService = inject(DigimonService);

  public digimonId!: string;
  public digimon: DigimonDetail | null = null;
  public loading: boolean = true;
  public error: boolean = false;

  constructor() {
    addIcons({ 
      arrowBackOutline, 
      chevronBackOutline, 
      sparklesOutline, 
      shieldHalfOutline, 
      flameOutline 
    });
  }

  ngOnInit() {
    this.digimonId = this.route.snapshot.paramMap.get('id') as string;
    this.fetchDetail();
  }

  fetchDetail() {
    this.loading = true;
    this.error = false;
    this.digimonService.getDigimonDetail(this.digimonId).subscribe({
      next: (data) => {
        this.digimon = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching digimon detail, using local fallback:', err);
        this.digimon = this.getMockDetail(this.digimonId);
        this.loading = false;
      }
    });
  }

  getMockDetail(name: string): DigimonDetail {
    const mockDetails: Record<string, DigimonDetail> = {
      'Agumon': {
        id: 1,
        name: 'Agumon',
        images: [{ href: 'https://digi-api.com/images/digimon/w/Agumon.png', transparent: true }],
        levels: [{ id: 1, level: 'Child' }],
        types: [{ id: 1, type: 'Reptile' }],
        attributes: [{ id: 1, attribute: 'Vaccine' }],
        fields: [
          { id: 1, field: 'Nature Spirits', image: 'https://digi-api.com/images/fields/Nature_Spirits.png' },
          { id: 2, field: 'Virus Busters', image: 'https://digi-api.com/images/fields/Virus_Busters.png' }
        ],
        descriptions: [{ language: 'es', description: 'Un Digimon reptil que ha crecido y es capaz de caminar en dos patas. Tiene una personalidad activa y es muy valiente, pero no tiene sentido del peligro.' }]
      },
      'Airdramon': {
        id: 2,
        name: 'Airdramon',
        images: [{ href: 'https://digi-api.com/images/digimon/w/Airdramon.png', transparent: true }],
        levels: [{ id: 1, level: 'Adult' }],
        types: [{ id: 1, type: 'Mythical Beast' }],
        attributes: [{ id: 1, attribute: 'Vaccine' }],
        fields: [{ id: 1, field: 'Wind Guardians', image: 'https://digi-api.com/images/fields/Wind_Guardians.png' }],
        descriptions: [{ language: 'es', description: 'Un Digimon Bestia Mítica con alas gigantes. Se dice que es un Digimon muy raro y de gran poder espiritual.' }]
      },
      'Angemon': {
        id: 3,
        name: 'Angemon',
        images: [{ href: 'https://digi-api.com/images/digimon/w/Angemon.png', transparent: true }],
        levels: [{ id: 1, level: 'Adult' }],
        types: [{ id: 1, type: 'Angel' }],
        attributes: [{ id: 1, attribute: 'Vaccine' }],
        fields: [{ id: 1, field: 'Virus Busters', image: 'https://digi-api.com/images/fields/Virus_Busters.png' }],
        descriptions: [{ language: 'es', description: 'Un Digimon Ángel con seis alas brillantes. Su personalidad es sumamente bondadosa, y lucha ferozmente contra la oscuridad.' }]
      },
      'Betamon': {
        id: 4,
        name: 'Betamon',
        images: [{ href: 'https://digi-api.com/images/digimon/w/Betamon.png', transparent: true }],
        levels: [{ id: 1, level: 'Child' }],
        types: [{ id: 1, type: 'Amphibian' }],
        attributes: [{ id: 1, attribute: 'Virus' }],
        fields: [{ id: 1, field: 'Deep Savers', image: 'https://digi-api.com/images/fields/Deep_Savers.png' }],
        descriptions: [{ language: 'es', description: 'Un Digimon anfibio de personalidad dócil. Aunque prefiere la tranquilidad, puede liberar poderosas descargas eléctricas si se le provoca.' }]
      }
    };

    return mockDetails[name] || {
      id: 99,
      name: name,
      images: [{ href: `https://digi-api.com/images/digimon/w/${name}.png`, transparent: true }],
      levels: [{ id: 1, level: 'Desconocido' }],
      types: [{ id: 1, type: 'Desconocido' }],
      attributes: [{ id: 1, attribute: 'Desconocido' }],
      fields: [],
      descriptions: [{ language: 'es', description: 'Información cargada desde la base de datos de respaldo local para el Digimon ' + name + '.' }]
    };
  }
}
