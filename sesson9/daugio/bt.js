let odders = ["Đơn hàng A", "Đơn hàng B", "Đơn hàng C", "Đơn hàng D", "Đơn hàng E"];
let revenues = [1500, 2800, 1200, -500, 3200];
let giaTriAm = revenues.some(value => value < 0);
console.log("Có đơn hàng âm:", giaTriAm);
let check500 = revenues.every(value => value > 500);
console.log("Tất cả trên 500:", check500);
let loiNhuanDong = revenues.map(value => value * 0.9);
console.log(loiNhuanDong);