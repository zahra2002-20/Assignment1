import Badge from "./components/Badge";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>My React Badges</h1>
      <h5> I'm Zahra Mehmandoust</h5>

      <Badge label="Course" value="React" />
      <Badge label="Week" value="1" />
      <Badge label="Topic" value="Props" />
      <Badge label="Level" value="Beginner" />
    </div>
  );
}

export default App;
