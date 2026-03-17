let dsCauThu = [];
let dsBanThang = [];
const addPlayer = (name, goal) => {
    name = prompt("Nhập vào tên cầu thủ");
    dsCauThu.push(name);

    goal = Number(prompt("Nhập vào số bàn thắng"));
    dsBanThang.push(goal);

    console.log("Đã thêm cầu thủ.");
};
const showSquad = () => {
    if (dsCauThu.length === 0) {
        console.log("Đội bóng chưa có cầu thủ nào!");
        return;
    }

    for (let i = 0; i < dsCauThu.length; i++) {
        console.log(`${i + 1}. ${dsCauThu[i]} - ${dsBanThang[i]} bàn`);
    }
};
const getTotalGoals = function () {
    let sum = 0;
    for (let i = 0; i < dsBanThang.length; i++) {
        sum += dsBanThang[i];
    }
    return sum;
};
const findMostGoals = () => {
    if (dsBanThang.length === 0) return 0;

    let max = dsBanThang[0];
    for (let i = 1; i < dsBanThang.length; i++) {
        if (dsBanThang[i] > max) {
            max = dsBanThang[i];
        }
    }
    return max;
};
console.log("--- QUẢN LÝ ĐỘI BÓNG ---");
let Choice;

do {
    Choice = prompt(`
1. Nhập cầu thủ mới
2. Xem danh sách đội hình
3. Xem thành tích toàn đội
4. Tìm Vua phá lưới
0. Thoát`);

    switch (Choice) {
        case "1":
            addPlayer();
            break;

        case "2":
            showSquad();
            break;

        case "3":
            let total = getTotalGoals();
            console.log("Tổng số bàn thắng của cả đội:", total);
            break;

        case "4":
            let maxGoals = findMostGoals();
            console.log("Vua phá lưới ghi được:", maxGoals, "bàn");
            break;

        case "0":
            console.log("Thoát chương trình");
            break;

        default:
            console.log("Chỉ chọn từ 0 đến 4");
    }
} while (Choice !== "0");