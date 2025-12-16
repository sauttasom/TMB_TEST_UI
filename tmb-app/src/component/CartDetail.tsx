import React from 'react';

interface CartDetailProps {
    productName: string;
    productId: string;
    stockRemain: number;
}

interface CartsDetailProps {
    items: CartDetailProps[];
}



const CartsDetail: React.FC<CartsDetailProps> = ({ items }) => {
    return (
        <div className='container-lg'>
            <div className="py-3 mb-4 border-bottom">
                <div className="fs-4 fw-bold">Cart Details</div>
            </div>
            <div>
                <table className="table table-bordered">
                    <thead>
                        <tr>
                            <th>Product Name</th>
                            <th>Product Id</th>
                            <th>Stock Remain</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((cartItem: any, index: any) => (
                            <tr key={index}>
                                <td>{cartItem.productName}</td>
                                <td>{cartItem.productId}</td>
                                <td>{cartItem.stockRemain}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

    );
}

export default CartsDetail