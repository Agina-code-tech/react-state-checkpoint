import React, { Component } from 'react';
import './App.css';
import mee from './assets/mee.jpg';

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: 'Agina Mitchella',
        bio: 'I am a passionate full-stack web developer currently learning React and the MERN stack.',
        imgSrc: mee,
        profession: 'Full Stack Developer',
      },

      shows: false,

      timeSinceMounted: 0,
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMounted: prevState.timeSinceMounted + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
    }));
  };

  render() {
    const { person, shows, timeSinceMounted } = this.state;

    return (
      <div className="container">
        <h1>React State Checkpoint</h1>

        <button onClick={this.toggleShow}>
          {shows ? 'Hide Profile' : 'Show Profile'}
        </button>

        {shows && (
          <div className="card">
            <img src={person.imgSrc} alt={person.fullName} />

            <h2>{person.fullName}</h2>

            <h3>{person.profession}</h3>

            <p>{person.bio}</p>
          </div>
        )}

        <h2 className="timer">
          Time since component mounted:
          <br />
          {timeSinceMounted} seconds
        </h2>
      </div>
    );
  }
}

export default App;

