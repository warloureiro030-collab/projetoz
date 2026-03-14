// joke-generator.js

const fetch = require('node-fetch');  

const getRandomJoke = async () => {  
    try {  
        const response = await fetch('https://v2.jokeapi.dev/joke/Any');  
        const jokeData = await response.json();  
  
        if (jokeData.joke) {  
            console.log(jokeData.joke);  
        } else {  
            console.log(`${jokeData.setup} - ${jokeData.delivery}`);  
        }  
    } catch (error) {  
        console.error('Error fetching joke:', error);  
    }  
};  

getRandomJoke();