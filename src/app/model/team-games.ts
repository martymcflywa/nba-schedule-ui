import {Team} from './json/team';
import {GameBroadcast} from './game-broadcast';

export interface TeamGames {
  team: Team;
  games: GameBroadcast[];
}
