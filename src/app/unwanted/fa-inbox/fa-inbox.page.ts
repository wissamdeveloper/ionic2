import { getAuth } from '@angular/fire/auth';
import { Conversation } from './../models/conversation.interfaces';
import { Router, NavigationExtras } from '@angular/router';
import { TodoService } from './../services/todo.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-fa-inbox',
  templateUrl: './fa-inbox.page.html',
  styleUrls: ['./fa-inbox.page.scss'],
})
export class FaInboxPage implements OnInit {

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
    const listConversationsByStudent = [];
    this.dataServices.getConversations().subscribe(res => {
      res.forEach(conversation => {
        if (conversation.user2 === this.uidUser ||
          conversation.collage === this.currentUser.collage && conversation.department === this.currentUser.department) {
          listConversationsByStudent.push(conversation);
        }
      });
      this.conversations = listConversationsByStudent;
    });
  }

  ngOnInit() {
    this.currentUser = this.dataServices.currentUser;
  }

  openChat(conversationId){
    const navigationExtras: NavigationExtras = {
      state: {
        conversationId
      }
    };
    this.router.navigateByUrl('/message', navigationExtras);
  }
}
