const users = [
    {
        ste1:"Step 01",ste2:"Step 02",ste3:"Step 03",ste4:"Step 04",ste5:"Step 05",ste6:"Step 06",
        dis:"Discover a World of Possibilities",joy:"Your journey begins with exploring our carefully curated property listings. Use our intuitive search tools to filter properties based on your preferences, including location, type, size, and budget.",
        nar:"Narrowing Down Your Choices", onc:"Once you've found properties that catch your eye, save them to your account or make a shortlist. This allows you to compare and revisit your favorites as you make your decision.",
        pers:"Personalized Guidance", hav:"Have questions about a property or need more information? Our dedicated team of real estate experts is just a call or message away.",
        see:"See It for Yourself", arr:"Arrange viewings of the properties you're interested in. We'll coordinate with the property owners and accompany you to ensure you get a firsthand look at your potential new home.",
        mak:"Making Informed Decisions", bef:"Before making an offer, our team will assist you with due diligence, including property inspections, legal checks, and market analysis. We want you to be fully informed and confident in your choice.",
        get:"Getting the Best Deal", wel:"We'll help you negotiate the best terms and prepare your offer. Our goal is to secure the property at the right price and on favorable terms.",
        img1:"Photos/Image (14).png", img2:"Photos/Button.png",img3:"Photos/Button (1).png",
        max:"Max Mitchell", fou:"Founder", sa:"Say Hello 👋", img4:"Photos/Image (15).png",
        img5:"Photos/Image (16).png", img6:"Photos/Image (17).png", sar:"Sarah Johnson", chi:"Chief Real Estate Officer",
        dav:"David Brown", hea:"Head of Property Management", mic:"Michael Turner", leg:"Legal Counsel",

    }
];

const menu2 = document.getElementById('steps-content');
menu2.innerHTML = users.map(
    item => `<div class="steps-wrapper">
        <div class="steps-grid">
            <div class="steps-grid-inner">
                <div class="step-card">
                <p class="step-number">${item.ste1}</p>
                    <div class="step-content">
                        <h2>${item.dis}</h2>
                        <p>${item.joy}</p>
                    </div>
                </div>
                <div class="step-card">
                    <p class="step-number">${item.ste2}</p>
                    <div class="step-content">
                        <h2>${item.nar}</h2>
                        <p>${item.onc}</p>
                    </div>
                </div>
                <div class="step-card">
                    <p class="step-number">${item.ste3}</p>
                    <div class="step-content">
                        <h2>${item.pers}</h2>
                        <p>${item.hav}</p>
                    </div>
                </div>
            </div>
            <div class="steps-grid-inner">
                <div class="step-card">
                <p class="step-number">${item.ste4}</p>
                    <div class="step-content">
                        <h2>${item.see}</h2>
                        <p>${item.arr}</p>
                    </div>
                </div>
                <div class="step-card">
                    <p class="step-number">${item.ste5}</p>
                    <div class="step-content">
                        <h2>${item.mak}</h2>
                        <p>${item.bef}</p>
                    </div>
                </div>
                <div class="step-card">
                    <p class="step-number">${item.ste6}</p>
                    <div class="step-content">
                        <h2>${item.get}</h2>
                        <p>${item.wel}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>`
).join('');
const menu3 = document.getElementById('team-content');
menu3.innerHTML = users.map(
    item => `<div class="team-grid">
        <div class="team-grid-inner">
            <div class="team-card">
                <img src="${item.img1}">
                <img class="team-social" src="${item.img2}">
                <h2>${item.max}</h2>
                <p>${item.fou}</p>
                <button>${item.sa} <img src="${item.img3}"></button>
            </div>
            <div class="team-card">
                <img src="${item.img4}">
                <img class="team-social" src="${item.img2}">
                <h2>${item.sar}</h2>
                <p>${item.chi}</p>
                <button>${item.sa} <img src="${item.img3}"></button>
            </div>
            <div class="team-card">
                <img src="${item.img5}">
                <img class="team-social" src="${item.img2}">
                <h2>${item.dav}</h2>
                <p>${item.hea}</p>
                <button>${item.sa} <img src="${item.img3}"></button>
            </div>
            <div class="team-card">
                <img src="${item.img6}">
                <img class="team-social" src="${item.img2}">
                <h2>${item.mic}</h2>
                <p>${item.leg}</p>
                <button>${item.sa} <img src="${item.img3}"></button>
            </div>
        </div>
    </div>`
).join('');