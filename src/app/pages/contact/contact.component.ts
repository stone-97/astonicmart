import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  successMessage: string = '';

  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Form Data:', form.value);

      // Show success message
      this.successMessage = 'Your message has been sent successfully! ✅';

      // Reset form after submission
      form.resetForm();

      // Hide success message after 5 seconds
      setTimeout(() => {
        this.successMessage = '';
      }, 5000);
    }
  }
}
