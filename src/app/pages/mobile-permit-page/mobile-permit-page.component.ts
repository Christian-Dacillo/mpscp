import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-mobile-permit-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './mobile-permit-page.component.html',
  styleUrls: ['./mobile-permit-page.component.scss']
})
export class MobilePermitPageComponent implements OnInit {
  form!: FormGroup;
  isEditing = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      permitNo: ['EE-SC-23-08-0013'],
      dateIssued: ['March 25, 2026'],
      serviceCenterName: ['PHONE CARE CELLPHONE REPAIR SERVICES'],
      businessAddress: ['J & F MALL, Purok-4, Inamnan Grande, Guinobatan, Albay'],
      telephone: ['09985463568'],
      faxNo: ['NONE'],
      secDtiRegNo: ['2773743'],
      validFrom: ['August 03, 2025'],
      validTo: ['August 02, 2026'],
      orNo: ['1488826'],
      datePaid: ['March 25, 2026'],
      amount: ['3150'],
      docStampTax: ['Php 30.00'],
      encodedBy: ['ED']
    });
  }

  edit(): void {
    this.isEditing = true;
  }

  save(): void {
    this.isEditing = false;
  }

  reset(): void {
    this.form.reset({
      permitNo: '',
      dateIssued: '',
      serviceCenterName: '',
      businessAddress: '',
      telephone: '',
      faxNo: '',
      secDtiRegNo: '',
      validFrom: '',
      validTo: '',
      orNo: '',
      datePaid: '',
      amount: '',
      docStampTax: '',
      encodedBy: ''
    });
    this.isEditing = true;
  }

  print(): void {
    window.print();
  }

  exportPDF(): void {
    window.print();
  }

  get f() {
    return this.form.controls;
  }
}
