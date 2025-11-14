//getter & setter

class BankAccount {
  userName: string;
  userId: number;
  protected balance: number;

  constructor(userName: string, userId: number, balance: number) {
    this.userName = userName;
    this.userId = userId;
    this.balance = balance;
  }

  set add(n: number) {
    this.balance += n;
  }
  get sub() {
    return this.balance;
  }
}

class Sub extends BankAccount {
  test() {
    user2.balance;
  }
}

const user2 = new Sub("mdmahin", 202, 200);
const user1 = new BankAccount("mdmahin", 202, 200);
console.log(user1);

// user1.add(100);
// user1.get(50);
user1.add = 260;
user1.sub;

console.log(user1);
