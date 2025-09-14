import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { TripGetResponse } from '../../model/trip_get_res';
import { CommonModule } from '@angular/common';
import { MatInput, MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Trip } from '../../services/api/trip';

@Component({
  selector: 'app-call-api',
  imports: [HttpClientModule, CommonModule,MatFormFieldModule, MatInputModule, MatInput],
  templateUrl: './call-api.html',
  styleUrl: './call-api.css'
})
export class CallApiComponent {
  constants: any;
  constructor(private http: HttpClient, private tripService : Trip) {}
  trips: TripGetResponse[] = [];
  async callApi() {
    // const url = 'http://localhost/tripbooking/trip';
    // const url = 'http://10.255.101.19:3000/trip';
    // let data = await lastValueFrom(this.http.get(url));

    // this.trips = data as TripGetResponse[];
    
    this.trips = await this.tripService.getTrip();

    // console.log(data);
    
    console.log(this.trips);
    console.log(this.trips[0].name);
    console.log('Call Completed');
  }

  async findOne(input: HTMLInputElement) {
    // console.log(input.value);
    // const url = `http://10.255.101.19:3000/trip/${input.value}`;
    // let data = await lastValueFrom(this.http.get(url));
    // this.trips = [data as TripGetResponse];
    
    this.trips = [await this.tripService.
	    getOneTrip(+input.value) as TripGetResponse];
      
    console.log(this.trips);
    console.log(this.trips[0].name);
    console.log('Call Completed');
  }

   async findName(input: HTMLInputElement) {
    console.log(input.value);
    // const url = 'http://localhost:3000/trip';
    // let data = await lastValueFrom(this.http.get(url));
    // const trips = data as TripGetResponse[];
    
    const trips = await this.tripService.getTripByName(input.value);
    this.trips = trips.filter(trip =>
      trip.name.toLowerCase().includes(input.value.toLowerCase())
    );
    console.log(this.trips);
    if (this.trips.length > 0) {
      console.log(this.trips[0].name);
    }
    console.log('Call Completed');
  }

  public async addNewTrip(trip: any, options?: any) {
    const url = this.constants.API_ENDPOINT + '/trip';
    const response = await lastValueFrom(
      this.http.post(url, trip)
    );
    return response;
  }

}


