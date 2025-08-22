let Search = document.getElementById('city')

    Search.addEventListener('keydown', async(event) => {
            if (event.key === 'Enter') {
                const apiKey = "6c77b6bd8e4413bc307113f5d5109e11"
                let cityName = document.getElementById("city").value;
                const endPoint = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}`;
                const response = await fetch(endPoint);
                const newResponse = await response.json();
                console.log(newResponse);   
                const degree = Math.round(newResponse.main.temp - 273.15)
                const icon = newResponse.weather[0].icon;
                shortCountry.innerHTML = newResponse.sys.country;
                country.innerHTML = newResponse.name;
                weatherIcon.innerHTML = `<img src="icons/${icon}.png" alt="weather icon">`;
                document.getElementById("weatherDesc").innerHTML = newResponse.weather[0].description;
                deg.innerHTML =  `${degree} &deg;C`;
                humidity.innerHTML = `${newResponse.main.humidity}%`;
                long.innerHTML = `${newResponse.coord.lon}&deg`;
                Lat.innerHTML = `${newResponse.coord.lat}&deg`;
                pressure.innerHTML = `${newResponse.main.pressure} hPa`;
                // let displayWeather = document.getElementsByClassName('display-weather')
                
                
                
                
                if (newResponse.weather[0].description === "scattered clouds" || newResponse.weather[0].description === "broken clouds" || newResponse.weather[0].description === "overcast clouds") {
                    document.body.style.backgroundImage = "url('image/Image_fx (58).jpg')";
                } else if (newResponse.weather[0].description === "few clouds") {
                    document.body.style.backgroundImage = "url('image/Image_fx (57).jpg')";
                } else if (newResponse.weather[0].description === "light rain" || newResponse.weather[0].main === "moderate rain" || newResponse.weather[0].description === "heavy rain") {
                    document.body.style.backgroundImage = "url('image/Image_fx (59).jpg')";
                } else if (newResponse.weather[0].description === "Clear sky") {
                    document.body.style.backgroundImage = "url('image/Image_fx (62).jpg')";
                } else if (newResponse.weather[0].description === "sunny") {
                    document.body.style.backgroundImage = "url('image/Image_fx (60).jpg')";
                } else {
                    document.body.style.backgroundImage = "url('image/Image_fx (63).jpg')";
                }
                
                city.value = ""; 
                displayWeather.style.cssText = "display: block !important";
            }
        });


async function showTime() {
        const timeEndPoint = "https://timeapi.io/api/time/current/zone?timeZone=Africa%2FLagos"
        const responseTime = await fetch(timeEndPoint)
        const newResponseTime = await responseTime.json();
        const Month = newResponseTime.month;
        console.log(newResponseTime);
        dayOfWeek.innerHTML = newResponseTime.dayOfWeek;
        day.innerHTML = newResponseTime.day;
        year.innerHTML = newResponseTime.year;

        switch (Month) {
            case 1:
                month.innerHTML = "January";
                
                break;
            case 2:
                month.innerHTML = "February";

                break;
            case 3:
                month.innerHTML = "March";

                break;
            case 4:
                month.innerHTML = "April";

                break;
            case 5:
                month.innerHTML = "May";

                break;
            case 6:
                month.innerHTML = "June";

                break;
            case 7:
                month.innerHTML = "July";

                break;
            case 8:
                month.innerHTML = "August";

                break;
            case 9:
                month.innerHTML = "September";

                break;
            case 10:
                month.innerHTML = "October";

                break;
            case 11:
                month.innerHTML = "November";

                break;
            case 12:
                month.innerHTML = "December";

                break;

            default:

                break;
        }
        return newResponseTime.time;
    }

    function animateTimeElement(newTime) {
        const timeElement = document.getElementById('time');
        
        // Animate the opacity and scale
        Motion.animate({
            targets: timeElement,
            opacity: [0, 1],
            scale: [0, 1],
            duration: 600,
            easing: 'easeIn'
        });
        
        // Update the time
        timeElement.innerHTML = newTime;        
    }

    async function updateTime() {
        const timeData = await showTime();
        if (timeData) {
            animateTimeElement(timeData);
        }   
    }

    // Update immediately
    updateTime();

    // Then update every minute (or your preferred interval)
    setInterval(updateTime, 60000); 
    
    async function search() {
        const apiKey = "6c77b6bd8e4413bc307113f5d5109e11"
        let cityName = document.getElementById("city").value;
        const endPoint = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}`;
        const response = await fetch(endPoint);
        const newResponse = await response.json();
        console.log(newResponse);   
        const degree = Math.round(newResponse.main.temp - 273.15)
        const icon = newResponse.weather[0].icon;
        shortCountry.innerHTML = newResponse.sys.country;
        country.innerHTML = newResponse.name;
        weatherIcon.innerHTML = `<img src="icons/${icon}.png" alt="weather icon">`;
        document.getElementById("weatherDesc").innerHTML = newResponse.weather[0].description;
        deg.innerHTML =  `${degree} &deg;C`;
        humidity.innerHTML = `${newResponse.main.humidity}%`;
        long.innerHTML = `${newResponse.coord.lon}&deg`;
        Lat.innerHTML = `${newResponse.coord.lat}&deg`;
        pressure.innerHTML = `${newResponse.main.pressure} hPa`;
        // let displayWeather = document.getElementsByClassName('display-weather')
        
        
        
        
        if (newResponse.weather[0].description === "scattered clouds" || newResponse.weather[0].description === "broken clouds" || newResponse.weather[0].description === "overcast clouds") {
            document.body.style.backgroundImage = "url('image/Image_fx (58).jpg')";
        } else if (newResponse.weather[0].description === "few clouds") {
            document.body.style.backgroundImage = "url('image/Image_fx (57).jpg')";
        } else if (newResponse.weather[0].description === "light rain" || newResponse.weather[0].main === "moderate rain" || newResponse.weather[0].description === "heavy rain") {
            document.body.style.backgroundImage = "url('image/Image_fx (59).jpg')";
        } else if (newResponse.weather[0].description === "Clear sky") {
            document.body.style.backgroundImage = "url('image/Image_fx (62).jpg')";
        } else if (newResponse.weather[0].description === "sunny") {
            document.body.style.backgroundImage = "url('image/Image_fx (60).jpg')";
        } else {
            document.body.style.backgroundImage = "url('image/Image_fx (63).jpg')";
        }
        
        city.value = ""; 
        displayWeather.style.cssText = "display: block !important";
    }


    
    
