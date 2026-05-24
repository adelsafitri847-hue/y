let cart = 0;

let cartItems = [];

const cartIcon =
document.querySelector(".cart");

const cartPopup =
document.getElementById("cartPopup");

cartIcon.addEventListener("click",()=>{

  if(cartPopup.style.display==="block"){

    cartPopup.style.display="none";

  }else{

    cartPopup.style.display="block";

  }

});

function addToCart(
  product,
  price,
  seller,
  rekening
){

  cart++;

  document.getElementById("cart-count")
  .innerText = cart;

  cartItems.push({
    product,
    price,
    seller,
    rekening
  });

  renderCart();

  alert(product + " berhasil masuk keranjang");

}

function renderCart(){

  const cartContainer =
  document.getElementById("cart-items");

  cartContainer.innerHTML = "";

  cartItems.forEach((item,index)=>{

    cartContainer.innerHTML += `

      <div class="cart-item">

        <b>${item.product}</b>

        <br>

        ${item.price}

        <br>

        Seller : ${item.seller}

      </div>

    `;

  });

}

function checkoutWA(){

  let message =
  "Halo Admin PASIGO,%0A%0A";

  message +=
  "Saya ingin checkout:%0A%0A";

  cartItems.forEach((item,index)=>{

    message +=
    `${index+1}. ${item.product}%0A`;

    message +=
    `Harga : ${item.price}%0A`;

    message +=
    `Transfer : ${item.rekening}%0A%0A`;

  });

  message +=
  "Metode pembayaran:%0A";

  message +=
  "1. QRIS%0A";

  message +=
  "2. Transfer%0A";

  message +=
  "3. COD daerah Cikupa";

  window.open(

  `https://wa.me/62895327715278?text=${message}`,

  "_blank"

  );

}

function daftarSeller(){

  let nama =
  prompt("Nama Lengkap");

  let daerah =
  prompt("Asal Daerah");

  let produk =
  prompt("Produk yang dijual");

  let nomor =
  prompt("Nomor WhatsApp");

  let rekening =
  prompt("Nomor Rekening / Ewallet");

  let message =

  `Halo Admin PASIGO,%0A%0A` +

  `Saya ingin daftar seller.%0A%0A` +

  `Nama : ${nama}%0A` +

  `Daerah : ${daerah}%0A` +

  `Produk : ${produk}%0A` +

  `WhatsApp : ${nomor}%0A` +

  `Rekening : ${rekening}%0A`;

  window.open(

  `https://wa.me/62895327715278?text=${message}`,

  "_blank"

  );

}

function chatSeller(
  product,
  seller
){

  let message =

  `Halo ${seller},%0A%0A` +

  `Saya tertarik dengan produk ${product}.%0A%0A` +

  `Apakah produk ready?%0A` +

  `Apakah bisa COD?%0A` +

  `Apakah hari ini toko buka?`;

  window.open(

  `https://wa.me/62895327715278?text=${message}`,

  "_blank"

  );

}

function loginUser(){

  let nama =
  prompt("Masukkan nama");

  alert(
    "Selamat datang di PASIGO, " + nama
  );

}