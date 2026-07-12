class Accessory {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.type = data.type;
    this.price = Number(data.price);
    this.amount = data.amount;
  }

  getFormattedPrice() {
    return `$${this.price.toFixed(2)}`;
  }

  static mapMany(rows) {
    return rows.map((row) => new Accessory(row));
  }
}

module.exports = Accessory;
