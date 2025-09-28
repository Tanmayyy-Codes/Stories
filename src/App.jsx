import { useState } from 'react';
import './App.css';
import ScrollableCards from './components/ScrollableCards'

function App() {
  const [selectedStory, setSelectedStory] = useState(null);
  function handleStoryCardClick(story) {
    setSelectedStory(story);
  }

  return (
    
    <div className='main-container'>
      <ScrollableCards selectedStory={selectedStory} onSelectStory={handleStoryCardClick}/>
    </div>
  )
}

export default App;
