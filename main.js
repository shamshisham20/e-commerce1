    // fetch("https://dummyjson.com/products/category/smartphones")
    //   .then(res => res.json())
    //   .then(data => {
    //     console.log(data.products); // هنا هتلاقي الموبايلات
    //   });

    const superitem=document.querySelectorAll(".super-item1")
    // console.log(superitem)
    superitem.forEach ((e,index)=>{
        e.setAttribute("data-id",`item${index+1}`)
    })

    const arrivalitem=document.querySelectorAll(".arrival-item1")
    // console.log(arrivalitem)
    arrivalitem.forEach ((e,index)=>{
        e.setAttribute("data-id",`arrival${index+1}`)
    })


    const btncart=document.querySelectorAll(".addcart")
    // console.log(btncart)
    let products = JSON.parse(localStorage.getItem("products")) || [];

    btncart.forEach((btn,index)=> {
        // const item = btn.closest(".super-item1 ,.arrival-item1");
        const item = btn.closest(".super-item1") || btn.closest(".arrival-item1");

            const id=item.getAttribute("data-id")
        const exists = products.find(p => p.id === id);
    if (exists) {
        btn.textContent = "Delete";
        btn.classList.add("delete-mode");
    }
        btn.addEventListener("click",function addcart(){
            // console.log(btn)
        const title = item.querySelector("a").textContent;
        const rawPrice = item.querySelector("h6").textContent;
        const image = item.querySelector("img").getAttribute("src");
            // console.log(id)
        const price = parseFloat(rawPrice.replace("$", "")); // ← يشيل $ ويتحول لرقم

            const product = {
                title: title,
                price: price,
                image: image,
                id:id
                };
                // products.push(product)
                // localStorage.setItem("products", JSON.stringify(products));
                    const exists = products.find(p => p.id === id);
                                const textcart=document.querySelector(".textcart")

                if (exists) {
        products = products.filter(p => p.id !== id);
        btn.textContent = "Add To Cart";
            btn.classList.remove("delete-mode"); // ← شيل الأحمر

                textcart.textContent=`${products.length}`

        } else {
        products.push(product);
        btn.textContent = "Delete";
        textcart.textContent=`${products.length}`
        console.log(textcart)
            btn.classList.add("delete-mode"); // ← ضيف الأحمر

        //   btn.style.background("red")
        }
        localStorage.setItem("products", JSON.stringify(products));

            })
        })

        const cartdiv=document.getElementsByClassName("wish-row")[0]
        console.log(cartdiv)


        function displayprod(){
            let products = JSON.parse(localStorage.getItem("products")) || [];
    cartdiv.innerHTML = ""; // تنظيف المحتوى القديم

        let tableHTML = `
        <table class="cart-table">
        <thead>
            <tr style="background-color: #f2f2f2;">
            <th>Item Details</th>
            <th>Price</th>
            <th>Count</th>
            <th>Total Price</th>
            </tr>
        </thead>
        <tbody>
    `;

    products.forEach((product ,index)=> {
        tableHTML += `
        
            <tr>
            <td><img src="${product.image}" alt="${product.title}" width="100" data-id="${product.id}">
            <h4>${product.title}</h4></td>
            <td><p>${product.price}</p></td>
            <td>
            <input type="number" class="innum">
            <button class="edit-item">edit</button>
            <button class="delet-item">delete</button>
            </td>
            <td></td>
            </tr>
        `;
        
    });
            tableHTML += `
        </tbody>
        </table>
    `;
            cartdiv.innerHTML = tableHTML;
                    const innum=document.querySelectorAll(".innum")
                    innum.forEach(e=>{
                        e.addEventListener("input",function(event){
                            const count=event.target.value
                            // const total=count*product.price
                            const row = event.target.closest("tr"); // نوصل للسطر الكامل
        const priceElement = row.querySelector("td:nth-child(2) p"); // نجيب السعر من عمود السعر
        const totalCell = row.querySelector("td:nth-child(4)"); // نحدث عمود "Total Price"

        const price = parseFloat(priceElement.textContent.replace("$", "")); // تحويل السعر إلى رقم
        const total = count * price;

        totalCell.textContent = total.toFixed(2) + " $";
                        })

                    })
                    const deletitem=document.querySelectorAll(".delet-item")
    deletitem.forEach(e=>{
        e.addEventListener("click",function(){
            const row = e.closest("tr"); // السطر اللي فيه الزرار
        const img = row.querySelector("img"); // نجيب الصورة
        const id = img ? img.getAttribute("data-id") : null; // id من الصورة

        if (!id) return;

        // حذف المنتج من المنتجات
        products = products.filter(p => p.id !== id);
        
        // تحديث localStorage
        localStorage.setItem("products", JSON.stringify(products));

        // إعادة عرض المنتجات بعد الحذف
        displayprod();
            updateCartCount();
        })
    })

        }
//         لو العنصر .wish-row مش موجود في الصفحة (مثلاً دي مش صفحة الكارت)، يبقى cartdiv بيكون undefined.
// ولما تيجي تعمل innerHTML على undefined → يحصل crash.
    // displayprod();
    // updateCartCount();
    function updateCartCount() {
        const textcart = document.querySelector(".textcart");
        if (textcart) {
            let products = JSON.parse(localStorage.getItem("products")) || [];
            textcart.textContent = products.length;
        }
    }
    window.addEventListener("DOMContentLoaded", () => {
  if (cartdiv) {
    displayprod();
    updateCartCount();
  }
});

    // بعد تحميل الصفحة
        // window.addEventListener("DOMContentLoaded", function () {
        // updateCartCount();
        // })
    ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


//     const trenditem=document.querySelectorAll(".trend-item1") 
//     const heart=document.querySelectorAll(".btnHeart")
//     // console.log(trenditem,heart)
//     // trenditem.forEach ((e,index)=>{
//     //     e.setAttribute("data-id",`item${index+1}`)
//     // })
//     let favourites=JSON.parse(localStorage.getItem("favourites")) || [];
//     heart.forEach(btn=>{
//         btn.addEventListener("click",function(){
//             const item=btn.closest(".trend-item1")
//             // console.log(item)
//             const price=item.querySelector("h6").textContent;
//             const title=item.querySelector("span").textContent;
//             const image=item.querySelector("img").getAttribute("src")
//             const id =item.getAttribute("data-id")
//             const favourite={
//                 title:title,
//                 image:image,
//                 price:price,
//                 id:id
//             }
//                 // const icon= btn.querySelector("i")
// // console.log(breakclass)
//                 const exists=favourites.find(p => p.id === id);
//                     // icon.classList.remove("fa-heart", "fa-heart-crack");

//                 if(exists){
//                             favourites = favourites.filter(p => p.id !== id);
//                                 //   icon.classList.add("fa-heart"); // قلب سليم
//                         }
//                         else{
//                                     favourites.push(favourite);
//                                         //   icon.classList.add("fa-heart-crack"); // قلب مكسور
//                             }
//     localStorage.setItem("favourites", JSON.stringify(favourites));
//                                     updateHeartIcon(item, favourites);


//                         })

//                     })


//                     // تحديث أيقونات القلوب عند تحميل الصفحة
// function updateAllHearts() {
//     let favourites = JSON.parse(localStorage.getItem("favourites")) || [];
//     trenditem.forEach(item => updateHeartIcon(item, favourites));
// }
//         //////////////////////////////////////////////////////////////////////////////////
//         const wishdiv=document.querySelectorAll(".wish-row2")[0]
//         // console.log(wishdiv)
//         const wishTableBody = document.querySelector(".wish-row2 table tbody");

//         function displaywish(){
//                         let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

//             wishTableBody.innerHTML = ""; // تنظيف المحتوى القديم

//              favourites.forEach((favourite ,index)=> {
//                                     const row = document.createElement("tr");

//           row.innerHTML = `
        
//             <td><img src="${favourite.image}" alt="${favourite.title}" width="100" data-id="${favourite.id}">
//             <h4>${favourite.title}</h4></td>
//             <td><p>${favourite.price}</p></td>
//             <td>
//             <button class="delet-item1">delete</button>
//             </td>
//             <td></td>
//         `;

//         const deleteBtn = row.querySelector(".delet-item1");
//         deleteBtn.addEventListener("click", () => {
//             // نحذف العنصر من المصفوفة حسب الـ id
//             favourites = favourites.filter(p => p.id !== favourite.id);

//             // نحفظ التحديث في localStorage
//             localStorage.setItem("favourites", JSON.stringify(favourites));

//             // نعيد عرض العناصر
//             displaywish();
//                         updateAllHearts(); // ← نحدث شكل القلوب بعد الحذف

//         });
        
//                     wishTableBody.appendChild(row);
//                 });

//         }

// function updateHeartIcon(item, favourites) {
//     const id = item.getAttribute("data-id");
//     const icon = item.querySelector(".btnHeart i");
//     const exists = favourites.find(p => p.id === id);

//     if (exists) {
//         icon.classList.remove("fa-heart");
//         icon.classList.add("fa-heart-crack");
//     } else {
//         icon.classList.remove("fa-heart-crack");
//         icon.classList.add("fa-heart");
//     }
// }
// window.addEventListener("DOMContentLoaded", () => {
//     displaywish();
//     updateAllHearts();
// });


const trendItems = document.querySelectorAll(".trend-item1");
const heartButtons = document.querySelectorAll(".btnHeart");

let favourites = JSON.parse(localStorage.getItem("favourites")) || [];
const numwish=document.querySelectorAll(".numwish")[0]

// عند الضغط على القلب
heartButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".trend-item1");
    const id = item.getAttribute("data-id");
    const title = item.querySelector("span").textContent;
    const price = item.querySelector("h6").textContent;
    const image = item.querySelector("img").getAttribute("src");
    const icon = btn.querySelector("i");

    const favourite = { id, title, price, image };

    const exists = favourites.find(p => p.id === id);

    if (exists) {
      // شيله من المفضلة
      favourites = favourites.filter(p => p.id !== id);
      numwish.textContent=`${favourites.length}`
    } else {
      // ضيفه للمفضلة
      favourites.push(favourite);
            numwish.textContent=`${favourites.length}`

    }

    // تحديث ال localStorage
    localStorage.setItem("favourites", JSON.stringify(favourites));

    // تحديث شكل القلب
    updateHeartIcon(item, favourites);
  });
});

// تحديث شكل القلوب
function updateHeartIcon(item, favourites) {
  const id = item.getAttribute("data-id");
  const icon = item.querySelector(".btnHeart i");
  const exists = favourites.find(p => p.id === id);

  icon.classList.remove("fa-heart", "fa-heart-crack");

  if (exists) {
    icon.classList.add("fa-heart-crack");
  } else {
    icon.classList.add("fa-heart");
  }
}

// تحديث جميع القلوب عند فتح الصفحة
function updateAllHearts() {
  favourites = JSON.parse(localStorage.getItem("favourites")) || [];
  trendItems.forEach(item => updateHeartIcon(item, favourites));
}

// عرض المفضلة
const wishTableBody = document.querySelector(".wish-row2 table tbody");

function displayWish() {
  favourites = JSON.parse(localStorage.getItem("favourites")) || [];
  wishTableBody.innerHTML = "";

  favourites.forEach(favourite => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>
        <img src="${favourite.image}" width="100" data-id="${favourite.id}">
        <h4>${favourite.title}</h4>
      </td>
      <td><p>${favourite.price}</p></td>
      <td>
        <button class="delete-fav">Delete</button>
      </td>
    `;

    const deleteBtn = row.querySelector(".delete-fav");
    deleteBtn.addEventListener("click", () => {
      favourites = favourites.filter(p => p.id !== favourite.id);
      localStorage.setItem("favourites", JSON.stringify(favourites));
      displayWish();
      updateAllHearts();
    });

    wishTableBody.appendChild(row);
  });
}

// لما الصفحة تفتح
window.addEventListener("DOMContentLoaded", () => {
  updateAllHearts();
  if (wishTableBody) {
    displayWish();
  }
});

