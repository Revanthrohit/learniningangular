import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class FarmerService {

  private api = 'http://localhost:5007/api/farmers';

  constructor(private http: HttpClient) {}

  getFarmers() {
    return this.http.get(this.api);
  }

  addFarmer(data: any) {
    return this.http.post(this.api, data);
  }
}
