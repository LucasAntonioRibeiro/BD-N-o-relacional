
use 

db.pokemon.insertMany([
  {
    nome: "Pikachu",
    tipo: ["Eletrico"],
    nivel: 25,
    hp: 80,
    ataque: 55,
    lendario: false,
    regiao: "Kanto"
  },
  {
    nome: "Charizard",
    tipo: ["Fogo", "Voador"],
    nivel: 50,
    hp: 150,
    ataque: 120,
    lendario: false,
    regiao: "Kanto"
  },
  {
    nome: "Bulbasaur",
    tipo: ["Planta", "Veneno"],
    nivel: 15,
    hp: 60,
    ataque: 35,
    lendario: false,
    regiao: "Kanto"
  },
  {
    nome: "Squirtle",
    tipo: ["Agua"],
    nivel: 18,
    hp: 65,
    ataque: 40,
    lendario: false,
    regiao: "Kanto"
  },
  {
    nome: "Mewtwo",
    tipo: ["Psiquico"],
    nivel: 70,
    hp: 180,
    ataque: 150,
    lendario: true,
    regiao: "Kanto"
  },
  {
    nome: "Gengar",
    tipo: ["Fantasma", "Veneno"],
    nivel: 42,
    hp: 110,
    ataque: 95,
    lendario: false,
    regiao: "Kanto"
  },
  {
    nome: "Lucario",
    tipo: ["Lutador", "Aco"],
    nivel: 45,
    hp: 120,
    ataque: 130,
    lendario: false,
    regiao: "Sinnoh"
  },
  {
    nome: "Rayquaza",
    tipo: ["Dragao", "Voador"],
    nivel: 80,
    hp: 200,
    ataque: 170,
    lendario: true,
    regiao: "Hoenn"
  },
  {
    nome: "Eevee",
    tipo: ["Normal"],
    nivel: 12,
    hp: 50,
    ataque: 30,
    lendario: false,
    regiao: "Kanto"
  },
  {
    nome: "Greninja",
    tipo: ["Agua", "Sombrio"],
    nivel: 48,
    hp: 125,
    ataque: 115,
    lendario: false,
    regiao: "Kalos"
  }
]);



db.treinadores.insertMany([
  {
    nome: "Ash",
    regiao: "Kanto",
    idade: 10,
    insignias: 8,
    equipe: ["Pikachu", "Charizard", "Bulbasaur"]
  },
  {
    nome: "Misty",
    regiao: "Kanto",
    idade: 12,
    insignias: 5,
    equipe: ["Starmie", "Psyduck", "Togepi"]
  },
  {
    nome: "Brock",
    regiao: "Kanto",
    idade: 15,
    insignias: 6,
    equipe: ["Onix", "Geodude", "Vulpix"]
  },
  {
    nome: "Gary",
    regiao: "Kanto",
    idade: 11,
    insignias: 10,
    equipe: ["Blastoise", "Arcanine", "Umbreon"]
  },
  {
    nome: "May",
    regiao: "Hoenn",
    idade: 10,
    insignias: 4,
    equipe: ["Blaziken", "Beautifly", "Skitty"]
  },
  {
    nome: "Dawn",
    regiao: "Sinnoh",
    idade: 10,
    insignias: 5,
    equipe: ["Piplup", "Buneary", "Pachirisu"]
  },
  {
    nome: "Serena",
    regiao: "Kalos",
    idade: 10,
    insignias: 3,
    equipe: ["Delphox", "Pancham", "Sylveon"]
  },
  {
    nome: "Red",
    regiao: "Kanto",
    idade: 16,
    insignias: 8,
    equipe: ["Pikachu", "Snorlax", "Venusaur"]
  },
  {
    nome: "Leon",
    regiao: "Galar",
    idade: 20,
    insignias: 8,
    equipe: ["Charizard", "Dragapult", "Aegislash"]
  },
  {
    nome: "Cynthia",
    regiao: "Sinnoh",
    idade: 25,
    insignias: 8,
    equipe: ["Garchomp", "Lucario", "Spiritomb"]
  }
]);

// 1 - Fazer o backup
mongodump --db pokemon_db --out "C:\Users\Pichau\Desktop\Backups\backup_pokemon"

// 2 - Fazer a exclusão do banco de dados
db.dropDatabase()

show dbs

// 3 - Restaurar o banco usando o backup
mongorestore "C:\Users\Pichau\Desktop\Backups\backup_pokemon"

// 4 - Verificar se o restore funcionou
use pokemon_db

db.pokemon.countDocuments()
db.treinadores.countDocuments()