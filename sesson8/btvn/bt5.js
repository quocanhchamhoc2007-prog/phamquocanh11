const players = [
    "Messi - Forward - 25 - 15",
    "Ronaldo - Forward - 30 - 10",
    "Neymar - Forward - 22 - 16",
    "De Bruyne - Midfielder - 10 - 23",
    "Van Dijk - Defender - 5 - 3",
    "Alisson - Goalkeeper - 0 - 2"
];
const reportTopPerformers = (minPerformance, players) => {
    const filteredPlayers = players
        .map(player => {
            const [name, , goals, assists] = player.split(" - ");
            const performance = Number(goals) + Number(assists);
            return { name, performance };
        })
        .filter(player => player.performance >= minPerformance);

    filteredPlayers
        .map(player => `${player.name}: ${player.performance}`)
        .forEach(line => console.log(line));

    const totalPerformance = filteredPlayers
        .reduce((sum, player) => sum + player.performance, 0);

    console.log(`Tổng hiệu suất: ${totalPerformance}`);

    return totalPerformance;
};