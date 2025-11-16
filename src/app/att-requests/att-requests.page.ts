import { Component, OnInit } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { TodoService } from '../services/todo.service';
import { NavController } from '@ionic/angular';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { getDatabase, ref, update } from 'firebase/database';
import { doService } from '../services/do.service';
import { initializeApp } from '@angular/fire/app';
import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore';
import { Firestore } from '@angular/fire/firestore';
export class Attendances {
  id: string;
  date: string;
  status: boolean;
  time: string;
  type: string;
}
@Component({
  selector: 'app-att-requests',
  templateUrl: './att-requests.page.html',
  styleUrls: ['./att-requests.page.scss'],
})
export class AttRequestsPage implements OnInit {
  taskTitle: string;
  employeeName: string;
  taskDescription: string;
  taskStartDate: string;
  taskEndDate: string;
  taskTime: string;
  taskState: number;
  attendances: Attendances[] = [];

  public Attendance: Attendances;

  constructor(
    private dataServices: doService,
    private dataService: TodoService,

    private authService: AngularFireAuth,
    private navCtrl: NavController,
    private firestore: AngularFirestore,
    private fire: Firestore,
  ) {
    const currentDate = new Date();
    currentDate.setHours(currentDate.getHours() + 3);
    this.taskStartDate = currentDate.toISOString().substr(0, 10);
    this.taskTime = currentDate.toISOString().substr(11, 5);
  }

  async ngOnInit() {
    this.fetchAttendances();
  }

  async fetchAttendances() {
    try {
      const querySnapshot = await getDocs(
        query(
          collection(this.fire, 'attendances'),
          where('status', '==', 'pending')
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

  async approveAttendance(attendance) {
    let updated: Attendances = { status: attendance.status = "approve", ...attendance };
    const test = await this.dataServices.update(updated);
    this.fetchAttendances();
  }

  async declineAttendance(attendance) {
    let updated: Attendances = { status: attendance.status = "decline", ...attendance };
    await this.dataServices.update(updated);
    this.fetchAttendances();
  }


  async logout() {
    this.dataService.currentUser = null;
    await this.authService.signOut();
    await this.navCtrl.navigateRoot('login');
    await document.location.reload();
  }
}
