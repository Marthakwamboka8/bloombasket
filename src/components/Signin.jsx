import axios from "axios"
import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom"

const Signin = () => {
    let navigate = useNavigate();
    // declare the two states here 
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [show, setShow] = useState(false)



    // 3 states for hosting data 
    const [loading, setLoading] = useState("")
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")
    // function to handle submit 
    const handlesubmit = async (e) => {
        e.preventDefault()
        setLoading("Please wait....")
        // create empty digital envelope to store user inputs
        const formdata = new FormData()
        // append/add 
        formdata.append("email", email)
        formdata.append("password", password)
        try {
            const response = await axios.post("https://higgs.alwaysdata.net/api/signin", formdata)
            setSuccess(response.data.message)
            setLoading("")
            // if login / signin is successful we save user to local storage 
            // NB: redirect user to homepage (getproduct) 
            if (response.data.user) {
                // login success
                localStorage.setItem("user", JSON.stringify(response.data.user))
                // redirect user to homepage 
                navigate("/")
            }
            else {
                // login failed 
                setSuccess(response.data.message)
            }
        }
        catch (error) {
            setError(error.message)
            setLoading("")

        }




    }
    return (
        <div className="auth-page">
            <div className="auth-box">
                <h1>Signin</h1>
                {/* bind the variables   */}
                <h2 className="text-warning">{loading}</h2>
                <h2 className="text-success">{success}</h2>
                <h2 className="text-danger">{error}</h2>

                <form action="" onSubmit={handlesubmit}>
                    <input type="email" clasNetwork Error className="form-control" placeholder="✉️Enter email" onChange={(e) => setEmail(e.target.value)} /><br />
                    <input type={show ? "text" : "password"} className="form-control" placeholder="🔒Enter password" onChange={(e) => setPassword(e.target.value)} /><br />
<label className="d-block text-start mb-3"><input type="checkbox" checked={show} onChange={() => setShow(!show)} /> Show password</label>
                    <input type="submit" value="signin" className="btn btn-primary col-md-12" />
                    <p>Do you have an account? <Link toNetwork Error
                        ="/Signup">Signup</Link></p>
                </form>

            </div>


        </div>
    )
}
export default Signin