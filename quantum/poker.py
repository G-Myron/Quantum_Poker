import random

RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
SUITS = ['♠', '♥', '♦', '♣']
HIDDEN = '??'

class Card:
    def __init__(self, rank, suit):
        self.rank = rank
        self.suit = suit

    def __repr__(self):
        return f"{self.rank}{self.suit}"

    def view(self, visible=True):
        return str(self) if visible else HIDDEN

class Deck:
    def __init__(self):
        self.cards = [Card(rank, suit) for suit in SUITS for rank in RANKS]

    def __len__(self):
        return len(self.cards)

    def shuffle(self):
        random.shuffle(self.cards)

    def deal(self):
        return self.cards.pop() if self.cards else None


class Hand:
    def __init__(self):
        self.cards = []

    def add_card(self, card):
        self.cards.append(card)

    def __repr__(self):
        return ', '.join(str(card) for card in self.cards)

class Table(Hand):
    def __init__(self):
        super().__init__()

    def __repr__(self):
        return f"Table: {super().__repr__()}"

class Player(Hand):
    def __init__(self, name):
        super().__init__()
        self.name = name

    def __repr__(self):
        return f"{self.name}: {super().__repr__()}"


class PokerGame:
    def __init__(self, deck=None):
        self.deck = Deck() if deck is None else deck
        self.deck.shuffle()
        self.table = Table()
        self.players:list[Player] = []

    def add_player(self, player):
        self.players.append(player)

    def deal_hands(self, hand_size=2):
        for player in self.players:
            for _ in range(hand_size):
                player.add_card(self.deck.deal())
        self.deal_table()

    def deal_table(self, table_size=5):
        for _ in range(table_size):
            self.table.add_card(self.deck.deal())

    def view_for(self, viewer=None):
        players = {}
        for player in self.players:
            visible = player == viewer
            player = [
                card.view(visible) for card in player.cards
            ]
        return {
            "viewer": viewer,
            "table": [card.view(False) for card in self.table.cards],
            "players": players,
        }



# Example
game = PokerGame()

game.add_player(Player("Alice"))
game.add_player(Player("Bober"))
game.add_player(Player("Carlo"))

game.deal_hands()
print(f"Remaining cards: {len(game.deck)}")
for player in game.players:
    print(f"[{player.name}'s view] {game.view_for(player)}")
print(f"[Spectator view] {game.view_for()}")
