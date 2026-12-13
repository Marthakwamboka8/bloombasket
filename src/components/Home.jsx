import React from "react";
import Footer from "./Footer";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Home = () => {
    const navigate = useNavigate();

    // open the payment page for the matching product in the shop
    const buy = async (key) => {
        try {
            const { data } = await axios.get("https://marthahiggs.alwaysdata.net/api/getproducts");
            const singleproduct = data.find((p) => p.product_name.toLowerCase().includes(key));
            if (singleproduct) return navigate("/makepayment", { state: { singleproduct } });
        } catch (e) {
            console.error(e);
        }
        navigate("/products");
    };

    return (
        <div>

            {/* HERO SECTION */}

            <section
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    padding: "100px 20px",
                    textAlign: "center",
                    color: "#fff",
                    position: "relative"
                }}
            >
                {/* pink overlay */}
                <div style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(255, 182, 193, 0.6)"
                }}></div>

                {/* content */}
                <div style={{ position: "relative", zIndex: 1 }}>
                    <h1 style={{ color: "#b30059", fontWeight: "bold" }}>
                        Fresh Flowers Delivered Daily 🌸
                    </h1>

                    <p style={{ color: "#4a004a", fontSize: "18px" }}>
                        Bringing beauty, love, and elegance to your doorstep
                    </p>

                    <a href="/products" className="btn btn-danger mt-3">
                        Shop Now
                    </a>
                </div>
            </section>

            {/* FEATURED PRODUCTS */}
            <section className="container my-5">
                <h2 className="text-center mb-4 text-danger">🌸 Our Popular Flowers</h2>

                <div className="row">

                    {/* Card 1 */}
                    <div className="col-md-4 mb-4">
                        <div className="card shadow h-100">
                            <img
                                src="https://images.unsplash.com/photo-1518895949257-7621c3c786d7"
                                className="card-img-top"
                                alt="Roses"
                            />
                            <div className="card-body text-center">
                                <h5 className="card-title">Roses</h5>
                                <p>Classic red roses for love & romance.</p>
                                <button className="btn btn-outline-danger" onClick={() => buy("rose")}>Buy Now</button>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="col-md-4 mb-4">
                        <div className="card shadow h-100">
                            <img
                                src="https://images.unsplash.com/photo-1468327768560-75b778cbb551" alt="Tulips"
                            />
                            <div className="card-body text-center">
                                <h5 className="card-title">Tulips</h5>
                                <p>Bright tulips to bring happiness.</p>
                                <button className="btn btn-outline-danger" onClick={() => buy("tulip")}>Buy Now</button>
                            </div>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="col-md-4 mb-4">
                        <div className="card shadow h-100">
                            <img
                                src="https://images.unsplash.com/photo-1525310072745-f49212b5ac6d" alt="Lilies"
                            />
                            <div className="card-body text-center">
                                <h5 className="card-title">Lilies</h5>
                                <p>Elegant lilies with a sweet fragrance.</p>
                                <button className="btn btn-outline-danger" onClick={() => buy("lil")}>Buy Now</button>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* CONTACT SECTION */}
            <section className="bg-light py-5 text-center">
                <h3 className="text-danger">Contact Us</h3>
                <p>Email: bloom@flowershop.com | Phone: +254 143957811</p>
            </section>

            {/* FOOTER */}
            <Footer />
            <footer className="bg-dark text-white text-center py-3">
                <b>Developed by Martha and Mike ©2026. All rights reserved</b>
            </footer>

        </div>
    );
};

export default Home;