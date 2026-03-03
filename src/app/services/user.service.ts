import {Injectable} from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/user';

@Injectable({
    providedIn: 'root'
})
export class UserService {
    // user information 
    private userData: User = {
        name: 'Ahmad Wahidi',
        age: 20,
        email: 'myemailaddress@gmail.com',
        role: 'Student',
        bio: 'I build clean, practical apps that solve real problems—mixing code, design, and business thinking. I enjoy turning ideas into simple products, learning fast, and improving every version.',
        isOnline: false,
        profilePicture: 'assets/ahmad-profile.png'
    };
    // remember and update user information if changes made
private userSubject = new BehaviorSubject<User> ( this.userData);
user$ = this.userSubject.asObservable();

toggleStatus() {
    this.userData.isOnline = !this.userData.isOnline;
    this.userSubject.next({...this.userData});
}

// edit bio is a new string, if new bio string entered - update it. 
updateBio(newBio: string){
    this.userData.bio = newBio;
    this.userSubject.next({...this.userData});

}

}