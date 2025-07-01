// // // import React from 'react';
// // // import './List.css';

// // // const List = () => {
// // //     return (
// // //         <div>
// // //             Add Items
// // //         </div>
// // //     );
// // // }

// // // export default List;

// // // filepath: /c:/Users/Tanvi/Downloads/a (1)/a/admin/src/pages/List/List.jsx
// // import React from 'react';
// // import './List.css';
// // import axios from 'axios';
// // import {toast} from 'react-toastify';

// // const List = () => {

// //     const url="http://localhost:4000";
// //     const [list, setList] = useState([]);

// //     const fetchList = async () => {
// //         const response = await axios.get(`${url}/api/food/list`);
// //         console.log(response.data);
// //         if(response.data.success){
// //             setList(response.data.data)
// //         }
// //         else{
// //             toast.error("Error");
// //         }
// //     }

// //     useEffect(() => {
// //         fetchList();
// //     }, []);
// //     return (
// //         <div className='list add flex-col'>
// //             <p>All Foods List</p>
// //             <div className='"list-table'>
// //                 <div className="list-table-format title">
// //                     <b>Image</b>
// //                     <b>Name</b>
// //                     <b>Category</b>
// //                     <b>Price</b>
// //                     <b>Action</b>
// //                 </div>
// //             </div>
// //         </div>
// //     );
// // }

// // export default List;
// import React, { useState, useEffect } from 'react';
// import './List.css';
// import axios from 'axios';
// import { toast } from 'react-toastify';

// const List = () => {
//     const url = "http://localhost:4000";
//     const [list, setList] = useState([]);

//     const fetchList = async () => {
//         const response = await axios.get(`${url}/api/food/list`);
//         console.log(response.data);
//         if (response.data.success) {
//             setList(response.data.data);
//         } else {
//             toast.error("Error");
//         }
//     };

//     useEffect(() => {
//         fetchList();
//     }, []);

//     return (
//         <div className='list add flex-col'>
//             <p>All Foods List</p>
//             <div className='list-table'>
//                 <div className="list-table-format title">
//                     <b>Image</b>
//                     <b>Name</b>
//                     <b>Category</b>
//                     <b>Price</b>
//                     <b>Action</b>
//                 </div>
//                 {list.map((item, index) => (
//                     return(
//                         <div key={index} className="list-table-format">
//                             <img src={`${url}/images/`+ item.image} alt="" />
//                             <p>{item.name}</p>
//                             <p>{item.category}</p>
//                             <p>{item.price}</p>
//                         </div>
//                     );
//                 )
//             </div>
//         </div>
//     );
// };

// export default List;
import React, { useState, useEffect } from 'react';
import './List.css';
import axios from 'axios';
import { toast } from 'react-toastify';

const List = ({url}) => {
    const [list, setList] = useState([]);

    const fetchList = async () => {
        const response = await axios.get(`${url}/api/food/list`);
        if (response.data.success) {
            setList(response.data.data);
        } else {
            toast.error("Error");
        }
    };

    const removeFood=async(foodId) =>{
        const response=await axios.post(`${url}/api/food/remove`,{id:foodId});
        await fetchList();
        if(response.data.success){
            toast.success(response.data.message);
        }
        else{
            toast.error("Error");
        }
    }

    useEffect(() => {
        fetchList();
    }, []);

    return (
        <div className='list add flex-col'>
            <p>All Foods List</p>
            <div className='list-table'>
                <div className="list-table-format title">
                    <b>Image</b>
                    <b>Name</b>
                    <b>Category</b>
                    <b>Price</b>
                    <b>Action</b>
                </div>
                {list.map((item, index) => (
                    <div key={index} className="list-table-format">
                        <img src={`${url}/images/` + item.image} alt="" />
                        <p>{item.name}</p>
                        <p>{item.category}</p>
                        <p>{item.price}</p>
                        <p onClick={()=>removeFood(item._id)}>X</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default List;