// //   <!-- Include Handlebars from a CDN -->
//   // compile the template
//   var template = Handlebars.compile("Handlebars <b>{{doesWhat}}</b>");
//   // execute the compiled template and print the output to the console
//   console.log(template({ doesWhat: "rocks!" }));

/////////////////////////////////////////////////////////////////////

  const person = {
  firstname: "Yehuda",
  lastname: "Katz",
}

console.log(person.firstname); // Yehuda
console.log(person.lastname); // Katz

// Get the template script
const source = document.getElementById('person-template').innerHTML;

// Compile the template
const template = Handlebars.compile(source);

// Create context with person
const context = { person };

// Generate the HTML
const html = template(context);

// Insert the generated HTML into the page
document.getElementById('output').innerHTML = html;


//////////////////////////////////////////////////////////

const source1 = "<p>Hello, my name is {{name}} and I am {{age}} years old.</p>";
const source2 = "<p>Hello  {{who}},  have a nice {{which}} day</p>";

const template1 = Handlebars.compile(source1);    
const template2 = Handlebars.compile(source2);    

const context1 = {
  name: "John", age: 30
};

const context2 = {
  name: "Nata", age: 24
};

const context3 = {
  who: "Marko", which: 233334
};

const context4 = {
  who: "Yulia", which: 333324
};

const html1 = template1(context1);
const html2 = template1(context2);

console.log(html1); // <p>Hello, my name is John and I am 30 years old.</p>
console.log(html2); // <p>Hello, my name is Nata and I am


const html3 = template2(context3);
const html4 = template2(context4);

console.log(html3); // <p>Hello, my name is John and I am 30 years old.</p>
console.log(html4); // <p>Hello, my name is Nata and I am