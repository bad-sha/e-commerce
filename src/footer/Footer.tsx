import React from 'react'
import './footer.css'
import { IoLogoFacebook, IoLogoInstagram, IoLogoTwitter, IoLogoYoutube } from 'react-icons/io'
import { FaAmazonPay, FaApplePay, FaCcVisa } from 'react-icons/fa'
import { FaGooglePay } from 'react-icons/fa6'

type ft = {
    className:string
}

const Footer:React.FC<ft> = ({className}) => {
  return (
    <footer className={className}>
        <div className="upper-side">
            <div className="right-panel">
                <div className="about">
                    <p>ABOUT</p>
                    <a href="">Contact Us</a>
                    <a href="">About Us</a>
                    <a href="">Careers</a>
                    <a href="">Flipkart Stories</a>
                    <a href="">Coporate information</a>
                </div>
                <div className="group-companies">
                    <p>GROUP COMPANIES</p>
                    <a href="">Myntra</a>
                    <a href="">Cleartrip</a>
                    <a href="">Shopsy</a>
                </div>
                <div className="help">
                    <p>HELP</p>
                    <a href="">Payments</a>
                    <a href="">Shipping</a>
                    <a href="">Cancellation & Returns</a>
                    <a href="">FAQ</a>
                </div>
                <div className="cosumer-plolicy">
                    <p>CONSUMER POLICY</p>
                    <a href="">Cancellation & Return</a>
                    <a href="">Terms of Use</a>
                    <a href="">Security</a>
                    <a href="">Privacy</a>
                    <a href="">Sitemap</a>
                    <a href="">Grivance Redressal</a>
                    <a href="">EPR Compliance</a>
                </div>
            </div>
            <div className="underline"></div>
            <div className="left-panel">
                
                    <div className="mail-us">
                        <p>Mail Us:</p>
                        <p id='special'>Flipart internet Pivate Limited,<br />Building Alyssa,Begonia &<br />Clove Embassy Tech Village, <br /> Outer Ring Road,Devarabeesanhalli Village,<br />Bengaluru,560103,<br />Karnataka,India</p>
                    </div>
                    <div className="Social">
                        <p>Soical:</p>
                        <div className="social-icons"><IoLogoFacebook /><IoLogoInstagram /><IoLogoYoutube /><IoLogoTwitter /></div>
                    </div>

                <div className="leftLeft-panel">
                    <p>Registered Office Address:</p>
                    <p id='special'>Flipkart internet Private Limited,<br />Buildings Alyssa,Begonia &<br />Clove Embassy Tech Village,<br />Outer Ring Road,Devarabeesanahalli village,<br />Bengaluru,560103,<br />Karnataka,India <br />Cin:U51109KA2012PTC066107 <br />Telephone:044-45614700/044-67415800</p>
                </div>
            </div>
        </div>
        <div className="underlinediv"></div>
        <div className="lower-side">
            <div className="BecomeASeller">Become a Seller</div>
            <div className="Adverits">Advertise</div>
            <div className="Gift">Gift Cards</div>
            <div className="help">Help Center</div>
            <div className="certificate">2007-2025 Flipkart.com</div>
            <div className="paymenthmethod"><FaCcVisa /><FaAmazonPay /><FaApplePay/><FaGooglePay/></div>
        </div>
    </footer>
  )
}

export default Footer