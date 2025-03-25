import {Injectable} from '@angular/core';
import {Game} from '../model/game';
import {parseISO} from 'date-fns';

@Injectable({
  providedIn: 'root',
})
export class GameParserService {
  parseGame(json: string): Game {
    const obj = JSON.parse(json);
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
