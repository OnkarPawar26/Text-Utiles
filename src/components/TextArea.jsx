import React,{useState} from "react";
function TextArea(props) {

    const handleUpClick = () =>{
        let newtext = text.toUpperCase();
        setText(newtext);
        props.showAlert("Converted to uppercase","success");
    }

    const handleCopy = ()=>{
        let text = document.getElementById("mybox");
        text.select();
        navigator.clipboard.writeText(text.value);
        props.showAlert("Copied to Chipboard","success");
    }

    const handleExtraSpaces = ()=>{
        let newtext = text.split(/[ ]+/);
        setText(newtext.join(" "));
        props.showAlert("Extra spaces removed","success");
    }
    
    const handleLoClick = () =>{
        let newtext = text.toLowerCase();
        setText(newtext);
        props.showAlert("Converted to lowercase","success");
        
    }

    const handleClearClick = () =>{
        let clear ="";
        setText(clear);
        props.showAlert("Text Cleared","success");
    }

    const handleOnChange = (event)=>{
        setText(event.target.value)
    }

    const [text,setText] = useState('Enter Here');

    return(
        <>
            <div className="container" style={{color: props.mode === 'dark' ? 'white' : '#042742'}}>
                <h2>{props.heading}</h2>
                <div className="mb-3">
                    <textarea
                        className="form-control"
                        value={text}
                        onChange={handleOnChange}
                        style={{
                            backgroundColor: props.mode === 'dark' ? 'grey' : 'white',
                            color: props.mode === 'dark' ? 'white' : '#042742',
                            border: props.mode === 'dark' ? '1px solid #ced4da' : undefined
                        }}
                        id="mybox"
                        rows="10"
                    ></textarea>
                </div>
                <button className="btn btn-primary mx-1 my-1" onClick={handleUpClick}>Convert to UpperCase</button>
                <button className="btn btn-primary mx-1 my-1" onClick={handleLoClick}>Convert to LowerCase</button>
                <button className="btn btn-primary mx-1 my-1" onClick={handleClearClick}>Clear Text</button>
                <button className="btn btn-primary mx-1 my-1" onClick={handleCopy}>Copy Text</button>
                <button className="btn btn-primary mx-1 my-1" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
                
            </div>

            <div className="container my-3" style={{color :props.mode === 'dark' ?'white' : '#042742' }}>
                <h2>Your text summery</h2>
                <p>{text.split(" ").length} words and {text.length} characters</p>
                <p>{0.08 * text.split(" ").length} Minutes to read</p>
                <h3>Preview</h3>
                <p>{text.length > 0 ? text : "Enter something in the textbox above to preview it  "}</p>
            </div>
        </>
    );
}

export default TextArea;