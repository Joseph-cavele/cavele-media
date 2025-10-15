const { plugin } = require("postcss");
 {import ('tailwindcss').Config}



module.exports={

    content:["./src/**/*.{js,jsx,ts,tsx}"],
    theme:{
        extend:{
            fontFamily:{
                poppins:["poppins","sans-serif"


                ],
                inter:["Inter","sans-serif"],
                roboto:["roboto","sans-serif"]
            },
        },
    },
    plugin:[]
}