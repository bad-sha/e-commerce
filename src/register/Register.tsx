import React, { useState, type ChangeEvent ,type FormEvent } from 'react'
import './register.css'

const Register = () => {

  type user = {
    name:string ,
    email:string ,
    password:string 
  }
    const [track,setTrack] = useState<user>({name:'',email:'',password:''})

    const handlerChange = (e:ChangeEvent<HTMLInputElement>)=>{

      const {name,value} = e.target

      setTrack(pr=>({...pr,[name]:value}))

    }

    const handlerButton = async(e:FormEvent<HTMLFormElement>)=>{

      e.preventDefault()

      try {

        const response = await fetch('http://localhost:5000/user/auth/register',{
          method:'POST',
          headers:{
            'Content-Type':'application/json'
          },
          body:JSON.stringify(track)
        })

        if(!response.ok){
          const err = new Error('Response not found')
          throw err
        }

        const data = await response.json()

        alert(data.message)
        
      } catch (error) {

        if(error instanceof Error){
          alert(error.message)
          return
        }
        console.log('not found',error)
        
      }
      

    }



  return (
    <div className="main">
      <div className="register">
        <h1 id='head'>Register</h1>
        <form onSubmit={handlerButton}>
          <label htmlFor="name">Username</label><br />
          <input type="text" id='name' placeholder='Enter you name' name='name' onChange={handlerChange} required/><br />
          <label htmlFor="email">Email</label><br />
          <input type="email" id='email' placeholder='Email' name='email' onChange={handlerChange} required/><br />
          <label htmlFor="password">Password</label><br />
          <input type="password"  id="password" placeholder='Password' name='password' onChange={handlerChange} required/><br />
          <button type='submit' id='submitB'>Submit</button>
        </form>
        <button id='loginB' >Login</button>
      </div>
    </div>
  )
}

export default Register