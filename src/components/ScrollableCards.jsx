import React, { useState } from "react";
import storiesData from "../../dev-data/stories-data.json";
import Card from "./Card.jsx";
import styles from "./ScrollableCards.module.css";
import StoryViewer from "./StoryViewer.jsx";

const ScrollableCards = ({selectedStory, onSelectStory}) => {


  return (
    <div className={styles.storiesContainer}>
      {!selectedStory && (
        <div className={styles.storiesScroll}>
          {storiesData.stories.map((story) => (
            <div key={story.id} onClick={() => onSelectStory(story)}>
              <Card story={story} />
            </div>
          ))}
        </div>
      )}

      {selectedStory && <StoryViewer story={selectedStory} stories={storiesData.stories} onSelectStory={onSelectStory}/>}
    </div>
  );
};

export default ScrollableCards;
