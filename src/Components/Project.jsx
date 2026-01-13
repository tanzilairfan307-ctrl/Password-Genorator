import React, {useCallback, useEffect, useRef, useState} from 'react'

function Project() {
    const [length, setlength] = useState(6);
    const [number, setnumber] = useState(false);
    const [charc, setcharc] = useState(false);
    const [password, setpassword] = useState("");

    // use refrence for copy
 let copy = useRef(null);

    const passwordGenerate = useCallback(() => {
        let password = "";
        let string = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if(number) string += "0123456789";
        if(charc) string += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

        for (let i = 0; i < length; i++) {
            let random = Math.floor(Math.random() * string.length + 1);
            password += string.charAt(random);
        }

        setpassword(password);
    },[length,number,charc,setpassword]);

    useEffect(() => {
        passwordGenerate();
    }       , [length,number,charc,passwordGenerate]);
        

    let copypass = useCallback(() => {
       copy.current.select();
        window.navigator.clipboard.writeText(password);
    },[password]);



  return (
    <div className='main'>
        <div><input type="text" value={password} readOnly  ref={copy}/>
        <button onClick={copypass}>Copy</button>
        </div>
        <div>
            <input type="range" min={6} max={100} value={length} onChange={(e) => setlength(e.target.value)} />
            <label>Length : {length}</label>

            <input type="checkbox" defaultChecked={number} onChange={()=> setnumber((e)=> !e)} />
            <label> number </label>
            <input type="checkbox" defaultChecked={charc} onChange={()=> setcharc((e)=> !e)} />
            <label>Characters</label>
        </div>
    </div>
  )
}

export default Project
