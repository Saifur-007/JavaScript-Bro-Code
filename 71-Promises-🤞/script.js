function walkDog(){
    return new Promise((resolve, reject)  => {
            setTimeout(() => {resolve("You walked the dog 🐕")} , 2000);
    })
}

function cleanKitchen(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {resolve("You cleaned your Kitchen")}, 4000);
    })
}

function talkOutTrash(){
    return new Promise((resolve, reject) => {
        setTimeout(() =>{resolve("You talk out the trash")}, 1500);
    })
}

walkDog().then(value => {console.log(value); return cleanKitchen()})
        .then(value => {console.log(value); return talkOutTrash()})
        .then(value => {console.log(value);console.log("All chores finished!");});