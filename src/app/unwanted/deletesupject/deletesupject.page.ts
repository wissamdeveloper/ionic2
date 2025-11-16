import { getAuth } from '@angular/fire/auth';
import { AlertsService } from './../services/alerts.service';
import { NavController } from '@ionic/angular';
import { TodoService } from './../services/todo.service';
import { Course } from './../models/courses.interface';
import { FormControl, FormGroup } from '@angular/forms';

import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-deletesupject',
  templateUrl: './deletesupject.page.html',
  styleUrls: ['./deletesupject.page.scss'],
})
export class DeletesupjectPage implements OnInit {

  deleteForm: FormGroup;
  courses: Course[];
  uidUser = getAuth().currentUser.uid;



  constructor(
    private dataService: TodoService,
    private navctrl: NavController,
    private alert: AlertsService
  ) { }

  ionViewWillLeave() {
    this.courses = [];
  }

  ionViewWillEnter() {
    const listCoursesByStudnet = [];
    this.dataService.getCourses().subscribe(res => {
      res.forEach(course => {
        if (course.createdBy === this.dataService.currentUser.academicId && course.status === 'approve') {
          listCoursesByStudnet.push(course);
        }
      });
      this.courses = listCoursesByStudnet;
    });
  }

  ngOnInit() {
    this.deleteForm = new FormGroup({
      name: new FormControl('')
    });
  }

  async deleteSubject() {
    if (this.deleteForm.invalid) {
      return;
    }
    const course = this.deleteForm.value.name;

    const conversationid = course.conversationId;
    // await this.dataService.getConversations().subscribe(async conversations => {
    //   conversations.forEach(conversation => {
    //     if (conversation.id === conversationid) {
    //       this.dataService.deleteConvertion(conversation.idFire);
    //     }
    //   });

    // });

    // const conversationId = Math.random().toString(16).slice(2);


    const newConversation = this.dataService.newConversation({
      idFire: '',
      id: 'C' +  course.conversationId,
      name: 'Request to delete ' + course.name + ' subject',
      user1:  this.dataService.currentUser.name,
      user1Id:  this.uidUser,
      user2: '',
      user2Id: '',
      messages:[],
      collage: this.dataService.currentUser.collage,
      department: this.dataService.currentUser.department
    });

    await this.dataService.deleteCourse(course.id);


    await this.navctrl.pop();

    const title = 'Application sent to Faculty';
    const subTitle = '';
    const message = '';
    await this.alert.presentAlert(title, subTitle, message);
  }

}
