const squad = [
  ["Nguyen Van A", 10, "FW"],

  ["Tran Van B", 5, "MF"],

  ["Le Van C", 2, "DF"],

  ["Pham Van D", 12, "FW"],

  ["Hoang Van E", 0, "GK"],

  ["Dang Van F", 7, "MF"],
];
// bước 1: Sử dụng map để trả về 1 mảng mới
// bước 2: duyệt qua từng phần tử về đúng định dạng
// chức năng 1 xem danh sách cầu thủ (Nguyễn Văn A - )
const viewListSquad = (squads) => {
  const newSquads = squads.map((element) => {
    console.log("name: ", element[0]);
    console.log("goals: ", element[1]);
    console.log("position: ", element[2]);
    return `${element[0]} (${element[2]}): ${element[1]} bàn thắng`;
  });

  return newSquads;
};
console.log("Danh sách cầu thủ: ", viewListSquad(squads));

const findPlayer = (squads, name) => {
  const resultSearch = squads.find((element) => {
    const playerName = element[0];

    if (playerName.toUpperCase() === name.toUpperCase()) {
      return `${element[0]} (${element[2]}): ${element[1]} bàn tháng`;
    }
  });

  return resultSearch;
};
if (findPlayer(squads, "nguyen van a")) {
  console.log("Kết qua tìm kiếm: ", findPlayer(squads, "nguyen van a"));
} else {
  console.log("Khong tim thay cau thu nay!");
}

const filterPosition = (squads, position) => {
  if (
    position !== "FW" &&
    position !== "MF" &&
    position !== "DF" &&
    position !== "GK"
  ) {
    console.log("Vị trí không hợp lệ");
    return;
  } else {
    return squads.filter((element) => {
      const positionName = element[2];

      return positionName.toUpperCase() === position.toUpperCase();
    });
  }
};

console.log(filterPosition(squads, "FW"));

const totalGoals = (squads) => {
  squads.reduce((previousValue, currentValue) => {
    const goalOfPlayer = currentValue[1];
    return previousValue + goalOfPlayer;
  }, 0);
};

totalGoals(squads);