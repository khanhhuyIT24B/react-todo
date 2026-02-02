import { useState, useRef, useEffect } from "react";
import { AiOutlineEdit, AiOutlineDelete } from "react-icons/ai";
import "./Form.css";

function Form() {
  const [todos, setTodos] = useState([
    { id: 1, title: "Go to supermarket", done: false },
    { id: 2, title: "Do my homework", done: true },
    { id: 3, title: "Play game", done: false },
    { id: 4, title: "Read novel", done: false },
  ]);

  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  
  const [showCreate, setShowCreate] = useState(false);
  const [newTodo, setNewTodo] = useState("");
  const [errorCreate, setErrorCreate] = useState("");
  const createRef = useRef(null);

  useEffect(() => {
    if (showCreate && createRef.current) {
      createRef.current.focus();
    }
  }, [showCreate]);

  
  const [showDelete, setShowDelete] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState(null);

  
  const [showUpdate, setShowUpdate] = useState(false);
  const [updateValue, setUpdateValue] = useState("");
  const [errorUpdate, setErrorUpdate] = useState("");
  const updateRef = useRef(null);

  useEffect(() => {
    if (showUpdate && updateRef.current) {
      updateRef.current.focus();
    }
  }, [showUpdate]);

  

  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  const handleCreate = () => {
    if (!newTodo.trim()) {
      setErrorCreate("Please enter todo name!");
      return;
    }

    setTodos([
      ...todos,
      { id: Date.now(), title: newTodo, done: false },
    ]);

    setNewTodo("");
    setErrorCreate("");
    setShowCreate(false);
  };

  const openDeleteDialog = (todo) => {
    setSelectedTodo(todo);
    setShowDelete(true);
  };

  const handleDelete = () => {
    setTodos(todos.filter((t) => t.id !== selectedTodo.id));
    setShowDelete(false);
    setSelectedTodo(null);
  };

  const openUpdateDialog = (todo) => {
    setSelectedTodo(todo);
    setUpdateValue(todo.title);
    setErrorUpdate("");
    setShowUpdate(true);
  };

  const handleUpdate = () => {
    if (!updateValue.trim()) {
      setErrorUpdate("Please enter todo name!");
      return;
    }

    
    if (updateValue === selectedTodo.title) {
      setShowUpdate(false);
      return;
    }

    setTodos(
      todos.map((t) =>
        t.id === selectedTodo.id
          ? { ...t, title: updateValue }
          : t
      )
    );

    setShowUpdate(false);
  };

  
  const filteredTodos = todos
    .filter((t) => {
      if (filter === "done") return t.done;
      if (filter === "progress") return !t.done;
      return true;
    })
    .filter((t) =>
      t.title.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="page">
      <div className="todo-card">
        <h1 className="title">TODO - LIST</h1>

        
        <div className="search-row">
          <input
            placeholder="Input search key"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            className="btn-create"
            onClick={() => setShowCreate(true)}
          >
            Create
          </button>
        </div>

        
        <div className="filters">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            className={filter === "done" ? "active" : ""}
            onClick={() => setFilter("done")}
          >
            Done
          </button>
          <button
            className={filter === "progress" ? "active" : ""}
            onClick={() => setFilter("progress")}
          >
            In-progress
          </button>
        </div>

        
        <ul className="todo-list">
          {filteredTodos.length === 0 && search && (
            <li style={{ textAlign: "center", color: "gray" }}>
              No search found
            </li>
          )}

          {filteredTodos.map((t) => (
            <li
              key={t.id}
              className={`todo-item ${t.done ? "done" : ""}`}
            >
              <span onClick={() => toggleTodo(t.id)}>
                {t.title}
              </span>

              <div className="actions">
                <button
                  className="btn-delete"
                  onClick={() => openDeleteDialog(t)}
                >
                  <AiOutlineDelete size={20} />
                </button>

                <button
                  className="btn-update"
                  onClick={() => openUpdateDialog(t)}
                >
                  <AiOutlineEdit size={20} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      
      {showCreate && (
        <div className="overlay">
          <div className="dialog">
            <h3>Create new todo</h3>

            <input
              ref={createRef}
              value={newTodo}
              placeholder="Enter todo..."
              className={errorCreate ? "error" : ""}
              onChange={(e) => {
                setNewTodo(e.target.value);
                setErrorCreate("");
              }}
            />

            {errorCreate && (
              <p className="error-text">{errorCreate}</p>
            )}

            <div className="dialog-actions">
              <button className="btn-create" onClick={handleCreate}>
                Create
              </button>
              <button
                className="btn-close"
                onClick={() => setShowCreate(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      
      {showDelete && (
        <div className="overlay">
          <div className="dialog delete-dialog">
            <h3>Delete this todo</h3>
            <p>Are you sure you want to delete this todo?</p>
            <p>This action cannot be undone.</p>

            <div className="dialog-actions">
              <button className="btn-delete" onClick={handleDelete}>
                Delete
              </button>
              <button
                className="btn-close"
                onClick={() => setShowDelete(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      
      {showUpdate && (
        <div className="overlay">
          <div className="dialog">
            <h3>Update todo</h3>

            <input
              ref={updateRef}
              value={updateValue}
              className={errorUpdate ? "error" : ""}
              onChange={(e) => {
                setUpdateValue(e.target.value);
                setErrorUpdate("");
              }}
            />

            {errorUpdate && (
              <p className="error-text">{errorUpdate}</p>
            )}

            <div className="dialog-actions">
              <button className="btn-create" onClick={handleUpdate}>
                Save
              </button>
              <button
                className="btn-close"
                onClick={() => setShowUpdate(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Form;
