import { useState, useCallback, useEffect, useRef } from "react"

function App() {

  const [length, setLength] = useState(10);
  const [isNumberAllowed, setIsNumberAllowed] = useState(false);
  const [isCharAllowed, setIsCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [txt, setTtext] = useState("Copy");


  //UseRef
  const PasswordRef = useRef(null);

  const CopyPasswordToClipboard=useCallback(()=>{
    setTtext("Copied");
    PasswordRef.current?.select();//selects the whole password
    // PasswordRef.current?.setSelectionRange(0,4);//selects only 4 characters
    window.navigator.clipboard.writeText(password);
  }, [password]);

  const passwordGenerator = useCallback(()=>{
    setTtext("Copy");
    let pass="";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if(isNumberAllowed) str+="0123456789";
    if(isCharAllowed) str+="!#$%&'()*+,-./:;<=>?@[\]^_`{|}~";

    for(let i=1; i<length;i++){
      let charIndex = Math.floor(Math.random()*str.length)+1;
      pass+=str.charAt(charIndex);
    }
    // console.log(pass);
    setPassword(pass);

  }, [length, isNumberAllowed, isCharAllowed])

  // console.log("Numbers", isNumberAllowed);
  // console.log("Characters",isCharAllowed);

  useEffect(()=>{
    passwordGenerator();
  }, [length, isNumberAllowed, isCharAllowed, passwordGenerator]);

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-xl my-8 text-white bg-black px-4 py-3">
        <h1 className="text-xl text-center">Password Generator</h1>
        <div className="flex rounded-xl shadow-md overflow-hidden mb-4 mt-4 bg-[#222]">
          <input type="text" value={password} className="outline-none w-full py-1 px-4" placeholder="Password" ref={PasswordRef} readOnly />
          <button className="bg-[#1447e6] px-3 py-0.5 shrink-0" onClick={CopyPasswordToClipboard}>{txt}</button>
        </div>
        <div className="flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1">
            <label htmlFor="PasswordLength">Length: {length}</label>
            <input type="range"min="10" max="80" value={length} className="cursor-pointer" id="PasswordLength" onChange={(e)=>{setLength(e.target.value)}} />
          </div>
          <div className="flex items-center gap-x-1">
            <input type="checkbox" id="numberChecked" defaultChecked={isNumberAllowed} onChange={()=>{setIsNumberAllowed((prev)=> !prev)}} />
            <label htmlFor="numberChecked">Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input type="checkbox" id="charChecked" defaultChecked={isCharAllowed} onChange={()=>{setIsCharAllowed((prev)=> !prev)}} />
            <label htmlFor="charChecked">Characters</label>
          </div>
        </div>
        {/* <button onClick={passwordGenerator}>click</button> */}
      </div>
    </>
  )
}

export default App
