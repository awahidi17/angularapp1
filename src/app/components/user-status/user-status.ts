import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

import { UserService } from '../../services/user.service';
import { User } from '../../models/user';

// toggle online/offline status
@Component({
  selector: 'app-user-status',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-status.html',
  styleUrls: ['./user-status.scss'],
})
export class UserStatus {
  user$!: Observable<User>;

  constructor(private userService: UserService) {
    this.user$ = this.userService.user$;
  }

  // Toggle online/offline
  toggle(): void {
    this.userService.toggleStatus();
  }
}
