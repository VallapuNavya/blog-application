import {Link} from 'react-router-dom'
function BlogItem({blog}){
    // return(
    //     <div style={{
    //         border:"1px solid #ddd",
    //         padding:"15px",
    //         marginBottom:"10px",
    //         borderRadius:"6px"
    //     }}>
    //         <h3>{blog.title}</h3>
    //         <p>{blog.description}</p>
    //         <link to={`/blogs/${blog.id}`}>Read More</link>
    //     </div>
    // )
    return (
        <div>
          <h3>{blog.title}</h3>
          <p>{blog.description}</p>
          <video width="200" muted>
              <source src={blog.video} type="video/mp4"/>
          </video>
          <br/>
          <Link to={`/blogs/${blog.id}`}>Read More</Link>
        </div>
      );
}
export default BlogItem;