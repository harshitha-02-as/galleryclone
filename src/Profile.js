import data from "./Profile.json";
function Profile() {
    return (
        <div> 
            {data.map((iteam) => (
                <div key={iteam.username}>
                    <img src={iteam.image} style={{width:"200px", height:"200px" ,borderRadius:"50%", objectFit: "cover", objectPosition:"top"}} ></img>
                    <p> <b> Username : </b> {iteam.username} </p>
                    <p> <b> Email : </b>{iteam.email} </p>
                    <p> <b> Subscribers : </b>{iteam.subscribers} </p>
                    
            
                </div>
            ))}
        </div>
);
  
}
export default Profile ;