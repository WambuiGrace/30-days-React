import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function getTitle(title){
  return title;
}
const welcome = {
  greeting: 'Hello',
  title: 'React',
}
const list = [
  {
    title: 'React',
    url: 'https://reactjs.org/',
    author: 'Jordan Walke',
    num_comments:3,
    points: 4,
    objectID: 0,
  },
  {
    title: 'Redux',
    url: 'https://redux.js.org/',
    author: 'Dan Abramov, Andrew Clerk',
    num_comments:2,
    points: 5,
    objectID: 1,
  }
];

const App = () => (
  <>
    <h1>My Hacker Stories</h1>
    <Search />
    
    <hr />
    <hr />

    <List />
    <List />
  </>
);

// Search function
const Search = () => (
  <>
    <label htmlFor='search'>Search: </label>
    <input id='search' type='text'/>
  </>
);

// List function
const List = () => (
  <ul>
    {list.map((item) => (
      <li key={item.objectID}>
        <span>
          <a href={item.url}>{item.title} </a>
        </span>
        <span>{item.author} </span>
        <span>{item.num_comments} </span>
        <span>{item.points} </span>
      </li>
    ))}
  </ul>
)


export default App
