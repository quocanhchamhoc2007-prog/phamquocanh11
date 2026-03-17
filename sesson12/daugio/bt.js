let students = [
    {id:1, name: "Nguyễn văn A", score: 8.5 , gender:"Nam"},
    {id:2, name: "Trần thị B", score: 4.2 , gender:"Nữ"},
    {id:3, name: "Lê Văn c", score: 9.0 , gender:"Nam"},
    {id:4, name: "Phạm Thị D", score: 5.5 , gender:"Nữ"},
    {id:5, name: "Hoàng Văn E", score: 3.8 , gender:"Nam"},
];
const newgender = students.filter(s => s.gender === "Nữ").sort((a, b) => b.score - a.score);
console.log(newgender);
const newname = students.filter(s => s.score >= 5.0).map(s => s.name);
console.log(newname);
let newnam = students.filter(s => s.gender === "Nam");
let tong = newnam.reduce((sum, s) => {
  return sum + s.score;}, 0);
let averageScore = tong / newnam.length;
console.log(averageScore.toFixed(1));

