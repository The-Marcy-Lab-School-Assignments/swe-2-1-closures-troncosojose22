const makeIdFunc = () => {
  let count = 0;
  const counter = () => {
    count++;
    return count;
  }
  return counter
};

const makePasswordChecker = (correctPassword) => {
  let attempts = 0;
  const passwordChecker = guess => {
    attempts++;
    if (attempts > 3) {
      return "Account locked";
    }
    if (guess === correctPassword) {
      return true;
    }
    return false;
  }
  return passwordChecker;
};

const makeMultiplier = (multiplier) => {
  const multiply = numbers => numbers.map((number) => number * multiplier);
  return multiply;
};

const makeFilterByLength = (maxLength) => {
  const lengthFilter = strings => strings.filter((string) => string.length <= maxLength);
  return lengthFilter;
};

const makeGradeTracker = () => {
  const grades = [];

  return {
    addGrade(grade) {
      if (grade < 0 || grade > 100) {
        return false;
      }
      grades.push(grade);
      return true;
    },
    getAverage() {
      if (grades.length < 1) {
        return 0;
      }
      let totalGrades = grades.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
      return totalGrades / grades.length;
    }
  }
};

const makeShoppingList = () => {
  const items = [];

  return {
    getItems() {
      return [...items];
    },
    addItem(item) {
      items.push(item);
      console.log(`${item} successfully added! Now you have ${items.length} item(s).`);
      return items.length;
    },
    removeItem(item) {
      const itemIndex = items.indexOf(item);
      if (itemIndex === -1) {
        console.log(`${item} not found.`)
        return false;
      }
      items.splice(itemIndex, 1);
      console.log(`${item} successfully removed. You now have ${items.length} item(s).`)
      return true;
    }
  }
};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
