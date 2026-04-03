// function startAgent(){
//     const goal=document.getElementById("goalInput").value;
//     // Call the backend API to start the agent with the provided goal
//     fetch('/start-agent',{
//         method:'POST',
//         headers:{
//             'Content-Type':'application/json'
//         },
//         body:JSON.stringify({goal:goal})
//         })
//         .then(res=>res.json())
//         .then(data=>{
//             let output="";
//              ouptut="Goal:"+ data.goal + "\n\nPlan:\n";
//             data.plan.forEach((step,index)=>{
//                 output+=(index+1)+". "+step+"\n"
//             });
//             output += "\nAI Response:\n";
//            output += data.message;

//             document.getElementById("response").innerText=output;
//         });
//     }


// //current

// function startAgent() {
//     const goal = document.getElementById("goalInput").value;

//     fetch('/start-agent', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ goal: goal })
//     })
//     .then(res => res.json())
//     .then(data => {
//         let output = "Goal: " + data.goal + "\n\n";

//         output += "AI Generated Plan:\n\n";
//         output += data.plan;

//         document.getElementById("response").innerText = output;
//     });
// }

//current 1
function startAgent() {
    const goal = document.getElementById("goalInput").value;

    fetch('/start-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal: goal })
    })
        .then(res => res.json())
        .then(data => {
            let output = "Goal: " + data.goal + "\n\n";

            output += "AI Plan:\n\n" + data.plan + "\n\n";

            output += "Execution:\n";
            console.log("Execution:", data.execution);

            if (data.execution && data.execution.length > 0) {
                data.execution.forEach(step => {
                    output += "- " + step + "\n";
                });
            } else {
                output += "No execution data\n";
            }

            document.getElementById("response").innerText = output;
        });
}












// function startAgent() {
//     const goal = document.getElementById("goalInput").value;

//     fetch('/start-agent', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({ goal: goal })
//     })
//     .then(res => res.json())
//     .then(data => {
//         document.getElementById("response").innerText = data.message;
//     });
// }