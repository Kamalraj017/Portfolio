import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import emailjs from 'emailjs-com';
import { ContactForm } from './contact-form.model';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {

  form: ContactForm = {
    name: '',
    email: '',
    phone: '',
    message: '',
    comments: '',
  };

  send() {
    console.log('Sending form data:', this.form);

    emailjs.send(
      'service_y9sj875',      // Service ID
      'template_fbc9uue',     // Template ID
      { ...this.form },       // Template parameters
      'ILRZ8ZKmFWHzrHk2r'     // Public Key
    )
    .then(() => {
      console.log('Email sent successfully!');
    })
    .catch((error) => {
      console.error('Email send failed:', error);
    });
  }
}
