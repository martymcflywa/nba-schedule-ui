import {inject, Injectable} from '@angular/core';
import {map, Observable, of} from 'rxjs';
import {ScheduleRoot} from '../model/json/schedule-root';
import {ScheduleParserService} from './schedule-parser.service';
import {ScheduleBuilderService} from './schedule-builder.service';
import {NbaBroadcastSchedule} from '../model/nba-broadcast-schedule';
import * as scheduleJson from '../../assets/scheduleLeagueV2_1.json';

@Injectable({
  providedIn: 'root',
})
export class NbaApiService {
  private scheduleParser = inject(ScheduleParserService);
  private scheduleBuilder = inject(ScheduleBuilderService);

  get nbaSchedule$(): Observable<NbaBroadcastSchedule> {
    return this.scheduleRoot$.pipe(
      map(root => this.scheduleBuilder.buildSchedule(root)),
    );
  }

  get scheduleRoot$(): Observable<ScheduleRoot> {
    const json = this.jsonFile;
    return of(this.scheduleParser.parseScheduleRoot(json));
  }

  private get jsonFile(): any {
    // const jsonString = fs.readFileSync(
    //   path.resolve('./assets', 'scheduleLeagueV2_1.json'),
    //   'utf8',
    // );
    // return JSON.parse(jsonString);
    return scheduleJson;
  }
}
