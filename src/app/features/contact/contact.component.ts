import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contact = {
    name: '',
    email: '',
    message: ''
  };

  onSubmit() {
    console.log('Form submitted:', this.contact);
    alert('Thank you for reaching out! I’ll get back to you soon.');
    this.contact = { name: '', email: '', message: '' };
  }
}
