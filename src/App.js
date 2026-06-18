import './App.css';
import './components/style.css';
import WelcomeWithProps from './components/WelcomeWithProps';
import Counter from './components/Counter';
import Todolist from './components/Todolist';
import Lights from './components/Lights';
import GroceriesApp from './components/GroceriesApp';
import Form from './components/Form';
import { ParentTodolist } from './components/ParentTodoList';

function App() {
  return (
    <>
      <div>
        <Form/>
        <GroceriesApp/>
        <WelcomeWithProps message="Nishan" />
        
        <Counter />
        <ParentTodolist />
        <Lights/>
        
      </div>
    </>
  );
}

export default App;
