import { Course } from './../../models/courses.interface';
import { NavController } from '@ionic/angular';
import { AlertsService } from './../../services/alerts.service';
import { TodoService } from './../../services/todo.service';
import { Component, OnInit } from '@angular/core';

import { NavigationExtras, Router } from '@angular/router';

@Component({
  selector: 'app-subject',
  templateUrl: './subject.page.html',
  styleUrls: ['./subject.page.scss'],
})
export class SubjectPage implements OnInit {

  courses = [];

  constructor(
    private dataService: TodoService,
    private alert: AlertsService,
    private navctrl: NavController,
    private router: Router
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
  }

  async udpadeCourse(course) {
    const navigationExtras: NavigationExtras = {
      state: {
        course
      }
    };
    this.router.navigateByUrl('/assigntask', navigationExtras);
  }

  // async deleteCourse(course: Course) {
  //   const conversationid = course.conversationId;
  //   await this.dataService.getConversations().subscribe(async conversations => {
  //     conversations.forEach(conversation => {
  //       if (conversation.id === conversationid) {
  //         this.dataService.deleteConvertion(conversation.idFire);
  //       }
  //     });

  //   });

  //   await this.dataService.deleteCourse(course.id);


  //   await this.navctrl.pop();

  //   const title = 'Course deleted successfully.';
  //   const subTitle = '';
  //   const message = 'the <b>' + course.name + '</b> course was removed from your course list';
  //   await this.alert.presentAlert(title, subTitle, message);
  // }

}
