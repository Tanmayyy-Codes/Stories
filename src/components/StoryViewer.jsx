import React, { useEffect, useState } from "react";
import styles from "./StoryViewer.module.css";

function StoryViewer({ story, stories, onSelectStory }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [story.id]);

  useEffect(() => {
    if (!story) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const nextIndex = prevIndex + 1;

        // If we've reached the end of current story's media
        if (nextIndex >= story.storyMedia.length) {
          const currentStoryIndex = stories.findIndex((s) => s.id === story.id);
          const nextStory = stories[currentStoryIndex + 1];

          if (nextStory) {
            onSelectStory(nextStory);
            return 0; // This will be reset by the story change useEffect above
          } else {
            onSelectStory(null);
            return 0;
          }
        }

        return nextIndex;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [story, stories, onSelectStory]);

  function handlePrevClick() {
    setCurrentIndex((prevIndex) => {
      const priorIndex = prevIndex - 1;

      // If we've reached the end of current story's media
      if (priorIndex < 0) {
        const currentStoryIndex = stories.findIndex((s) => s.id === story.id);
        const prevStory = stories[currentStoryIndex - 1];

        if (prevStory) {
          onSelectStory(prevStory);
          return 0; // This will be reset by the story change useEffect above
        } else {
          onSelectStory(null);
          return 0;
        }
      }

      return priorIndex;
    });
  }

  function handleNextClick() {
    setCurrentIndex((prevIndex) => {
      const nextIndex = prevIndex + 1;

      // If we've reached the end of current story's media
      if (nextIndex >= story.storyMedia.length) {
        const currentStoryIndex = stories.findIndex((s) => s.id === story.id);
        const nextStory = stories[currentStoryIndex + 1];

        if (nextStory) {
          onSelectStory(nextStory);
          return 0; // This will be reset by the story change useEffect above
        } else {
          onSelectStory(null);
          return 0;
        }
      }

      return nextIndex;
    });
  }

  console.log(currentIndex);
  const currentMedia = story.storyMedia[currentIndex];

  return (
    <div
      className={styles.mainstory}
      style={{
        width: "500px",
        height: "500px",
        backgroundImage: `url(${currentMedia.url})`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div
        onClick={handlePrevClick}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "50%",
          height: "100%",
          cursor: "pointer",
          zIndex: 1,
        }}
      />

      {/* Right click area */}
      <div
        onClick={handleNextClick}
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "50%",
          height: "100%",
          cursor: "pointer",
          zIndex: 1,
        }}
      />

      {/* <p>{story.storyMedia.length}</p> */}
      <div style={{ display: "flex", gap: "4px", marginBottom: "10px" }}>
        {Array.from({ length: story.storyMedia.length }, (_, index) => (
          <div
            key={index}
            style={{
              flex: 1,
              height: "5px",
              backgroundColor:
                index <= currentIndex ?"rgba(5, 5, 5, 0.3)":  "white",
              borderRadius: "2px",
              transition: "background-color 0.2s ease",
            }}
          />
        ))}
      </div>
      <p>{story.username}</p>
      {/* {story.storyMedia.map((image) => 
        <img src={image.url} />
        )} */}
    </div>
  );
}

//   return (
//     <div
//       className={styles.mainstory}
//       style={{
//         backgroundImage: `url(${currentMedia.url})`,
//       }}
//     >
//       {/* Progress bars */}
//       <div className={styles.progressContainer}>
//         {story.storyMedia.map((_, index) => (
//           <div key={index} className={styles.progressBar}>
//             <div
//               className={styles.progressFill}
//               style={{
//                 width: index < currentIndex ? '100%' :
//                        index === currentIndex ? '0%' : '0%'
//               }}
//             />
//           </div>
//         ))}
//       </div>

//       {/* Close button */}
//       <button
//         className={styles.closeButton}
//         onClick={() => onSelectStory(null)}
//       >
//         ×
//       </button>

//       {/* Left click area */}
//       <div onClick={handlePrevClick} />

//       {/* Right click area */}
//       <div onClick={handleNextClick} />

//       {/* Username */}
//       <p>{story.username}</p>
//     </div>
//   );
// }

export default StoryViewer;

// useEffect(() => {
//     const interval = setInterval(() => {
//         setCurrentIndex(prevIndex => {
//             if(prevIndex === story.storyMedia.length - 1){
//                 const currentStoryIndex = stories.findIndex((s) => s.id === story.id);
//                 const nextStory = stories[currentStoryIndex + 1];

//                 if(nextStory){
//                     setCurrentIndex(0);
//                     onSelectStory(nextStory);
//                 } else{
//                     // setCurrentIndex(0);
//                     onSelectStory(null);
//                 }
//                 return 0;
//             } else {

//                 return prevIndex + 1;
//             }
//         })
//     }, 5000)
//         return () => {
//         clearInterval(interval)
//     }
//         ;
// }, [story.storyMedia.length]);
