import { getAuth } from '@angular/fire/auth';
import { NavigationExtras, Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { TodoService } from './../services/todo.service';
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { Attendances } from '../att-requests/att-requests.page';
import { Firestore } from '@angular/fire/firestore';

@Component({
  selector: 'app-attendance',
  templateUrl: './attendance.page.html',
  styleUrls: ['./attendance.page.scss'],
})
export class AttendancePage implements OnInit {

  attendances: any[] = [];
  constructor(
    private navCtrl: NavController,
    private router: Router,
    private dataService: TodoService,
    private dataServices: TodoService,
    private authService: AngularFireAuth,
    private firestore: AngularFirestore,
    private fire: Firestore,

  ) {
  }

  async ngOnInit() {
    this.fetchAttendances();
  }

  async fetchAttendances() {
    try {
      const querySnapshot = await getDocs(
        query(
          collection(this.fire, 'attendances'),
          where('status', '==', 'approve')
        )
      );

      this.attendances = [];
      querySnapshot.forEach(doc => {
        const attendanceData = doc.data() as Attendances;
        this.attendances.push(attendanceData);
      });
    } catch (error) {
      console.error('Error fetching attendances:', error);
    }
  }


  attreq() {
    this.navCtrl.navigateForward('att-requests');
  }

  async logout() {
    this.dataServices.currentUser = null;
    await this.authService.signOut();
    await this.navCtrl.navigateRoot('login');
    await document.location.reload();
  }
}
