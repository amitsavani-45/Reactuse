import bird from './image/bird.jpg';
import railway from './image/railway-bridge.jpg'
import waterfall from './image/waterfall.jpg'
import nature from './image/nature.jpg'
import './App.css';


const user={name :'images' 

};

export default function App() 
{
  return(
    <>
  <div className="card">
      <h1>{user.name}</h1>
    <div className="image-row">

    
     <img src={bird} alt="bird " className="round-img" />
    
     <img src={railway} alt="railway-bridge" className="round-img" />
    
     <img src={waterfall} alt="waterfall" className="round-img" />
    
     <img src={nature} alt="nature" className="round-img" />
    </div>
 </div>
    </>
  );
}
