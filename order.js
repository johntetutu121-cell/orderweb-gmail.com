//eccommerce web
let cart = []
function addItem(item){
    cart.push(item);
    displayCart();
}

function displayCart(){
    const cartList =document.getElementById('cart');
    cartList.innerHTML ="";

    cartList.forEach(function(product, index){
        let li = document.createElement('li');
        li.textContent = product;
        cartList.appendChild(li);
    })
}
