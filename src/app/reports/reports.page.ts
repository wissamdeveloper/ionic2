import { Router, NavigationExtras } from '@angular/router';
import { TodoService } from './../services/todo.service';
import { Component, OnInit } from '@angular/core';
import { Conversation } from '../models/conversation.interfaces';
import { getAuth } from 'firebase/auth';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.page.html',
  styleUrls: ['./reports.page.scss'],
})
export class ReportPage implements OnInit {

  uidUser = getAuth().currentUser.uid;

  currentUser: any;
  conversations = [];


  constructor(
    private dataServices: TodoService,
    private router: Router,
  ) { }

  ionViewWillLeave() {
    this.conversations = [];
  }

  ionViewWillEnter() {
    this.conversations = [];

    const listConversationsByStudent = [];
    this.dataServices.getConversations().subscribe(res => {
      res.forEach(conversation => {
        if (conversation.user1Id === this.uidUser) {
          listConversationsByStudent.push(conversation);
        }
      });
      this.conversations = listConversationsByStudent;
    });
  }

  ngOnInit() {
    this.currentUser = this.dataServices.currentUser;
  }




}

