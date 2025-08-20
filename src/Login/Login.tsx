import React, { useState, type ChangeEvent ,type FormEvent } from 'react'
import '../register/register.css'

const Login = () => {

  const [user,setUser] = useState('')

  type user = {
    email:string ,
    password:string 
  }
    const [track,setTrack] = useState<user>({email:'',password:''})

    const handlerChange = (e:ChangeEvent<HTMLInputElement>)=>{

      const {name,value} = e.target

      setTrack(pr=>({...pr,[name]:value}))

    }

    const handlerButton = async(e:FormEvent<HTMLFormElement>)=>{

      e.preventDefault()

      try {

        const response = await fetch('http://localhost:5000/user/auth/login',{
          method:'POST',
          headers:{
            'Content-Type':'application/json'
          },
          body:JSON.stringify(track)
        })

        if(!response.ok){
          const err = await response.json()
          throw err
        }

        const data = await response.json()

        if(data.token){
            alert('ok Set')
            localStorage.setItem('authToken',data.token)
        }
        
      } catch (error) {

        if(error instanceof Error){
          alert(error)
          return
        }
        console.log(error)
        const err = error as Error

        setUser(err.name)
        
        
      }
      

    }



  return (
    <div className="main">
      <div className="register">
        <h1 id='head'>Login</h1>
        <form onSubmit={handlerButton}>
          <label htmlFor="email">Email</label><br />
          <input type="email" id='email' placeholder='Email' name='email' onChange={handlerChange} required/><br />
          <label htmlFor="password">Password</label><br />
          <input type="password"  id="password" placeholder='Password' name='password' onChange={handlerChange} required/><br />
          {user && <><p style={{color:'red'}}>{user}</p></>}
          <button type='submit' id='submitB'>Submit</button>
        </form>
        <button id='loginB' >Register</button>
      </div>
    </div>
  )
}

export default Login