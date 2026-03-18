/*
Đang có danh sách sản phẩm : render theo html
1. Tạo mảng chứa danh sách sản phẩm
*/

// let products = [
//     {
//         id: 1,
//         name: "sản phẩm 1",
//         price: 5000
//     },

//     {
//         id: 2,
//         name: "sản phẩm 2",
//         price: 6000
//     },

//     {
//         id: 3,
//         name: "sản phẩm 3",
//         price: 7000
//     },
// ];

let products = JSON.parse(localStorage.getItem("products"));

//tạo hàm hiển thị danh sách sản phẩm
function renderProducts() {
    let str = "";
    let sum = 0;

    for (let i = 0; i < products.length; i++) {
        str += `
            <div class="product-card">
                <img src="/img/banhchung.webp" alt="">
                <h3>${products[i].name}</h3>
                <p class="price">${products[i].price}đ</p>
                <button class="btn-add">Thêm vào giỏ</button>
            </div>
        `;
    }
    document.getElementById("products-list").innerHTML = str;
}

renderProducts();