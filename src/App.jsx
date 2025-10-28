import Section from "./components/Section";

function App() {
  const data = [
    {
      img: "https://images.unsplash.com/photo-1761086555468-10a097b6ad6b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=987",
      p: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quos saepe, dolore deserunt error asperiores eveniet, cum accusamus aperiam similique quaerat porro quod. Nisi libero consequuntur ab provident accusantium autem natus?",
      num: 1,
    },
    {
      img: "https://images.unsplash.com/photo-1703080138499-f1f0dbc7da42?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2072",
      p: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quos saepe, dolore deserunt error asperiores eveniet, cum accusamus aperiam similique quaerat porro quod. Nisi libero consequuntur ab provident accusantium autem natus?",
      num: 2,
    },
    {
      img: "https://images.unsplash.com/photo-1759549567944-bb5923888826?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1480",
      p: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quos saepe, dolore deserunt error asperiores eveniet, cum accusamus aperiam similique quaerat porro quod. Nisi libero consequuntur ab provident accusantium autem natus?",
      num: 3,
    },
    {
      img: "https://images.unsplash.com/photo-1759932713888-0f131d54f88e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1480",
      p: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quos saepe, dolore deserunt error asperiores eveniet, cum accusamus aperiam similique quaerat porro quod. Nisi libero consequuntur ab provident accusantium autem natus?",
      num: 4,
    },
  ];
  return (
    <div>
      <Section data={data} />
    </div>
  );
}

export default App;
