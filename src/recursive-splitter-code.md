$ node src/recursive-splitter-code.mjs
Document {
  pageContent: '// Complete shopping cart implementation\n' +
    'class Product {\n' +
    '  constructor(id, name, price, description) {\n' +
    '    this.id = id;\n' +
    '    this.name = name;\n' +
    '    this.price = price;\n' +
    '    this.description = description;\n' +
    '  }\n' +
    '\n' +
    '  getFormattedPrice() {\n' +
    "    return '$' + this.price.toFixed(2);\n" +
    '  }\n' +
    '}',
  metadata: { loc: { lines: [Object] } },
  id: undefined
}
charater length: 277
Document {
  pageContent: 'class ShoppingCart {\n' +
    '  constructor() {\n' +
    '    this.items = [];\n' +
    '    this.discountCode = null;\n' +
    '    this.taxRate = 0.08;\n' +
    '  }',
  metadata: { loc: { lines: [Object] } },
  id: undefined
}
charater length: 118
Document {
  pageContent: 'addItem(product, quantity = 1) {\n' +
    '    const existingItem = this.items.find(item => item.product.id === product.id);\n' +
    '    if (existingItem) {\n' +
    '      existingItem.quantity += quantity;\n' +
    '    } else {\n' +
    '      this.items.push({ product, quantity, addedAt: new Date() });\n' +
    '    }\n' +
    '    return this;\n' +
    '  }',
  metadata: { loc: { lines: [Object] } },
  id: undefined
}
charater length: 286
Document {
  pageContent: 'removeItem(productId) {\n' +
    '    this.items = this.items.filter(item => item.product.id !== productId);\n' +
    '    return this;\n' +
    '  }\n' +
    '\n' +
    '  calculateSubtotal() {\n' +
    '    return this.items.reduce((total, item) => {\n' +
    '      return total + (item.product.price * item.quantity);\n' +
    '    }, 0);\n' +
    '  }',
  metadata: { loc: { lines: [Object] } },
  id: undefined
}
charater length: 266
Document {
  pageContent: 'calculateTotal() {\n' +
    '    const subtotal = this.calculateSubtotal();\n' +
    '    const discount = this.calculateDiscount();\n' +
    '    const tax = (subtotal - discount) * this.taxRate;\n' +
    '    return subtotal - discount + tax;\n' +
    '  }',
  metadata: { loc: { lines: [Object] } },
  id: undefined
}
charater length: 208
Document {
  pageContent: 'calculateDiscount() {\n' +
    '    if (!this.discountCode) return 0;\n' +
    "    const discounts = { 'SAVE10': 0.10, 'SAVE20': 0.20, 'WELCOME': 0.15 };\n" +
    '    return this.calculateSubtotal() * (discounts[this.discountCode] || 0);\n' +
    '  }\n' +
    '}\n' +
    '\n' +
    '// Usage example',
  metadata: { loc: { lines: [Object] } },
  id: undefined
}
charater length: 233
Document {
  pageContent: "const product1 = new Product(1, 'Laptop', 999.99, 'High-performance laptop');\n" +
    "const product2 = new Product(2, 'Mouse', 29.99, 'Wireless mouse');\n" +
    'const cart = new ShoppingCart();\n' +
    'cart.addItem(product1, 1).addItem(product2, 2);\n' +
    "console.log('Total:', cart.calculateTotal());",
  metadata: { loc: { lines: [Object] } },
  id: undefined
}
charater length: 271