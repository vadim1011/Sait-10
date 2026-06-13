const users = [
    {
        man:"Main Headquarters", est:"123 Estatein Plaza, City Center, Metropolis", mai:"Our main headquarters serve as the heart of Estatein. Located in the bustling city center, this is where our core team of experts operates, driving the excellence and innovation that define us.",
        inf:"info@estatein.com", num:"+1 (123) 456-7890", met:"Metropolis", get:"Get Direction",
        im:"Photos/Image (29).png", im1:"Photos/Image (30).png", im2:"Photos/Image (32).png",
        im3:"Photos/Image (31).png",exp:"Explore Estatein's World", step:"Step inside the world of Estatein, where professionalism meets warmth, and expertise meets passion. Our gallery offers a glimpse into our team and workspaces, inviting you to get to know us better.",
        im4:"Photos/Image (33).png", im5:"Photos/Image (34).png",


        
    }
];

const menu9 = document.getElementById('offices-list');
menu9.innerHTML = users.map(
    item => `
        <div class="offices-grid">
            <div class="offices-grid-inner">
                <div class="office-card">
                    <h2>${item.man}</h2>
                    <h1>${item.est}</h1>
                    <p>${item.mai}</p>
                    <div class="office-contacts">
                        <button class="office-email">${item.inf}</button>
                        <button class="office-phone">${item.num}</button>
                        <button class="office-city">${item.met}</button>
                    </div>
                    <button>${item.get}</button>
                </div>
                <div class="office-card">
                    <h2>${item.man}</h2>
                    <h1>${item.est}</h1>
                    <p>${item.mai}</p>
                    <div class="office-contacts">
                        <button class="office-email">${item.inf}</button>
                        <button class="office-phone">${item.num}</button>
                        <button class="office-city">${item.met}</button>
                    </div>
                    <button>${item.get}</button>
                </div>
            </div>
        </div>`
).join('');

const menu10 = document.getElementById('offices-gallery');
menu10.innerHTML = users.map(
    item => `
        <div class="gallery-section">
            <div class="gallery-section-inner">
                <div class="gallery-row-top">
                   <img src="${item.im}">
                   <img src="${item.im1}">
                </div>
                <div class="gallery-row-mid">
                    <img src="${item.im2}">
                    <div class="gallery-images">
                        <img src="${item.im3}">
                        <img src="${item.im4}">
                    </div>
                </div>
                <div class="gallery-row-bottom">
                    <div class="gallery-text">
                        <h1>${item.exp}</h1>
                        <p>${item.step}</p>
                    </div>
                   <img src="${item.im5}">
                </div>
            </div>
        </div>`
).join