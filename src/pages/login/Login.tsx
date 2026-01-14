import { useState } from "react";
import Home from "../home/Home";

function Login() {
  const [islogged, setIslogged] = useState<boolean>(false);

  return (
    <>
      {islogged ? (
        <>
        <Home titulo="Esta Acabando" mensagem="Vai dar bom!"/>
        <button onClick={() => setIslogged(!islogged)}>{islogged ? 'Logout' : 'Login'}</button>
        </>
      ) : (
        <div>
          <h2>Login</h2>
          <button onClick={() => setIslogged(!islogged)}>{islogged ? 'Logout' : 'Login'}</button>
        </div>
      )}
    </>
  )
}

export default Login