let songuyen = Number(prompt("Nhập vào số nguyên n"));
if (songuyen % 2 === 0) {
    console.log(`Số ${songuyen} là số chẵn`);
} else {
    console.log(`Số ${songuyen} là số lẻ`);
}
if (songuyen <= 0) {
    console.log("Giá trị n không hợp lệ để tạo dãy số");
} else {
    for (let i = 1; i <= songuyen; i++) {
        console.log(i);
    }
}
