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
    const games = this.flattenGames(scheduleRoot.leagueSchedule.gameDates);
    return games
      .filter(game => this.isRegularSeason(game))
      .reduce((acc, game) => this.groupGameByWeekAndTeam(acc, game), schedule);
  }

  private isRegularSeason(game: Game): boolean {
    return (
      game.weekNumber !== 0 &&
      game.weekName !== 'All-Star' &&
      game.weekName !== 'PlayIn'
    );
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

    schedule = this.pushGameBroadcast(schedule, weekName, game.homeTeam, game);
    schedule = this.pushGameBroadcast(schedule, weekName, game.awayTeam, game);

    return schedule;
  }

  private pushGameBroadcast(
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
    // todo add special case for raptors

    let broadcaster =
      team === game.homeTeam
        ? game.broadcasters.homeTvBroadcasters[0]
        : game.broadcasters.awayTvBroadcasters[0];
    if (!broadcaster) {
      broadcaster = game.broadcasters.nationalTvBroadcasters[0];
    }

    const gameBroadcast = {
      broadcastDateTime: game.gameDateTimeUTC,
      broadcaster: broadcaster,
    };
    schedule[weekName][teamKey].games.push(gameBroadcast);
    return schedule;
  }
}
