import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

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

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    const saved = localStorage.getItem('permitData');
    const data = saved ? JSON.parse(saved) : {};

    this.form = this.fb.group({
      permitNo:          [data.permitNo          || 'EE-SC-23-08-0013'],
      dateIssued:        [data.dateIssued        || 'March 25, 2026'],
      serviceCenterName: [data.serviceCenterName || 'PHONE CARE CELLPHONE REPAIR SERVICES'],
      businessAddress:   [data.businessAddress   || 'J & F MALL, Purok-4, Inamnan Grande, Guinobatan, Albay'],
      telephone:         [data.telephone         || '09985463568'],
      faxNo:             [data.faxNo             || 'NONE'],
      secDtiRegNo:       [data.secDtiRegNo       || '2773743'],
      validFrom:         [data.validFrom         || 'August 03, 2025'],
      validTo:           [data.validTo           || 'August 02, 2026'],
      orNo:              [data.orNo              || '1488826'],
      datePaid:          [data.datePaid          || 'March 25, 2026'],
      amount:            [data.amount            || '3150'],
      docStampTax:       [data.docStampTax       || 'Php 30.00'],
      encodedBy:         [data.encodedBy         || 'ED']
    });

    const printAction = localStorage.getItem('printAction');
    if (printAction) {
      localStorage.removeItem('printAction');
      setTimeout(() => {
        if (printAction === 'printData') {
          this.printData();
        } else {
          this.print();
        }
      }, 300);
    }
  }

  edit(): void {
    this.router.navigate(['/edit']);
  }

  save(): void {
    this.isEditing = false;
  }

  reset(): void {
    localStorage.removeItem('permitData');
    this.form.reset({
      permitNo: '', dateIssued: '', serviceCenterName: '',
      businessAddress: '', telephone: '', faxNo: '',
      secDtiRegNo: '', validFrom: '', validTo: '',
      orNo: '', datePaid: '', amount: '', docStampTax: '', encodedBy: ''
    });
  }

  print(): void {
    window.print();
  }

  printData(): void {
    document.body.classList.add('print-data-only');
    window.print();
    document.body.classList.remove('print-data-only');
  }

  exportPDF(): void {
    window.print();
  }

  get f() {
    return this.form.controls;
  }
}
