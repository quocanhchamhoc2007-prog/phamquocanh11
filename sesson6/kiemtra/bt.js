let str = "Quý, Nam, Lan, Hùng, Nam";
let students = str.split(", ");
console.log("Mảng ban đầu"+ students);
let Daonguoc = students.reverse();
console.log("Mảng đảo ngược:"+Daonguoc);
if (students.includes("Lan")) {
    console.log("Tên Lan tồn tại trong mảng");
} else {
    console.log("Tên Lan không tồn tại trong mảng");
}
let indexNam = students.indexOf("Nam");
console.log("Vị trí đầu tiên của Nam là:", indexNam);
