import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,   
  imports: [],  // لو محتاجة RouterOutlet أو أي كومبوننت تاني حطيهم هنا
  templateUrl: './login.html',
  styleUrls: ['./login.scss']  // ⚠️ صححت من styleUrl لـ styleUrls
})
export class LoginComponent {}
