import React, { useEffect, useState } from 'react';
import Layout from '../Layout/Layout';
import { useParams } from 'react-router-dom';
import { postDeatils } from '../APIRequest/APIRequest';
import BlogDetails from '../Component/BlogDetails';
import Loader from '../Component/Loader';

const DetailsPage = () => {
    let {postID} = useParams();
    let [list,setList] = useState(null)
        useEffect(()=>{
            (async()=>{
                let res = await postDeatils(postID);
                setList(res)
            })()
        },[postID])


    return (
        <Layout>
            {list === null?<Loader/>:<BlogDetails list={list}/>}
        </Layout>
    );
};

export default DetailsPage;