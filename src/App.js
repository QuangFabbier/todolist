import { useState } from "react";
import "./App.css";

function Greeting({ name, age }) {
  return (
    <p>
      Hello {name} - {age}
    </p>
  );
}

function ProductCard({ name, price }) {
  return (
    <p>
      {name} - ${price}
    </p>
  );
}

function App() {
  const name = "Quang";
  const a = 5;
  const b = 3;
  const user = {
    name: "Quang",
    age: 20,
  };

  const isLogin = true;
  const age = 17;
  const loading = false;
  const [show, setShow] = useState(false);

  const [count, setCount] = useState(0);
  const [click, setClick] = useState(0);
  const [input, setInput] = useState("");

  return (
    <div style={{ padding: "24px" }}>
      <h1>React Learning Playground</h1>

      <section>
        <h2>JSX Basics</h2>
        <p>Name: {name}</p>
        <p>Math: {a + b}</p>
        <p>User: {user.name}</p>
        <p>Age: {user.age}</p>
      </section>

      <section>
        <h2>Props</h2>
        <Greeting name="Quang" age="18" />
        <Greeting name="An" age="18" />

        <ProductCard name="Laptop" price="1000" />
        <ProductCard name="Phone" price="500" />
      </section>

      <section>
        <h2>Conditional Rendering</h2>
        <p>{loading ? "Loading..." : "Data loaded"}</p>
        <p>{age >= 18 ? "Adult" : "Minor"}</p>
        <p>{isLogin ? "Welcome back" : "Please login"}</p>

        <button onClick={() => setShow(!show)}>
          {show ? "Ẩn nội dung" : "Hiện nội dung"}
        </button>
        {show && <p>Hello React</p>}
      </section>

      <section>
        <h2>Event Handling</h2>
        <p>Counter: {count}</p>
        <button onClick={() => setCount(count + 1)}>Tăng</button>
        <button onClick={() => count > 0 && setCount(count - 1)}>Giảm</button>
        <button onClick={() => setCount(0)}>Reset</button>

        <p>Clicked me {click} times</p>
        <button onClick={() => setClick(click + 1)}>Click me</button>
      </section>

      <section>
        <h2>Input Practice</h2>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Nhập gì đó"
        />
        <p>Bạn vừa nhập: {input}</p>
      </section>
    </div>
  );
}

export default App;
