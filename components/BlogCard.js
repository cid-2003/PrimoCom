import React from "react";
import Card from "./common/Card";
import { blogdata } from "../assets/data/dummydata";

const BlogCard = () => {
  return (
    <div>
      <div className="container">
        <div className="heading-title">
          
        </div>
        <div className="container blog-card grid-2 ">
          {blogdata.map((item) => (
            <Card data={item} key={item.id} path="/blogs" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
