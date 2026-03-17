const players = [
    "Messi - Forward - 30",
    "Ronaldo - Forward - 28",
    "Neymar - Forward - 20",
    "De Bruyne - Midfielder - 10",
    "Kante - Midfielder - 5",
    "Van Dijk - Defender - 6",
    "Alisson - Goalkeeper - 0"
];
const getReversedNames = (players) => {
    return players
        .map(player => {
            const [name] = player.split(" - ");
            return name;
        })
        .reverse();
};
console.log(getReversedNames(players));