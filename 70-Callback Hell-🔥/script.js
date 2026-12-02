// Callback Hell = Situation in javascript where callbacks are nested within other callbacks to the degree where the code is difficult to Read.
//                 Old pattern to handle asynchronous function. Use promise + async/await to avoid callback hell.

function task1(callback){
    setTimeout(() => {
        console.log("Task 1 Complete");
        callback();
    }, 2000);
};
function task2(callback){
    setTimeout(() => {
        console.log("Task 2 Complete");
        callback();
    }, 1000);
};
function task3(callback){
    setTimeout(() => {
        console.log("Task 3 Complete");
        callback();
    }, 1500);
};
function task4(callback){
    setTimeout(() => {
        console.log("Task 4 Complete");
        callback();
    }, 500);
};

task1(() => {
    task2(() => {
        task3(() => {
            task4(() => console.log("All tasks Completed"));
        })
    })
})