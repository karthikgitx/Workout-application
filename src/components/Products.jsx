import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Products.css';

const supplements = [
  {
    name: "Avvatar Whey protein  (2 kg, Mango)",
    weight: "2kg",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/protein-supplement/k/f/l/-original-imahcefyqvcsrrwe.jpeg?q=70",
    price: "₹7,699",
    link: "https://www.flipkart.com/avvatar-whey-protein/p/itmf4d3ae3f02d86?pid=PSLHC4EW67ZYDZEH&lid=LSTPSLHC4EW67ZYDZEHEOIQHQ&marketplace=FLIPKART&q=whey+protein+powder&store=hlc&srno=s_1_8&otracker=AS_Query_OrganicAutoSuggest_1_4_na_na_ps&otracker1=AS_Query_OrganicAutoSuggest_1_4_na_na_ps&fm=search-autosuggest&iid=c2c31142-e52e-4ed9-9522-ecca99f17da8.PSLHC4EW67ZYDZEH.SEARCH&ppt=sp&ppn=sp&ssid=o7cstybuw00000001752148968830&qH=018b64609dfb00c1"
  },
  {
    name: "Optimum Nutrition -Isolate Whey",
    weight: "1kg",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/protein-supplement/r/n/7/-original-imahcghezwh5rhym.jpeg?q=70",
    price: "₹3,099",
    link: "https://www.flipkart.com/optimum-nutrition-on-gold-standard-100-protein-powder-primary-source-isolate-whey/p/itm610b85fee0e1d?pid=PSLEHHA6ZGTYGCGF&lid=LSTPSLEHHA6ZGTYGCGF5REVHG&marketplace=FLIPKART&q=whey+protein+isolate&store=hlc%2Fetg%2F1rx&srno=s_1_1&otracker=AS_QueryStore_OrganicAutoSuggest_1_16_na_na_ps&otracker1=AS_QueryStore_OrganicAutoSuggest_1_16_na_na_ps&fm=search-autosuggest&iid=en_RUaOR8Bbm5WoppaZQ8-ElF6NC1snuFpONLaml6eLewebeLtMq_CNAI9kmVbVqDnH1Dt7AmD2KPevbsQbIQu_0Q%3D%3D&ppt=sp&ppn=sp&ssid=pecpevsp280000001752149407777&qH=36908281bc729706"
  },
  {
    name: "MyFitFuel MFF Hydrolyzed Whey Protein ",
    weight: "500g",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/protein-supplement/l/h/i/whey-protein-mff-hydrolyzed-whey-protein-mff-hydrolyzed-whey-original-imah8ampscugvgzf.jpeg?q=70",
    price: "₹1,588",
    link: "https://www.flipkart.com/myfitfuel-mff-hydrolyzed-whey-protein/p/itmfcckdhghnbm7p?pid=PSLEZM475DYRQF3R&lid=LSTPSLEZM475DYRQF3ROCKH5F&marketplace=FLIPKART&q=hydrolyzed+whey+protein&store=hlc%2Fetg%2F1rx&srno=s_1_3&otracker=AS_QueryStore_OrganicAutoSuggest_1_5_na_na_ps&otracker1=AS_QueryStore_OrganicAutoSuggest_1_5_na_na_ps&fm=search-autosuggest&iid=452e1473-8b4d-44a3-a3b3-109611caa62d.PSLEZM475DYRQF3R.SEARCH&ppt=sp&ppn=sp&ssid=zb7ud24pc00000001752149659783&qH=c38c67f1aac29e4d"
  },
  {
    name: "DNUTRIXN Advance Mass Gainer with High Protein ",
    weight: "3kg",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/protein-supplement/a/v/a/weight-gainers-mass-gainers-advance-mass-gainer-with-high-original-imahbhgft36v8du3.jpeg?q=70",
    price: "₹1,682",
    link: "https://www.flipkart.com/dnutrixn-advance-mass-gainer-high-protein-63-g-high-carbs-216-g-digestive-enzyme-weight-gainers-mass-gainers/p/itm104edf768f33a?pid=PSLHBF5YGZA4AMVA&lid=LSTPSLHBF5YGZA4AMVAU2MTZQ&marketplace=FLIPKART&q=mass+gainer+3kg&store=hlc%2Fetg%2F1rx&srno=s_1_11&otracker=search&otracker1=search&fm=Search&iid=en_TSbWASOxZzOGKAnO7UbwLV7-G6ooT1hvQPMhDph1Tcbin4tAoI0zRQqn1VTsLerHfPjBJeuliClzUTWnhMQ4sg%3D%3D&ppt=sp&ppn=sp&ssid=j5rrt2rtnk0000001752149764752&qH=286ed377e8be98bc"
  },
  {
    name: "Muscle Weapon Super XL Mass Gainer",
    weight: "2.5kg",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/protein-supplement/e/c/q/weight-gainers-mass-gainers-super-xl-mass-gainer-with-muscle-original-imahb9azqfxz5ccf.jpeg?q=70",
    price: "₹1,901",
    link: "https://www.flipkart.com/muscle-weapon-super-xl-mass-gainer-weight-gain-formula-gainers-mass-gainers/p/itm4cf6e10bd3281?pid=PSLH2SRJAG85GG6P&lid=LSTPSLH2SRJAG85GG6PLHKDN2&marketplace=FLIPKART&q=weight+gainer+2.5kg&store=hlc%2Fetg%2F1rx&srno=s_1_7&otracker=search&otracker1=search&fm=Search&iid=492e2355-a8c0-4ae7-9f20-0641d7595cc2.PSLH2SRJAG85GG6P.SEARCH&ppt=sp&ppn=sp&ssid=wqrtd10t1c0000001752149903068&qH=144ea4b15a2cbf7d"
  },
  {
    name: "Nakpro CALCIUM CASEINATE, Slow-Digesting Casein Protein Powder",
    weight: "1kg",
    image: "https://rukminim2.flixcart.com/image/850/1000/xif0q/protein-supplement/p/u/w/casein-protein-calcium-caseinate-slow-digesting-casein-protein-original-imah4dheq6xugrhp.jpeg?q=90&crop=false",
    price: "₹1,799",
    link: "https://www.flipkart.com/nakpro-calcium-caseinate-slow-digesting-casein-protein-powder/p/itma2d0692acdeb6?pid=PSLFUADKHV63RD9Y&lid=LSTPSLFUADKHV63RD9YRCAX7Z&marketplace=FLIPKART&q=casein+protein&store=hlc%2Fetg%2F1rx&srno=s_1_14&otracker=AS_QueryStore_OrganicAutoSuggest_1_6_na_na_ps&otracker1=AS_QueryStore_OrganicAutoSuggest_1_6_na_na_ps&fm=search-autosuggest&iid=en_gYO0cmpZhLBgexrztfNKWSPatPqpXq5xVNfgR3v9Pwfjoy0OCOoCuH9Og7PQ8kiLrvSWFH7QgINJl8v9jB3IFU4IsYyWu-Pj9cxFjFAoaLk%3D&ppt=sp&ppn=sp&ssid=wiackgy8cg0000001752150167987&qH=eb3375c9fb0fa32e"
  },
  {
    name: "Wellcore Micronised Creatine Monohydrate",
    weight: "307g",
    image: "https://5.imimg.com/data5/SELLER/Default/2025/3/494755913/YM/HN/XZ/133292767/screenshot-329-500x500.png",
    price: "₹1,209",
    link: "https://www.flipkart.com/wellcore-micronised-creatine-monohydrate-lab-tested-enhanced-absorption-100-pure/p/itm6fc0cf83e1207?pid=PSLH2PWFPZP2T9G7&lid=LSTPSLH2PWFPZP2T9G7UDWBCG&marketplace=FLIPKART&q=creatine+monohydrate&store=hlc%2Fetg%2F1rx&srno=s_1_3&otracker=AS_QueryStore_OrganicAutoSuggest_1_8_na_na_ps&otracker1=AS_QueryStore_OrganicAutoSuggest_1_8_na_na_ps&fm=search-autosuggest&iid=78c6449f-acaa-4400-ad70-9034b55972bc.PSLH2PWFPZP2T9G7.SEARCH&ppt=sp&ppn=sp&ssid=pme2v2gx1c0000001752150351366&qH=9f9bb8c1600061cc"
  },
  {
    name: "MUSCLEBLAZE BCAA Pro + Electrolytes, Intra Workout",
    weight: "240g",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/protein-supplement/m/4/j/-original-imahcyhsyc4emfpk.jpeg?q=70",
    price: "₹725",
    link: "https://www.flipkart.com/muscleblaze-bcaa-pro-electrolytes-intra-workout-5-g-vegan-bcaas-500mg-electrolytes/p/itmf4c979e1c1850?pid=PSLGZM27ZPWGZFQF&lid=LSTPSLGZM27ZPWGZFQFEYPAXB&marketplace=FLIPKART&q=Bcaa&store=hlc%2Fetg%2F1rx&srno=s_1_3&otracker=search&otracker1=search&fm=Search&iid=56040a47-c2d9-4358-9bfb-01b1ab48a0e0.PSLGZM27ZPWGZFQF.SEARCH&ppt=sp&ppn=sp&ssid=x8cw7jyb0w0000001752150450832&qH=4522cd567817bbb9"
  },
  {
    name: "METTLE Nutrition and Snacks Bars",
    weight: "180g",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/protein-supplement/p/o/5/protein-bars-choco-browine-proetin-bars-each-30g-bar-1268360-original-imagntn9txz439ty.jpeg?q=70",
    price: "₹294",
    link: "https://www.flipkart.com/mettle-nutrition-snacks-bars-each-30g-bar-protein/p/itmd38eb7f604857?pid=PSLGNTN9GTFMHBDR&lid=LSTPSLGNTN9GTFMHBDRCEU3JR&marketplace=FLIPKART&q=protein+bar&store=hlc&srno=s_1_6&otracker=search&otracker1=search&fm=Search&iid=en_7_FO-pOqrB2HxflEVVxtwyZQ0eCEtiebGY41N2rRm5GuF7c-S8vCRrhv2fOr1va6S2sUIrV51E_Dc6i0pxXEXw%3D%3D&ppt=sp&ppn=sp&ssid=xadg9eklj40000001752150530816&qH=7a7ba29d3bab9ca9"
  },
  {
    name: "Nutrabay Wellness Fish Oil Omega 3 ",
    weight: "1000mg(60 Tablets)",
    image: "https://rukminim2.flixcart.com/image/612/612/xif0q/vitamin-supplement/j/e/h/60-wellness-fish-oil-omega-3-1000mg-omega-fatty-acids-fish-oil-original-imahfhukfjcxmgjy.jpeg?q=70",
    price: "₹419",
    link: "https://www.flipkart.com/nutrabay-wellness-fish-oil-omega-3-1000mg/p/itmc2bbc5308eec6?pid=VSLFWGFGREHYZVZB&lid=LSTVSLFWGFGREHYZVZBQLMCII&marketplace=FLIPKART&q=fish+oil+tablet&store=hlc%2Fetg%2Fqtw&srno=s_1_8&otracker=AS_QueryStore_OrganicAutoSuggest_1_4_na_na_ps&otracker1=AS_QueryStore_OrganicAutoSuggest_1_4_na_na_ps&fm=search-autosuggest&iid=bcdb3f3d-bb6d-4d57-afa9-db2276086714.VSLFWGFGREHYZVZB.SEARCH&ppt=sp&ppn=sp&ssid=xbtx9o9k8w0000001752150664142&qH=eeb14adef5781257"
  },
  {
  name: "Bigmuscles Nutrition Crude Whey Protein",
  weight: "1kg",
  image: "https://m.media-amazon.com/images/I/51ZPjOw2C3L.UF1000,1000_QL80.jpg",
  price: "₹749",
  link: "https://www.flipkart.com/bigmuscles-nutrition-essential-whey-protein-powder-digestive-enzymes-3rd-party-lab-tested/p/itm4d7d190c1b1a9?pid=PSLH9CF4RBSRZXGV&lid=LSTPSLH9CF4RBSRZXGVZMNE7U&marketplace=FLIPKART&q=Bigmuscles+Nutrition+Crude+Whey+Protein&store=hlc%2Fetg%2F1rx&srno=s_1_1&otracker=AS_Query_HistoryAutoSuggest_2_0&otracker1=AS_Query_HistoryAutoSuggest_2_0&fm=Search&iid=en_nQEm1-1q03yu7PWmYFklCWREpUXbmcKe8niALmJ-WHYIfACjVyFBcHSEOtP9sNCFhMtAjLIU8Ar-iAEoBsS9FU4IsYyWu-Pj9cxFjFAoaLk%3D&ppt=sp&ppn=sp&ssid=i956leebs00000001752176043310&qH=5043033f23b8c233"
},
{
  name: "GNC Pro Performance Creatine Monohydrate",
  weight: "100g",
  image: "https://www.guardian.in/cdn/shop/files/P3.png?v=1745909021&width=1200",
  price: "₹499",
  link: "https://www.flipkart.com/gnc-pro-performance-creatine-monohydrate/p/itmcdd627d967c7c?pid=PSLFSZNTUF4NXPAN&lid=LSTPSLFSZNTUF4NXPAN2FQ2XJ&marketplace=FLIPKART&q=GNC+Pro+Performance+Creatine+Monohydrate&store=hlc%2Fetg%2F1rx&srno=s_1_1&otracker=search&otracker1=search&fm=Search&iid=en_uWnXJY1890bFMq7Pwyd3eryK1aL-O8fsOWxLC_rOADzuMGXDVEMeLNKwmFqThIYDIUIg5sjuLjV5zxelxFeSBU4IsYyWu-Pj9cxFjFAoaLk%3D&ppt=sp&ppn=sp&ssid=y599mnc4ow0000001752175858405&qH=5457c52c01580dd2"
},
{
  name: "AS-IT-IS Nutrition Whey Protein Concentrate",
  weight: "1kg",
  image: "https://m.media-amazon.com/images/I/41N1JHjOBkL.AC.jpg",
  price: "₹1,925",
  link: "https://www.flipkart.com/as-it-is-nutrition-concentrate-80-1kg-whey-protein/p/itm54fcb09cd7346?pid=PSLF3NJHZWGJWXBG&lid=LSTPSLF3NJHZWGJWXBGYHVWC8&marketplace=FLIPKART&q=AS-IT-IS+Nutrition+Whey+Protein+Concentrate&store=hlc%2Fetg%2F1rx&srno=s_1_2&otracker=search&otracker1=search&fm=Search&iid=715a923b-ab41-49db-884c-4b767cb13993.PSLF3NJHZWGJWXBG.SEARCH&ppt=sp&ppn=sp&ssid=a2oovllry80000001752176181983&qH=f85b1b3129c819fa"
},
{
  name: "MuscleBlaze Mass Gainer XXL",
  weight: "3kg",
  image: "https://img10.hkrtcdn.com/30612/prd_3061189-MuscleBlaze-Mass-Gainer-XXL-with-Complex-Carbs-and-Proteins-in-31-ratio-6.6-lb-Chocolate_c_xxl.jpg",
  price: "₹1,899",
  link: "https://www.flipkart.com/muscleblaze-super-xxl-muscle-weight-gainers-mass-gainers/p/itmf1c768c087927?pid=PSLEVHMCMAGJRDMP&lid=LSTPSLEVHMCMAGJRDMPXXURM4&marketplace=FLIPKART&q=MuscleBlaze+Mass+Gainer+XXL&store=hlc%2Fetg%2F1rx&srno=s_1_1&otracker=search&otracker1=search&fm=Search&iid=09343f82-9bb2-43e8-8bd5-392baa764e3b.PSLEVHMCMAGJRDMP.SEARCH&ppt=sp&ppn=sp&ssid=4bgb58c7280000001752176305619&qH=6d9c06a4e1c66cff"
},
{
  name: "MuscleTech NitroTech Whey Gold",
  weight: "1.81kg",
  image: "https://www.muscletech.in/wp-content/uploads/2025/02/mti-nitrotech-100-whey-gold-double-rich-chocolate-1-8kg-1.webp",
  price: "₹5,999",
  link: "https://www.flipkart.com/muscletech-nitrotech-100-whey-gold-muscle-support-recovery-primary-source-isolate-protein/p/itmdef27a5d0fd73?pid=PSLGCW8PKGB2VUFA&lid=LSTPSLGCW8PKGB2VUFAIX5WVH&marketplace=FLIPKART&q=MuscleTech+NitroTech+Whey+Gold&store=hlc%2Fetg%2F1rx&srno=s_1_2&otracker=search&otracker1=search&fm=Search&iid=a9abdf89-62c5-4ed6-ba76-11ad2e0aa295.PSLGCW8PKGB2VUFA.SEARCH&ppt=sp&ppn=sp&ssid=l3yykq14mo0000001752176423585&qH=12addd1ebdcb639f"
},
{
  name: "Fast&Up BCAA Intra Workout Supplement",
  weight: "280g",
  image: "https://in.fastandup.com/cdn/shop/files/1_16d3c415-fe05-48be-90b4-cd8d1ad3591c.webp?v=1751995747&width=713",
  price: "₹1,009",
  link: "https://www.flipkart.com/fast-up-bcaa-supplement-pre-post-intra-workout-supplement-muscle-recovery/p/itmf8b6d1be8a524?pid=PSLGFXTKSHJHGXJZ&lid=LSTPSLGFXTKSHJHGXJZEDUEMK&marketplace=FLIPKART&q=Fast%26Up+BCAA+Intra+Workout+Supplement&store=hlc%2Fetg%2F1rx&srno=s_1_1&otracker=search&otracker1=search&fm=Search&iid=03681547-9fe7-4c6d-b887-d4976deb577e.PSLGFXTKSHJHGXJZ.SEARCH&ppt=sp&ppn=sp&ssid=1rfl8i9nww0000001752176602588&qH=635b72cbbcb83d6e"
}

  
];


const Products = () => {
  return (
    <div style={{ backgroundColor: 'white', color: 'black' }}>
      <div className="container mt-4">
        <h2 className="text-center"> Best Gym Supplements</h2>
        <p className="text-center text-secondary">Build muscle, boost recovery & stay energized</p>

        <div className="row">
          {supplements.map((supplement, index) => (
            <div className="col-md-4 mt-4" key={index}>
              <div className="card card-hover">
                <img src={supplement.image} className="product-image" alt={supplement.name} />

                <div className="card-body">
                  <h5 className="font-bold">{supplement.name}</h5>
                  <p className="subtext">{supplement.weight}</p>
                
                  <div className="price-section">
                    <h6 className="price-tag">{supplement.price}</h6>
       <a
  href={supplement.link}
  className="btn orange-btn"
  target="_blank"
>
  Buy
</a>


                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Products;