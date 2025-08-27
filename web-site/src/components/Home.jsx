


import { useEffect, useState } from 'react'
import HeaderComponent from './HeaderComponent'
import Data from '../utils/Data.json'
import '../styles/Home.css'
const Home = () => {
    const [products, setProducts] = useState([])
    const [category, setCategory] = useState("")
    const [price, setPrice] = useState(0)
    const [name, setName] = useState("")


    useEffect(() => {
        setProducts(Data)
    }, []
    )

    return (

        <>
            <header><HeaderComponent /></header>
            <div id="container">
                <div id="Square"></div>
                <div id="content">
                    <h1>Welcome to Our Website!</h1>
                    <p>We are glad to have you here. Explore our services and offerings.</p>
                    <href id="Learn-link">Learn more</href>
                </div>
            </div>
            <div id="products">
                <h1>Our Products</h1>
                <div id="product-list">
                {products && products.filter((item)=> (category==""||item.category==category)&&(name==""||item.title==name)&&(price==0||item.price==price)).map((item) =>
                    <div class="product-card" key={item.id}>
                        <img src={item.image} alt={item.name} />
                        <h3>{item.title}</h3>
                        <p>${item.description}</p>
                    </div>
                    
                )
               }
               {products && products.filter((item)=> (name==""||item.title==name)&&(price==0||item.price==price)).length==0 && <h2 id="error">No products found in this category</h2>}
                </div>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">All Categories</option>
                {products && products.map((item) =>
                <option key={item.id} value={item.category}>{item.category}</option>
                ) }
                </select>
                <input placeholder='enter title for search' value={name} onChange={(e)=>{setName(e.target.value)}}></input>
                <input id="price" type="number"  value={price} onChange={(e)=>{setPrice(e.target.valueAsNumber)}}></input>

            </div>
            <footer>2024 Company Name . All Rights reserved</footer>
        </>
    )
}
export default Home;