import { cardDetailsComponent } from "../components/card-products-copy.js";
import { getData } from "../store/get-data.js";

// data get from api
const data = await getData("products");

// query id from Url
const param = new URLSearchParams(window.location.search);
const id = param.get("id");

const products = data.find(p => String(p.id) === String(id));

if (products){
    const productDetails = document.getElementById("product-card");
    productDetails.innerHTML = cardDetailsComponent(products);
}