import React, { Component } from "react";

class App extends Component {
  constructor() {
    super();
    this.state = {
      person: {
        fullName: "Lionel Messi",
        bio: "Professional football player from Argentina.",
        imgSrc: "https://example.com/messi.jpg",
        profession: "Football Player",
      },
      shows: false,
      timeSinceMounted: 0,
    };
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMounted: prevState.timeSinceMounted + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { fullName, bio, imgSrc, profession } = this.state.person;

    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>React Class Component Example</h1>

        <button
          onClick={this.toggleShow}
          style={{
            padding: "10px 20px",
            marginBottom: "20px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          {this.state.shows ? "Hide Profile" : "Show Profile"}
        </button>

        {this.state.shows && (
          <div
            style={{
              border: "1px solid #ccc",
              width: "300px",
              margin: "20px auto",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <img
              src={imgSrc}
              alt={fullName}
              style={{ width: "100%", borderRadius: "10px" }}
            />
            <h2>{fullName}</h2>
            <p><strong>Profession:</strong> {profession}</p>
            <p><strong>Bio:</strong> {bio}</p>
          </div>
        )}

        <h3>Time since component mounted: {this.state.timeSinceMounted} seconds</h3>
      </div>
    );
  }
}

export default App;
