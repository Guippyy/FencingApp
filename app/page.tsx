import  Header from "./components/header"
import Todo from "./components/toDoList";

export default function Home() { 
  return (
        <>
         <div style={{backgroundColor: "#282c34", color: "white", 
                        paddingTop: "100px", textAlign:"center"}}>
            <h1>Welcome to my fencing copp</h1>
            <h2>describe the app:</h2>       
            <p>ik wil een scraper om te weten wanneer er scherm wedstrijden zijn 
            belgie of frankrijk en ik wil een score board applicaties voor poules</p>
        </div>
 
          <Todo/>
        </> 
);

}
