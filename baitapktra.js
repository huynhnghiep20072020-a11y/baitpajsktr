// câu 1 
// thấy sai vì biến var có phạm vi cấp hàm và toàn cục , ko có phạm vi block scope 
// còn hàm settimeout là hàm bất đồng bộ nên vòng khi chạy xomg sẽ lm cho biến lập dến giá trị cuối cùng 
// còn các callback thì chỉ mới thực hiện suy ra tất cả đều truy cập cùng lúc dô giá trị biến cuối cùng đó 
// có thể sửa lại thay var bằng let vì let cs phạm vi block scoppe tạo cho biến lặp có 1 vùng nhớ tránh bị truy cập cùng lúc 

for (let i = 0; i < 3; i++) {
    setTimeout(() => {
        console.log(i);
    }, 1000);
}


// câu 2 
// thấy sai vì hàm map () lun trả về độ dài chính xác của mảng ban đầu 
// và khi dùng lệnh if bên trong map() để lọc thì các phần từ ko thõa mãn đk sẽ ko có giá trị để trả về 
// dẫn đến sự gán giá trị mặc định undefined cho các phần tử đó , kết quả sẽ tạo rra một mảng lộn xộn khi chứa cả ID và undefined
// chứ ko pải mảng chỉ chứa id nguyên sạch 
// cách khắc phục thay vì dùng map() trước ta nên dùng filter() trước r dunngf map()sau 

const adminIds = users
    .filter(user => user.role === 'admin' && user.active)
    .map(user => user.id);


// câu 3
// thấy sai vì cú pháp Spread Operator (...) chỉ thực hiện sao chép nông (Shallow Copy)
// là với các thuộc tính cơ bản (chuỗi, số), nó sẽ tạo ra bản sao mới.
// nhưng đối với các thuộc tính lồng nhau (như mảng hoặc object con), nó chỉ sao chép tham chiếu (reference) đến vùng nhớ
// thì chỉ thay đổi mảng con ở object mới, object cũ cũng sẽ bị thay đổi theo.


const state = { user: 'Admin', privileges: ['read', 'write'] };

const newState = {
    ...state,
    privileges: [...state.privileges, 'delete']
};



// câu 5
// thấy sai vì cơ chế Default Parameters của ES6,
// các tham số mặc định chỉ được kích hoạt để thay thế khi đối số (argument) được truyền vào là undefined hoặc hoàn toàn bị bỏ trống.
// nên là Việc truyền null được  xem là một giá trị hợp lệ có chủ ý
// nên tham số status sẽ nhận giá trị null chứ không lấy chuỗi "pending".


function createOrderMessage(user, status = "pending", ...items) {
    if (items.length > 0) {
        return `Khách hàng ${user} có đơn hàng ${status} gồm các món: ${items.join(', ')}`;
    }
    return `Khách hàng ${user} có đơn hàng ${status} nhưng giỏ hàng trống.`;
}
