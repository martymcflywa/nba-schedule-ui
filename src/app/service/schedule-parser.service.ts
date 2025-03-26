import {Injectable} from '@angular/core';
import {Game} from '../model/json/game';
import {parseISO} from 'date-fns';
import {GameDate} from '../model/json/game-date';
import {LeagueSchedule} from '../model/json/league-schedule';
import {ScheduleRoot} from '../model/json/schedule-root';

@Injectable({
  providedIn: 'root',
})
export class ScheduleParserService {
  parseScheduleRoot(json: any): ScheduleRoot {
    // const obj = JSON.parse(json);
    console.log(json);
    return {
      ...json,
      leagueSchedule: this.parseLeagueSchedule(json.leagueSchedule),
    };
  }

  parseLeagueSchedule(obj: any): LeagueSchedule {
    return {
      ...obj,
      gameDates: obj.gameDates.map((gameDate: any) =>
        this.parseGameDate(gameDate),
      ),
    };
  }

  parseGameDate(obj: any): GameDate {
    console.log(obj);
    return {
      date: new Date(obj.gameDate),
      games: obj.games.map((game: any) => this.parseGame(game)),
    };
  }

  parseGame(obj: any): Game {
    return {
      ...obj,
      gameDateEst: this.parseDateTime('gameDateEst', obj.gameDateEst),
      gameTimeEst: this.parseDateTime('gameTimeEst', obj.gameTimeEst),
      gameDateTimeEst: this.parseDateTime(
        'gameDateTimeEst',
        obj.gameDateTimeEst,
      ),
      gameDateUTC: this.parseDateTime('gameDateUTC', obj.gameDateUTC),
      gameTimeUTC: this.parseDateTime('gameTimeUTC', obj.gameTimeUTC),
      gameDateTimeUTC: this.parseDateTime(
        'gameDateTimeUTC',
        obj.gameDateTimeUTC,
      ),
      awayTeamTime: this.parseDateTime('awayTeamTime', obj.awayTeamTime),
      homeTeamTime: this.parseDateTime('homeTeamTime', obj.homeTeamTime),
    };
  }

  private parseDateTime(name: string, dateTimeString?: string): Date {
    if (!dateTimeString) {
      throw new Error(`${name} is required`);
    }
    const value = parseISO(dateTimeString);
    if (isNaN(value.getTime())) {
      throw new Error(`${name} is invalid`);
    }
    return value;
  }
}
