// Formulario: valida los datos sin enviarlos a un servidor.
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

const currentYear = new Date().getFullYear();

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-registration',
  styleUrl: './registration.scss',
  templateUrl: './registration.html',
})
export class Registration {
  private readonly formBuilder = inject(FormBuilder);

  protected readonly currentYear = currentYear;

  protected readonly categories = [
    'Deportivo abierto',
    'Berlina histórica',
    'Gran turismo',
    'Otro clásico',
  ];

  // Agrupa los campos y sus reglas de validación.
  protected readonly registrationForm = this.formBuilder.nonNullable.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^(?=(?:\D*\d){7,})\+?[\d\s().-]{7,20}$/)]],
    make: ['', Validators.required],
    model: ['', Validators.required],
    year: ['', [Validators.required, Validators.min(1885), Validators.max(currentYear)]],
    category: ['', Validators.required],
  });

  protected submitted = false;
  protected confirmed = false;

  // Muestra los errores o confirma la validación en pantalla.
  protected submitRegistration(): void {
    this.submitted = true;
    this.confirmed = false;
    this.registrationForm.markAllAsTouched();

    if (this.registrationForm.invalid) {
      return;
    }

    this.confirmed = true;
  }

  // Quita la confirmación cuando se modifica un campo.
  protected clearConfirmation(): void {
    this.confirmed = false;
  }

  // Enseña el error si se ha tocado el campo o se ha validado el formulario.
  protected showError(field: keyof typeof this.registrationForm.controls): boolean {
    const control = this.registrationForm.controls[field];
    return control.invalid && (control.touched || this.submitted);
  }
}
