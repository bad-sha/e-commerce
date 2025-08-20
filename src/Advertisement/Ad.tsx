import React, { useEffect, useState } from 'react'
import './Ad.css'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

type adT = {
  className:string
}

const Ad:React.FC<adT> = ({className}) => {

  const [index,setIndex] = useState(0)

  const data = ['https://rukminim1.flixcart.com/fk-p-flap/1620/270/image/c9c7b904fae51a5a.jpg?q=90',
          'https://rukminim1.flixcart.com/fk-p-flap/1620/270/image/403609db54d2a0d0.jpg?q=90',
        'https://rukminim1.flixcart.com/fk-p-flap/1620/270/image/7e0730ebd78a392e.jpg?q=90',
      'https://rukminim2.flixcart.com/fk-p-flap/1620/270/image/74f0ad81e44e6e6f.jpg?q=90',
    'https://rukminim1.flixcart.com/fk-p-flap/1620/270/image/48e9fd8729651411.jpg?q=90']

    useEffect(()=>{

        

       const id =  setInterval(()=>{

        setIndex(pr=>(pr+1)%data.length)

        },5000)

        return  ()=> clearInterval(id)

    },[])


  return (
    <div className={className}>
        <div className="image" >{data.map(imgUrl=>(<img src={imgUrl} style={{transform:`translateX(${index*-100}%)`}}></img>))}</div>
        <div className="main-loading">{data.map((url,i)=>(<div className={`loading ${i === index?'active':''}`} style={{left:`${i*10}px`}}></div>))}</div>
        <a className="Aleft" onClick={()=>setIndex(pr=>pr===0?data.length:(pr-1)%data.length)}><FaChevronLeft /></a>
        <a className="Aright" onClick={()=>setIndex(pr=>(pr+1)%data.length)}><FaChevronRight /></a>
        <div></div>
    </div>
  )
}

export default Ad