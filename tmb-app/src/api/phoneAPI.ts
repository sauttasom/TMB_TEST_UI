

//https://localhost:7240/Phone/api/phone-list

import { IProductPhoneList } from "../Interface/IProductPhoneList";

const API_BASE_URL = 'https://localhost:7240/Phone/api';
import("../Interface/IProductPhoneList")
export const fetchPhoneLists = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/phone-list`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching phone details:', error);
        throw error;
    }
};
export const CheckOutAPI = async (carts: IProductPhoneList[]) => {
    try {
        return await fetch(`${API_BASE_URL}/checkout`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(carts.map(c => ({
                product_id: c.product_id,
                AmontProduct: c.AmontProduct,
                product_price: c.product_price
            })))
        });
    } catch (error) {
        console.error('Error fetching phone details:', error);
        throw error;
    }
};
