import React, { useEffect, useState } from "react";
import { deletePost, getPost } from "../api/PostApi";
// import "./Post.css";
import "../App.css";
import Form from "./Form";

const Posts = () => {
  const [data, setData] = useState([]);
  const [updateData,setUpdateData]=useState({});

  const fetchdata = async () => {
    const response = await getPost();
    // console.log(response.data);
    setData(response.data);
  };

  useEffect(() => {
    fetchdata();
  }, []);

  const handleDeletePost = async (id) => {
    try {
      const res = await deletePost(id);
      console.log("Delete response:", res);
      if (res.status === 200) {
        // Remove the deleted post from the state
        const updatedData = data.filter((post) => post.id !== id);
        setData(updatedData);
      } else {
        console.log("Failed to delete the post.");
      }
    } catch (error) {
      console.log("Error deleting post:", error);
    }
  };

  const handleUpdateButton=(curEle)=>setUpdateData(curEle);

  return (
    <>
    <section className="section-form">
        <Form  data={data} setData={setData} updateData={updateData} setUpdateData={setUpdateData}/>
    </section>
      <section className="section-post">
        <ol>
          {data.map((curEle) => {
            const { id, title, body } = curEle;
            return (
              <li key={id}>
                <p>Title :{title}</p>
                <p>Body :{body}</p>
                <button onClick={()=> handleUpdateButton(curEle)}>Edit</button>
                <button className="btn-delete" onClick={() => handleDeletePost(id)}>
                  Delete
                </button>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
};

export default Posts;
