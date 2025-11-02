
import React from "react";
import './styles/toDo_style.css'


export default function Todo () {

    return (
       <> 
       <div className="div_todo grid-container-list">
        <div className="grid-child-list">
            <h3>RULES</h3>
            <ol>
               <li>geen CHATGPT</li>
               <li>Geen Code zomaar copy pasta</li>
               <li>documentatie lezen</li>
               <li></li>
            </ol>
        </div>
        <div className="grid-child-list">
            <h3>TAKEN</h3>
            <ol>
               <li>scoreboard builden design</li>
               <li>databank opzetten en connecteren</li>
               <li>scraper builden in python</li>
               <li></li>
            </ol>
        </div>
        <div className="grid-child-list">
            <h3>Progress</h3>
            <ol>
               <li>build Home page V</li>
               <li>FIX Routing V</li>
               <li>ScoreCard maken</li>
               <li></li>
            </ol>
        </div>

        </div>
    </>
    )
    



}

