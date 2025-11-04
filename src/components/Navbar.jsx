


export default function Navbar({ user, onSignout, onShowSignin, onShowSignup }) 

{
  return (

    <nav style={{ background: "#111", color: "#fff", padding: "0.75rem 1.5rem", marginBottom: "1rem" }}>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>


        <h2 style={{ margin: 0, fontSize: "1.25rem" }}>CS312 React Blog</h2>

        <div>

          {user ? (
            <>
              <span style={{ marginRight: "1rem" }}>Hi, {user.name}</span>
              <button onClick={onSignout} style={{ background: "#fff", border: "none", padding: "0.3rem 0.6rem", borderRadius: "4px" }}>
                Sign out
              </button></>

          ) : (<>


              <button onClick={onShowSignin} style={{ marginRight: "0.5rem" }}>
                Sign in
              </button>




              <button onClick={onShowSignup}>Sign up</button></>



          )}


        </div>
      </div>
    </nav>
  );
}