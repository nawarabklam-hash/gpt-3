import './article.css'
export default function Article({imgUrl,title, date}){
    return(
        <div className='gpt3--blog-container-article'>
            <div className='gpt3--blog-container-article-image'>
                <img src={imgUrl} alt='blog image'/>
               

            </div>
            <div className='gpt3-blog-container-article-container'>
                <p>{date}</p>
                <h3>{title}</h3>
                <p>Read full Article</p>
            </div>
           
       
        </div>
    )
}