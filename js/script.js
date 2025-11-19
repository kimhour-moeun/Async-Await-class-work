import  {getData}  from "../store/get-data.js";    
import { cardProductComponent } from "../components/card-products.js";

// calling function
const productData = await getData ("products");
console.log(productData);
const userData = await getData ("users");
console.log(userData);

// render product
let container = document.getElementById("card-container");
productData.map(product => {
    container.innerHTML += cardProductComponent(product)
});  

// when user click on card 
productData.map(product => {
    const button = document.getElementById(`${product.id}`);
    if (button){
        button.addEventListener("click", ()=> {
            window.location.href = `/html/details.html?id=${product.id}`
        })
    }
});
    
