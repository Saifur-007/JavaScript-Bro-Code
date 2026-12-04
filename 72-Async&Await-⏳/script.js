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
async function doChores(){

    try{
        const walkDogResult = await walkDog();
        console.log(walkDogResult);

        const cleanKitchenResult = await cleanKitchen();
        console.log(cleanKitchenResult);

        const talkOutTrashResult = await talkOutTrash();
        console.log(talkOutTrashResult);
    }
    catch(error){
        console.error(error);
    }
}

doChores();