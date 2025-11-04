



import { useState } from "react";

export default function PostForm({ onCreate }) 


{

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");



  const submit = async (e) => {e.preventDefault();await onCreate(title, body);setTitle("");setBody("");};

  return (

    <div className="card mb-4 shadow-sm">
      <div className="card-body">



        <h5 className="card-title">Create a new post</h5>
        <form onSubmit={submit}>


          <div className="mb-2">
            <input className="form-control"placeholder="Title"value={title}onChange={(e) => setTitle(e.target.value)}required/>

          </div>


          <div className="mb-2">
            <textarea className="form-control" placeholder="Write your post..." value={body} onChange={(e) => setBody(e.target.value)} rows={3} required/>

          </div>


          <button className="btn btn-success">Publish</button>

        </form>
      </div>
    </div>
  );
}