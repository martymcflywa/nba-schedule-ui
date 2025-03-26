import {TeamGames} from './team-games';

export interface Week {
  [teamName: string]: TeamGames;
}
