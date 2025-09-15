import homeSofa from "../assets/Home-sofa.png"
import dots from "../assets/dots.png"
import chair1 from "../assets/chair1.png"
import chair2 from "../assets/chair2.png"
import chair3 from "../assets/chair3.png"
import whychoose from"../assets/whychoose.png"
import yellowdots from "../assets/yellowdots.png"

export const HomePage = () => {
  return (
    <>
    <div className="home">
        <div className="home-container">
    <div className="body-Content">
        <h1 className="homeTitle">
            Modern interior Design studio
        </h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Et, asperiores soluta
            harum tempora quaerat,  laudantium consequatur animi, praesentium cupiditate.</p>
            <button>Explore now</button>
    </div>
    <div className="body-img">
        <img src={dots} className="dots" alt="dots"/>
        <img src={homeSofa} className="homesofa" alt="home sofa"></img>
    </div>
    </div>

    <div className="second">
        <div className="text-box">
            <h1>Crafted with excellent Material</h1>
            <p>Lorem ipsum dolor sit amet consectetur  dolores ipsum voluptate, deserunt voluptatem qui veritatis!</p>
            <button className="btn">Explore now</button>
        </div>
        <div className="box">
            <img src={chair1} alt="noimage" />
        <span>comfort chair</span> </div>
        <div className="box">
            <img src={chair2} alt="noimage" />
            <span>comfort chair</span> 
        </div>
        <div className="box">
            <img src={chair3} alt="noimage" />
            <span>comfort chair</span> 
        </div>
       

    </div>
     <div className="whyChoose">

            <div className="why">
                <div className="whybox">1</div>
                 <div className="whybox">2</div>
                  <div className="whybox">3</div>
                   <div className="whybox">4</div>
            </div>
            <img src={yellowdots} className="yellow"></img>
             <div className="sofa-light"><img src={whychoose}></img></div>
        </div>
    
    </div>
    </>
  )
}
