import { User } from './../models/user.interface';
import { Course } from './../models/courses.interface';
import { TodoService } from './../services/todo.service';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { AlertController, NavController } from '@ionic/angular';
import { AlertsService } from '../services/alerts.service';

import { getAuth } from 'firebase/auth';


import { Router } from '@angular/router';




@Component({
  selector: 'app-Assigntask',
  templateUrl: './assigntask.page.html',
  styleUrls: ['./assigntask.page.scss'],
})
export class AssigntaskPage implements OnInit {

  uidUser = getAuth().currentUser.uid;

  addForm: FormGroup;
  data: any;
  course: Course;
  name = '';
  code = '';
  semester = '';

  constructor(
    private dataService: TodoService,
    private navCtrl: NavController,
    private alert: AlertsService,
    private router: Router
  ) {

  }

  async ngOnInit() {

    if (this.router.getCurrentNavigation().extras.state) {
      this.data = this.router.getCurrentNavigation().extras.state;
      this.course = this.data.course;
      this.name = this.course.name;
      this.code = this.course.code;
      this.semester = this.course.semester;
    }


    this.addForm = new FormGroup({
      name: new FormControl(''),
      code: new FormControl(''),
      semester: new FormControl('')
    });

  }

  async Assigntask() {
    if (this.addForm.invalid) {
      return;
    }

    // generate ID conversation
    const conversationId = Math.random().toString(16).slice(2);

    const newCourse = {
      name: this.addForm.value.name,
      semester: this.addForm.value.semester,
      code: this.addForm.value.code,
      status: 'pending',
      createdBy: this.dataService.currentUser.academicId,
      collage: this.dataService.currentUser.collage,
      department: this.dataService.currentUser.department,
      student: this.dataService.currentUser.name,
      conversationId: 'C' + conversationId.toString()
    };

    const newConversation = this.dataService.newConversation({
      idFire: '',
      id: 'C' + conversationId.toString(),
      name: 'Request to add ' + newCourse.name + ' subject',
      user1:  this.dataService.currentUser.name,
      user1Id:  this.uidUser,
      user2: '',
      user2Id: '',
      messages:[],
      collage: this.dataService.currentUser.collage,
      department: this.dataService.currentUser.department
    });



    const response = await this.dataService.addCourse(newCourse);

    if (response) {
      const title = 'The application has been sent to the faculty';
      const subTitle = '';
      const message = '';
      await this.alert.presentAlert(title, subTitle, message);
      this.navCtrl.pop();
    } else {
      const title = 'Error adding course.';
      const subTitle = '';
      const message = 'The request to add course was not sent';
      await this.alert.presentAlert(title, subTitle, message);
    }

  }

  async updateCourse(){
    if (this.addForm.invalid) {
      return;
    }

    const newCourse = {
      id: this.course.id,
      name: this.addForm.value.name,
      semester: this.addForm.value.semester,
      code: this.addForm.value.code,
      status: this.course.status,
      createdBy: this.course.createdBy,
      collage: this.course.collage,
      department: this.course.department,
      student: this.course.student,
      conversationId: this.course.conversationId
    };

    const response  = this.dataService.updateCourse(newCourse);

    if (response) {
      const title = 'Subject updated successfully';
      const subTitle = '';
      const message = 'the application has been sent to the faculty';
      await this.alert.presentAlert(title, subTitle, message);
      this.navCtrl.pop();
    } else {
      const title = 'Error updated course.';
      const subTitle = '';
      const message = 'The request to add course was not sent';
      await this.alert.presentAlert(title, subTitle, message);
    }
  }

}
