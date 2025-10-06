from django.db import connection
from collections import defaultdict
from team.models import Team
from game.models import Game

def run():
     # Alle Spiele mit status = 2 (z. B. abgeschlossen)
    finished_games = Game.objects.filter(status=2, bet_evaluated=False)
    print(f"{finished_games.count()} abgeschlossene Spiele gefunden.\n")

    # Set zum Speichern aller betroffenen Teams
    team_points = defaultdict(int)

    evaluated_games = []
    
    for game in finished_games:
            if game.team1_score > game.team2_score:
                team_points[game.team1_id] += 3
            elif game.team1_score == game.team2_score:
                team_points[game.team1_id] += 1
                team_points[game.team2_id] += 1
            else:
                team_points[game.team2_id] += 3
            
            # Spiel als ausgewertet markieren
            game.score_evaluated = True
            evaluated_games.append(game)

    print(team_points)


    teams = Team.objects.filter(id__in=team_points.keys())
    print(teams)
    for team in teams:
        team.points += team_points[team.id]
        
    Team.objects.bulk_update(teams, ['points'])
    Game.objects.bulk_update(evaluated_games, ['score_evaluated'])


    print("Punkte und Spielstatus erfolgreich aktualisiert.")


    #for query in connection.queries:
    #    print(query['sql'])




