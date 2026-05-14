import'./header.css'
import people from '../../assets/Group 81.png';
import ai from '../../assets/Group.png';
export default function Header(){

    return(
        <div className='gpt3--header-section--padding'id="home">
            <div className='gpt3--header-content'>
                <h1 className="gradient-text">Let's Build Something amazing with GPT-3 OpenAl</h1>
                
                <p>Yet bed any for travelling assistance indulgence unpleasing Not thoughts all exercise blessing. lndulgence way everything joy alteration boisterous the attachrment, party we years to order allow asked of. </p>
                <div className='gpt3--header-content-input'>
                    <input type='email' placeholder='your Email Address'/>
                    <button type='button'> Get Started</button>
                </div>
                <div className='gpt3--header-content-people'>
                    <img src={people}/>
                    <img src={ai}/>
                </div>

            </div>
        </div>
    )
}