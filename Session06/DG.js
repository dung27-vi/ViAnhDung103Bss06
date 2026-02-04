const namesString = "Quý, Nam, Lan, Hùng, Nam";
const students = namesString.split(', ');
students.reverse();

const hasLan = students.includes("Lan");
if (hasLan) {
    console.log("Tên Lan tồn tại trong mảng");
} else {
    console.log("Tên Lan không tồn tại trong mảng");
}

const firstIndex = students.index("Nam");