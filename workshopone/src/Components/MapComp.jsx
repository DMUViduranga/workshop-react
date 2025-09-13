import React from 'react'

function MapComp(){
    const data = [ {
        uni_name: "OUSL",
        para: "Welcome to OUSL", 
        img_src: "https://my.alfred.edu/zoom/_images/powell.jpg"
    },
    {
        uni_name: "UoM", 
        para: "Welcome to UoM", 
        img_src: "https://png.pngtree.com/thumb_back/fh260/background/20220904/pngtree-folwell-hall-university-of-minnesota-learning-follwell-hall-student-photo-image_6529094.jpg"
    }
];
    return (
        <div>
            {data.map((value,i)=>(
                <div className="uni" key={i}>
        
                    <img src={value.img_src} alt="open" style={{borderRadius:"20px", textAlign:"center",width:"400px"}} />
                    <h1 style={{color:"red"}}>Hello <b style={{color:"blue"}}>{value.uni_name}</b></h1>
                    <h3 style={{color:"black"}}>{value.para}</h3>
                </div>
            ))}
        </div>
    );
}
export default MapComp