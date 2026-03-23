import { useState, useEffect } from 'react';
import styles from './App.module.css';
import Options from '../Options/Options';
import Feedback from '../Feedback/Feedback';
import Notification from '../Notification/Notification';


const App = () => {
 
  const [feedback, setFeedback] = useState(() => {
  const saved = localStorage.getItem('feedback');
  return saved ? JSON.parse(saved) : { good: 0, neutral: 0, bad: 0 };
});

  const updateFeedback=(feedbackType)=>{
    setFeedback((prev)=> ({
      ...prev,
      [feedbackType]: prev[feedbackType]+1,
    }));
  };
  
  const resetFeedback = () => {
  setFeedback({ good: 0, neutral: 0, bad: 0 });
        };
   const totalFeedback = feedback.good + feedback.neutral + feedback.bad;
   const positiveFeedback = Math.round((feedback.good / totalFeedback) * 100);


   useEffect(() => {
  localStorage.setItem('feedback', JSON.stringify(feedback));
    }, [feedback]);



  return (
    <div className={styles.container}>
      <h1>Sip Happens Café</h1>
      <p>Please leave your feedback about our service by selecting one of the options below.</p>
   
   <Options onUpdate={updateFeedback} onReset={resetFeedback} totalFeedback={totalFeedback} />
   {totalFeedback > 0 ? <Feedback good={feedback.good} neutral={feedback.neutral} bad={feedback.bad} total={totalFeedback}
  positive={positiveFeedback} /> : <Notification />}
   </div>
  );
};

export default App;
