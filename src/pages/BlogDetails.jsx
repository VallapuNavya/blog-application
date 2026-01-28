import { useParams, Link } from "react-router-dom";
import blogs from "../data/blogs";

function BlogDetails() {
  const params = useParams();
  const blogId = parseInt(params.id, 10);

  const blog = blogs.find(blog => blog.id === blogId);

  if (!blog) {
    return <h2>Blog Not Found</h2>;
  }

  return (
    <div>
      <h1>{blog.title}</h1>
      <p>{blog.content}</p>
  
      <h3>Video Preview</h3>
      <video width="400" controls>
        <source src={blog.video} type="video/mp4" />
        Your browser does not support video.
      </video>
  
      <br /><br />
      <Link to="/">← Back to Blogs</Link>
    </div>
  );
  
}

export default BlogDetails;
