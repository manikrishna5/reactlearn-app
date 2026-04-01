import {useState} from 'react';
function Header(){
    return (
        <h2>
            <h1> My Header</h1>
        </h2>
    );
}
function Footer(){
    return (
        <h2>
            <h1> My Footer</h1>
        </h2>
    );
}

function MyButton({ count, onClick }){
    // const [name,setName] = useState("");
    // const [age,setAge] = useState(0);
    const[user,setUser] = useState({name:"",age:0});
    function handleClick() {
        setCount(prev => prev + 1 );
        setCount(prev => prev + 1 );
        setCount(prev => prev + 1 );
    }
  return (
    <button onClick={handleClick}>
      Clicked {count} times
    </button>
  );
}

export  {Header, Footer, MyButton};