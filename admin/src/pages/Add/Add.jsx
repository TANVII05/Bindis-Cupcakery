import React, { useState } from 'react';
import './Add.css';
import { assets } from '../../assets/assets'; // Ensure this import is correct
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Add = ({url}) => {
    const [image, setImage] = useState(false);
    const [data, setData] = useState({
        name: '',
        description: '',
        category: 'Cakes',
        price: ''
    });

    const onChangeHandler = (event) => {
        const { name, value } = event.target;
        setData(data => ({ ...data, [name]: value }));
    }

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("description", data.description);
        formData.append("category", data.category);
        formData.append("price", Number(data.price));
        formData.append("image", image);
        const response = await axios.post(`${url}/api/food/add`, formData);
        if (response.data.success) {
            setData({
                name: '',
                description: '',
                category: 'Cakes',
                price: ''
            });
            setImage(false);
            toast.success(response.data.message);
        } else {
            toast.error(response.data.message);
        }
    }

    return (
        <div className="add-page">
            <div className="add-form">
                <form className='flex-col' onSubmit={onSubmitHandler}>
                    <div className="add-img-upload flex-col">
                        <p>Upload image</p>
                        <label htmlFor="image">
                            <img src={image ? URL.createObjectURL(image) : assets.upload} alt="Upload" />
                        </label>
                        <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden required />
                    </div>
                    <div className="add-product-name flex-col">
                        <p>Product name</p>
                        <input onChange={onChangeHandler} value={data.name} type="text" name="name" placeholder='Type Here' required />
                    </div>
                    <div className="add-product-description flex-col">
                        <p>Product description</p>
                        <textarea onChange={onChangeHandler} value={data.description} name="description" rows="6" placeholder='Write Content Here' required />
                    </div>
                    <div className="add-category-price">
                        <div className="add-category flex-col">
                            <p>Product Category</p>
                            <select onChange={onChangeHandler} name="category" value={data.category} required>
                                <option value="Cakes">Cakes</option>
                                <option value="Jar and Glass Desserts">Jar and Glass Desserts</option>
                                <option value="Cakepops">Cakepops</option>
                                <option value="Cheesecake and Pastries">Cheesecake and Pastries</option>
                                <option value="Icecreams">Icecreams</option>
                                <option value="Donuts">Donuts</option>
                                <option value="Cookies">Cookies</option>
                                <option value="Truffle Balls">Truffle Balls</option>
                                <option value="Fudge">Fudge</option>
                                <option value="Brownies">Brownies</option>
                            </select>
                        </div>
                        <div className="add-price flex-col">
                            <p>Product Price</p>
                            <input onChange={onChangeHandler} value={data.price} type="number" name="price" placeholder='150Rs' required />
                        </div>
                    </div>
                    <button type="submit" className='add-btn'>ADD</button>
                </form>
            </div>
        </div>
    );
}

export default Add;