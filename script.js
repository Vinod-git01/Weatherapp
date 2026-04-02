 let apikey="720d01d94f069b7aad3b56b2c13ef4d6"
        const apiURL="https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
        const searchbox = document.querySelector(".search input")
        const searchbtn = document.querySelector(".search button")
        const weatherIcon = document.querySelector(".weather-icon")
        async function checkweather(city){
            const response = await fetch(apiURL + city+`&appid=${apikey}`);
            var data =  await response.json();
            console.log(data)
             document.querySelector(".city").innerHTML=data.name;
        document.querySelector(".temp").innerHTML=Math.round(data.main.temp) +'°C';
        document.querySelector(".humidity").innerHTML=data.main.humidity+'%';
        document.querySelector(".Wind").innerHTML=data.wind.speed+'km/h';

        if(data.weather[0].main=='Clouds'){
            weatherIcon.src="https://cdn-icons-png.flaticon.com/128/1163/1163624.png"
        }
        if(data.weather[0].main=='Clear'){
            weatherIcon.src="https://cdn-icons-png.flaticon.com/128/6974/6974833.png"
        }
        if(data.weather[0].main=='Rain'){
            weatherIcon.src="https://cdn-icons-png.flaticon.com/128/4088/4088981.png"
        }
        if(data.weather[0].main=='Drizzle'){
            weatherIcon.src="https://cdn-icons-png.flaticon.com/128/8504/8504383.png"
        }
        if(data.weather[0].main=='Mist'){
            weatherIcon.src="https://cdn-icons-png.flaticon.com/128/9424/9424541.png"
        }

        }
       searchbtn.addEventListener("click",()=>{
       checkweather(searchbox.value);
       })

        