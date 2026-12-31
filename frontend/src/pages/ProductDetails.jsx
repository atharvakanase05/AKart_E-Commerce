import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

function ProductDetails(){
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
    const {id} = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const {addToCart} = useCart();

    useEffect(() => {
        fetch(`${BASEURL}/api/products/${id}/`)
            .then((response) => {
                if(!response.ok){
                    throw new Error("Failed to fetch product details");
                }
                return response.json();
            })
            .then((data) => {
                setProduct(data);
                setLoading(false);
            })
            .catch((error) => {
                setError(error.message);
                setLoading(false);
            })
    },[id, BASEURL]); // If anything change from both, then useEffect re-renders

    if(loading){
        return <div>Loading...</div>
    }
    if(error){
        return <div>Error: {error}</div>
    }
    if(!product){
        return <div>No products found.</div>
    }

    const handleAddToCart = () => {
        if(!localStorage.getItem('access_token')){
            window.location.href = "/login";
            return;
        }
        addToCart(product.id);
    }
    return(
        <div className="min-h-screen bg-gray-100 flex justify-center items-center py-10">
            <div className="bg-white shadow-lg rounded-2xl p-8 max-w-3xl p-8 max-w-3xl w-full">
                <div className="flex flex-col md:flex-row gap-8">
                    <img 
                        src={`${product.image}`}  
                        alt={product.name} 
                        className="w-full md:w-1/2 h-auto object-contain rounded-lg"
                    />
                    <div className="flex-1">
                        <h1 className="text-3xl font-bold text-gray-800 mt-4">
                            {product.name}
                        </h1>
                        <p className="text-gray-600 mb-6">{product.description}</p>
                        <p className="text-2xl font-semibold text-green-600 mb-6">₹ {product.price}</p>
                        <button onClick={handleAddToCart}
                            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition mt-6" >
                            Add to Cart 🛒
                        </button>
                        {/* Home Button */}
                        <div className="mt-4">
                            <a href="/" className="text-blue-600 hover:underline">
                                &larr; Back to Home
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default ProductDetails;