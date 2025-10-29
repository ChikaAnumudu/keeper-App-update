import React, { useState } from "react";
import AddIcon from '@mui/icons-material/Add';
import Fab from '@mui/material/Fab';
import Zoom from '@mui/material/Zoom';

const InputArea = (props) => {

    const [isExpanded, setExpanded] = useState(false);

    const [text, setText] = useState({
        title: "",
        content: ""
    });

    const handleExpanded = () => {
        setExpanded(true);
    }
    const handleChange = (event) =>{
        const {name, value} = event.target;
        setText(prevText=>{
            return {
                ...prevText,
                [name] : value
            }
        })

    }
    const handleClick = (event) => {
        props.onAdd(text)
                setText({
            title: "",
            content: ""
        });

        event.preventDefault();
    }
    return(
        <div className="inputArea">
            <form className="create-note">
                {
                    isExpanded  ? <input type="text" onChange={handleChange} name="title" id="" placeholder="Title" value={text.title}/> : null
                }
                
                <textarea name="content" id="" onChange={handleChange} onClick={handleExpanded} placeholder="Take a note..." value={text.content} rows={isExpanded ? 3 : 1}></textarea>
                <Zoom in={isExpanded ? true :false}>
                    <Fab onClick={handleClick}><AddIcon /></Fab>
                </Zoom>
                
            </form>

        </div>
    )
   
}
export default InputArea;