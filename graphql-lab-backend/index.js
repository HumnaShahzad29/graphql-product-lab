const express = require('express');
const { graphqlHTTP } = require('express-graphql');
const { buildSchema } = require('graphql');
const cors = require('cors');

const app = express();
app.use(cors());

// Sample Data (Products)
let products = [
  { id: 1, name: 'Laptop', price: 1200 },
  { id: 2, name: 'Wireless Mouse', price: 25 },
  { id: 3, name: 'Mechanical Keyboard', price: 85 }
];

// GraphQL Schema for Product
const schema = buildSchema(`
  type Product {
    id: Int
    name: String
    price: Float
  }

  type Query {
    products: [Product]
  }

  type Mutation {
    addProduct(name: String, price: Float): Product
  }
`);

// Resolvers
const root = {
  products: () => products,
  addProduct: ({ name, price }) => {
    const newProduct = {
      id: products.length + 1,
      name,
      price: parseFloat(price)
    };
    products.push(newProduct);
    return newProduct;
  }
};

// GraphQL Endpoint
app.use('/graphql', graphqlHTTP({
  schema: schema,
  rootValue: root,
  graphiql: true
}));

app.listen(5000, () => {
  console.log('GraphQL Backend running at http://localhost:5000/graphql');
});
