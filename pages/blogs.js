import Head from 'next/head'
import React from 'react'
import Blog from '../sections/Blog'

const BlogPage = () => {
  return (
    <>
    <Head>
        <title>Notre Blog</title>
    </Head>
    <Blog/>
    </>
  )
}

export default BlogPage