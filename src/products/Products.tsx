import React, { useEffect, useState } from 'react'
import './products.css'
import { CgFormatLeft } from 'react-icons/cg'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

type products = {
  className:string
}

type listT = {
  category:{id:number,name:string,slug:string,image:string},
  images:string[],
  title:string

}

const Products:React.FC<products> =({className}) => {

  const [items,setItems] = useState<listT[]>([])
  const [px,setPx] = useState(0)


  const rightHandler =(e:React.MouseEvent<HTMLAnchorElement>)=>{
    e.preventDefault()
    setPx(pr=>pr+50)
  }

  const leftHandler = (e:React.MouseEvent<HTMLAnchorElement>)=>{
    e.preventDefault()
    setPx(pr=>pr-50)
  }

  useEffect(()=>{
      try {
        const fetchData = async()=>{

        const responce = await fetch('https://api.escuelajs.co/api/v1/products')
        const data = await responce.json()
        console.log(data[0])
        setItems(data)
     }
     fetchData()
      } catch (error) {

        console.log(error)
        
      }
      
  },[])

  return (
    <div className={className}>
      <div className="title-div">
        <p className='title'>Best of Products</p>
      </div>
      
    <div className="collection" style={{transform:`translateX(-${px}%)`, transition:'transform 0.5s ease-in-out'}}>
      {items.map(obj=>(
        <a href='' className="products-list">
        <div className="prd-image">
          <img src={obj.images[0]} alt="" />
        </div>
        <p className="product-name">{obj.title}</p>
        <p className="buy-name">Grab Now</p>
      
      </a>
      ))}
    </div>
  
    <a className="arrow-R" onClick={rightHandler}><FaChevronRight /></a>
      <a className="arrow-L" onClick={leftHandler}><FaChevronLeft /></a>
    
    </div>
  )
}

export default Products