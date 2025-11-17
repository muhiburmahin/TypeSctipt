//privet access only main class
// protected access main class & sub class

class BankAccount {
  userName: string;
  userId: number;
  protected balance: number;

  constructor(userName: string, userId: number, balance: number) {
    this.userName = userName;
    this.userId = userId;
    this.balance = balance;
  }

  add(n: number) {
    this.balance += n;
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
user1.user1.add(100);

console.log(user1);

//output
// BankAccount { userName: 'mdmahin', userId: 202, balance: 200 }
// BankAccount { userName: 'mdmahin', userId: 202, balance: 300 }
