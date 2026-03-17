/* ================== DATA ================== */
const CATEGORIES = [
  "Lương", "Thưởng", "Ăn uống", "Di chuyển",
  "Giải trí", "Hóa đơn", "Sức khỏe", "Khác"
];

let transactions = [
  { id: 1, description: "Lương tháng 3", amount: 15000000, type: "Thu nhập", category: "Lương", date: "2026-03-01", note: "" },
  { id: 2, description: "Thưởng dự án", amount: 3000000, type: "Thu nhập", category: "Thưởng", date: "2026-03-05", note: "" },
  { id: 3, description: "Ăn nhà hàng", amount: -450000, type: "Chi tiêu", category: "Ăn uống", date: "2026-03-10", note: "Sinh nhật bạn" },
  { id: 4, description: "Tiền xăng", amount: -300000, type: "Chi tiêu", category: "Di chuyển", date: "2026-03-08", note: "" },
  { id: 5, description: "Netflix", amount: -260000, type: "Chi tiêu", category: "Giải trí", date: "2026-03-06", note: "" },
  { id: 6, description: "Tiền điện", amount: -900000, type: "Chi tiêu", category: "Hóa đơn", date: "2026-03-03", note: "" },
  { id: 7, description: "Khám bệnh", amount: -500000, type: "Chi tiêu", category: "Sức khỏe", date: "2026-03-12", note: "" },
  { id: 8, description: "Bán đồ cũ", amount: 800000, type: "Thu nhập", category: "Khác", date: "2026-03-15", note: "" }
];

/* ================== FUNCTIONS ================== */

// 1. Xem tất cả giao dịch
const showAllTransactions = () => {
  if (transactions.length === 0) return alert("Không có giao dịch");
  transactions.forEach(t => {
    console.log(
      `ID:${t.id} | ${t.date} | ${t.category} | ${t.amount}\n` +
      `Mô tả: ${t.description} | Ghi chú: ${t.note}`
    );
  });
};

// 2. Thêm giao dịch
const addTransaction = () => {
  let id = Number(prompt("Nhập ID:"));
  if (transactions.some(t => t.id === id)) return alert("ID đã tồn tại");

  let description = prompt("Nhập mô tả:");
  if (!description) return alert("Mô tả không được rỗng");

  let amount = Number(prompt("Nhập số tiền:"));
  if (isNaN(amount) || amount === 0) return alert("Số tiền không hợp lệ");

  let type = prompt("Nhập loại (Thu nhập / Chi tiêu):").toLowerCase();
  if (type !== "thu nhập" && type !== "chi tiêu") return alert("Loại không hợp lệ");
  type = type === "thu nhập" ? "Thu nhập" : "Chi tiêu";
  if (type === "Chi tiêu" && amount > 0) amount = -amount;

  let category = prompt("Nhập danh mục:");
  if (!CATEGORIES.includes(category)) return alert("Danh mục không hợp lệ");

  let date = prompt("Nhập ngày (YYYY-MM-DD):");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return alert("Sai định dạng ngày");

  let note = prompt("Ghi chú:") || "";

  const newTransaction = { id, description, amount, type, category, date, note };
  transactions.push(newTransaction);

  alert(`Đã thêm giao dịch ${description}`);
};

// 3. Xóa giao dịch
const removeTransaction = () => {
  let id = Number(prompt("Nhập ID cần xoá"));
  let index = transactions.findIndex(t => t.id === id);
  if (index === -1) return alert("Không tìm thấy giao dịch");

  let confirmDelete = prompt("Xóa giao dịch này? (có/không)").toLowerCase();
  if (confirmDelete === "có") {
    transactions.splice(index, 1);
    alert("Đã xoá giao dịch");
  }
};

// 4. Sửa giao dịch
const updateTransaction = () => {
  let id = Number(prompt("Nhập ID cần sửa"));
  let t = transactions.find(tr => tr.id === id);
  if (!t) return alert("Không tìm thấy giao dịch");

  t.description = prompt("Mô tả:", t.description) || t.description;

  let amount = Number(prompt("Số tiền:", t.amount));
  if (!isNaN(amount) && amount !== 0) t.amount = amount;

  let category = prompt("Danh mục:", t.category);
  if (CATEGORIES.includes(category)) t.category = category;

  let date = prompt("Ngày:", t.date);
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) t.date = date;

  t.note = prompt("Ghi chú:", t.note) || t.note;

  alert(`Đã cập nhật giao dịch ID ${id}`);
};

// 5. Tìm kiếm
const searchTransactions = () => {
  let keyword = prompt("Nhập từ khóa:");
  let minAmount = Number(prompt("Nhập số tiền tối thiểu:"));

  let result = transactions.filter(t =>
    (t.description.toLowerCase().includes(keyword.toLowerCase()) ||
     t.note.toLowerCase().includes(keyword.toLowerCase())) &&
    Math.abs(t.amount) >= minAmount
  );

  result.length ? console.table(result) : alert("Không tìm thấy");
};

// 6. Lọc giao dịch
const filterTransactions = () => {
  let choice = prompt("1. Theo loại\n2. Theo danh mục");

  let result = [];
  if (choice === "1") {
    let type = prompt("Nhập loại (Thu nhập / Chi tiêu):");
    result = transactions.filter(t => t.type === type);
  } else if (choice === "2") {
    let category = prompt("Nhập danh mục:");
    result = transactions.filter(t => t.category === category);
  }

  let total = result.reduce((sum, t) => sum + t.amount, 0);
  console.table(result);
  alert(`Số giao dịch: ${result.length}\nTổng tiền: ${total}`);
};

// 7. Sắp xếp
const sortTransactions = () => {
  let choice = prompt("1. Theo ngày (mới → cũ)\n2. Theo |số tiền| giảm dần");
  let sorted = [...transactions];

  if (choice === "1") {
    sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (choice === "2") {
    sorted.sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount));
  }

  console.table(sorted);
};

// 8. Báo cáo tài chính
const generateReport = () => {
  let totalIncome = transactions.filter(t => t.amount > 0)
    .reduce((s, t) => s + t.amount, 0);

  let totalExpense = transactions.filter(t => t.amount < 0)
    .reduce((s, t) => s + t.amount, 0);

  let balance = totalIncome + totalExpense;

  let mostExpenseCategory = transactions
    .filter(t => t.amount < 0)
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
      return acc;
    }, {});

  let maxCategory = Object.keys(mostExpenseCategory)
    .reduce((a, b) => mostExpenseCategory[a] > mostExpenseCategory[b] ? a : b, "");

  let allHaveNote = transactions.every(t => t.note !== "");

  alert(
    `Tổng thu: ${totalIncome}
Tổng chi: ${totalExpense}
Số dư: ${balance}
Chi nhiều nhất: ${maxCategory}
Tất cả có ghi chú: ${allHaveNote}`
  );
};

/* ================== MENU ================== */
let choice;
do {
  choice = prompt(
`QUẢN LÝ THU CHI CÁ NHÂN
1. Xem tất cả giao dịch
2. Thêm giao dịch
3. Xóa giao dịch
4. Sửa giao dịch
5. Tìm kiếm
6. Lọc giao dịch
7. Sắp xếp
8. Báo cáo tài chính
0. Thoát`
  );

  switch (choice) {
    case "1": showAllTransactions(); break;
    case "2": addTransaction(); break;
    case "3": removeTransaction(); break;
    case "4": updateTransaction(); break;
    case "5": searchTransactions(); break;
    case "6": filterTransactions(); break;
    case "7": sortTransactions(); break;
    case "8": generateReport(); break;
    case "0": alert("Thoát chương trình"); break;
    default: alert("Lựa chọn không hợp lệ");
  }
} while (choice !== "0");