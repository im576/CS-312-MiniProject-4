



import { useEffect, useState } from "react";
import api from "./api.js";
import Navbar from "./components/Navbar";
import Signin from "./components/Signin";
import Signup from "./components/Signup";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";

function App() 

{
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [authMode, setAuthMode] = useState("signin");

  const [loading, setLoading] = useState(true);




  useEffect(() => {
    const load = async () => {
      try 
      
      
      {
        const meRes = await api.get("/me");
        setUser(meRes.data.user);
      } 
      
      
      catch (err) 
      
      
      {

        setUser(null);
      }

      const postsRes = await api.get("/posts");
      setPosts(postsRes.data);
      setLoading(false);


    };


    load();

  }, []);


  const handleSignin = async (user_id, password) => 
    
    
    {
    const res = await api.post("/signin", 
      
      
      
      { user_id, password });


    setUser(res.data.user);

  };

  const handleSignup = async (user_id, password, name) => 
    
    {

    await api.post("/signup", { user_id, password, name });

    setAuthMode("signin");

  };



  const handleSignout = async () => 
    
    {
    await api.post("/signout");

    setUser(null);

  };

  const handleCreatePost = async (title, body) => 
    
    
    {

    const res = await api.post("/posts", { title, body });

    setPosts((prev) => [res.data, ...prev]);


  };

  const handleUpdatePost = async (id, title, body) => 
    {
    const res = await api.put(`/posts/${id}`, 
      
      
      
      { title, body });

    setPosts((prev) => prev.map((p) => (p.blog_id === id ? res.data : p)));

  };

  const handleDeletePost = async (id) => 
    {
    await api.delete(`/posts/${id}`);
    setPosts((prev) => prev.filter((p) => p.blog_id !== id));


  };

  if (loading) 
    
    {

    return <div className="container py-4">Loading…</div>;

    
  }

  return (
    <>
      <Navbar

        user={user}

        onSignout={handleSignout}
        onShowSignin={() => setAuthMode("signin")}
        onShowSignup={() => setAuthMode("signup")}


      />
      <div className="container py-4" style={{ maxWidth: "800px" }}>
        {!user ? ( authMode === "signin" ? ( <Signin onSignin={handleSignin} onSwitch={() => setAuthMode("signup")} /> ) : (  <Signup onSignup={handleSignup} onSwitch={() => setAuthMode("signin")} /> ) ) : (
          <>
            <PostForm onCreate={handleCreatePost} />
            <PostList
              posts={posts}
              currentUser={user}


              onUpdate={handleUpdatePost}
              onDelete={handleDeletePost}

            />
          </>
        )}

        
      </div>
    </>
  );
}

export default App;