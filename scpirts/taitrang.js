//================= GIỎ HÀNG =================//

let cart = 0;

function addCart() {

    cart++;

    document.getElementById("cart-count").style.display = "flex";
    document.getElementById("cart-count").innerHTML = cart;

    alert("🛒 Đã thêm sản phẩm vào giỏ hàng!");
}

//================= MUA =================//

function buyProduct(name){

    alert("🎉 Bạn đã mua thành công:\n\n" + name);

}

//================= CHI TIẾT =================//

function showDetail(name, price, image, description){

    document.getElementById("detailName").innerHTML = name;

    document.getElementById("detailPrice").innerHTML = price;

    document.getElementById("detailImage").src = image;

    document.getElementById("detailDescription").innerHTML = description;

    document.getElementById("productModal").style.display="flex";

}

function closeDetail(){

    document.getElementById("productModal").style.display="none";

}

// Đóng popup khi bấm ra ngoài

window.onclick = function(e){

    let modal = document.getElementById("productModal");

    if(e.target==modal){

        modal.style.display="none";

    }

}

//================= CHATBOT =================//

const input = document.getElementById("chatInput");

const body = document.getElementById("chatBody");

function sendMessage(){

    let text = input.value.trim();

    if(text=="") return;

    body.innerHTML +=
    "<div class='user'>"+text+"</div>";

    let msg = text.toLowerCase();

    let reply="";

    if(msg.includes("xin chào") || msg.includes("hello")){

        reply="👋 Xin chào! Mình là chatbot của TRUNGEM MOTOR. Bạn cần tư vấn xe gì?";

    }

    else if(msg.includes("yamaha")){

        reply="🏍️ Yamaha nổi bật với Yamaha R1, R6, MT09, MT10.";

    }

    else if(msg.includes("kawasaki")){

        reply="🏍️ Kawasaki nổi tiếng với Ninja H2, ZX10R và Z1000.";

    }

    else if(msg.includes("honda")){

        reply="🏍️ Honda có CBR650R, CBR1000RR-R Fireblade.";

    }

    else if(msg.includes("ducati")){

        reply="🏍️ Ducati nổi tiếng với Panigale V4 và Streetfighter V4.";

    }

    else if(msg.includes("bmw")){

        reply="🏍️ BMW có S1000RR và M1000RR rất mạnh.";

    }

    else if(msg.includes("giá")){

        reply="💰 Giá xe từ khoảng 150 triệu đến hơn 2 tỷ đồng.";

    }

    else if(msg.includes("trả góp")){

        reply="💳 Cửa hàng hỗ trợ trả góp lên đến 80% giá trị xe.";

    }

    else if(msg.includes("bảo hành")){

        reply="🛠️ Bảo hành chính hãng từ 2 đến 5 năm tùy dòng xe.";

    }

    else if(msg.includes("khuyến mãi")){

        reply="🎁 Hiện đang giảm giá và tặng mũ bảo hiểm khi mua xe.";

    }

    else if(msg.includes("địa chỉ")){

        reply="📍 Địa chỉ: 123 Nguyễn Văn A, TP.HCM.";

    }

    else if(msg.includes("liên hệ")){

        reply="📞 Hotline: 0123 456 789";

    }

    else if(msg.includes("giờ mở cửa")){

        reply="🕗 Mở cửa từ 8:00 đến 21:00 tất cả các ngày.";

    }

    else if(msg.includes("cảm ơn")){

        reply="❤️ Rất vui được hỗ trợ bạn.";

    }

    else{

        reply="🤖 Xin lỗi, mình chưa hiểu câu hỏi. Bạn có thể hỏi về giá xe, hãng xe, trả góp, bảo hành hoặc khuyến mãi.";

    }

    setTimeout(function(){

        body.innerHTML +=
        "<div class='bot'>"+reply+"</div>";

        body.scrollTop = body.scrollHeight;

    },500);

    input.value="";

}

// Nhấn Enter để gửi

input.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        sendMessage();

    }

});
