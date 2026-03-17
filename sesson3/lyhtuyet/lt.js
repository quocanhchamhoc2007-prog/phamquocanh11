let pass;
let count = 0;

while (pass != "123") {
  pass = prompt(` Nhập vào mật khẩu của bạn`);
  console.log(` Bạn đã nhập mật khẩu sai`);
  count++;
  if (count == 3) {
    break;
  }
}
console.log(count);
if (count == 3) {
  console.log(` Hết cứu`);
} else {
  console.log(` Bạn đã nhập đúng`);
}