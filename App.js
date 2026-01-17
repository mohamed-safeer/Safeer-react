
      
const root =  ReactDOM.CreateRoot(document.createElement("root"));
    

    const parant =  React.createElement("div",{id:"parent"},[
      React.createElement("div",{id:"child"},[
        React.createElement("h1",{id:"name"},"iam safeer mangatu kanungal"),
        React.createElement("h1", {id:"lomation"}, "iam from malappuram"),
        React.createElement("h3",{id:"tech-job"}, "iam soft wear engineer ")
      ]),

       React.createElement("div",{id:"child"},[
        React.createElement("h1",{id:"name"},"iam safeer mangatu kanungal"),
        React.createElement("h1", {id:"lomation"}, "iam from malappuram"),
        React.createElement("h3",{id:"tech-job"}, "iam soft wear engineer ")
      ])

        
    ])

      

      root.render(parent)