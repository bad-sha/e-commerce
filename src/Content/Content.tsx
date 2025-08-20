import React from 'react'
import './content.css'

type ContentT = {
  className:string
}


const Content:React.FC<ContentT> = ({className}) => {
  return (
    <section className={className}>
          <a href="">
            <div className="list a">
              <img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/3dbe4c89fbf0003d.png?q=100" alt="" />
              <span className=''>Minutes</span>
            </div>
          </a>
          <a href="">
            <div className="list a">
              <img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/75ac28a1e9192898.png?q=100" alt="" />
              <span className=''>Top Offers</span>
            </div>
          </a>
          <a href="">
            <div className="list a">
              <img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/cd6aca4f61e8ea95.png?q=100" alt="" />
              <span className=''>Mobiles & <br />Tablets</span>
            </div>
          </a>
          <a href="">
            <div className="list a">
              <img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/9c64dfa667885ca9.png?q=100" alt="" />
              <span className=''>Tvs & <br />Appliances</span>
            </div>
          </a>
          <a href="">
            <div className="list a">
              <img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/9c64dfa667885ca9.png?q=100" alt="" />
              <span className=''>Electronics</span>
            </div>
          </a>
          <a href="">
            <div className="list a">
              <img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/ec2982e5564fe07c.png?q=100" alt="" />
              <span className=''>Fashion</span>
            </div>
          </a>
          <a href="">
            <div className="list a">
              <img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/febcb9896245caf4.png?q=100" alt="" />
              <span className=''>Home & <br />Kitchen</span>
            </div>
          </a>
          <a href="">
            <div className="list a">
              <img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/3d7144345bbcf2e4.png?q=100" alt="" />
              <span className=''>Beauty & <br />Toys</span>
            </div>
          </a>
          <a href="">
            <div className="list a">
              <img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/cddd92e134ba3ea9.png?q=100" alt="" />
              <span className=''>Furniture</span>
            </div>
          </a>
          <a href="">
            <div className="list a">
              <img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/d9eea6cd0e7b68bb.png?q=100" alt="" />
              <span className=''>Flight <br />Bookings</span>
            </div>
          </a>
          <a href="">
            <div className="list a">
              <img src="https://rukminim1.flixcart.com/fk-p-flap/64/64/image/2ebb95ec20eae8f1.png?q=100" alt="" />
              <span className=''>Grocery</span>
            </div>
          </a>
    </section>
    
  )
}

export default Content