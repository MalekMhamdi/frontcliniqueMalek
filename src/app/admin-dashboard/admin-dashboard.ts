import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard {
  stats = [
    { label: 'Patients Totaux', value: '1,284', icon: 'people', color: '#2A7FFF' },
    { label: 'Rendez-vous Aujourd\'hui', value: '42', icon: 'event', color: '#00C896' },
    { label: 'Médecins Actifs', value: '18', icon: 'medical_services', color: '#FF9F43' },
    { label: 'Revenus Mensuels', value: '15,400€', icon: 'payments', color: '#EA5455' }
  ];

  recentAppointments = [
    { patient: 'Jean Dupont', doctor: 'Dr. Martin', date: '30/04/2026', time: '14:30', status: 'Confirmé' },
    { patient: 'Marie Curie', doctor: 'Dr. Bernard', date: '30/04/2026', time: '15:00', status: 'En attente' },
    { patient: 'Pierre Durand', doctor: 'Dr. Martin', date: '30/04/2026', time: '15:45', status: 'Terminé' },
    { patient: 'Sophie Morel', doctor: 'Dr. Petit', date: '30/04/2026', time: '16:15', status: 'Annulé' }
  ];

  activities = [
    { text: 'Nouveau patient enregistré', time: 'Il y a 10 min', icon: 'person_add' },
    { text: 'Rendez-vous annulé par Dr. Martin', time: 'Il y a 25 min', icon: 'event_busy' },
    { text: 'Mise à jour du système effectuée', time: 'Il y a 1 heure', icon: 'system_update_alt' },
    { text: 'Nouveau médecin ajouté : Dr. Petit', time: 'Il y a 3 heures', icon: 'person_add' }
  ];

  users = [
    { id: '1', name: 'Alice Martin', email: 'alice@clinique.com', role: 'patient', active: true },
    { id: '2', name: 'Dr. Marc Bernard', email: 'marc.b@clinique.com', role: 'doctor', active: true },
    { id: '3', name: 'Sophie Lemoine', email: 'sophie@clinique.com', role: 'patient', active: false },
    { id: '4', name: 'Luc Durand', email: 'luc@clinique.com', role: 'labtech', active: true },
    { id: '5', name: 'Admin Principal', email: 'admin@clinique.com', role: 'admin', active: true }
  ];

  specialties = [
    { id: '1', name: 'Cardiologie', icon: 'favorite', count: 4 },
    { id: '2', name: 'Dermatologie', icon: 'face', count: 3 },
    { id: '3', name: 'Pédiatrie', icon: 'child_care', count: 5 },
    { id: '4', name: 'Neurologie', icon: 'psychology', count: 2 },
    { id: '5', name: 'Généraliste', icon: 'medical_services', count: 8 }
  ];

  detailedStats = [
    { label: 'Taux de satisfaction', value: '94%', trend: '+2%', icon: 'sentiment_very_satisfied' },
    { label: 'Temps d\'attente moyen', value: '12 min', trend: '-5 min', icon: 'timer' },
    { label: 'Nouveaux patients (Mois)', value: '+128', trend: '+15%', icon: 'trending_up' },
    { label: 'Consultations IA', value: '856', trend: '+40%', icon: 'smart_toy' }
  ];

  roles: string[] = ['patient', 'doctor', 'admin', 'labtech'];
  newSpecialtyName: string = '';

  toggleUserStatus(user: any) {
    user.active = !user.active;
  }

  changeUserRole(user: any, event: any) {
    user.role = event.target.value;
  }

  addSpecialty() {
    if (this.newSpecialtyName.trim()) {
      this.specialties.push({
        id: (this.specialties.length + 1).toString(),
        name: this.newSpecialtyName,
        icon: 'medical_services',
        count: 0
      });
      this.newSpecialtyName = '';
    }
  }

  deleteSpecialty(id: string) {
    this.specialties = this.specialties.filter(s => s.id !== id);
  }
}
