import React from 'react';
import styles from './Cards.module.css';

function Card({story}) {
  return (
   <div className={styles.storyCard}>
    {/* <p>The Numer of stories this user has posted is: {(story.storyMedia.length)}</p> */}
    <img src={story.profilePic} />
    <p>{story.username}</p>
   </div>
  )
}

export default Card;