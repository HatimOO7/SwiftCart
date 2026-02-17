## Questions from Assignment

### 1. What is the difference between `null` and `undefined`?

- **`undefined`** means a variable has been declared but no value has been assigned.
- **`null`** represents an intentional absence of value (explicitly assigned).

**Example:**

```js
let data;
console.log(data); // undefined

let value = null;
console.log(value); // null
```

---

### 2. What is the use of the `map()` function in JavaScript? How is it different from `forEach()`?

- **`map()`** iterates over an array and returns a **new array** with transformed elements.
- **`forEach()`** iterates over an array but **does not return a new array**.

**Example:**

```js
const numbers = [1, 2, 3];

const doubled = numbers.map(num => num * 2);
// [2, 4, 6]

numbers.forEach(num => console.log(num));
// Prints each number, returns undefined
```

---

### 3. What is the difference between `==` and `===`?

- **`==` (Loose Equality):** Compares values after type coercion.
- **`===` (Strict Equality):** Compares both value and type.

```js
console.log(5 == "5");  // true
console.log(5 === "5"); // false
```

---

### 4. What is the significance of `async/await` in fetching API data?

`async/await` allows asynchronous code (like API calls) to be written in a synchronous style.  
The `await` keyword pauses execution until the promise resolves.

```js
async function fetchData() {
  const response = await fetch("https://api.example.com/data");
  const data = await response.json();
  console.log(data);
}
```

This improves readability and maintains proper execution order.

---

### 5. Explain the concept of Scope in JavaScript (Global, Function, Block)

- **Global Scope:** Accessible anywhere in the program.
- **Function Scope:** Accessible only inside the function where declared.
- **Block Scope:** Variables declared with `let` or `const` inside `{}` are limited to that block.

```js
let globalVar = "Global";

function example() {
  let functionVar = "Function";
  if (true) {
    let blockVar = "Block";
    console.log(blockVar); // Accessible
  }
  // console.log(blockVar); // Error
}
```
