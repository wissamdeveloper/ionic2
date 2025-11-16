import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { TodoService } from '../services/todo.service';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { Attendances } from '../att-requests/att-requests.page';
import { Firestore } from '@angular/fire/firestore';



@Component({
  selector: 'app-attendance2',
  templateUrl: './attendance2.page.html',
  styleUrls: ['./attendance2.page.scss'],
})
export class Attendance2Page implements OnInit {
  attendances: any[] = [];

  constructor(
    private navCtrl: NavController,
    private dataService: TodoService,
    private authService: AngularFireAuth,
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
          where('status', 'in', ['approve', 'decline'])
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

  toggleForm() {
    this.navCtrl.navigateForward('make-attendance');
  }

  async logout() {
    this.dataService.currentUser = null;
    await this.authService.signOut();
    await this.navCtrl.navigateRoot('login');
    await document.location.reload();
  }
}
