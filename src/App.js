import logo from './logo.svg';
import './App.css';
import {Header,Footer, MyButton} from './header';

function App(){
  const products = [
  { title: 'Cabbage', id: 1 },
  { title: 'Garlic', id: 2 },
  { title: 'Apple', id: 3 },
  ];
  const listItems = products.map(product =>
  <li key={product.id}>
    {product.title}
  </li>
);

function handleClick() {
    alert('You clicked me!');
  }

  return (
    <div>
      <Header />
      <MyButton count={count} onClick={handleClick} />
      <MyButton count={count} onClick={handleClick} />
      <h1> Hello World</h1>
      <button onClick={handleClick}>
      Click me
    </button>
      <p> This is my first component</p>
      <ul>{listItems}</ul>
      <Footer />
    </div>
  );
}

export default App;
