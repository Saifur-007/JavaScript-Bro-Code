fetch("person.json")
    .then(res => res.json())
    .then(value => console.log(value));