let students = [
    { id:1, name: "Nguyễn văn a", score: 8.5, gender: "Nam"},
    { id:2, name: "Trần thị B", score: 4.2, gender: "nữ"},
    { id:3, name: "Lê Văn c", score: 9.0, gender: "Nam"},
    { id:4, name: "Phạm Thị D", score: 5.5, gender: "Nữ"},
    { id:5, name: "Hoàng Văn E", score: 3.8, gender: "Nam"},
];
const tren8 = (students) =>
students.filter(student => student.score >= 8.0);
console.log("danh sách sinh viên thoả mãn điều kiện");
console.log(tren8(students));
const checksv = (students) => {
     const duoi4 = students.some(student => student.score < 4.0);
    if (duoi4) {
        console.log("Có sinh viên yếu");
    } else {
        console.log("Không có sinh viên yếu");
    }
};
checksv(students);
const StudentLabels = (students) =>
    students.map(student => `Tên: ${student.name} - Điểm: ${student.score}`);

console.log("Danh sách hiển thị sinh viên:");
console.log(StudentLabels(students));