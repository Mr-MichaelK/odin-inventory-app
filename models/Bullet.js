class Bullet {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.pricePerBullet = Number(data.price_per_bullet);
    this.amount = data.amount;
  }

  getFormattedPrice() {
    return `$${this.pricePerBullet.toFixed(2)}`;
  }

  static mapMany(rows) {
    return rows.map((row) => new Bullet(row));
  }
}

module.exports = Bullet;
