const inputElement = document.querySelector('.inputElement')
const searchButton = document.querySelector('.search-button')

async function getData(ip) {
    const response = await fetch(`https://geo.ipify.org/api/v2/country?apiKey=at_2FNstN39kt711ZeLmTzJ3b4I0OLK9&ipAddress=${ip}`)
    const data = await response.json()
    return data
}
searchButton.addEventListener('click', async ()=>{
    const ip = inputElement.value
    const data = await getData(ip)
    console.log(data)
    let html = `   <div style="position: absolute;
   top:12.5rem;
   font-family: sans-serif;
   display: flex;
   align-items: center;
   justify-content: center;
   left: 30rem;
   right: 20rem;
   background-color: white;
   border-radius: 2rem;
   gap: 3rem;
   width:600px;
   padding: 2rem;
   ">
      <div style="padding: 1rem;
      ">
        <p>IP ADDRESS</p>
        <P style="font-weight: bold;
        font-size: x-large;
        font-family: ;
        ">${data.ip}</P>
      </div>
       <div style="padding: 1rem;
       ">
        <p>Location</p>
        <P style="font-weight: bold;
        font-size: x-large;
        font-family: ;
        ">${data.location.country} ${data.location.region}</P>
      </div>
       <div style="padding: 1rem; ">
        <p>TIMEZONE</p>
        <P style="font-weight: bold;
        font-size: x-large;
        font-family: ;
        ">${data.location.timezone}</P>
      </div>
       <div style="padding: 1rem;">
        <p>ISP</p>
        <P style="font-weight: bold;
        font-size: x-large;
        font-family: ;
        ">${data.isp}</P>
      </div>
   </div> 
   <img width="100%" src="https://snazzy-maps-cdn.azureedge.net/assets/42-apple-maps-esque.png?v=20170626081223" alt="">`
   document.querySelector('main').innerHTML = html
})