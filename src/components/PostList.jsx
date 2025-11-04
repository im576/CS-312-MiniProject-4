


import { useState } from "react";

export default function PostList({ posts, currentUser, onUpdate, onDelete }) 

{
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");


  const startEdit = (post) => 
    
    {

    setEditingId(post.blog_id);
    setEditTitle(post.title);
    setEditBody(post.body);
  };

  const submitEdit = async (e) => 
    
    {

    e.preventDefault();
    await onUpdate(editingId, editTitle, editBody);
    setEditingId(null);
  };



  return (
    <>
      {posts.map((p) => (
        <div key={p.blog_id} className="card mb-3 shadow-sm">
          <div className="card-body">


            {editingId === p.blog_id ? (
              <form onSubmit={submitEdit}>
                <input className="form-control mb-2"value={editTitle}onChange={(e) => setEditTitle(e.target.value)}
                />
                <textarea className="form-control mb-2" value={editBody}onChange={(e) => setEditBody(e.target.value)}rows={3}
                />


                <button className="btn btn-primary btn-sm">Save</button>
                <button type="button" className="btn btn-link btn-sm" onClick={() => setEditingId(null)}
                >
                  Cancel
                </button>

              </form>
            ) : (
              <>
                <h3>{p.title}</h3>
                <p className="text-muted small">


                  By {p.creator_name} — {new Date(p.date_created).toLocaleString()}
                </p>

                <p>{p.body}</p>
              </>
            )}



          </div>



          {currentUser && currentUser.user_id === p.creator_user_id && editingId !== p.blog_id && (
            <div className="card-footer bg-white border-0 pt-0">



              <button className="btn btn-outline-primary btn-sm me-2" onClick={() => startEdit(p)}>
                Edit
              </button>


              <button className="btn btn-outline-danger btn-sm" onClick={() => onDelete(p.blog_id)}>
                Delete
              </button>

              
            </div>
          )}
        </div>
      ))}
    </>
  );
}