import React from "react";
import "./App.css";
import Welcome from "./welcome";
import { Input, InputGroups } from "./Input";

function App() {
  const handleSubmit = (e) => {
        e.preventDefault();
        console.log(e.target.name.value)
        console.log(e.target.age.value)
        console.log(e.target.DOB.value)
      }
      React.useEffect(() => {
        document.title = "New Title"
        document.addEventListener("click", () => {
          console.log("Document Event Fired")
        } )

        setInterval(()=> {
          console.log("Interval Fired")
        }, 1000)
        // Cleanup Function
        return () => {
          document.removeEventListener("click", () => {
            console.log("Document Event Fired")
          } )
        }
      }, [])

      // When your array of dependences is empty, your UseEffect will run once your component is mounted
  return (
    <>
      <Welcome name="Stella" id="123ABC" />
      <Welcome name="Joshua" />
      <Welcome name="Victor" />
      <form onSubmit={handleSubmit}>
        <InputGroups>
          <Input
            placeholder="Enter your Name"
            type="text"
            style={{ border: "1px solid black", padding: "3px 4px" }}
            name="name"
            id="name"
          />
        </InputGroups>
        <InputGroups>
          <Input
            placeholder="Enter your Age"
            type="number"
            style={{ border: "1px solid black", padding: "3px 4px" }}
            name="age"
            id="age"
          />
        </InputGroups>
        <InputGroups>
          <Input type="date" name="DOB" id="DOB" />
        </InputGroups>
        <button type="submit">Submit Here</button>
      </form>
    </>
  );
}

export default App;
// export default AppWithoutElement
