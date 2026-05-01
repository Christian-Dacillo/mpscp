import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-permit-edit-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './permit-edit-page.component.html',
  styleUrls: ['./permit-edit-page.component.scss']
})
export class PermitEditPageComponent implements OnInit {
  form!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    const saved = localStorage.getItem('permitData');
    const data = saved ? JSON.parse(saved) : {};

    this.form = this.fb.group({
      permitNo:          [data.permitNo          || ''],
      dateIssued:        [data.dateIssued        || ''],
      serviceCenterName: [data.serviceCenterName || ''],
      businessAddress:   [data.businessAddress   || ''],
      telephone:         [data.telephone         || ''],
      faxNo:             [data.faxNo             || ''],
      secDtiRegNo:       [data.secDtiRegNo       || ''],
      validFrom:         [data.validFrom         || ''],
      validTo:           [data.validTo           || ''],
      orNo:              [data.orNo              || ''],
      datePaid:          [data.datePaid          || ''],
      amount:            [data.amount            || ''],
      docStampTax:       [data.docStampTax       || ''],
      encodedBy:         [data.encodedBy         || '']
    });
  }

  print(): void {
    localStorage.setItem('permitData', JSON.stringify(this.form.value));
    localStorage.setItem('printAction', 'print');
    this.router.navigate(['/']);
  }

  printData(): void {
    localStorage.setItem('permitData', JSON.stringify(this.form.value));
    localStorage.setItem('printAction', 'printData');
    this.router.navigate(['/']);
  }

  submit(): void {
    localStorage.setItem('permitData', JSON.stringify(this.form.value));
    this.router.navigate(['/']);
  }

  cancel(): void {
    this.form.reset({
      permitNo: '', dateIssued: '', serviceCenterName: '',
      businessAddress: '', telephone: '', faxNo: '',
      secDtiRegNo: '', validFrom: '', validTo: '',
      orNo: '', datePaid: '', amount: '', docStampTax: '', encodedBy: ''
    });
  }
}
