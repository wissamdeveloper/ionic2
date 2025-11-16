import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Injectable } from '@angular/core';
import { getAuth } from 'firebase/auth';
// import { AngularFireAuth } from '@angular/fire/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  auth = getAuth();
  user: any;
  constructor(
    private afAuth: AngularFireAuth
  ) {
    // console.log(this.auth.currentUser);
  }

  logoutUser(){
    return new Promise<void>((resolve, reject) => {
      if (this.afAuth.currentUser) {
        this.afAuth.signOut()
          .then(() => {
            resolve();
          }).catch((error) => {
            reject();
          });
      }
    });
  }

}
