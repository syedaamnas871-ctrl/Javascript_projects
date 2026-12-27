const products = [
  { id: 1, name: "Primer",category:"for Face", price: 5.99, description: "Primer is applied before foundation to create a smooth base and help makeup last longer..", image:"https://images.unsplash.com/photo-1623882150624-df63c1cd2995", rating: 4.5 },
  { id: 2, name: " Foundation ",category:"for Face", price: 89.99, description: "Foundation is used to even out skin tone and give the face a smooth, flawless appearance.", image: "https://images.unsplash.com/photo-1557205465-f3762edea6d3", rating: 4.3 },
  { id: 3, name: "Concealer", category:"for Face", price: 25.5, description: " Concealer hides dark circles, acne marks, spots, and other imperfections.", image: "https://images.unsplash.com/photo-1661798936255-0ceb73dc565a", rating: 4.6 },
  { id: 4, name: " BB Cream",category:"for Face", price: 49.99, description: "BB cream provides light coverage while moisturizing and protecting the skin.", image:"https://images.unsplash.com/photo-1661347256326-659cf81a963d" , rating: 4.4 },
  { id: 5, name: "Compact Powder ",category:"for Face", price: 22.0, description: "Compact powder controls excess oil and gives the face a matte finish..", image: "https://plus.unsplash.com/premium_photo-1678932076083-66a2e9d22d99", rating: 4.2 },
  { id: 6, name: "Loose Powder",category:"for Face", price: 34.99, description: "Loose powder sets foundation and concealer to prevent creasing and smudging..", image: "https://images.unsplash.com/photo-1666694890577-5a0fd266e646", rating: 4.1 },
  { id: 7, name: "Blush",category:"for Face", price: 29.99, description: "Blush adds a natural pink or peach color to the cheeks..", image: "https://images.unsplash.com/photo-1527633412983-d80af308e660", rating: 4.5 },
  { id: 8, name: "Highlighter",category:"for Face", price: 39.99, description: "Highlighter adds glow and shine to the high points of the face..", image: "https://images.unsplash.com/photo-1547887538-047f814bfb64", rating: 4.3 },
  { id: 9, name: "Contour",category:"for Face", price: 45.0, description: "Contour is used to define facial features and create shadows for a sculpted look..", image: "https://images.unsplash.com/photo-1637834700149-23d782334f8e", rating: 4.0 },
  { id: 10, name: "Bronzer",category:"for Face", price: 79.99, description: "Bronzer adds warmth and a sun-kissed look to the face.", image: "https://plus.unsplash.com/premium_photo-1678449464890-56f5bb2a0192", rating: 4.8 },
  { id: 11, name: " Eyeshadow ",category:"for eye", price: 32.5, description: "Eyeshadow adds color and dimension to the eyelids..", image: "https://images.unsplash.com/photo-1596704017254-9b121068fb31", rating: 4.4 },
  { id: 12, name: "Eyeliner",category:"for eye", price: 18.99, description: "Eyeliner defines the eyes and makes them look more prominent.", image: "https://images.unsplash.com/photo-1620804587331-effc68d47d7e", rating: 3.9 },
  { id: 13, name: "Mascara ",category:"for eye", price: 55.0, description: "Mascara makes eyelashes look longer, thicker, and darker..", image: "https://images.unsplash.com/photo-1650664370914-f026578ec2a4", rating: 4.5 },
  { id: 14, name: "Kajal ",category:"for eye", price: 12.99, description: "Kajal is applied to the waterline or around the eyes to make them look beautiful and attractive.", image: "https://plus.unsplash.com/premium_photo-1661768065574-c2a463343342", rating: 4.6 },
  { id: 15, name: "Eyebrow Pencil",category:"for eye", price: 24.99, description: "Eyebrow pencil fills in gaps and gives eyebrows a defined shape.", image: "https://images.unsplash.com/photo-1668255446079-b15fd061735d", rating: 4.2 },
  { id: 16, name: "Lipstick", category:"for Lips", price: 64.99, description: "Lipstick adds color to the lips and completes the makeup look..",image:"https://images.unsplash.com/photo-1555050455-f96634b5cba6", rating: 4.1 },
  { id: 17, name: "Lip Gloss ",category:"for Lips",  price: 119.0, description: "Lip gloss gives the lips a shiny and glossy appearance..", image: "https://images.unsplash.com/photo-1635263282145-253319c75fd4", rating: 4.3 },
  { id: 18, name: "Lip Liner",category:"for Lips",  price: 9.99, description: "Lip liner defines the edges of the lips and prevents lipstick from spreading..", image: "https://images.unsplash.com/photo-1597225281099-88c45ee7fc2b ", rating: 4.0 },
  { id: 19, name: "Setting Spray",category:"for Face",  price: 19.99, description: "Setting spray helps makeup stay in place for a longer time..", image: "https://plus.unsplash.com/premium_photo-1738860330986-50c5ae7acd5c", rating: 4.2 },
  { id: 20, name: "Makeup Remover",category:"for Face",  price: 199.99, description: "Makeup remover is used to remove makeup, dirt, and impurities from the face..", image: "https://images.unsplash.com/photo-1767186833944-b41bad43188e", rating: 4.7},
]


var container = document.querySelector("#container")

var Cart= [];

function addToCart(name, price) {
  let item = Cart.find(itemslist => itemslist.name === name);
  if (item) {
    item.quantity++;
  } else {
    Cart.push({ name, price, quantity: 1 });
  }
  alert(name + "  added to cart! Press the Cart button above to view your items");
}

function getMakeup(list){
  container.innerHTML = ""
    list.forEach((itemslist)=> {
    container.innerHTML += `<div class="card">
            <img src="${itemslist.image}" alt=""> 
            <h3>${itemslist.name}</h3>
            <p class="description">${itemslist.description}</p>
            <p class="price">$${itemslist.price}</p>
            <p class="rating">⭐ ${itemslist.rating}</p>
            <p class="category"> ${itemslist.category}</p>
                  <button onclick="addToCart('${itemslist.name}', ${itemslist.price})">Add to Cart</button>
        </div>`

})

}

getMakeup(products)


function Makeuplists(value){
  if(value == "All"){
    getMakeup(products)
  }
  else if(value == "Cart"){
    showCart()
  }
  else{
    var myCategoryMakeup = products.filter((itemslist)=>{
      return itemslist.category.toLowerCase().includes(value.toLowerCase().replace("eyes","eye"))
    })
    getMakeup(myCategoryMakeup)
  }
}



function showCart(){
  container.innerHTML = ""
  var total = 0

  if(Cart.length == 0){
    container.innerHTML = "<h2>Your cart is empty Add some makeup products to get started!</h2>"
    return
  }



  Cart.forEach((itemslist)=>{
    let product = products.find(p=> p.name == itemslist.name )
    total += itemslist.price * itemslist.quantity
    container.innerHTML += `<div class="card">
     <img src="${product.image}" alt=""> 
      <h3>${itemslist.name}</h3>
      <p class="price">$${(itemslist.price*itemslist.quantity).toFixed(2)}</p>
      <button onclick="changeQuantity('${itemslist.name}', -1)">-</button>
      ${itemslist.quantity}
      <button onclick="changeQuantity('${itemslist.name}', 1)">+</button>
      <button  onclick="checkout()">  Checkout  </button> 
    </div>`
  })
  container.innerHTML += `<h2>Total: $${total.toFixed(2)}</h2>`
}

function changeQuantity(name, num){
  let item = Cart.find(itemslist => itemslist.name == name)
  item.quantity += num
  if(item.quantity == 0){
    Cart = Cart.filter(itemslist => itemslist.name != name)
  }
  
showCart()
}


function checkout(){

  alert("Order placed! Thank you")
  Cart = []
  showCart()
}

function searchProduct(value){
  
  container.innerHTML = ""
  let filtered = products.filter(itemslist => itemslist.name.toLowerCase().includes(value.toLowerCase()))
  
  filtered.forEach((itemslist)=>{
    container.innerHTML += `<div class="card">
      <img src="${itemslist.image}" width="150">
      <h3>${itemslist.name}</h3>
       <p class="price">$${itemslist.price}</p>
      <button onclick="addToCart('${itemslist.name}', ${itemslist.price})">Add to Cart</button>
    </div>`
  })
}