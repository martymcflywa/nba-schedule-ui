import {Game} from './json/game';
import {Team} from './json/team';

export interface TeamGames {
  team: Team;
  games: Game[];
}
