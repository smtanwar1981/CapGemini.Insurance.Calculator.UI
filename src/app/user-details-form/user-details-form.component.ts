import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { OCCUPATIONS } from '../models/Occupation';
import { OCCUPATION_RATING } from '../models/OccupationRating';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-user-details-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-details-form.component.html',
  styleUrls: ['./user-details-form.component.css']
})
export class UserDetailsForm {
  private fb = inject(FormBuilder);

  occupations = OCCUPATIONS;
  occupationRating = OCCUPATION_RATING;

  premiumCalculatorForm = this.fb.group({
    userFullName: ['', Validators.required],
    userAgeByNextBirthday: [null, [Validators.required, Validators.min(1), Validators.max(120)]],
    userDob: [null, Validators.required],
    userOccupation: ['', Validators.required],
    userDeathSumInsured: [null, [Validators.required, Validators.min(1)]],
  });  

  dobSignal = signal<Date | null>(null);

  userAgeComputed = computed(() => {
    const dobValue = this.dobSignal();
    if (!dobValue) return null;

    const today = new Date();
    let age = today.getFullYear() - dobValue.getFullYear();

    const isBirthdayGone =
      today.getMonth() > dobValue.getMonth() ||
      (today.getMonth() === dobValue.getMonth() && today.getDate() >= dobValue.getDate());

    if (!isBirthdayGone) {
      age -= 1;
    }

    return age + 1;
  });

  get form() {
    return this.premiumCalculatorForm.controls;
  }

  onDobChange(event: Event) {
    const selectedDob = (event.target as HTMLInputElement).value;
    this.dobSignal.set(selectedDob ? new Date(selectedDob) : null);
  }

  onOccupationChange(event: Event) {
    const selected = (event.target as HTMLSelectElement).value;
    this.premiumCalculatorForm.get('userOccupation')?.setValue(selected);
  } 

  onSubmit() {
    if(!this.premiumCalculatorForm.valid)
      this.premiumCalculatorForm.markAllAsTouched();
    else
      console.info('Api call goes here');
  }
}
