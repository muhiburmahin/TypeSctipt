abstract class Shape {
  constructor(public name: string) {}

  abstract area(): number;

  describe() {
    console.log(`This is a ${this.name} with area ${this.area()}`);
  }
}

class Circle extends Shape {
  constructor(public radius: number) {
    super("Circle");
  }

  area(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(public width: number, public height: number) {
    super("Rectangle");
  }

  area(): number {
    return this.width * this.height;
  }
}

const c = new Circle(3);
c.describe();
