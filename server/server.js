const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let products = [
{
name: "Premium Headphones",
category: "Electronics",
variants: [
{
sku: "HP-BL-001",
color: "Black",
price: 199.99,
stock: 15
},
{
sku: "HP-WH-001",
color: "White",
price: 209.99,
stock: 8
}
],
reviews: [
{
userId: "65f4a8b7c1e6a8c1f4b8c7d1",
rating: 5,
comment: "Excellent sound quality"
}
],
avgRating: 5
}
];

app.get("/api/products", (req,res)=>{
res.json(products);
});

app.get("/api/category-rating",(req,res)=>{

const result = {};

products.forEach(p=>{
if(!result[p.category]){
result[p.category]=[];
}
result[p.category].push(p.avgRating);
});

const ratings = Object.keys(result).map(cat=>{
const avg = result[cat].reduce((a,b)=>a+b,0)/result[cat].length;
return {_id:cat,avgCategoryRating:avg};
});

res.json(ratings);
});

app.listen(5000,()=>console.log("Server running"));