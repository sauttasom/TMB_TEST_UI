import { useEffect, useState } from "react";
import { CheckOutAPI, fetchPhoneLists } from "../api/phoneAPI";
import { IProductPhoneList } from "../Interface/IProductPhoneList";
import { useNavigate } from "react-router";

function Home() {
    const [products, setProducts] = useState<IProductPhoneList[]>([]);
    const [carts, setCart] = useState<IProductPhoneList[]>([]);
    let navigate = useNavigate();
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const data = await fetchPhoneLists();
        setProducts(data);

        console.log("Fetched phone lists:", data);
    }
    const addtoCart = (productid: string) => {

        const product = products.find(product => product.product_id === productid);

        // if (product && product.remaining_amount && product.remaining_amount > 0) {
        //     product.remaining_amount -= 1;
        //     let isProductInCart = carts.filter(item => item.product_id === productid);

        //     if (isProductInCart.length > 0) {
        //         console.log("Product already in cart:", productid);

        //         setCart(prevCarts => [...prevCarts, { ...product, AmontProduct: (product.AmontProduct || 0) + 1 }]);
        //     } else {
        //         setCart(prevCarts => [...prevCarts, { ...product, AmontProduct: 1 }]);
        //     }

        // }
        if (!product || product.remaining_amount! <= 0) return;
        setProducts(prevProducts =>
            prevProducts.map(p =>
                p.product_id === product?.product_id
                    ? { ...p, remaining_amount: p.remaining_amount! - 1 }
                    : p
            )
        );

        setCart(prevCarts => {
            const exist = prevCarts.find(item => item.product_id === product?.product_id);

            if (exist) {
                return prevCarts.map(item =>
                    item.product_id === product?.product_id
                        ? { ...item, AmontProduct: (item.AmontProduct || 0) + 1 }
                        : item
                );
            }

            return [...prevCarts, { ...product, AmontProduct: 1 }];
        });

    }


    const removeFromCart = (productid: string) => {
        const index = carts.findIndex(item => item.product_id === productid);
        if (index !== -1) {
            const product = carts[index];
            setCart(prevCarts => prevCarts.filter((_, i) => i !== index));
            setProducts(prevProducts =>
                prevProducts.map(p =>
                    p.product_id === product.product_id
                        ? { ...p, remaining_amount: (p.remaining_amount || 0) + 1 }
                        : p
                )
            );
        }
    }
    const IncremetProduct = (productid: string) => {
        const productInCart = carts.find(item => item.product_id === productid);
        if (productInCart) {
            setProducts(prevProducts =>
                prevProducts.map(p =>
                    p.product_id === productid
                        ? { ...p, remaining_amount: (p.remaining_amount || 0) - 1 }
                        : p
                )
            );

            setCart(prevCarts => {
                const exist = prevCarts.find(item => item.product_id === productid);

                if (exist) {
                    return prevCarts.map(item =>
                        item.product_id === productid
                            ? { ...item, AmontProduct: (item.AmontProduct || 0) + 1 }
                            : item
                    );
                }

                return [...prevCarts];
            });
        }
    }
    const clearCart = () => {
        // Restock products
        carts.forEach(cartItem => {
            setProducts(prevProducts =>
                prevProducts.map(p =>
                    p.product_id === cartItem.product_id
                        ? { ...p, remaining_amount: (p.remaining_amount || 0) + (cartItem.AmontProduct || 0) }
                        : p
                )
            );
        });
        // Clear cart
        setCart([]);
    }
    const CheckOut = async () => {
        const response = await CheckOutAPI(carts);
        if (response.ok) {
            let totalMoney = 0;
            carts.forEach(cartItem => {
                totalMoney += (cartItem.product_price || 0) * (cartItem.AmontProduct || 0);
            });
            alert(`ชำระเงินสำเร็จ รวม ${totalMoney.toPrecision(2)} บาท`);
            setCart([]);
            window.location.reload();
        }

    }
    const DecreaseProduct = (productid: string) => {
        const productInCart = carts.find(item => item.product_id === productid);
        if (productInCart && productInCart.AmontProduct && productInCart.AmontProduct > 0) {
            setProducts(prevProducts =>
                prevProducts.map(p =>
                    p.product_id === productid
                        ? { ...p, remaining_amount: (p.remaining_amount || 0) + 1 }
                        : p
                )
            );
            setCart(prevCarts => {
                const exist = prevCarts.find(item => item.product_id === productid);
                if (exist) {
                    return prevCarts.map(item =>
                        item.product_id === productid
                            ? { ...item, AmontProduct: (item.AmontProduct || 0) - 1 }
                            : item
                    ).filter(item => item.AmontProduct && item.AmontProduct > 0);
                }
                return [...prevCarts];
            });
        }
    }
    return (
        <div className="container py-3">
            <header>
                <div className="d-flex flex-column flex-md-row align-items-center pb-3 mb-4 border-bottom">
                    <a href="/" className="d-flex align-items-center text-dark text-decoration-none">
                        <span className="fs-4">Pricing example</span>
                    </a>
                    <nav className="d-inline-flex mt-2 mt-md-0 ms-md-auto">
                        <button type="button" className="btn btn-primary position-relative">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-cart" viewBox="0 0 16 16">
                                <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l1.313 7h8.17l1.313-7zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
                            </svg>
                            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                            >
                                {carts.length}

                            </span>
                        </button>

                    </nav>
                </div>

            </header>
            <main>
                <div className="row mb-3 text-center">
                    <div className="card">
                        <div className="card-header py-3">
                            <h4 className="my-0 fw-normal">ตะกร้าสินค้า</h4>
                        </div>
                        <div className="card-body">
                            <h1 className="card-title pricing-card-title">{carts.length} <small className="text-muted fw-light">รายการ</small></h1>
                            {carts && <table className="table table-bordered">
                                <thead>
                                    <tr>
                                        <th>Product Name</th>
                                        <th>Product price</th>
                                        <th>Amount Product</th>
                                        <th>Stock Remain</th>
                                        <th>Remove Product</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {carts.map((cartItem: any, index: any) => (
                                        <tr key={index}>
                                            <td>{cartItem.product_name}</td>
                                            <td>{cartItem.product_price}</td>
                                            <td>{
                                                cartItem.AmontProduct
                                            }</td>
                                            <td>
                                                <button className="btn btn-success  mr-1"
                                                    style={{ marginRight: "5px" }}
                                                    disabled={products.find(p => p.product_id === cartItem.product_id)?.remaining_amount === 0}
                                                    onClick={() => IncremetProduct(cartItem.product_id)} >+</button>

                                                <button className="btn btn-danger" onClick={() => DecreaseProduct(cartItem.product_id)}>-</button>
                                            </td>
                                            <td>
                                                <button className="btn btn-danger" onClick={() => removeFromCart(cartItem.product_id)}>Remove</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>}
                        </div>
                        <div className="card-footer">
                            <button className="btn btn-outline-primary" disabled={carts.length === 0} style={{ marginRight: "5px" }} onClick={() => CheckOut()}>จ่ายเงิน</button>
                            <button className="btn btn-outline-danger" onClick={() => clearCart()}>ล้างตะกร้าสินค้า</button>

                        </div>
                    </div>

                </div>
                <div className="row row-cols-1 row-cols-md-3 mb-3 text-center">
                    {products && products.map((item) => (
                        <div className="col">
                            <div className="card mb-4 rounded-3 shadow-sm">
                                <div className="card-header py-3">
                                    <h4 className="my-0 fw-normal">{item.product_name}</h4>
                                </div>
                                <div className="card-body">
                                    <img src={item.product_img} className="bd-placeholder-img rounded-circle" width="140" height="140" aria-label="Placeholder: 140x140" ></img>
                                    <h1 className="card-title pricing-card-title">{item.product_price}/$ </h1>
                                    <ul className="list-unstyled mt-3 mb-4">

                                        <li>เหลือ {item.remaining_amount}</li>
                                    </ul>

                                    <button type="button"
                                        disabled={item.remaining_amount === 0}
                                        onClick={() => { addtoCart(item.product_id!) }}
                                        className="w-100 btn btn-lg btn-outline-primary">เพิ่มลงตะกล้า</button>
                                </div>

                            </div>
                        </div>

                    ))}


                </div>

            </main>
        </div>

    );
}
export default Home;