// Task: Create a route that responds to URLs like /greetings/<username-parameter>.

// Examples: Matches routes like /greetings/Christy or /greetings/Mathilda.

// Response: Include the username from the URL in the response, such as “Hello there, Christy!” or “What a delight it is to see you once more, Mathilda.”

const express = require("express");
const app = express();
const port = 3000;

app.get("/greetings/:name", (req, res) => {
    res.send(`Hello there, ${req.params.name}!`)
})

app.listen(port, ()=> {
    console.log(`Example app listening on port ${port}`)
});

// Task: Set up a route to handle URLs following the pattern /roll/<number-parameter>.
// Examples: Matches routes like /roll/6 or /roll/20.
// Validation: If the parameter is not a number, respond with “You must specify a number.” For instance, /roll/potato should trigger this response.
// Functionality: If a valid number is provided, respond with a random whole number between 0 and the given number. For example, a request to /roll/16 might respond with “You rolled a 14.”


app.get("/roll/:number", (req, res) => {
    if (isNaN(Number(req.params.number))) {
        return res.send("You must specify a number!")
    } else {
        res.send(`You rolled a ${Math.floor(Math.random()*(Number(req.params.number)+1))}`)
    }
})

app.listen(port, ()=> {
    console.log(`Example app listening on port ${port}`)
});


// Task: Create a route for URLs like /collectibles/<index-parameter>.
// Examples: Matches routes such as /collectibles/2 or /collectibles/0.
// Validation: If the index does not correspond to an item in the array, respond with “This item is not yet in stock. Check back soon!”
// Response: Should describe the item at the given index, like “So, you want the shiny ball? For 5.95, it can be yours!” Include both the name and price properties.

const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

app.get("/collectibles/:ID", (req, res) => {
    const index = Number(req.params.ID);

    if (isNaN(index) || index < 0 || index >= collectibles.length) {
        return res.send("This item is not yet in stock. Check back soon!")
    } else {
        res.send(`So, you want the ${collectibles[index].name}? For ${collectibles[index].price}, it can be yours!`)
    }
});

app.listen(port, ()=> {
    console.log(`Example app listening on port ${port}`)
});


/* Task: Create a route /shoes that filters the list of shoes based on query parameters.

Query Parameters:

min-price: Excludes shoes below this price.
max-price: Excludes shoes above this price.
type: Shows only shoes of the specified type.
No parameters: Responds with the full list of shoes. */

  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];

  app.get('/', (req, res) => {
    const minPrice = Number(req.query["min-price"])
    const maxPrice = Number(req.query["max-price"])
    const type = req.query.type;

    let screenShoes = shoes.filter(shoe => {
        if (!isNaN(minPrice) && shoe.price<minPrice) return false;
        if (!isNaN(maxPrice) && shoe.price>maxPrice) return false;
        if (type && shoe.type !== type) return false;
        return true;
    })
    
    res.send(screenShoes)
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});






