import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem';

const News = ({category}) => {
const [articles,setArticles]=useState([]);

//UseEffect runs when the category changes

useEffect(()=> {
//Fetch API Values / URL\

fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=c0242d9b161d4210b656c8116adb6757`)
.then(res => res.json())
.then(data => {setArticles (data.articles || []);

});


},[category]);


    
  return (
<div> <p>{category} News</p>

<div style={{display:"grid",gridTemplateColumns: "repeat(3,1fr)",
gap: "15px"


}}>
{/* Looping through articiles */}

{articles.map((news,index) => (<NewsItem
key={index}
title={news.title}
description={news.description}
image={news.urlToImage}
url={news.url}

/>))}

</div>



    </div>
  )
}

export default News