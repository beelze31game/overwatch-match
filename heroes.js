const HEROES = [
  {
    "key": "ana",
    "name": "Ana",
    "role": "support",
    "portrait": "assets/heroes/ana.png"
  },
  {
    "key": "anran",
    "name": "Anran",
    "role": "damage",
    "portrait": "assets/heroes/anran.png"
  },
  {
    "key": "ashe",
    "name": "Ashe",
    "role": "damage",
    "portrait": "assets/heroes/ashe.png"
  },
  {
    "key": "baptiste",
    "name": "Baptiste",
    "role": "support",
    "portrait": "assets/heroes/baptiste.png"
  },
  {
    "key": "bastion",
    "name": "Bastion",
    "role": "damage",
    "portrait": "assets/heroes/bastion.png"
  },
  {
    "key": "brigitte",
    "name": "Brigitte",
    "role": "support",
    "portrait": "assets/heroes/brigitte.png"
  },
  {
    "key": "cassidy",
    "name": "Cassidy",
    "role": "damage",
    "portrait": "assets/heroes/cassidy.png"
  },
  {
    "key": "dmon",
    "name": "D.Mon",
    "role": "tank",
    "portrait": "assets/heroes/dmon.png"
  },
  {
    "key": "doctrine",
    "name": "Doctrine",
    "role": "support",
    "portrait": "assets/heroes/doctrine.png"
  },
  {
    "key": "domina",
    "name": "Domina",
    "role": "tank",
    "portrait": "assets/heroes/domina.png"
  },
  {
    "key": "doomfist",
    "name": "Doomfist",
    "role": "tank",
    "portrait": "assets/heroes/doomfist.png"
  },
  {
    "key": "dva",
    "name": "D.Va",
    "role": "tank",
    "portrait": "assets/heroes/dva.png"
  },
  {
    "key": "echo",
    "name": "Echo",
    "role": "damage",
    "portrait": "assets/heroes/echo.png"
  },
  {
    "key": "emre",
    "name": "Emre",
    "role": "damage",
    "portrait": "assets/heroes/emre.png"
  },
  {
    "key": "freja",
    "name": "Freja",
    "role": "damage",
    "portrait": "assets/heroes/freja.png"
  },
  {
    "key": "genji",
    "name": "Genji",
    "role": "damage",
    "portrait": "assets/heroes/genji.png"
  },
  {
    "key": "hanzo",
    "name": "Hanzo",
    "role": "damage",
    "portrait": "assets/heroes/hanzo.png"
  },
  {
    "key": "hazard",
    "name": "Hazard",
    "role": "tank",
    "portrait": "assets/heroes/hazard.png"
  },
  {
    "key": "hudson",
    "name": "Hudson",
    "role": "damage",
    "portrait": "assets/heroes/hudson.png"
  },
  {
    "key": "illari",
    "name": "Illari",
    "role": "support",
    "portrait": "assets/heroes/illari.png"
  },
  {
    "key": "jetpack-cat",
    "name": "Jetpack Cat",
    "role": "support",
    "portrait": "assets/heroes/jetpack-cat.png"
  },
  {
    "key": "junker-queen",
    "name": "Junker Queen",
    "role": "tank",
    "portrait": "assets/heroes/junker-queen.png"
  },
  {
    "key": "junkrat",
    "name": "Junkrat",
    "role": "damage",
    "portrait": "assets/heroes/junkrat.png"
  },
  {
    "key": "juno",
    "name": "Juno",
    "role": "support",
    "portrait": "assets/heroes/juno.png"
  },
  {
    "key": "kiriko",
    "name": "Kiriko",
    "role": "support",
    "portrait": "assets/heroes/kiriko.png"
  },
  {
    "key": "lifeweaver",
    "name": "Lifeweaver",
    "role": "support",
    "portrait": "assets/heroes/lifeweaver.png"
  },
  {
    "key": "lucio",
    "name": "Lúcio",
    "role": "support",
    "portrait": "assets/heroes/lucio.png"
  },
  {
    "key": "mauga",
    "name": "Mauga",
    "role": "tank",
    "portrait": "assets/heroes/mauga.png"
  },
  {
    "key": "mei",
    "name": "Mei",
    "role": "damage",
    "portrait": "assets/heroes/mei.png"
  },
  {
    "key": "mercy",
    "name": "Mercy",
    "role": "support",
    "portrait": "assets/heroes/mercy.png"
  },
  {
    "key": "mizuki",
    "name": "Mizuki",
    "role": "support",
    "portrait": "assets/heroes/mizuki.png"
  },
  {
    "key": "moira",
    "name": "Moira",
    "role": "support",
    "portrait": "assets/heroes/moira.png"
  },
  {
    "key": "orisa",
    "name": "Orisa",
    "role": "tank",
    "portrait": "assets/heroes/orisa.png"
  },
  {
    "key": "pharah",
    "name": "Pharah",
    "role": "damage",
    "portrait": "assets/heroes/pharah.png"
  },
  {
    "key": "ramattra",
    "name": "Ramattra",
    "role": "tank",
    "portrait": "assets/heroes/ramattra.png"
  },
  {
    "key": "reaper",
    "name": "Reaper",
    "role": "damage",
    "portrait": "assets/heroes/reaper.png"
  },
  {
    "key": "reinhardt",
    "name": "Reinhardt",
    "role": "tank",
    "portrait": "assets/heroes/reinhardt.png"
  },
  {
    "key": "roadhog",
    "name": "Roadhog",
    "role": "tank",
    "portrait": "assets/heroes/roadhog.png"
  },
  {
    "key": "shion",
    "name": "Shion",
    "role": "damage",
    "portrait": "assets/heroes/shion.png"
  },
  {
    "key": "sierra",
    "name": "Sierra",
    "role": "damage",
    "portrait": "assets/heroes/sierra.png"
  },
  {
    "key": "sigma",
    "name": "Sigma",
    "role": "tank",
    "portrait": "assets/heroes/sigma.png"
  },
  {
    "key": "sojourn",
    "name": "Sojourn",
    "role": "damage",
    "portrait": "assets/heroes/sojourn.png"
  },
  {
    "key": "soldier-76",
    "name": "Soldier: 76",
    "role": "damage",
    "portrait": "assets/heroes/soldier-76.png"
  },
  {
    "key": "sombra",
    "name": "Sombra",
    "role": "support",
    "portrait": "assets/heroes/sombra.png"
  },
  {
    "key": "symmetra",
    "name": "Symmetra",
    "role": "damage",
    "portrait": "assets/heroes/symmetra.png"
  },
  {
    "key": "torbjorn",
    "name": "Torbjörn",
    "role": "damage",
    "portrait": "assets/heroes/torbjorn.png"
  },
  {
    "key": "tracer",
    "name": "Tracer",
    "role": "damage",
    "portrait": "assets/heroes/tracer.png"
  },
  {
    "key": "vendetta",
    "name": "Vendetta",
    "role": "damage",
    "portrait": "assets/heroes/vendetta.png"
  },
  {
    "key": "venture",
    "name": "Venture",
    "role": "damage",
    "portrait": "assets/heroes/venture.png"
  },
  {
    "key": "widowmaker",
    "name": "Widowmaker",
    "role": "damage",
    "portrait": "assets/heroes/widowmaker.png"
  },
  {
    "key": "winston",
    "name": "Winston",
    "role": "tank",
    "portrait": "assets/heroes/winston.png"
  },
  {
    "key": "wrecking-ball",
    "name": "Wrecking Ball",
    "role": "tank",
    "portrait": "assets/heroes/wrecking-ball.png"
  },
  {
    "key": "wuyang",
    "name": "Wuyang",
    "role": "support",
    "portrait": "assets/heroes/wuyang.png"
  },
  {
    "key": "zarya",
    "name": "Zarya",
    "role": "tank",
    "portrait": "assets/heroes/zarya.png"
  },
  {
    "key": "zenyatta",
    "name": "Zenyatta",
    "role": "support",
    "portrait": "assets/heroes/zenyatta.png"
  }
];
