# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Question 1

### Prompt 1

What are the core principles of encapsulation in object-oriented programming?

### Response 1

I consider the core principles of **encapsulation** to be the **modularity** and **data hiding**:

- Modularity allows us to bundle data and methods into a single unit. Making it easier to keep related data together.
- Data hiding refers to the ability to restrict access to certain information inside your program that is better to keep private, in order to maintain consistency and predictability.

---

## Question 2

### Prompt 2

The code snippet below is an example of a **closure**.

```js
const multiplyNumsBy = (nums, multiplier) => {
  return nums.map((num) => num * multiplier);
};

const multiplesOfFive = multiplyNumsBy([1,2,3,4], 5); // [5, 10, 15, 20]
```

First, define what a **closure** is in your own words and then explain how this example includes a closure.

### Response 2

A **closure** is composed of an **outer function** and an **inner function**. The inner function can access its **outer scope** even after the outside function has stopped executing, this provides a great mechanism for data hiding and encapsulation.

In the code snippet shown above we can see how the **callback function** `num) => num * multiplier` is the inner function, and `multiplyNumsBy` is our outer function. On the last line of code we can see that the number **5** is being passed in as our `multiplier` **argument**, our callback is able to access the `multiplier`, even after the outer function is finalized, because the `multiplier` argument exists on the outer scope of the **callback function**.
 
---

## Question 3

### Prompt 3

Consider the code snippet below showing a factory function for creating animal objects. The `makeNoise` method is not working as intended:

```js
const makeAnimal = (name, species, sound) => {
  const animal = {
    name: name,
    species: species,
    makeNoise: () => {
      console.log(`${this.name} the ${this.species} says ${sound}`)
    }
  }
  return animal;
}

const betty = makeAnimal('betty', 'cat', 'meow');
betty.makeNoise(); // undefined the undefined says meow

const bugs = makeAnimal('bugs', 'bunny', 'whatsup doc');
bugs.makeNoise(); // undefined the undefined says whatsup doc
```

First, define the `this` keyword.

Then, explain why the `makeNoise` method is not working (why are `this.name` and `this.species` returning `undefined`?).

Finally, update the code snippet above to fix it.

### Response 3

The `this` keyword, when being part of a method invoking an object, it refers to the object that is invoking the method.

The `makeNoise` method shown in the code above, doesn't work because of the way **arrow functions* work, when the `this` keyword is used inside an arrow function, it refers to the parent scope of the arrow function, and since objects don't have their own scope, it refers to the global object instead. So turning this into a shorthand method declaration should fix it.

My fixed version would look like this: 

```js
makeNoise(){
      console.log(`${this.name} the ${this.species} says ${sound}`)
    }
```