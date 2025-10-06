from django.db import connection
from collections import defaultdict
from team.models import Team
from game.models import Game
from bet.models import Bet
from score.models import Score
from users.models import CustomUser
from userGroupMapping.models import UserGroupMapping
from django.db.models import connection

def run():
    # Alle Spiele mit status = 2 (z. B. abgeschlossen)
    connection.queries.clear()
    finished_games = Game.objects.filter(status=2, bet_evaluated = False)
    print(f"{finished_games.count()} abgeschlossene Spiele gefunden.\n")

    user_group_points = defaultdict(int)



    for finished_game in finished_games:
        # Alle 'Bets' zu den jeweiligen Spielen holen
        bets = Bet.objects.filter(game = finished_game)
        for bet in bets:   
            actual_team1_score = finished_game.team1_score
            actual_team2_score = finished_game.team2_score
            predicted_team1_score = bet.predicted_team1_score
            predicted_team2_score = bet.predicted_team2_score

            # Punktevergabe
            if predicted_team1_score == actual_team1_score and predicted_team2_score == actual_team2_score:
                points = 3  # Exaktes Ergebnis

            ##Differenz der Tore ist richtig, Sprich das spiel ging 2:1 aus, der User hat 3:2 getippt, dann gibt es einen Punkt
            elif (predicted_team1_score - predicted_team2_score) == (actual_team1_score - actual_team2_score):
                points = 1 
    
            else:
                points = 0  # Falsch

            #Punkte für den Benuter in das Dict eintragen
            #Schlüsselpaar aus UserID + Gruppe, da ein User in mehreren Gruppen unterschiedliche Tipps abgibt    
            user_group_points[bet.identity_id_id] += points
        #Spiel als ausgewertet setzen    
        finished_game.bet_evaluated = True
           
    
    print(user_group_points)

    # Alle betroffenen UserGroupMappings laden
    ugms = UserGroupMapping.objects.filter(id__in=user_group_points.keys())
    print("\n")
    print(ugms)

    
    # Score setzen!
    for ugm in ugms:
        ugm.score += user_group_points[ugm.id]


    try:
        #Bulk update
        UserGroupMapping.objects.bulk_update(ugms, ['score'])
        #Bulk update für die Spiele die ausgewertet sind
        Game.objects.bulk_update(finished_games, ['bet_evaluated'])
    except Exception as e:
        print(f"Fehler beim Bulk-Update: {e}")
    



    
    





    

