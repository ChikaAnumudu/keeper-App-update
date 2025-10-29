import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
// import notes from "../notes";
import InputArea from "./InputArea";


const App = () => {

    const [texts, setTexts] = useState([]);


    const addText = (text)=> {
        setTexts( prevText => {
            return [...prevText, text]
        });


    }

    const clickDelete = (id)=>{
        console.log(id)
        setTexts(prevText=>{
            return prevText.filter((textItem, index)=>{
                return index !== id;
            })
        })
    }


    return (
        <div>
            <Header />
            <InputArea  
                onAdd={addText}
            />

            {
                texts.map((good,index)=>{
                    // console.log(good)
                    return <Note
                        key={index}
                        id={index}
                        title={good.title}
                        content={good.content}
                        onDelete={clickDelete}
                    />
                })
            }

            
            <Footer />
        </div>

    );
}

export default App;