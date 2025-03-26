import {TestBed} from '@angular/core/testing';
import {ScheduleParserService} from './schedule-parser.service';
import {parseISO} from 'date-fns';

describe('ScheduleParserService', () => {
  let service: ScheduleParserService;

  // Sample valid game JSON
  const validGameJson = JSON.stringify({
    gameId: '0012400001',
    gameDateEst: '2024-10-04T00:00:00Z',
    gameTimeEst: '1900-01-01T12:00:00Z',
    gameDateTimeEst: '2024-10-04T12:00:00Z',
    gameDateUTC: '2024-10-04T04:00:00Z',
    gameTimeUTC: '1900-01-01T16:00:00Z',
    gameDateTimeUTC: '2024-10-04T16:00:00Z',
    awayTeamTime: '2024-10-04T12:00:00Z',
    homeTeamTime: '2024-10-04T10:00:00Z',
    homeTeam: {
      teamId: 1610612743,
      teamName: 'Nuggets',
    },
    awayTeam: {
      teamId: 1610612738,
      teamName: 'Celtics',
    },
    broadcasters: {
      nationalTvBroadcasters: [],
    },
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ScheduleParserService],
    });
    service = TestBed.inject(ScheduleParserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('parseGame', () => {
    it('should correctly parse valid game JSON', () => {
      const result = service.parseGame(validGameJson);

      // Verify basic fields
      expect(result.gameId).toBe('0012400001');

      // Verify date parsing
      expect(result.gameDateEst).toEqual(parseISO('2024-10-04T00:00:00Z'));
      expect(result.gameTimeEst).toEqual(parseISO('1900-01-01T12:00:00Z'));
      expect(result.gameDateTimeUTC).toEqual(parseISO('2024-10-04T16:00:00Z'));

      // Verify nested objects
      expect(result.homeTeam.teamName).toBe('Nuggets');
      expect(result.awayTeam.teamName).toBe('Celtics');
      expect(result.broadcasters.nationalTvBroadcasters).toEqual([]);
    });

    it('should throw SyntaxError for malformed JSON', () => {
      const malformedJson = '{ "gameId": "001, }';
      expect(() => service.parseGame(malformedJson)).toThrowError(SyntaxError);
    });

    it('should maintain all original properties', () => {
      const jsonWithExtraProps = JSON.stringify({
        ...JSON.parse(validGameJson),
        extraField: 'test value',
        homeTeam: {
          ...JSON.parse(validGameJson).homeTeam,
          extraTeamField: 'team value',
        },
      });

      const result = service.parseGame(jsonWithExtraProps);
      expect((result as any).extraField).toBe('test value');
      expect((result as any).homeTeam.extraTeamField).toBe('team value');
    });

    it('should handle minimum required fields', () => {
      const minimalJson = JSON.stringify({
        gameId: '0012400001',
        gameDateEst: '2024-10-04T00:00:00Z',
        gameTimeEst: '1900-01-01T12:00:00Z',
        gameDateTimeEst: '2024-10-04T12:00:00Z',
        gameDateUTC: '2024-10-04T04:00:00Z',
        gameTimeUTC: '1900-01-01T16:00:00Z',
        gameDateTimeUTC: '2024-10-04T16:00:00Z',
        awayTeamTime: '2024-10-04T12:00:00Z',
        homeTeamTime: '2024-10-04T10:00:00Z',
        homeTeam: {teamId: 1},
        awayTeam: {teamId: 2},
        broadcasters: {},
      });

      expect(() => service.parseGame(minimalJson)).not.toThrow();
    });

    describe('date field validation', () => {
      it('should throw error when required date field is missing', () => {
        const missingDateJson = JSON.stringify({
          ...JSON.parse(validGameJson),
          gameDateEst: undefined,
        });

        expect(() => service.parseGame(missingDateJson)).toThrowError(
          /gameDateEst/,
        );
      });

      it('should throw error when date field is invalid', () => {
        const invalidDateJson = JSON.stringify({
          ...JSON.parse(validGameJson),
          gameDateEst: 'not-a-valid-date',
        });

        expect(() => service.parseGame(invalidDateJson)).toThrowError();
      });

      it('should handle edge case dates correctly', () => {
        const edgeCaseJson = JSON.stringify({
          ...JSON.parse(validGameJson),
          gameDateEst: '0001-01-01T00:00:00Z', // Minimum date
          gameDateTimeUTC: '9999-12-31T23:59:59Z', // Maximum practical date
        });

        const result = service.parseGame(edgeCaseJson);
        expect(result.gameDateEst).toEqual(parseISO('0001-01-01T00:00:00Z'));
        expect(result.gameDateTimeUTC).toEqual(
          parseISO('9999-12-31T23:59:59Z'),
        );
      });
    });

    describe('error messages', () => {
      it('should include field name in error message when date parsing fails', () => {
        const invalidDateJson = JSON.stringify({
          ...JSON.parse(validGameJson),
          gameTimeEst: 'invalid-time',
        });

        expect(() => service.parseGame(invalidDateJson)).toThrowError(
          /gameTimeEst/,
        );
      });
    });
  });
});
