import blogs from '../data/blogs'
import BlogItem from '../components/BlogItem'
function Home(){
    return(
        <div>
            <h1>Blog Application</h1>
            {blogs.map(blog=>(
                <BlogItem key={blog.id} blog={blog}/>
            ))}
        </div>
    );
}
export default Home;
// function Home() {
//     return <h1>Home Page Works</h1>;
//   }
  
//   export default Home;
  