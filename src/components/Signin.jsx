import { useState } from "react";

export default function Signin({ onSignin, onSwitch }) 

{
  const [user_id, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");



  const submit = async (e) => {
    e.preventDefault();
    try 
    
    {

      await onSignin(user_id, password);

    } catch (err) 
    
    {

      setError(err.response?.data?.error || "Signin failed");

    }
  };

  return (
    <div className="card shadow-sm">

      <div className="card-body">

        <h3 className="card-title mb-3">Sign In</h3>
        {error && <p className="text-danger">{error}</p>}
        <form onSubmit={submit}>


          <div className="mb-2">

            <label className="form-label">User ID</label>
            <input className="form-control" value={user_id} onChange={(e) => setUserId(e.target.value)} />

          </div>

          <div className="mb-2">

            <label className="form-label">Password</label>

            <input type="password"className="form-control"value={password}onChange={(e) => setPassword(e.target.value)}
            />
          </div>


          <button className="btn btn-primary mt-2">Sign In</button>
          <button type="button" className="btn btn-link" onClick={onSwitch}>


            
            Need an account?
          </button>
        </form>
      </div>
    </div>
  );
}