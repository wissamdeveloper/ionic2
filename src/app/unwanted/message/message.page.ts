import { NavController } from '@ionic/angular';
import { TodoService } from './../services/todo.service';
import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Conversation } from '../models/conversation.interfaces';
import { User } from '../models/user.interface';
import { getAuth } from 'firebase/auth';

@Component({
  selector: 'app-message',
  templateUrl: './message.page.html',
  styleUrls: ['./message.page.scss'],
})
export class MessagePage implements OnInit {

  uidUser = getAuth().currentUser.uid;

  data: any;
  conversationId: string;
  conversation: Conversation;
  student: any;
  user2: any;
  currentUser: User;

  newMessage: string;

  constructor(
    private router: Router,
    private dataServices: TodoService,
    private navctrl: NavController
  ) {
    if (this.router.getCurrentNavigation().extras.state) {
      this.data = this.router.getCurrentNavigation().extras.state;
      this.conversationId = this.data.conversationId;
      // console.log('idConversation: ', this.conversationId);
    }
  }

  async ngOnInit() {
    this.currentUser = await this.dataServices.currentUser;
    // get conversation
    await this.dataServices.getConversations().subscribe(async conversations => {

      conversations.forEach(conversation => {

        if (conversation.id.toString() === this.conversationId.toString()) {
          this.conversation = conversation;
        }
      });
      // ----- user2 is a profesor
      if (this.currentUser.engineering === 'Faculty') {
        this.user2 = await this.currentUser;
      } else if (this.conversation.user2) {
        await this.dataServices.getUser(this.conversation.user2Id).subscribe(res => {
          this.user2 = res;
        });
      }
      // //get student
      if (this.currentUser.engineering === 'Student') {
        this.student = await this.currentUser;
      } else {
        await this.dataServices.getUser(this.conversation.user1Id).subscribe(res => {
          this.student = res;
        });
      }

    });
  }

  async sendMessage(){
    if(!this.newMessage){
      return;
    }

    if(this.currentUser.engineering === 'Faculty'){
      this.conversation.user2 = this.currentUser.name;
      this.conversation.user2Id = this.uidUser;
    }

    const date = `${new Date().getUTCDate()}/${new Date().getUTCDay()}/${new Date().getUTCFullYear()}`;
    const hour = `${new Date().getUTCHours()}:${new Date().getUTCMinutes()}:${new Date().getUTCSeconds()} `;
    this.conversation.messages.push({
      content: this.newMessage,
      date: hour + ' ' + date,
      user:this.currentUser.name,
    });


    await this.dataServices.updateConvertion(this.conversation);
    this.newMessage = '';
  }

  backtoInbox(){
    const url = this.currentUser.engineering === 'Student' ? '/tabs/myrequest' : '/fatabs/home';
    this.navctrl.navigateForward(url);
  }
}
