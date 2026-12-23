import random

RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
SUITS = ['♠', '♥', '♦', '♣']

class Card:
    def __init__(self, rank, suit):
        self.rank = rank
        self.suit = suit

    def __repr__(self):
        return f"{self.rank}{self.suit}"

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



# Example
game = PokerGame()
player1 = Player("Alice")
player2 = Player("Bober")
player3 = Player("Carlo")

game.add_player(player1)
game.add_player(player2)
game.add_player(player3)
game.deal_hands()
print(f"Remaining cards: {len(game.deck)}")
print(player1)
print(player2)
print(player3)
print(game.table)
