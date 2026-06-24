import'./brand.css'
import shopify from "../../assets/5.png"
import dropbox from "../../assets/4.png"
import atlassian from "../../assets/atlassian.png"
import slack from "../../assets/2.png"
import google from "../../assets/1.png"
export default function Brand(){

    return(
        <div className='gpt3--brand '>
            <div>
                <img src={google}  alt='google'/>
            </div>
            <div>
                <img src={slack}  alt='slack'/>
            </div>
            <div >
                <img src={atlassian}  alt='atlassian'/>
            </div>
            <div>
                <img src={dropbox}  alt='dropbox'/>
            </div>
            <div>
                <img src={shopify}  alt='shopify'/>
            </div>
        
        </div>
    )
}