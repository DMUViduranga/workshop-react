function Card(props){
    return(
        <div className="uni">
        
            <img src={props.image} alt="open" style={{borderRadius:"20px", textAlign:"center",width:"400px"}} />
            <h1 style={{color:"red"}}>Hello <b style={{color:"blue"}}>{props.name}</b></h1>
            <h3 style={{color:"black"}}>{props.para}</h3>
         
        </div>
    );
}
export default Card