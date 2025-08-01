import React from 'react';
import { useParams } from 'react-router-dom';

const ProductPage = () => {
    let {id,name} = useParams();
    return (
        <div>
            <h4>Id:{id}</h4>
            <h4>Name:{name}</h4>
            This is Product Page
        </div>
    );
};

export default ProductPage;