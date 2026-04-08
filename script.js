// ============================================================
//  TASK 1 — Object Method: Basic Property Access
// ============================================================

const person = {
  name: "Alex",
  age: 17,

  greet() {
    return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
  }
};

console.log(person.greet());


// ============================================================
//  TASK 2 — Object Method: Calling Other Methods with this
// ============================================================

const counter = {
  count: 0,

  increment(amount) {
    this.count += amount;
  },

  decrement(amount) {
    this.count -= amount;
  },

  reset() {
    this.count = 0;
  },

  getCount() {
    return this.count;
  }
};

counter.increment(5);
counter.increment(3);
counter.decrement(2);
console.log(counter.getCount()); // 6
counter.reset();
console.log(counter.getCount()); // 0


// ============================================================
//  TASK 3 — Constructor Function: Building with this
// ============================================================

function Animal(name, sound) {
  this.name = name;
  this.sound = sound;
}

Animal.prototype.speak = function() {
  return `${this.name} says ${this.sound}!`;
};

const dog = new Animal("Rex", "woof");
const cat = new Animal("Luna", "meow");
console.log(dog.speak()); // "Rex says woof!"
console.log(cat.speak()); // "Luna says meow!"


// ============================================================
//  TASK 4 — Class: Properties, Methods, and this
// ============================================================

class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  area() {
    return this.width * this.height;
  }

  perimeter() {
    return 2 * (this.width + this.height);
  }

  describe() {
    return `This rectangle has an area of ${this.area()} and a perimeter of ${this.perimeter()}.`;
  }
}

const r = new Rectangle(6, 4);
console.log(r.area());       // 24
console.log(r.perimeter());  // 20
console.log(r.describe());   // "This rectangle has an area of 24 and a perimeter of 20."


// ============================================================
//  TASK 5 — Class: Method Chaining with this
// ============================================================

class ShoppingCart {
  constructor() {
    this.items = [];
    this.discount = 0;
  }

  addItem(name, price) {
    this.items.push({ name, price });
    return this;
  }

  applyDiscount(percent) {
    this.discount = percent;
    return this;
  }

  getTotal() {
    const total = this.items.reduce((sum, item) => sum + item.price, 0);
    return total * (1 - this.discount / 100);
  }
}

const cart = new ShoppingCart();
cart.addItem("Pencil", 1.50);
cart.addItem("Notebook", 4.00);
console.log(cart.getTotal());         // 5.5

cart.applyDiscount(10);
console.log(cart.getTotal());         // 4.95

const cart2 = new ShoppingCart();
const total = cart2
  .addItem("Pen", 2.00)
  .addItem("Ruler", 3.00)
  .applyDiscount(20)
  .getTotal();
console.log(total);                   // 4.0