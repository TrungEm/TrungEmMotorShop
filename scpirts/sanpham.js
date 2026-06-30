function buyProduct(){
alert("🎉 Đã mua thành công!");
}
function getCart(){
    return JSON.parse(
        localStorage.getItem("motorCart") || "[]"
    );
}

function saveCart(cart){
    localStorage.setItem(
        "motorCart",
        JSON.stringify(cart)
    );
}

function updateBadge(){

    let cart=getCart();

    let total=cart.reduce(
        (sum,item)=>sum+item.qty,
        0
    );

    let badge=document.getElementById("badge");

    if(total>0){
        badge.style.display="flex";
        badge.innerHTML=total;
    }else{
        badge.style.display="none";
    }
}

function addCart(name,price,img){

    let cart=getCart();

    let found=cart.find(
        item=>item.name===name
    );

    if(found){
        found.qty++;
    }else{
        cart.push({
            name:name,
            price:price,
            img:img,
            qty:1
        });
    }

    saveCart(cart);

    updateBadge();

    alert("🛒 Đã thêm vào giỏ hàng!");
}

function buyNow(name,price,img){

    addCart(name,price,img);

    location.href="giohang.html";
}

updateBadge();
function showDetail(name,img,desc){
document.getElementById("name").innerHTML=name;
document.getElementById("image").src=img;
document.getElementById("desc").innerHTML=desc;
document.getElementById("popup").style.display="flex";
}

function closePopup(){
document.getElementById("popup").style.display="none";
}

function toggleChat(){
let chat=document.getElementById("chatbox");
chat.style.display =
chat.style.display==="block" ? "none":"block";
}

function sendMsg(){

let input=document.getElementById("msg");
let text=input.value.trim();

if(text==="") return;

let body=document.getElementById("chatBody");

body.innerHTML += `<div><b>Bạn:</b> ${text}</div>`;

let rep="🏍 Tôi có thể hỗ trợ bạn chọn xe phù hợp.";

let t=text.toLowerCase();

if(t.includes("giá"))
rep="🏍 Giá xe hiện từ 80 triệu đến hơn 1 tỷ đồng.";

else if(t.includes("xe"))
rep="🏍 Chúng tôi có Yamaha, Honda, Kawasaki, Ducati và BMW.";

else if(t.includes("khuyến mãi"))
rep="🏍 Đang giảm giá tới 10% và tặng mũ bảo hiểm.";

else if(t.includes("liên hệ"))
rep="🏍 Hotline: 0909 123 456 - Email: motorshop@gmail.com";

else if(t.includes("giỏ"))
rep="🏍 Giỏ hàng hiện có "+cart+" sản phẩm.";

else if(t.includes("mua"))
rep="🏍 Bạn chỉ cần nhấn nút Mua để đặt hàng.";

body.innerHTML += `<div>${rep}</div>`;

body.scrollTop=body.scrollHeight;
input.value="";
}
