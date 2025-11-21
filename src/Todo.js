import { useState } from "react"


export default function Todo(){

    const [taches, setTaches] = useState([{id:1,tache:"GO to the GYM regularly"},{id:2,tache:"learn REACT"},{id:3,tache:"learn SPANISH"}]);
    const [inputValue, SetInput] = useState("")

    function handleAdd(){
        if (inputValue.trim()) {  // Validate input
            setTaches([...taches, { id: Date.now(), tache: inputValue}]);  // Better property name
            SetInput("");  // Clear input after adding
        }
    }
    
    function handleSupp(i) {
        setTaches(taches.filter((task) => task.id !== i));
    }
    
    return(
        <div className="todo-container">
            <div className="input-section">
                <input 
                    type="text" 
                    value={inputValue}  
                    onChange={(e) => SetInput(e.target.value)}
                    placeholder="Enter a task..."
                    className="todo-input"
                />
                
                <button onClick={handleAdd} className="add-btn">
                    Ajouter
                </button>
            </div>

            <div className="tasks-section">
                <h3>Liste de tâches ajoutées</h3>
                
                <div className="tasks-list">
                    {taches.map((todo) =>
                        <Task  
                            key={todo.id} 
                            task={todo.tache}  // Changed to match new property name
                            handleSupp={() => handleSupp(todo.id)}
                        />
                    )}
                </div>
            </div>
        </div>
    )
}

function Task(props){
    const[isChecked,setChecked]=useState(false);

    function handleBox(event){
        setChecked(!isChecked)
    }
    return(
        <div className="task-item">
            <input type="checkbox" onChange={handleBox} checked={isChecked}/>
            <p  className={isChecked ? "done" :"task-text"}>
                {props.task}
            </p>

            <button 
                className="supp"
                onClick={props.handleSupp}>
                Delete
            </button>
        </div>
    )
}