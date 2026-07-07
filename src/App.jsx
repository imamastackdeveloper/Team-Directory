import "./App.css";
import { team } from "./data/team";
import Section from "./components/Section/Section";
import Card from "./components/Card/Card";
import TeamMember from "./components/TeamMember/TeamMember";

function App() {
  const handleFollow = (name) => {
    console.log(`You followed ${name}`);
  };

  return (
    <>
      <h1>Our Team</h1>
      <Section title="Engineering & Design">
        {team.map((member) => (
          <Card key={member.id} title={member.name}>
            <TeamMember
              name={member.name}
              role={member.role}
              age={member.age}
              isAdmin={member.isAdmin}
              skills={member.skills}
              address={member.address}
              onFollow={handleFollow}
            />
          </Card>
        ))}
      </Section>
    </>
  );
}

export default App;
