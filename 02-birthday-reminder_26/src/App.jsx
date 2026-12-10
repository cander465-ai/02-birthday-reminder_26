import { useState } from 'react'
import data from './data.js';
import List from './components/List.jsx'
import Clock from './components/Clock.jsx'
import RestAPIFetch from './components/RestAPIFetch.jsx';

function App() {
  const [people, setPeople] = useState(data);

  return (
    <>
    <div>
      <Clock></Clock>
    </div>
    <div>
      <RestAPIFetch></RestAPIFetch>
    </div>
    <main className="container">
      <h3>{people.length} Birthdays Today!</h3>
      <List people={people} />
      {people.length > 0 ? (
        <button onClick={() => setPeople([])}>Clear all</button>
      ) : (
        <button onClick={() => setPeople(data)}>Refresh</button>
      )}
      </main>
    </>
  )
}

export default App;
