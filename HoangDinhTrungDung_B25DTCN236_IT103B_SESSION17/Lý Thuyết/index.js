/*
    Local Storage : dịch vụ lưu trữ dữ liệu trên trình duyệt
    Dung lượng : 
        Local storage, Session Storage : tầm 5 - 10 MB ==> 1 MB = 1024 KB
        1 ảnh tầm 100 kb

        LocalStorage: lưu dữ liệu mãi mãi, khi đóng trình duyệt, tắt máy,...thì dữ liệu không bị mất
        SessionStorage: phiên làm việc, nếu đóng trình duyệt, tắt máy thì dữ liệu sẽ bị mất.

        CÁCH LƯU DỮ LIỆU
        Thao tác làm việc (Lấy về, cập nhật, xóa)

        1.Thao tác lưu dữ iệu
        LocalStorage.setItem("tên giá trị cần lưu", giá trị cần lưu)

        Note: khi lưu dữ liệu dạng Object và Array thì phải chuyển sang định dạng JSON.
        Cách chuyển sang định dạng JSON : JSON.stringIfy(giá trị)

        2.Lấy dữ liệu
        localStorage.getItem("tên key");

        Note: khi lấy dữ liệu dạng Array Object thì phải chuyển sang định dạng ban đầu JSON.parse(giá trị lấy về);

        3.Xóa dữ liệu(Xóa theo tên key)
        Xóa 1 hàng : localStorage.removeItem("Tên key");
        Xóa hêt : localStorage.clear();



*/
// let fullName = "Lê Minh Thu";
// localStorage.setItem("fullName",Lê Min Híu);
// let students = ["hoa", "thu", "chi"];
// localStorage.setItem("students", JSON.stringify(students))
let age = 18;
localStorage.setItem("age", age) //type script
console.log(localStorage.getItem("fullname"));

localStorage.removeItem("age");
localStorage.clear();

let students = localStorage.getItem("students");
// console.log("students", students);

let products = [{id:1, name: "mì tôm", price:5.000}];
localStorage.setItem("products", JSON.stringify(products));

// console.log("products", localStorage.getItem(products));
console.log(("products", JSON.parse(localStorage.getItem("products"))));



