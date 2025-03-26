import {Component, inject, OnInit} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {ScheduleBuilderService} from './service/schedule-builder.service';
import {NbaApiService} from './service/nba-api.service';
import {NbaBroadcastSchedule} from './model/nba-broadcast-schedule';
import {Observable, tap} from 'rxjs';
import {AsyncPipe, NgIf} from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NgIf, AsyncPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'nba-schedule';
  nbaApi = inject(NbaApiService);

  get nbaSchedule$(): Observable<NbaBroadcastSchedule> {
    return this.nbaApi.nbaSchedule$.pipe(
      tap(schedule => console.log(schedule)),
    );
  }
}
