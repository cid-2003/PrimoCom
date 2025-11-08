import React from "react";
import { Title, TitleSm } from "../components/common/Title";
import BlogCard from "../components/BlogCard";

const Blog = () => {
  return (
    <>
      <section className="agency bg-top">
        <div className="container">
          <div className="heading-title">
            <TitleSm title="NOTRE BLOG" />
            <br />
            <Title title="Insights et tendances du digital " className="title-bg" />
          </div>
          <BlogCard/>
        </div>
      </section>
      <br />
      <br />
    </>
  );
};

export default Blog;


