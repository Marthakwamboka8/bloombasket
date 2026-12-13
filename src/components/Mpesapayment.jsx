import { supabase } from "../supabase"
import { useState } from "react"
import{useLocation,useNavigate}from "react-router-dom"
import axios from "axios"
import React from "react"
const Mpesapayment=()=>{
    const {singleproduct}=useLocation().state || {}
    const navigate=useNavigate()
        const imagepath="https://marthahiggs.alwaysdata.net/static/images/"  
        // declare your states 
      
        const[phone,setPhone]=useState("")
        const[loading,setLoading]=useState("")
        const[success,setSuccess]=useState("")
        const[error,setError]=useState("")
        // function to make payment 
        const handlesubmit=async(e)=>{
            e.preventDefault()
            setLoading("please wait...")
            // create empty envelope to store user input 
            const formdata=new FormData()
            // append
            formdata.append("phone",phone)
            formdata.append("amount",singleproduct.product_cost)
            try{
                const response=await axios.post("https://marthahiggs.alwaysdata.net/api/mpesa_payment",formdata)
                setSuccess(response.data.message)
                // saved to the order history when signed in
                await supabase.from("orders").insert({product_name:singleproduct.product_name,amount:singleproduct.product_cost,phone})
                setLoading("")
            }
            catch(error){
                setError("Something went wrong")
                setLoading("")

            }
        }

    if(!singleproduct){
        return <div className="p-5"><p>No product selected.</p><button className="btn btn-danger" onClick={()=>navigate("/products")}>Go to shop</button></div>
    }

    return(
      <div className="container py-3 text-start">
        <button type="button" className="btn btn-outline-dark mb-3" onClick={()=>navigate("/products")}>← Back to shop</button>
        <div className="d-flex flex-wrap gap-4 justify-content-center align-items-start bg-white shadow rounded p-4">
            <img src={imagepath+singleproduct.product_photo} alt={singleproduct.product_name} className="product-photo"/>
            <div style={{flex:"1 1 300px",maxWidth:"440px"}}>
                <h1 className="h3 text-success">Make payment - Lipa na M-Pesa</h1>
                <h2 className="h4">{singleproduct.product_name}</h2>
                <p>{singleproduct.product_description}</p>
                <p className="fw-bold text-success">KSh {singleproduct.product_cost}</p>
                <p className="text-warning">{loading}</p>
                <p className="text-success">{success}</p>
                <p className="text-danger">{error}</p>
                <form onSubmit={handlesubmit}>
                    <input type="tel" required pattern="254[0-9]{9}" className="form-control mb-3" placeholder="254xxxxxxxxx"
                    onChange={(e)=>setPhone(e.target.value)}/>
                    <button className="btn btn-success w-100" type="submit">Make payment</button>
                </form>
            </div>
        </div>
      </div>
    )
}
export default Mpesapayment