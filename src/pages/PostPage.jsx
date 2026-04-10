import React, { useEffect, useState } from "react";
import Posts from "../components/posts";
import Nav from "../components/nav";
import Footer from "../components/footer";

export default function PostPage() {
  const [posts, setPosts] = useState([]);
  const [tags, setTags] = useState("");

  useEffect(() => {
    let fetchdata=  async ()=>{
    try {
      let url = "https://dummyjson.com/posts?limit=5";
      if (tags) {
        url = `https://dummyjson.com/posts/tag/${tags}?limit=5`;
      }
  let res= await fetch(url)
       let data= await res.json()
          const postsInfo = data.posts.map((item) => ({
            id: item.id,
            title: item.title,
            body: item.body,
            reactions: item.reactions,
          }));
          setPosts(postsInfo);
        }
       
     catch {
      (err) => console.log("err:", err);
    }
  }
  fetchdata()
  }, [tags]);

  return (
    <>
      <Nav />

      <div className="container my-5">
        <h2 className="text-center mb-4 text-primary fw-bold">Latest Posts</h2>
        <div className="mb-3 rounded w-25 text-center ">
          <select
            className="form-select text-center rounded-5"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          >
            <option value="">Tags</option>
            <option value="history">History</option>
            <option value="crime">Crime</option>
          </select>
        </div>
        <div> 

        </div>
        {posts.length === 0 ? (
          <p className="text-center text-muted">Loading posts...</p>
        ) : (
          <div className="row g-4">
            {posts.map((info) => (
              <div
                key={info.id}
                className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex"
              >
                <Posts Pinfo={info} />
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}
