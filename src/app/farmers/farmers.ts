import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { FarmerService } from '../services/farmer';

@Component({
  selector: 'app-farmers',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './farmers.html',
  styleUrl: './farmers.css'
})
export class Farmers implements OnInit {

  farmers: any[] = [];
  form: any;

  constructor(
    private farmerService: FarmerService,
    private fb: FormBuilder
  ) {
    this.form = this.fb.group({
      name: [''],
      village: ['']
    });
  }

  ngOnInit() {
    this.loadFarmers();
  }

  loadFarmers() {
    this.farmerService.getFarmers()
      .subscribe(data => {
        this.farmers = data as any[];
      });
  }

  addFarmer() {
    this.farmerService.addFarmer(this.form.value)
      .subscribe(() => {
        this.form.reset();
        this.loadFarmers();
      });
  }
}
