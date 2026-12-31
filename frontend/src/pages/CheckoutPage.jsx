import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { authFetch } from "../utils/auth";

function CheckoutPage(){
    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;
    const navigate  = useNavigate();
    const {clearCart} = useCart();
    const [successMessage, setSuccessMessage] = useState("");

    const [form, setForm] = useState({
        name: "",
        address: "",
        phone: "",
        payment_method: "COD",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name] : e.target.value,
        });
    }
    const handleSubmit = async(e) => {
        e.preventDefault();
        try{
            const response = await authFetch(`${BASEURL}/api/orders/create/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });
            const data = await response.json();
            if(response.ok){
                clearCart();
                setSuccessMessage("Order Placed Successfully!");
                setTimeout(() => {
                    navigate("/");
                }, 1200); 
            }else{
                alert(data.error || "Failed to place order.");
            }
        }catch(error){
            console.error("An Error occured. Please try again.");
        }
    }

    return(
        <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
                <h1 className="text-3xl font-bold text-center mb-6">Checkout</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input 
                      type="text" 
                      name="name"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="w-full border rounded-lg p-2"
                    />
                    <textarea 
                        name="address"
                        placeholder="Address"
                        value={form.address}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-2"
                    />
                    <input 
                        type="tel" 
                        name="phone"
                        placeholder="Phone Number"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-2"
                    />
                    <select 
                        name="payment_method"
                        value={form.payment_method}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-2"
                    >
                        <option value="COD">Cash on Delivery</option>
                        <option value="ONLINE">Online Payment</option>
                    </select>
                    <button
                        className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-300"
                    >
                        Place Order
                    </button>
                </form>
                {successMessage && (
                    <div className="mt-5 bg-green-100 text-green-700 p-3 rounded-lg text-center font-semibold">
                        ✓ {successMessage}
                    </div>
                )}
            </div>
        </div>
    )
}
export default CheckoutPage;