import * as React from 'react'

import './App.css'

function getTitle(title){
  return title;
}
const welcome = {
  greeting: 'Hello',
  title: 'React',
}

const App = () => {
  const stories = [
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
    
  const[searchTerm, setSearchTerm] = React.useState('')

  const handleSearch = (event) => {
    setSearchTerm(event.target.value)
  }

  const searchedStories = stories.filter((story) =>
    story.title.toLowerCase().includes(searchTerm.toLowerCase())
  )
  return(
    <>
      <h1>My Hacker Stories</h1>
      <Search onSearch={handleSearch} />
      
      <hr />
      <hr />

      <List list={searchedStories}/>
    </>
  )
}

// Search function
const Search = (props) => {


  const handleChange = (event) => {
    setSearchTerm(event.target.value);

    props.onSearch(event)
  }
  return(
    <>
      <label htmlFor='search'>Search: </label>
      <input id='search' type='text' value={searchTerm} onChange={onSearch}/>
      <p>
        Searching for <strong>{searchTerm}</strong>
      </p>
    </>
  )
}


// List function
const List = (props) => (
  <ul>
    {props.list.map((item) => (
      <Item key={item.objectID} item={item} />
    ))}
  </ul>
)

const Item = (props) => (
  <li>
    <span>
      <a href={props.item.url}>{props.item.title} </a>
    </span>
    <span>{props.item.author} </span>
    <span>{props.item.num_comments} </span>
    <span>{props.item.points} </span>
  </li>
)


export default App
