import { Component, OnInit } from '@angular/core';
import { doService } from '../services/do.service';
import { NavController, ToastController } from '@ionic/angular';
import { TodoService } from '../services/todo.service';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore';
import { FirebaseApp } from '@angular/fire/app';
import { Firestore } from '@angular/fire/firestore';

export interface UserData {
  email: string;
  membertype: string;
  name: string;
  uid: string;
  username: string
  // Add other fields if needed
}

@Component({
  selector: 'app-make-attendance',
  templateUrl: './make-attendance.page.html',
  styleUrls: ['./make-attendance.page.scss'],
})
export class MakeAttendancePage implements OnInit {
  currentUser: any;
  employeeNames: string[] = []; // Array to store employee names
  currentUserData: UserData; // To store current user data
  constructor(
    private doService: doService,
    private toastController: ToastController,
    private navCtrl: NavController,
    private dataServices: TodoService,
    private authService: AngularFireAuth,
    private firestore: AngularFirestore,
    private fire: Firestore
  ) {
    const currentDate = new Date();
    currentDate.setHours(currentDate.getHours() + 3);
    this.attendanceTime = currentDate.toISOString().substr(11, 5);
  }

  attendanceType: string;
  attendanceDate: Date;
  attendanceTime: string;
  attendanceStatus: string;
  employeeName: string; // Selected employee name



  async ngOnInit() {
    await this.getCurrentUser();
  }

  async getCurrentUser() {
    this.authService.authState.subscribe(async user => {
      if (user) {
        try {
          const col = collection(this.fire, 'users');
          const q = query(col,
            where('uid', '==', user.uid));

          const querySnapshot = await getDocs(q);
          querySnapshot.forEach(async document => {
            const docId = document.id;
            const userDocRef = doc(this.fire, `users/${docId}`);
            const userDocSnapshot = await getDoc(userDocRef);
            if (userDocSnapshot.exists()) {
              const userData = userDocSnapshot.data() as UserData;
              this.employeeName = userData.name;
              // Do whatever you need with userData
            } else {
              console.log('No such document!');
            }
          });

        } catch (error) {
          console.error('Error fetching users:', error);
        }
      }
    });
  }


  async makeAttendance() {
    this.attendanceStatus = "pending";
    const attendanceData = {
      id: this.firestore.createId(), // Generating custom ID
      type: this.attendanceType,
      date: this.attendanceDate,
      time: this.attendanceTime,
      status: this.attendanceStatus,
      employeeName: this.employeeName
    };

    try {
      await this.doService.createAttendance(attendanceData);
      const toast = await this.toastController.create({
        message: 'Attendance created successfully',
        duration: 2000,
        position: 'bottom',
      });
      toast.present();
    } catch (error) {
      console.error('Error creating attendance:', error);
      const toast = await this.toastController.create({
        message: 'Failed to create attendance',
        duration: 2000,
        position: 'bottom',
      });
      toast.present();
    }
  }

  async logout() {
    this.dataServices.currentUser = null;
    await this.authService.signOut();
    await this.navCtrl.navigateRoot('login');
    await document.location.reload();
  }
}
