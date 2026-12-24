// 1. Replace the existing values with your own information, then add a new property named city.
// Use dot notation for some of the changes and bracket notation for others.

var me = {
    'name': 'Jake Overall',
    'age': 29,
    'hair color': 'brown'
};

me.name = "Igor Postrygan"
me.age = 31
me['hair color'] = 'brown'
me.city = 'Sofia'

console.log(me)
// 2. Iterate over the object and print the property (key) names.
//    Expected: name, age, hair color, city (order may vary)
Object.keys(me).forEach((key) => console.log(key))
