import {Broadcasters} from './broadcasters';
import {Team} from './team';

export interface Game {
  gameId: string;
  gameCode: string;
  gameStatus: number;
  gameStatusText: 'Final' | string; // Specific literal for known values
  gameSequence: number;
  gameDateEst: Date;
  gameTimeEst: Date;
  gameDateTimeEst: Date;
  gameDateUTC: Date;
  gameTimeUTC: Date;
  gameDateTimeUTC: Date;
  awayTeamTime: Date;
  homeTeamTime: Date;
  day: string;
  monthNum: number;
  weekNumber: number;
  weekName: string;
  ifNecessary: boolean;
  seriesGameNumber: string;
  gameLabel: string;
  gameSubLabel: string;
  seriesText: string;
  arenaName: string;
  arenaState: string;
  arenaCity: string;
  postponedStatus: string;
  branchLink: string;
  gameSubtype: string;
  isNeutral: boolean;
  broadcasters: Broadcasters;
  homeTeam: Team;
  awayTeam: Team;
}
