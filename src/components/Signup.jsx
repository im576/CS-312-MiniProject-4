import { useState } from "react";

export default function Signup({ onSignup, onSwitch }) 


{

  const [user_id, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);




  const submit = async (e) => { e.preventDefault();
    try 
    
    {


      await onSignup(user_id, password, name);
      setDone(true);
      setError("");
    } 
    
    catch (err) 
    
    {
      setError(err.response?.data?.error || "Signup failed");

    }
  };



  return (


    <div className="card shadow-sm">
      <div className="card-body">

        <h3 className="card-title mb-3">Sign Up</h3>

        {error && <p className="text-danger">{error}</p>}
        {done && <p className="text-success">Signup successful. You can sign in now.</p>}
        <form onSubmit={submit}>

          <div className="mb-2">

            <label className="form-label">User ID</label>
            <input className="form-control" value={user_id} onChange={(e) => setUserId(e.target.value)} />
          </div>



          <div className="mb-2">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)}
            />
          </div>


          <div className="mb-2">

            <label className="form-label">Name</label>
            <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} />

          </div>


          <button className="btn btn-primary mt-2">Sign Up</button>
          <button type="button" className="btn btn-link" onClick={onSwitch}>


            Already have an account?

            
          </button>
        </form>
      </div>
    </div>
  );
}