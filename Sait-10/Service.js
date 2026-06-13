const users = [
    {
        fia:"./Photos/Icon Container (10).png", val:"Valuation Mastery", dis:"Discover the true worth of your property with our expert valuation services.",
        sta:"./Photos/Icon Container (11).png", stra:"Strategic Marketing", sel:"Selling a property requires more than just a listing; it demands a strategic marketing approach.",
        asd:"./Photos/Icon Container (12).png", neg:"Negotiation Wizardry", be:"Negotiating the best deal is an art, and our negotiation experts are masters of it.",
        afg:"./Photos/Icon Container (13).png", clo:"Closing Success", suc:"A successful sale is not complete until the closing. We guide you through the intricate closing process.",
        un:"Unlock the Value of Your Property Today", le:"Learn More", re:"Ready to unlock the true value of your property? Explore our Property Selling Service categories and let us help you achieve the best deal possible for your valuable asset.",
        fias:"./Photos/Icon Container (14).png", te:"Tenant Harmony", ou:"Our Tenant Management services ensure that your tenants have a smooth and reducing vacancies.",
        flo:"./Photos/Icon Container (15).png", ma:"Maintenance Ease", sa:"Say goodbye to property maintenance headaches. We handle all aspects of property upkeep.",
        fho:"./Photos/Icon Container (16).png", fin:"Financial Peace of Mind", mon:"Managing property finances can be complex. Our financial experts take care of rent collection",
        fha:"./Photos/Icon Container (17).png", lea:"Legal Guardian", stay:"Stay compliant with property laws and regulations effortlessly.",
        ex:"Experience Effortless Property Management", rea:"Ready to experience hassle-free property management? Explore our Property Management Service categories and let us handle the complexities while you enjoy the benefits of property ownership.",
        sm:"Smart Investments, Informed Decisions", bul:"Building a real estate portfolio requires a strategic approach. Estatein's Investment Advisory Service empowers you to make smart investments and informed decisions.",
        unc:"Unlock Your Investment Potential", epl:"Explore our Property Management Service categories and let us handle the complexities while you enjoy the benefits of property ownership.",
        fllo:"./Photos/Icon Container (18).png", mak:"Market Insight", ah:"Stay ahead of market trends with our expert Market Analysis. We provide in-depth insights into real estate market conditions",
        dllo:"./Photos/Icon Container (19).png", roi:"ROI Assessment", maka:"Make investment decisions with confidence. Our ROI Assessment services evaluate the potential returns on your investments",
        gllo:"./Photos/Icon Container (20).png", cus:"Customized Strategies", eve:"Every investor is unique, and so are their goals. We develop Customized Investment Strategies tailored to your specific needs",
        kllo:"./Photos/Icon Container (21).png", dive:"Diversification Mastery", you:"Diversify your real estate portfolio effectively. Our experts guide you in spreading your investments across various property types and locations",





    }
];

const menu5 = document.getElementById('management-services');
menu5.innerHTML = users.map(
    item => `
    <div class="services-grid">
        <div class="services-grid-inner">
            <div class="service-cards">
                <div class="service-card">
                    <div class="service-card-header">
                        <img src="${item.fia}">
                        <h2>${item.val}</h2>
                    </div>
                    <p>${item.dis}<p>
                </div>
                <div class="service-card">
                    <div class="service-card-header">
                        <img src="${item.sta}">
                        <h2>${item.stra}</h2>
                    </div>
                    <p>${item.sel}<p>
                </div>
                <div class="service-card">
                    <div class="service-card-header">
                        <img src="${item.asd}">
                        <h2>${item.neg}</h2>
                    </div>
                    <p>${item.be}<p>
                </div>
            </div>
            <div class="service-cards-alt">
                <div class="service-card">
                    <div class="service-card-header">
                        <img src="${item.afg}">
                        <h2>${item.clo}</h2>
                    </div>
                    <p>${item.suc}<p>
                </div>
                <div class="service-cta">
                    <div class="service-cta-inner">
                        <h2>${item.un}</h2>
                        <button>${item.le}</button>
                    </div>
                    <p>${item.re}<p>
                </div>
            </div>
        </div>
    </div>`
).join('');

const menu6 = document.getElementById('selling-services');
menu6.innerHTML = users.map(
    item => `
    <div class="services-grid">
        <div class="services-grid-inner">
            <div class="service-cards">
                <div class="service-card">
                    <div class="service-card-header">
                        <img src="${item.fias}">
                        <h2>${item.te}</h2>
                    </div>
                    <p>${item.ou}<p>
                </div>
                <div class="service-card">
                    <div class="service-card-header">
                        <img src="${item.flo}">
                        <h2>${item.ma}</h2>
                    </div>
                    <p>${item.sa}<p>
                </div>
                <div class="service-card">
                    <div class="service-card-header">
                        <img src="${item.fho}">
                        <h2>${item.fin}</h2>
                    </div>
                    <p>${item.mon}<p>
                </div>
            </div>
            <div class="service-cards-alt">
                <div class="service-card">
                    <div class="service-card-header">
                        <img src="${item.fha}">
                        <h2>${item.lea}</h2>
                    </div>
                    <p>${item.stay}<p>
                </div>
                <div class="service-cta">
                    <div class="service-cta-inner">
                        <h2>${item.ex}</h2>
                        <button>${item.le}</button>
                    </div>
                    <p>${item.rea}<p>
                </div>
            </div>
        </div>
    </div>`
).join('');

const menu7 = document.getElementById('investment-services');
menu7.innerHTML = users.map(
    item => `
    <div class="investment-section">
        <div class="investment-section-inner">
            <div class="investment-header">
                <div class="investment-header-text">
                    <h1>${item.sm}</h1>
                    <p>${item.bul}</p>
                </div>
                <div class="investment-cta">
                    <h2>${item.unc}</h2>
                    <p>${item.epl}</p>
                    <button>${item.le}</button>
                </div>
            </div>
            <div class="investment-cards">
                <div class="investment-cards-inner">
                    <div class="investment-card">
                        <div class="investment-card-header">
                            <img src="${item.fllo}">
                            <h2>${item.mak}</h2>
                        </div>
                        <p>${item.ah}<p>
                    </div>
                    <div class="investment-card">
                        <div class="investment-card-header">
                            <img src="${item.dllo}">
                            <h2>${item.roi}</h2>
                        </div>
                        <p>${item.maka}<p>
                    </div>
                </div>
                <div class="investment-cards-inner">
                    <div class="investment-card">
                        <div class="investment-card-header">
                            <img src="${item.gllo}">
                            <h2>${item.cus}</h2>
                        </div>
                        <p>${item.eve}<p>
                    </div>
                    <div class="investment-card">
                        <div class="investment-card-header">
                            <img src="${item.kllo}">
                            <h2>${item.dive}</h2>
                        </div>
                        <p>${item.you}<p>
                    </div>
                </div>
            </div>
        </div>
    </div>`
).join('');