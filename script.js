/* ==========================================
   TREE WORKFLOW ENGINE
========================================== */


/*
    Workflow Structure

    Add or remove nodes here.
    Every node can have:
    
    id
    title
    description
    image
    type
    options[]

    Ending nodes:
    end:true

*/


const workflow = {


    main:{

        title:"Main Node",

        type:"START",

        image:
        "https://picsum.photos/900/400?1",

        description:
        "Welcome. Select an option to begin the workflow.",


        options:[

            {
                text:"Begin Process A",
                next:"processA"
            },


            {
                text:"Begin Process B",
                next:"processB"
            },


            {
                text:"Begin Process C",
                next:"processC"
            }

        ]

    },





    processA:{


        title:"Process A",

        type:"STEP 1",

        image:
        "https://picsum.photos/900/400?2",


        description:
        "This path handles the first workflow branch.",


        options:[


            {
                text:"Approve",

                next:"completeA"

            },


            {
                text:"Needs Review",

                next:"reviewA"

            }


        ]


    },





    reviewA:{


        title:"Review Required",

        type:"DECISION",

        image:
        "https://picsum.photos/900/400?3",


        description:
        "Additional information is required before completion.",


        options:[


            {
                text:"Pass Review",

                next:"completeA"

            },


            {
                text:"Reject",

                next:"failedA"

            }


        ]

    },





    completeA:{


        title:"Process A Completed",

        type:"END",

        end:true,


        image:
        "https://picsum.photos/900/400?4",


        description:
        "The workflow has successfully completed this path."

    },





    failedA:{


        title:"Process Failed",

        type:"END",

        end:true,


        image:
        "https://picsum.photos/900/400?5",


        description:
        "This path has ended without approval."

    },









    processB:{


        title:"Process B",

        type:"STEP 2",


        image:
        "https://picsum.photos/900/400?6",


        description:
        "A different workflow branch is followed.",


        options:[


            {
                text:"Continue",

                next:"completeB"

            }

        ]

    },




    completeB:{


        title:"Process B Complete",

        type:"END",

        end:true,


        image:
        "https://picsum.photos/900/400?7",


        description:
        "Process B reached its ending node."

    },







    processC:{


        title:"Process C",

        type:"DECISION",


        image:
        "https://picsum.photos/900/400?8",


        description:
        "Choose the appropriate outcome.",


        options:[


            {

                text:"Successful",

                next:"completeC"

            },


            {

                text:"Stop Process",

                next:"failedC"

            }

        ]

    },




    completeC:{


        title:"Process C Successful",

        type:"END",

        end:true,


        image:
        "https://picsum.photos/900/400?9",


        description:
        "The selected workflow completed successfully."

    },




    failedC:{


        title:"Process C Stopped",

        type:"END",

        end:true,


        image:
        "https://picsum.photos/900/400?10",


        description:
        "The workflow stopped at this decision point."

    }


};





// ==========================================
// VARIABLES
// ==========================================


let currentNode="main";


let history=[];


let visited=new Set();





// ==========================================
// ELEMENTS
// ==========================================


const container =
document.getElementById(
    "workflowContainer"
);


const navigation =
document.getElementById(
    "navigation"
);


const progressFill =
document.getElementById(
    "progressFill"
);


const progressText =
document.getElementById(
    "progressText"
);


const backButton =
document.getElementById(
    "backButton"
);


const restartButton =
document.getElementById(
    "restartButton"
);


const searchInput =
document.getElementById(
    "searchInput"
);





// ==========================================
// CREATE NODE DISPLAY
// ==========================================


function renderNode(id){


    const node =
    workflow[id];


    if(!node)
        return;



    currentNode=id;


    visited.add(id);



    let html="";



    html += `

    <div class="workflow-card active 
    ${node.end ? "end-card":""}">


    <div class="card-image">

    <img src="${node.image}">

    </div>



    <div class="card-content">


    <span class="node-type 
    ${node.end ? "end":""}">

    ${node.type}

    </span>


    <h2>
    ${node.title}
    </h2>


    <p>
    ${node.description}
    </p>

    `;




    if(node.end){


        html += `

        <div class="end-icon">

        ✓

        </div>

        `;


    }


    else{


        html += `<div class="options">`;



        node.options.forEach(option=>{


            html += `

            <button 
            class="option-button"
            onclick="goToNode('${option.next}')">

            ${option.text}

            </button>

            `;


        });



        html += "</div>";

    }



    html += `

    </div>

    </div>

    `;



    container.innerHTML=html;



    updateNavigation();


    updateProgress();


}





// ==========================================
// NAVIGATION
// ==========================================


function goToNode(id){


    history.push(currentNode);


    renderNode(id);


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}



window.goToNode=goToNode;






// ==========================================
// PREVIOUS
// ==========================================


backButton.onclick=function(){


    if(history.length===0)
        return;



    const previous =
    history.pop();



    renderNode(previous);


};






// ==========================================
// RESTART
// ==========================================


restartButton.onclick=function(){


    history=[];


    visited.clear();


    renderNode("main");


};






// ==========================================
// SIDEBAR
// ==========================================


function createSidebar(){


    navigation.innerHTML="";


    Object.keys(workflow)
    .forEach(id=>{


        const link =
        document.createElement("a");



        link.textContent =
        workflow[id].title;



        link.href="#";



        link.onclick=function(e){


            e.preventDefault();


            history.push(currentNode);


            renderNode(id);


        };



        link.dataset.node=id;



        navigation.appendChild(link);


    });


}





function updateNavigation(){


    navigation
    .querySelectorAll("a")
    .forEach(link=>{


        link.classList.remove(
            "active"
        );


        if(
        link.dataset.node===currentNode
        ){


            link.classList.add(
                "active"
            );


        }


    });


}





// ==========================================
// PROGRESS
// ==========================================


function updateProgress(){


    const total =
    Object.keys(workflow).length;



    const percent =
    Math.round(
        (visited.size/total)*100
    );



    progressFill.style.width =
    percent+"%";



    progressText.innerHTML =
    percent+
    "% Complete";

}





// ==========================================
// SEARCH
// ==========================================


searchInput.addEventListener(
"input",
()=>{


    const value =
    searchInput.value
    .toLowerCase();



    navigation
    .querySelectorAll("a")
    .forEach(link=>{


        link.style.display =
        link.textContent
        .toLowerCase()
        .includes(value)
        ?
        "block"
        :
        "none";


    });


});





// ==========================================
// DARK MODE
// ==========================================


const themeToggle =
document.getElementById(
    "themeToggle"
);



if(
localStorage.getItem("theme")
==="dark"
){

    document.body.classList.add(
        "dark"
    );

}



themeToggle.onclick=function(){


    document.body
    .classList
    .toggle("dark");



    localStorage.setItem(

        "theme",

        document.body
        .classList
        .contains("dark")
        ?
        "dark"
        :
        "light"

    );


};






// ==========================================
// MOBILE MENU
// ==========================================


document
.getElementById("menuButton")
.onclick=function(){


    document
    .getElementById("sidebar")
    .classList
    .toggle("show");


};






// ==========================================
// START APPLICATION
// ==========================================


createSidebar();


renderNode("main");