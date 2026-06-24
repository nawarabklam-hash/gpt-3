import './footer.css'
import gpt3logo from"../../assets/GPT-3.png"
export default function Footre(){
    return(
        <div className='gpt3--footre'>
            <div className='gpt3--footre-heading'>
                <h1 className='gredient--text'>Do you want to step in to the future before others</h1>
            </div>
            <div className='gpt3--footre-btn'>
                <p>Request Early Access</p>

            </div>
            <div className='gpt3--footer-links'>
                <div className='gpt3--footer-links-loge'>
                    <img src={gpt3logo} alt='logo'/>
                    <p>Crechterwoord K12 182 DK Alknjkcb, <br /> All Rights Reserved</p>
                </div>
                <div className='gpt3--footer-links-div'>
                <h4>Links</h4>
                <p>Overons</p>
                <p>Social Media</p>
                
                <p>Contact</p>

                </div>
                <div className='gpt3--footer-links-div'>
                <h4>Company</h4>
                <p>Terms & Conditions</p>
                <p>Privacy Policy</p>
                <p>Counters</p>
                <p>Contact</p>

                </div>
                <div className="gpt3--footer-links-div">
        <h4>Get in touch</h4>
        <p>Crechterwoord K12 182 DK Alknjkcb</p>
        <p>085-132567</p>
        <p>info@payme.net</p>
      </div>    
            </div>
            <div className="gpt3--footer-copyright">
       <p>@2026 GPT-3. All rights reserved.</p>
             </div>

            


        </div>
       
    )
}