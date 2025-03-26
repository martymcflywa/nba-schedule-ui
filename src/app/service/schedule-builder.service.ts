import {Injectable} from '@angular/core';
import {NbaBroadcastSchedule} from '../model/nba-broadcast-schedule';
import {Game} from '../model/json/game';
import {Team} from '../model/json/team';
import {ScheduleRoot} from '../model/json/schedule-root';
import {GameDate} from '../model/json/game-date';

@Injectable({
  providedIn: 'root',
})
export class ScheduleBuilderService {
  buildSchedule(scheduleRoot: ScheduleRoot): NbaBroadcastSchedule {
    const schedule = {} as NbaBroadcastSchedule;
    const games = this.flattenGames(
      scheduleRoot.leagueSchedule.gameDates.slice(0, 100),
    );
    return games
      .filter(game => game.weekNumber !== 0)
      .reduce((acc, game) => this.groupGameByWeekAndTeam(acc, game), schedule);
  }

  private flattenGames(gameDates: GameDate[]): Game[] {
    return gameDates.flatMap(gd => gd.games);
  }

  groupGameByWeekAndTeam(
    schedule: NbaBroadcastSchedule,
    game: Game,
  ): NbaBroadcastSchedule {
    const weekName = game.weekName;
    if (!schedule[weekName]) {
      schedule[weekName] = {};
    }

    schedule = this.pushTeamGame(schedule, weekName, game.homeTeam, game);
    schedule = this.pushTeamGame(schedule, weekName, game.awayTeam, game);

    return schedule;
  }

  private pushTeamGame(
    schedule: NbaBroadcastSchedule,
    weekName: string,
    team: Team,
    game: Game,
  ): NbaBroadcastSchedule {
    const teamKey = `${team.teamCity} ${team.teamName}`;
    if (!schedule[weekName][teamKey]) {
      schedule[weekName][teamKey] = {
        team: team,
        games: [],
      };
    }
    schedule[weekName][teamKey].games.push(game);
    return schedule;
  }
}
