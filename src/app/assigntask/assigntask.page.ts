import { NavController } from '@ionic/angular';
import { Component, OnInit } from '@angular/core';
import { doService } from '../services/do.service';
import { ToastController } from '@ionic/angular';
import { TodoService } from '../services/todo.service';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { Firestore } from '@angular/fire/firestore';
import { AngularFirestore } from '@angular/fire/compat/firestore';

@Component({
  selector: 'app-assigntask',
  templateUrl: './assigntask.page.html',
  styleUrls: ['./assigntask.page.scss'],
})
export class AssigntaskPage implements OnInit {
  taskTitle: string;
  employeeName: string;
  taskDescription: string;
  taskStartDate: string;
  taskEndDate: Date;
  taskTime: string;
  taskState: number;
  employeeNames: any[] = [];

  constructor(
    private navCtrl: NavController,
    private todoService: doService,
    private toastController: ToastController,
    private dataServices: TodoService,
    private authService: AngularFireAuth,
    private fire: Firestore,
    private firestore: AngularFirestore,
  ) {
    const currentDate = new Date();
    currentDate.setHours(currentDate.getHours() + 3);
    this.taskStartDate = currentDate.toISOString().split('T')[0];
    ;
    this.taskTime = currentDate.toISOString().substr(11, 5);
  }


  ngOnInit() {
    this.getEmployeeNames();
  }

  async getEmployeeNames() {
    const col = collection(this.fire, 'users');
    const q = query(col, where('membertype', '==', 'Employee'));

    try {
      const querySnapshot = await getDocs(q); // Wait for the query to complete
      querySnapshot.forEach((doc) => {
        const employee = doc.data().name;
        this.employeeNames.push(employee); // Add employee name to the array
      });
    } catch (error) {
      console.error('Error fetching employee names:', error);
    }
  }


  async createTask() {
    const taskData = {
      id: this.firestore.createId(),
      title: this.taskTitle,
      employeeName: this.employeeName,
      description: this.taskDescription,
      startDate: this.taskStartDate,
      endDate: this.taskEndDate,
      time: this.taskTime,
      state: this.taskState
    };

    try {
      await this.todoService.createTask(taskData);
      const toast = await this.toastController.create({
        message: 'Task created successfully',
        duration: 2000,
        position: 'bottom'
      });
      toast.present();
      // After saving, navigate back to home2 or any other appropriate page
      this.navCtrl.navigateBack('/home2');
    } catch (error) {
      console.error('Error creating task:', error);
      const toast = await this.toastController.create({
        message: 'Failed to create task',
        duration: 2000,
        position: 'bottom'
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